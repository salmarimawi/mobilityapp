#!/usr/bin/env node
// Reads the four DTCG-format token JSONs exported from Figma
// (tokens/{brand,alias,mapped,responsive}/Mode 1.tokens.json) and emits:
//
//   1. app/tokens.generated.css   — single, clean CSS file with the cascade
//                                   intact but tier prefixes stripped. Reads
//                                   like a design spec, not a config dump.
//   2. lib/tokens-manifest.ts     — typed manifest with cascade chain for the
//                                   docs page's click-to-reveal interaction.
//
// Strict one-way data flow: Figma → JSON → CSS + manifest → docs page.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TOKENS_DIR = path.join(ROOT, 'tokens');
const APP_DIR = path.join(ROOT, 'app');
const LIB_DIR = path.join(ROOT, 'lib');

// ─── Source-typo fixes ─────────────────────────────────────────────────────
const SUBSTRING_TYPOS = [
  ['secodary', 'secondary'],
  ['disbaled', 'disabled'],
  ['paraghraph', 'paragraph'],
  ['hight', 'height'],
];

const PATH_NORMALIZE = {
  'font wight': 'font-weight',
  'line hight': 'line-height',
  'paraghraph spacing': 'paragraph-spacing',
};

function normalizeKey(key) {
  if (PATH_NORMALIZE[key]) return PATH_NORMALIZE[key];
  let k = key
    .replace(/\s+/g, '-')
    .replace(/[A-Z]/g, (m, i) => (i === 0 ? m.toLowerCase() : `-${m.toLowerCase()}`));
  for (const [typo, fix] of SUBSTRING_TYPOS) {
    k = k.replace(new RegExp(typo, 'g'), fix);
  }
  return k;
}

// ─── Friendly mapped-token renames (use-case naming) ───────────────────────
// These replace verbose "body 2 / body 3" style names with use-case ones.
// The original Figma path is preserved in a CSS comment for cross-reference.
const MAPPED_RENAMES = {
  'text/headings': 'text-headline',
  'text/body-2':   'text-body',
  'text/body-3':   'text-caption',
};

// ─── Map a (tier, normalized-path) into the clean output name ──────────────
// This is the heart of the rewrite. Returns the short, English-y CSS var
// name (without the leading "--").
function cleanName(tier, parts) {
  if (tier === 'brand') {
    // brand/color/yellow/100  → yellow-100
    if (parts[0] === 'color')   return parts.slice(1).join('-');
    // brand/scale/100         → scale-100
    if (parts[0] === 'scale')   return `scale-${parts[1]}`;
    // brand/type/font-family/heading → font-heading
    if (parts[0] === 'type' && parts[1] === 'font-family') return `font-${parts[2]}`;
    // brand/type/font-weight/semibold → font-weight-semibold
    if (parts[0] === 'type' && parts[1] === 'font-weight') return `font-weight-${parts[2]}`;
    // brand/sky, brand/fern, brand/neon, brand/pink — flat brand colours
    if (parts.length === 1) return `brand-${parts[0]}`;
    return parts.join('-');
  }

  if (tier === 'alias') {
    // alias/primary/default → primary  (the canonical "default" gets the bare name)
    if (parts[parts.length - 1] === 'default') return parts.slice(0, -1).join('-');
    // alias/primary/100 → primary-100
    return parts.join('-');
  }

  if (tier === 'mapped') {
    const fullPath = parts.join('/');
    if (MAPPED_RENAMES[fullPath]) return MAPPED_RENAMES[fullPath];
    // mapped/text/action → text-action
    // mapped/surface/page → surface-page
    // mapped/icon/primary → icon-primary
    // mapped/border/primary → border-primary
    return parts.join('-');
  }

  if (tier === 'responsive') {
    // responsive/fontsize/body/lg → text-body-lg
    if (parts[0] === 'fontsize')           return `text-${parts.slice(1).join('-')}`;
    // responsive/line-height/body/lg → leading-body-lg
    if (parts[0] === 'line-height')        return `leading-${parts.slice(1).join('-')}`;
    // responsive/paragraph-spacing/body/lg → paragraph-body-lg
    if (parts[0] === 'paragraph-spacing')  return `paragraph-${parts.slice(1).join('-')}`;
    // responsive/spacing/md → space-md
    if (parts[0] === 'spacing')            return `space-${parts[1]}`;
    return parts.join('-');
  }

  return parts.join('-');
}

// ─── Helpers ───────────────────────────────────────────────────────────────
function toRem(px) { return `${(px / 16).toFixed(4).replace(/\.?0+$/, '')}rem`; }

function rgbToHex([r, g, b], a = 1) {
  const h = (n) => Math.round(n * 255).toString(16).padStart(2, '0');
  const hex = `#${h(r)}${h(g)}${h(b)}`;
  return a < 1 ? `${hex}${h(a)}` : hex;
}

// ─── Pass 1: build a name map (tier + figma-path → clean cssVar) ───────────
// Walked first so alias resolution in Pass 2 can rewrite var() references
// to point at the clean output names rather than the original Figma paths.
function buildNameMap(json, tier) {
  const map = new Map();
  function walk(tree, parts) {
    for (const [k, v] of Object.entries(tree)) {
      if (k.startsWith('$')) continue;
      const next = [...parts, normalizeKey(k)];
      if (v && typeof v === 'object' && '$type' in v) {
        const figmaPath = `${tier}/${parts.concat(k).join('/')}`;
        map.set(figmaPath, cleanName(tier, next));
      } else if (v && typeof v === 'object') {
        walk(v, next);
      }
    }
  }
  walk(json, []);
  return map;
}

// ─── Resolve a token's value, using the global name map for aliases ────────
function resolveValue(token, globalNameMap) {
  const alias = token.$extensions?.['com.figma.aliasData'];
  if (alias?.targetVariableName) {
    const targetTier = alias.targetVariableSetName;
    const targetPath = `${targetTier}/${alias.targetVariableName}`;
    const cleanTarget = globalNameMap.get(targetPath);
    if (cleanTarget) return { value: `var(--${cleanTarget})`, aliasTarget: cleanTarget };
    // Fallback: best-effort applying same normalization
    const fallback = cleanName(targetTier, alias.targetVariableName.split('/').map(normalizeKey));
    return { value: `var(--${fallback})`, aliasTarget: fallback };
  }

  const t = token.$type;
  const v = token.$value;

  if (t === 'color') return { value: v.hex || rgbToHex(v.components, v.alpha), aliasTarget: null };
  if (t === 'string') return { value: v, aliasTarget: null };
  if (t === 'number') {
    const scopes = token.$extensions?.['com.figma.scopes'] || [];
    const isRem = scopes.some(s =>
      ['FONT_SIZE','LINE_HEIGHT','GAP','CORNER_RADIUS','WIDTH_HEIGHT','PARAGRAPH_SPACING'].includes(s)
    );
    const isPx = scopes.some(s => ['STROKE_WIDTH'].includes(s));
    if (isRem) return { value: toRem(v), aliasTarget: null };
    if (isPx)  return { value: `${v}px`, aliasTarget: null };
    if (scopes.length === 0) return { value: toRem(v), aliasTarget: null };
    return { value: String(v), aliasTarget: null };
  }
  return { value: JSON.stringify(v), aliasTarget: null };
}

function tokenKind(token) {
  const t = token.$type;
  if (t === 'color') return 'color';
  if (t === 'string') return 'string';
  if (t === 'number') {
    const scopes = token.$extensions?.['com.figma.scopes'] || [];
    if (scopes.includes('FONT_SIZE'))         return 'font-size';
    if (scopes.includes('LINE_HEIGHT'))       return 'line-height';
    if (scopes.includes('PARAGRAPH_SPACING')) return 'paragraph-spacing';
    if (scopes.includes('CORNER_RADIUS'))     return 'radius';
    if (scopes.includes('STROKE_WIDTH'))      return 'stroke';
    if (scopes.includes('GAP'))               return 'spacing';
    return 'number';
  }
  return 'unknown';
}

// ─── Pass 2: walk tier, emit lines + manifest entries ──────────────────────
function processTier(tier, json, globalNameMap, output) {
  function walk(tree, parts, figmaParts) {
    for (const [k, v] of Object.entries(tree)) {
      if (k.startsWith('$')) continue;
      const norm = normalizeKey(k);
      const nextParts = [...parts, norm];
      const nextFigma = [...figmaParts, k];

      if (v && typeof v === 'object' && '$type' in v) {
        const clean = cleanName(tier, nextParts);
        const figmaPath = `${tier}/${nextFigma.join('/')}`;
        const { value, aliasTarget } = resolveValue(v, globalNameMap);
        const cssLine = `  --${clean}: ${value};  /* ${figmaPath} */`;

        output.lines.push(cssLine);
        output.entries.push({
          cssVar: `--${clean}`,
          tier,
          path: nextParts,
          figmaName: figmaPath,
          kind: tokenKind(v),
          isAlias: aliasTarget !== null,
          aliasTarget: aliasTarget ? `--${aliasTarget}` : null,
          group: nextParts[0],
        });
      } else if (v && typeof v === 'object') {
        walk(v, nextParts, nextFigma);
      }
    }
  }
  walk(json, [], []);
}

// ─── Run ───────────────────────────────────────────────────────────────────
const tiers = ['brand', 'alias', 'mapped', 'responsive'];
const jsonByTier = {};
const globalNameMap = new Map();

// Pass 1: parse all JSON, build the global figma-path → clean-name map.
for (const tier of tiers) {
  const file = path.join(TOKENS_DIR, tier, 'Mode 1.tokens.json');
  if (!fs.existsSync(file)) {
    console.warn(`Skipping ${tier}: ${file} not found`);
    continue;
  }
  const json = JSON.parse(fs.readFileSync(file, 'utf-8'));
  jsonByTier[tier] = json;
  for (const [k, v] of buildNameMap(json, tier)) {
    globalNameMap.set(k, v);
  }
}

// Pass 2: emit CSS lines + manifest entries per tier.
const tierOutputs = {};
const allEntries = [];
for (const tier of tiers) {
  if (!jsonByTier[tier]) continue;
  tierOutputs[tier] = { lines: [], entries: [] };
  processTier(tier, jsonByTier[tier], globalNameMap, tierOutputs[tier]);
  allEntries.push(...tierOutputs[tier].entries);
}

// ─── Build the consolidated CSS ────────────────────────────────────────────
const SECTION_HEADERS = {
  brand:      'Foundations · raw values (palettes, scale, typography primitives)',
  alias:      'Alias · semantic role names that point at foundations',
  mapped:     'Use-case · what designers and developers actually pick',
  responsive: 'Sizing · type scale, line-heights, spacing scale',
};

let css = `/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Rehal · Design Tokens
   GENERATED FILE — do not edit by hand.
   Source: tokens/<tier>/Mode 1.tokens.json (W3C DTCG export from Figma)
   Regenerate with: npm run tokens:generate

   Reading guide: each section below corresponds to a tier of the cascade.
   Cleaner names, but the cascade is preserved — every line tells you what
   the value points at, and the original Figma path is in the trailing
   comment. Open this file and you can read it top-to-bottom.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

`;

for (const tier of tiers) {
  if (!tierOutputs[tier]) continue;
  css += `/* ─── ${SECTION_HEADERS[tier]} ─────────────────────────────────────────── */\n`;
  css += `:root {\n${tierOutputs[tier].lines.join('\n')}\n}\n\n`;
}

fs.writeFileSync(path.join(APP_DIR, 'tokens.generated.css'), css);
console.log(`✓ wrote app/tokens.generated.css (${allEntries.length} variables)`);

// ─── Reference per-tier files (for diffing only — not loaded by the app) ───
for (const tier of tiers) {
  if (!tierOutputs[tier]) continue;
  const banner = `/* GENERATED · tier ${tier.toUpperCase()} · regenerate with: npm run tokens:generate */\n\n`;
  const body = `:root {\n${tierOutputs[tier].lines.join('\n')}\n}\n`;
  fs.writeFileSync(path.join(TOKENS_DIR, `${tier}.css`), banner + body);
}

// ─── Manifest ──────────────────────────────────────────────────────────────
fs.mkdirSync(LIB_DIR, { recursive: true });
const manifestOut = path.join(LIB_DIR, 'tokens-manifest.ts');
const tsBanner = `// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Rehal · Design Tokens Manifest
// GENERATED FILE — do not edit by hand.
// Regenerate with: npm run tokens:generate
//
// Structure-only metadata. Values live in app/tokens.generated.css.
// The docs page reads this for what to render and CSS for actual values.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type TokenKind =
  | 'color' | 'string' | 'number'
  | 'font-size' | 'line-height' | 'paragraph-spacing'
  | 'radius' | 'stroke' | 'spacing' | 'unknown';

export type TokenTier = 'brand' | 'alias' | 'mapped' | 'responsive';

export interface TokenEntry {
  /** CSS custom property name, e.g. "--text-headline" */
  cssVar: string;
  /** Which Figma collection (tier) this token belongs to */
  tier: TokenTier;
  /** Normalized path segments — e.g. ["text","headline"] */
  path: string[];
  /** Original Figma path with typos preserved (for designer cross-reference) */
  figmaName: string;
  /** Kind drives which specimen renderer the docs uses */
  kind: TokenKind;
  /** True if this token's value is var(--something) rather than a literal */
  isAlias: boolean;
  /** If isAlias, the cssVar name of the next layer down — null otherwise */
  aliasTarget: string | null;
  /** First normalized path segment — used to group rows in the docs */
  group: string;
}

export const TOKENS: readonly TokenEntry[] = ${JSON.stringify(allEntries, null, 2)} as const;

// ─── Convenience accessors ─────────────────────────────────────────────────
export const TOKENS_BY_TIER = {
  brand: TOKENS.filter((t) => t.tier === 'brand'),
  alias: TOKENS.filter((t) => t.tier === 'alias'),
  mapped: TOKENS.filter((t) => t.tier === 'mapped'),
  responsive: TOKENS.filter((t) => t.tier === 'responsive'),
} as const;

export function tokenByCssVar(cssVar: string): TokenEntry | undefined {
  return TOKENS.find((t) => t.cssVar === cssVar);
}

/** Walks the alias chain from a token down to the foundation literal. */
export function cascadeChain(token: TokenEntry): TokenEntry[] {
  const chain: TokenEntry[] = [token];
  let cur: TokenEntry | undefined = token;
  while (cur && cur.aliasTarget) {
    const next = tokenByCssVar(cur.aliasTarget);
    if (!next || chain.includes(next)) break;
    chain.push(next);
    cur = next;
  }
  return chain;
}

/** Reverse lookup — every token whose aliasTarget points at this cssVar.
    Used to answer "what consumes this colour role?" in the docs. */
export function consumersOf(cssVar: string): TokenEntry[] {
  return TOKENS.filter((t) => t.aliasTarget === cssVar);
}

export function tokensInGroup(tier: TokenTier, group: string): TokenEntry[] {
  return TOKENS.filter((t) => t.tier === tier && t.group === group);
}

export function groupsForTier(tier: TokenTier): string[] {
  const groups = new Set<string>();
  for (const t of TOKENS) if (t.tier === tier) groups.add(t.group);
  return Array.from(groups);
}
`;

fs.writeFileSync(manifestOut, tsBanner);
console.log(`✓ wrote ${path.relative(ROOT, manifestOut)} (${allEntries.length} entries)`);
console.log(`\nDone. ${allEntries.length} tokens.`);
