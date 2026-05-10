// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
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

export const TOKENS: readonly TokenEntry[] = [
  {
    "cssVar": "--accent-sky",
    "tier": "brand",
    "path": [
      "accent",
      "sky"
    ],
    "figmaName": "brand/accent/sky",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "accent"
  },
  {
    "cssVar": "--accent-lime",
    "tier": "brand",
    "path": [
      "accent",
      "lime"
    ],
    "figmaName": "brand/accent/lime",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "accent"
  },
  {
    "cssVar": "--accent-mint",
    "tier": "brand",
    "path": [
      "accent",
      "mint"
    ],
    "figmaName": "brand/accent/mint",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "accent"
  },
  {
    "cssVar": "--accent-pink",
    "tier": "brand",
    "path": [
      "accent",
      "pink"
    ],
    "figmaName": "brand/accent/pink",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "accent"
  },
  {
    "cssVar": "--yellow-100",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "100"
    ],
    "figmaName": "brand/color/yellow/100",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-200",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "200"
    ],
    "figmaName": "brand/color/yellow/200",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-300",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "300"
    ],
    "figmaName": "brand/color/yellow/300",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-400",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "400"
    ],
    "figmaName": "brand/color/yellow/400",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-500",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "500"
    ],
    "figmaName": "brand/color/yellow/500",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-600",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "600"
    ],
    "figmaName": "brand/color/yellow/600",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-650",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "650"
    ],
    "figmaName": "brand/color/yellow/650",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-700",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "700"
    ],
    "figmaName": "brand/color/yellow/700",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-800",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "800"
    ],
    "figmaName": "brand/color/yellow/800",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--yellow-900",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "900"
    ],
    "figmaName": "brand/color/yellow/900",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-100",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "100"
    ],
    "figmaName": "brand/color/purple/100",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-200",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "200"
    ],
    "figmaName": "brand/color/purple/200",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-300",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "300"
    ],
    "figmaName": "brand/color/purple/300",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-400",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "400"
    ],
    "figmaName": "brand/color/purple/400",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-500",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "500"
    ],
    "figmaName": "brand/color/purple/500",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-600",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "600"
    ],
    "figmaName": "brand/color/purple/600",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-700",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "700"
    ],
    "figmaName": "brand/color/purple/700",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-750",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "750"
    ],
    "figmaName": "brand/color/purple/750",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-800",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "800"
    ],
    "figmaName": "brand/color/purple/800",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--purple-900",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "900"
    ],
    "figmaName": "brand/color/purple/900",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-100",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "100"
    ],
    "figmaName": "brand/color/gray/100",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-200",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "200"
    ],
    "figmaName": "brand/color/gray/200",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-300",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "300"
    ],
    "figmaName": "brand/color/gray/300",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-400",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "400"
    ],
    "figmaName": "brand/color/gray/400",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-450",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "450"
    ],
    "figmaName": "brand/color/gray/450",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-500",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "500"
    ],
    "figmaName": "brand/color/gray/500",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-550",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "550"
    ],
    "figmaName": "brand/color/gray/550",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-600",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "600"
    ],
    "figmaName": "brand/color/gray/600",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-700",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "700"
    ],
    "figmaName": "brand/color/gray/700",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-800",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "800"
    ],
    "figmaName": "brand/color/gray/800",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-900",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "900"
    ],
    "figmaName": "brand/color/gray/900",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-white",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "white"
    ],
    "figmaName": "brand/color/gray/white",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--gray-black",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "black"
    ],
    "figmaName": "brand/color/gray/black",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-100",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "100"
    ],
    "figmaName": "brand/color/orange/100",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-200",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "200"
    ],
    "figmaName": "brand/color/orange/200",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-300",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "300"
    ],
    "figmaName": "brand/color/orange/300",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-400",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "400"
    ],
    "figmaName": "brand/color/orange/400",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-500",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "500"
    ],
    "figmaName": "brand/color/orange/500",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-600",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "600"
    ],
    "figmaName": "brand/color/orange/600",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-700",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "700"
    ],
    "figmaName": "brand/color/orange/700",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-800",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "800"
    ],
    "figmaName": "brand/color/orange/800",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--orange-900",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "900"
    ],
    "figmaName": "brand/color/orange/900",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-100",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "100"
    ],
    "figmaName": "brand/color/green/100",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-200",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "200"
    ],
    "figmaName": "brand/color/green/200",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-300",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "300"
    ],
    "figmaName": "brand/color/green/300",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-400",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "400"
    ],
    "figmaName": "brand/color/green/400",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-500",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "500"
    ],
    "figmaName": "brand/color/green/500",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-600",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "600"
    ],
    "figmaName": "brand/color/green/600",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-700",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "700"
    ],
    "figmaName": "brand/color/green/700",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-800",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "800"
    ],
    "figmaName": "brand/color/green/800",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--green-900",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "900"
    ],
    "figmaName": "brand/color/green/900",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-100",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "100"
    ],
    "figmaName": "brand/color/red/100",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-200",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "200"
    ],
    "figmaName": "brand/color/red/200",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-300",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "300"
    ],
    "figmaName": "brand/color/red/300",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-400",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "400"
    ],
    "figmaName": "brand/color/red/400",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-500",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "500"
    ],
    "figmaName": "brand/color/red/500",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-600",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "600"
    ],
    "figmaName": "brand/color/red/600",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-700",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "700"
    ],
    "figmaName": "brand/color/red/700",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-800",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "800"
    ],
    "figmaName": "brand/color/red/800",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--red-900",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "900"
    ],
    "figmaName": "brand/color/red/900",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-100",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "100"
    ],
    "figmaName": "brand/color/blue/100",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-200",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "200"
    ],
    "figmaName": "brand/color/blue/200",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-300",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "300"
    ],
    "figmaName": "brand/color/blue/300",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-400",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "400"
    ],
    "figmaName": "brand/color/blue/400",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-500",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "500"
    ],
    "figmaName": "brand/color/blue/500",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-600",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "600"
    ],
    "figmaName": "brand/color/blue/600",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-700",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "700"
    ],
    "figmaName": "brand/color/blue/700",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-800",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "800"
    ],
    "figmaName": "brand/color/blue/800",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--blue-900",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "900"
    ],
    "figmaName": "brand/color/blue/900",
    "kind": "color",
    "isAlias": false,
    "aliasTarget": null,
    "group": "color"
  },
  {
    "cssVar": "--font-heading",
    "tier": "brand",
    "path": [
      "type",
      "font-family",
      "heading"
    ],
    "figmaName": "brand/type/font family/heading",
    "kind": "string",
    "isAlias": false,
    "aliasTarget": null,
    "group": "type"
  },
  {
    "cssVar": "--font-body",
    "tier": "brand",
    "path": [
      "type",
      "font-family",
      "body"
    ],
    "figmaName": "brand/type/font family/body",
    "kind": "string",
    "isAlias": false,
    "aliasTarget": null,
    "group": "type"
  },
  {
    "cssVar": "--font-weight-semibold",
    "tier": "brand",
    "path": [
      "type",
      "font-weight",
      "semibold"
    ],
    "figmaName": "brand/type/font wight/semibold",
    "kind": "string",
    "isAlias": false,
    "aliasTarget": null,
    "group": "type"
  },
  {
    "cssVar": "--font-weight-medium",
    "tier": "brand",
    "path": [
      "type",
      "font-weight",
      "medium"
    ],
    "figmaName": "brand/type/font wight/medium",
    "kind": "string",
    "isAlias": false,
    "aliasTarget": null,
    "group": "type"
  },
  {
    "cssVar": "--font-weight-regular",
    "tier": "brand",
    "path": [
      "type",
      "font-weight",
      "regular"
    ],
    "figmaName": "brand/type/font wight/regular",
    "kind": "string",
    "isAlias": false,
    "aliasTarget": null,
    "group": "type"
  },
  {
    "cssVar": "--scale-0",
    "tier": "brand",
    "path": [
      "scale",
      "0"
    ],
    "figmaName": "brand/scale/0",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-25",
    "tier": "brand",
    "path": [
      "scale",
      "25"
    ],
    "figmaName": "brand/scale/25",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-50",
    "tier": "brand",
    "path": [
      "scale",
      "50"
    ],
    "figmaName": "brand/scale/50",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-100",
    "tier": "brand",
    "path": [
      "scale",
      "100"
    ],
    "figmaName": "brand/scale/100",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-200",
    "tier": "brand",
    "path": [
      "scale",
      "200"
    ],
    "figmaName": "brand/scale/200",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-300",
    "tier": "brand",
    "path": [
      "scale",
      "300"
    ],
    "figmaName": "brand/scale/300",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-400",
    "tier": "brand",
    "path": [
      "scale",
      "400"
    ],
    "figmaName": "brand/scale/400",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-500",
    "tier": "brand",
    "path": [
      "scale",
      "500"
    ],
    "figmaName": "brand/scale/500",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-600",
    "tier": "brand",
    "path": [
      "scale",
      "600"
    ],
    "figmaName": "brand/scale/600",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-700",
    "tier": "brand",
    "path": [
      "scale",
      "700"
    ],
    "figmaName": "brand/scale/700",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-800",
    "tier": "brand",
    "path": [
      "scale",
      "800"
    ],
    "figmaName": "brand/scale/800",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-900",
    "tier": "brand",
    "path": [
      "scale",
      "900"
    ],
    "figmaName": "brand/scale/900",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-1000",
    "tier": "brand",
    "path": [
      "scale",
      "1000"
    ],
    "figmaName": "brand/scale/1000",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-1100",
    "tier": "brand",
    "path": [
      "scale",
      "1100"
    ],
    "figmaName": "brand/scale/1100",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-1200",
    "tier": "brand",
    "path": [
      "scale",
      "1200"
    ],
    "figmaName": "brand/scale/1200",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-1300",
    "tier": "brand",
    "path": [
      "scale",
      "1300"
    ],
    "figmaName": "brand/scale/1300",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-1400",
    "tier": "brand",
    "path": [
      "scale",
      "1400"
    ],
    "figmaName": "brand/scale/1400",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-1500",
    "tier": "brand",
    "path": [
      "scale",
      "1500"
    ],
    "figmaName": "brand/scale/1500",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--scale-1600",
    "tier": "brand",
    "path": [
      "scale",
      "1600"
    ],
    "figmaName": "brand/scale/1600",
    "kind": "number",
    "isAlias": false,
    "aliasTarget": null,
    "group": "scale"
  },
  {
    "cssVar": "--primary-100",
    "tier": "alias",
    "path": [
      "primary",
      "100"
    ],
    "figmaName": "alias/primary/100",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-100",
    "group": "primary"
  },
  {
    "cssVar": "--primary-200",
    "tier": "alias",
    "path": [
      "primary",
      "200"
    ],
    "figmaName": "alias/primary/200",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-200",
    "group": "primary"
  },
  {
    "cssVar": "--primary-300",
    "tier": "alias",
    "path": [
      "primary",
      "300"
    ],
    "figmaName": "alias/primary/300",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-300",
    "group": "primary"
  },
  {
    "cssVar": "--primary-400",
    "tier": "alias",
    "path": [
      "primary",
      "400"
    ],
    "figmaName": "alias/primary/400",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-400",
    "group": "primary"
  },
  {
    "cssVar": "--primary-600",
    "tier": "alias",
    "path": [
      "primary",
      "600"
    ],
    "figmaName": "alias/primary/600",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-600",
    "group": "primary"
  },
  {
    "cssVar": "--primary-650",
    "tier": "alias",
    "path": [
      "primary",
      "650"
    ],
    "figmaName": "alias/primary/650",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-650",
    "group": "primary"
  },
  {
    "cssVar": "--primary-700",
    "tier": "alias",
    "path": [
      "primary",
      "700"
    ],
    "figmaName": "alias/primary/700",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-700",
    "group": "primary"
  },
  {
    "cssVar": "--primary-800",
    "tier": "alias",
    "path": [
      "primary",
      "800"
    ],
    "figmaName": "alias/primary/800",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-800",
    "group": "primary"
  },
  {
    "cssVar": "--primary-900",
    "tier": "alias",
    "path": [
      "primary",
      "900"
    ],
    "figmaName": "alias/primary/900",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-900",
    "group": "primary"
  },
  {
    "cssVar": "--primary",
    "tier": "alias",
    "path": [
      "primary",
      "default"
    ],
    "figmaName": "alias/primary/default",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-500",
    "group": "primary"
  },
  {
    "cssVar": "--secondary-100",
    "tier": "alias",
    "path": [
      "secondary",
      "100"
    ],
    "figmaName": "alias/secondary/100",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-100",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-200",
    "tier": "alias",
    "path": [
      "secondary",
      "200"
    ],
    "figmaName": "alias/secondary/200",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-200",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-300",
    "tier": "alias",
    "path": [
      "secondary",
      "300"
    ],
    "figmaName": "alias/secondary/300",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-300",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-400",
    "tier": "alias",
    "path": [
      "secondary",
      "400"
    ],
    "figmaName": "alias/secondary/400",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-400",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-600",
    "tier": "alias",
    "path": [
      "secondary",
      "600"
    ],
    "figmaName": "alias/secondary/600",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-600",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-700",
    "tier": "alias",
    "path": [
      "secondary",
      "700"
    ],
    "figmaName": "alias/secondary/700",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-700",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-750",
    "tier": "alias",
    "path": [
      "secondary",
      "750"
    ],
    "figmaName": "alias/secondary/750",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-750",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-800",
    "tier": "alias",
    "path": [
      "secondary",
      "800"
    ],
    "figmaName": "alias/secondary/800",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-800",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary-900",
    "tier": "alias",
    "path": [
      "secondary",
      "900"
    ],
    "figmaName": "alias/secondary/900",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-900",
    "group": "secondary"
  },
  {
    "cssVar": "--secondary",
    "tier": "alias",
    "path": [
      "secondary",
      "default"
    ],
    "figmaName": "alias/secondary/default",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-500",
    "group": "secondary"
  },
  {
    "cssVar": "--error-100",
    "tier": "alias",
    "path": [
      "error",
      "100"
    ],
    "figmaName": "alias/error/100",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-100",
    "group": "error"
  },
  {
    "cssVar": "--error-200",
    "tier": "alias",
    "path": [
      "error",
      "200"
    ],
    "figmaName": "alias/error/200",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-200",
    "group": "error"
  },
  {
    "cssVar": "--error-300",
    "tier": "alias",
    "path": [
      "error",
      "300"
    ],
    "figmaName": "alias/error/300",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-300",
    "group": "error"
  },
  {
    "cssVar": "--error-400",
    "tier": "alias",
    "path": [
      "error",
      "400"
    ],
    "figmaName": "alias/error/400",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-400",
    "group": "error"
  },
  {
    "cssVar": "--error-600",
    "tier": "alias",
    "path": [
      "error",
      "600"
    ],
    "figmaName": "alias/error/600",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-600",
    "group": "error"
  },
  {
    "cssVar": "--error-700",
    "tier": "alias",
    "path": [
      "error",
      "700"
    ],
    "figmaName": "alias/error/700",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-700",
    "group": "error"
  },
  {
    "cssVar": "--error-800",
    "tier": "alias",
    "path": [
      "error",
      "800"
    ],
    "figmaName": "alias/error/800",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-800",
    "group": "error"
  },
  {
    "cssVar": "--error-900",
    "tier": "alias",
    "path": [
      "error",
      "900"
    ],
    "figmaName": "alias/error/900",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-900",
    "group": "error"
  },
  {
    "cssVar": "--error",
    "tier": "alias",
    "path": [
      "error",
      "default"
    ],
    "figmaName": "alias/error/default",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--red-500",
    "group": "error"
  },
  {
    "cssVar": "--success-100",
    "tier": "alias",
    "path": [
      "success",
      "100"
    ],
    "figmaName": "alias/success/100",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-100",
    "group": "success"
  },
  {
    "cssVar": "--success-200",
    "tier": "alias",
    "path": [
      "success",
      "200"
    ],
    "figmaName": "alias/success/200",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-200",
    "group": "success"
  },
  {
    "cssVar": "--success-300",
    "tier": "alias",
    "path": [
      "success",
      "300"
    ],
    "figmaName": "alias/success/300",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-300",
    "group": "success"
  },
  {
    "cssVar": "--success-400",
    "tier": "alias",
    "path": [
      "success",
      "400"
    ],
    "figmaName": "alias/success/400",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-400",
    "group": "success"
  },
  {
    "cssVar": "--success-600",
    "tier": "alias",
    "path": [
      "success",
      "600"
    ],
    "figmaName": "alias/success/600",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-600",
    "group": "success"
  },
  {
    "cssVar": "--success-700",
    "tier": "alias",
    "path": [
      "success",
      "700"
    ],
    "figmaName": "alias/success/700",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-700",
    "group": "success"
  },
  {
    "cssVar": "--success-800",
    "tier": "alias",
    "path": [
      "success",
      "800"
    ],
    "figmaName": "alias/success/800",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-800",
    "group": "success"
  },
  {
    "cssVar": "--success-900",
    "tier": "alias",
    "path": [
      "success",
      "900"
    ],
    "figmaName": "alias/success/900",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-900",
    "group": "success"
  },
  {
    "cssVar": "--success",
    "tier": "alias",
    "path": [
      "success",
      "default"
    ],
    "figmaName": "alias/success/default",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--green-500",
    "group": "success"
  },
  {
    "cssVar": "--neutral-100",
    "tier": "alias",
    "path": [
      "neutral",
      "100"
    ],
    "figmaName": "alias/neutral/100",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-100",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-200",
    "tier": "alias",
    "path": [
      "neutral",
      "200"
    ],
    "figmaName": "alias/neutral/200",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-200",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-300",
    "tier": "alias",
    "path": [
      "neutral",
      "300"
    ],
    "figmaName": "alias/neutral/300",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-300",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-400",
    "tier": "alias",
    "path": [
      "neutral",
      "400"
    ],
    "figmaName": "alias/neutral/400",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-400",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-450",
    "tier": "alias",
    "path": [
      "neutral",
      "450"
    ],
    "figmaName": "alias/neutral/450",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-450",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-550",
    "tier": "alias",
    "path": [
      "neutral",
      "550"
    ],
    "figmaName": "alias/neutral/550",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-550",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-600",
    "tier": "alias",
    "path": [
      "neutral",
      "600"
    ],
    "figmaName": "alias/neutral/600",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-600",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-700",
    "tier": "alias",
    "path": [
      "neutral",
      "700"
    ],
    "figmaName": "alias/neutral/700",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-700",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-800",
    "tier": "alias",
    "path": [
      "neutral",
      "800"
    ],
    "figmaName": "alias/neutral/800",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-800",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-900",
    "tier": "alias",
    "path": [
      "neutral",
      "900"
    ],
    "figmaName": "alias/neutral/900",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-900",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral",
    "tier": "alias",
    "path": [
      "neutral",
      "default"
    ],
    "figmaName": "alias/neutral/default",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-500",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-black",
    "tier": "alias",
    "path": [
      "neutral",
      "black"
    ],
    "figmaName": "alias/neutral/black",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-black",
    "group": "neutral"
  },
  {
    "cssVar": "--neutral-white",
    "tier": "alias",
    "path": [
      "neutral",
      "white"
    ],
    "figmaName": "alias/neutral/white",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-white",
    "group": "neutral"
  },
  {
    "cssVar": "--warning-100",
    "tier": "alias",
    "path": [
      "warning",
      "100"
    ],
    "figmaName": "alias/warning/100",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-100",
    "group": "warning"
  },
  {
    "cssVar": "--warning-200",
    "tier": "alias",
    "path": [
      "warning",
      "200"
    ],
    "figmaName": "alias/warning/200",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-200",
    "group": "warning"
  },
  {
    "cssVar": "--warning-300",
    "tier": "alias",
    "path": [
      "warning",
      "300"
    ],
    "figmaName": "alias/warning/300",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-300",
    "group": "warning"
  },
  {
    "cssVar": "--warning-400",
    "tier": "alias",
    "path": [
      "warning",
      "400"
    ],
    "figmaName": "alias/warning/400",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-400",
    "group": "warning"
  },
  {
    "cssVar": "--warning-600",
    "tier": "alias",
    "path": [
      "warning",
      "600"
    ],
    "figmaName": "alias/warning/600",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-600",
    "group": "warning"
  },
  {
    "cssVar": "--warning-700",
    "tier": "alias",
    "path": [
      "warning",
      "700"
    ],
    "figmaName": "alias/warning/700",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-700",
    "group": "warning"
  },
  {
    "cssVar": "--warning-800",
    "tier": "alias",
    "path": [
      "warning",
      "800"
    ],
    "figmaName": "alias/warning/800",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-800",
    "group": "warning"
  },
  {
    "cssVar": "--warning-900",
    "tier": "alias",
    "path": [
      "warning",
      "900"
    ],
    "figmaName": "alias/warning/900",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-900",
    "group": "warning"
  },
  {
    "cssVar": "--warning",
    "tier": "alias",
    "path": [
      "warning",
      "default"
    ],
    "figmaName": "alias/warning/default",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--orange-500",
    "group": "warning"
  },
  {
    "cssVar": "--info-600",
    "tier": "alias",
    "path": [
      "info",
      "600"
    ],
    "figmaName": "alias/Info/600",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-600",
    "group": "info"
  },
  {
    "cssVar": "--info-700",
    "tier": "alias",
    "path": [
      "info",
      "700"
    ],
    "figmaName": "alias/Info/700",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-700",
    "group": "info"
  },
  {
    "cssVar": "--info-750",
    "tier": "alias",
    "path": [
      "info",
      "750"
    ],
    "figmaName": "alias/Info/750",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-750",
    "group": "info"
  },
  {
    "cssVar": "--info-800",
    "tier": "alias",
    "path": [
      "info",
      "800"
    ],
    "figmaName": "alias/Info/800",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-800",
    "group": "info"
  },
  {
    "cssVar": "--info-900",
    "tier": "alias",
    "path": [
      "info",
      "900"
    ],
    "figmaName": "alias/Info/900",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--purple-900",
    "group": "info"
  },
  {
    "cssVar": "--border-width-none",
    "tier": "alias",
    "path": [
      "border-width",
      "none"
    ],
    "figmaName": "alias/border width/none",
    "kind": "number",
    "isAlias": true,
    "aliasTarget": "--scale-0",
    "group": "border-width"
  },
  {
    "cssVar": "--border-width-sm",
    "tier": "alias",
    "path": [
      "border-width",
      "sm"
    ],
    "figmaName": "alias/border width/sm",
    "kind": "number",
    "isAlias": true,
    "aliasTarget": "--scale-25",
    "group": "border-width"
  },
  {
    "cssVar": "--border-width-md",
    "tier": "alias",
    "path": [
      "border-width",
      "md"
    ],
    "figmaName": "alias/border width/md",
    "kind": "number",
    "isAlias": true,
    "aliasTarget": "--scale-50",
    "group": "border-width"
  },
  {
    "cssVar": "--border-width-lg",
    "tier": "alias",
    "path": [
      "border-width",
      "lg"
    ],
    "figmaName": "alias/border width/lg",
    "kind": "number",
    "isAlias": true,
    "aliasTarget": "--scale-100",
    "group": "border-width"
  },
  {
    "cssVar": "--border-radius-none",
    "tier": "alias",
    "path": [
      "border-radius",
      "none"
    ],
    "figmaName": "alias/border radius/none",
    "kind": "radius",
    "isAlias": true,
    "aliasTarget": "--scale-0",
    "group": "border-radius"
  },
  {
    "cssVar": "--border-radius-sm",
    "tier": "alias",
    "path": [
      "border-radius",
      "sm"
    ],
    "figmaName": "alias/border radius/sm",
    "kind": "radius",
    "isAlias": true,
    "aliasTarget": "--scale-400",
    "group": "border-radius"
  },
  {
    "cssVar": "--border-radius-md",
    "tier": "alias",
    "path": [
      "border-radius",
      "md"
    ],
    "figmaName": "alias/border radius/md",
    "kind": "radius",
    "isAlias": true,
    "aliasTarget": "--scale-600",
    "group": "border-radius"
  },
  {
    "cssVar": "--border-radius-lg",
    "tier": "alias",
    "path": [
      "border-radius",
      "lg"
    ],
    "figmaName": "alias/border radius/lg",
    "kind": "radius",
    "isAlias": true,
    "aliasTarget": "--scale-1600",
    "group": "border-radius"
  },
  {
    "cssVar": "--text-headline",
    "tier": "mapped",
    "path": [
      "text",
      "headings"
    ],
    "figmaName": "mapped/text/headings",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-white",
    "group": "text"
  },
  {
    "cssVar": "--text-on-secondary-action",
    "tier": "mapped",
    "path": [
      "text",
      "on-secondary-action"
    ],
    "figmaName": "mapped/text/on-secodary-action",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-300",
    "group": "text"
  },
  {
    "cssVar": "--text-body",
    "tier": "mapped",
    "path": [
      "text",
      "body-2"
    ],
    "figmaName": "mapped/text/body 2",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-200",
    "group": "text"
  },
  {
    "cssVar": "--text-caption",
    "tier": "mapped",
    "path": [
      "text",
      "body-3"
    ],
    "figmaName": "mapped/text/body 3",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-100",
    "group": "text"
  },
  {
    "cssVar": "--text-action",
    "tier": "mapped",
    "path": [
      "text",
      "action"
    ],
    "figmaName": "mapped/text/action",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--primary",
    "group": "text"
  },
  {
    "cssVar": "--text-action-hover",
    "tier": "mapped",
    "path": [
      "text",
      "action-hover"
    ],
    "figmaName": "mapped/text/action-hover",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--primary-600",
    "group": "text"
  },
  {
    "cssVar": "--text-disabled",
    "tier": "mapped",
    "path": [
      "text",
      "disabled"
    ],
    "figmaName": "mapped/text/disabled",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-400",
    "group": "text"
  },
  {
    "cssVar": "--text-information",
    "tier": "mapped",
    "path": [
      "text",
      "information"
    ],
    "figmaName": "mapped/text/information",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--secondary-300",
    "group": "text"
  },
  {
    "cssVar": "--text-success",
    "tier": "mapped",
    "path": [
      "text",
      "success"
    ],
    "figmaName": "mapped/text/success",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--success",
    "group": "text"
  },
  {
    "cssVar": "--text-warning",
    "tier": "mapped",
    "path": [
      "text",
      "warning"
    ],
    "figmaName": "mapped/text/warning",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--warning",
    "group": "text"
  },
  {
    "cssVar": "--text-error",
    "tier": "mapped",
    "path": [
      "text",
      "error"
    ],
    "figmaName": "mapped/text/error",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--error",
    "group": "text"
  },
  {
    "cssVar": "--text-on-action",
    "tier": "mapped",
    "path": [
      "text",
      "on-action"
    ],
    "figmaName": "mapped/text/on-action",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral",
    "group": "text"
  },
  {
    "cssVar": "--text-on-disabled",
    "tier": "mapped",
    "path": [
      "text",
      "on-disabled"
    ],
    "figmaName": "mapped/text/on-disbaled",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-200",
    "group": "text"
  },
  {
    "cssVar": "--text-status",
    "tier": "mapped",
    "path": [
      "text",
      "status"
    ],
    "figmaName": "mapped/text/status",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--secondary",
    "group": "text"
  },
  {
    "cssVar": "--surface-page",
    "tier": "mapped",
    "path": [
      "surface",
      "page"
    ],
    "figmaName": "mapped/surface/page",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-600",
    "group": "surface"
  },
  {
    "cssVar": "--surface-primary",
    "tier": "mapped",
    "path": [
      "surface",
      "primary"
    ],
    "figmaName": "mapped/surface/primary",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-550",
    "group": "surface"
  },
  {
    "cssVar": "--surface-secondary",
    "tier": "mapped",
    "path": [
      "surface",
      "secondary"
    ],
    "figmaName": "mapped/surface/secondary",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-450",
    "group": "surface"
  },
  {
    "cssVar": "--surface-tertiary-1",
    "tier": "mapped",
    "path": [
      "surface",
      "tertiary-1"
    ],
    "figmaName": "mapped/surface/Tertiary-1",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--secondary",
    "group": "surface"
  },
  {
    "cssVar": "--surface-tertiary-2",
    "tier": "mapped",
    "path": [
      "surface",
      "tertiary-2"
    ],
    "figmaName": "mapped/surface/Tertiary-2",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--primary",
    "group": "surface"
  },
  {
    "cssVar": "--surface-success",
    "tier": "mapped",
    "path": [
      "surface",
      "success"
    ],
    "figmaName": "mapped/surface/success",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--success-100",
    "group": "surface"
  },
  {
    "cssVar": "--surface-disabled",
    "tier": "mapped",
    "path": [
      "surface",
      "disabled"
    ],
    "figmaName": "mapped/surface/disabled",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-100",
    "group": "surface"
  },
  {
    "cssVar": "--surface-error",
    "tier": "mapped",
    "path": [
      "surface",
      "error"
    ],
    "figmaName": "mapped/surface/error",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--error-100",
    "group": "surface"
  },
  {
    "cssVar": "--surface-warning",
    "tier": "mapped",
    "path": [
      "surface",
      "warning"
    ],
    "figmaName": "mapped/surface/warning",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--warning-100",
    "group": "surface"
  },
  {
    "cssVar": "--surface-information",
    "tier": "mapped",
    "path": [
      "surface",
      "information"
    ],
    "figmaName": "mapped/surface/information",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--info-750",
    "group": "surface"
  },
  {
    "cssVar": "--surface-action",
    "tier": "mapped",
    "path": [
      "surface",
      "action"
    ],
    "figmaName": "mapped/surface/action",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--primary",
    "group": "surface"
  },
  {
    "cssVar": "--surface-action-pressed",
    "tier": "mapped",
    "path": [
      "surface",
      "action-pressed"
    ],
    "figmaName": "mapped/surface/action-pressed",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--yellow-650",
    "group": "surface"
  },
  {
    "cssVar": "--surface-secondary-action",
    "tier": "mapped",
    "path": [
      "surface",
      "secondary-action"
    ],
    "figmaName": "mapped/surface/secodary-action",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-450",
    "group": "surface"
  },
  {
    "cssVar": "--surface-secondary-action-pressed",
    "tier": "mapped",
    "path": [
      "surface",
      "secondary-action-pressed"
    ],
    "figmaName": "mapped/surface/secodary-action-pressed",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--gray-700",
    "group": "surface"
  },
  {
    "cssVar": "--surface-card-sky",
    "tier": "mapped",
    "path": [
      "surface",
      "card-sky"
    ],
    "figmaName": "mapped/surface/card-sky",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--accent-sky",
    "group": "surface"
  },
  {
    "cssVar": "--surface-card-pink",
    "tier": "mapped",
    "path": [
      "surface",
      "card-pink"
    ],
    "figmaName": "mapped/surface/card-pink",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--accent-pink",
    "group": "surface"
  },
  {
    "cssVar": "--surface-card-lime",
    "tier": "mapped",
    "path": [
      "surface",
      "card-lime"
    ],
    "figmaName": "mapped/surface/card-lime",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--accent-lime",
    "group": "surface"
  },
  {
    "cssVar": "--surface-card-mint",
    "tier": "mapped",
    "path": [
      "surface",
      "card-mint"
    ],
    "figmaName": "mapped/surface/card-mint",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--accent-mint",
    "group": "surface"
  },
  {
    "cssVar": "--icon-primary",
    "tier": "mapped",
    "path": [
      "icon",
      "primary"
    ],
    "figmaName": "mapped/icon/primary",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-300",
    "group": "icon"
  },
  {
    "cssVar": "--icon-secondary",
    "tier": "mapped",
    "path": [
      "icon",
      "secondary"
    ],
    "figmaName": "mapped/icon/secondary",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-600",
    "group": "icon"
  },
  {
    "cssVar": "--icon-information",
    "tier": "mapped",
    "path": [
      "icon",
      "information"
    ],
    "figmaName": "mapped/icon/information",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--secondary-300",
    "group": "icon"
  },
  {
    "cssVar": "--icon-success",
    "tier": "mapped",
    "path": [
      "icon",
      "success"
    ],
    "figmaName": "mapped/icon/success",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--success",
    "group": "icon"
  },
  {
    "cssVar": "--icon-warning",
    "tier": "mapped",
    "path": [
      "icon",
      "warning"
    ],
    "figmaName": "mapped/icon/warning",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--warning",
    "group": "icon"
  },
  {
    "cssVar": "--icon-error",
    "tier": "mapped",
    "path": [
      "icon",
      "error"
    ],
    "figmaName": "mapped/icon/error",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--error",
    "group": "icon"
  },
  {
    "cssVar": "--border-primary",
    "tier": "mapped",
    "path": [
      "border",
      "primary"
    ],
    "figmaName": "mapped/border/primary",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-450",
    "group": "border"
  },
  {
    "cssVar": "--border-secondary-action",
    "tier": "mapped",
    "path": [
      "border",
      "secondary-action"
    ],
    "figmaName": "mapped/border/secondary-action",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-450",
    "group": "border"
  },
  {
    "cssVar": "--border-secondary-action-selected",
    "tier": "mapped",
    "path": [
      "border",
      "secondary-action-selected"
    ],
    "figmaName": "mapped/border/secondary-action-selected",
    "kind": "color",
    "isAlias": true,
    "aliasTarget": "--neutral-300",
    "group": "border"
  },
  {
    "cssVar": "--leading-body-lg",
    "tier": "responsive",
    "path": [
      "line-height",
      "body",
      "lg"
    ],
    "figmaName": "responsive/line hight/body/lg",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--leading-body-md",
    "tier": "responsive",
    "path": [
      "line-height",
      "body",
      "md"
    ],
    "figmaName": "responsive/line hight/body/md",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--leading-body-sm",
    "tier": "responsive",
    "path": [
      "line-height",
      "body",
      "sm"
    ],
    "figmaName": "responsive/line hight/body/sm",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--leading-heading-h1",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h1"
    ],
    "figmaName": "responsive/line hight/heading/h1",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--leading-heading-h2",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h2"
    ],
    "figmaName": "responsive/line hight/heading/h2",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--leading-heading-h3",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h3"
    ],
    "figmaName": "responsive/line hight/heading/h3",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--leading-heading-h4",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h4"
    ],
    "figmaName": "responsive/line hight/heading/h4",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--leading-heading-h5",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h5"
    ],
    "figmaName": "responsive/line hight/heading/h5",
    "kind": "line-height",
    "isAlias": false,
    "aliasTarget": null,
    "group": "line-height"
  },
  {
    "cssVar": "--text-body-lg",
    "tier": "responsive",
    "path": [
      "fontsize",
      "body",
      "lg"
    ],
    "figmaName": "responsive/fontsize/body/lg",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--text-body-md",
    "tier": "responsive",
    "path": [
      "fontsize",
      "body",
      "md"
    ],
    "figmaName": "responsive/fontsize/body/md",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--text-body-sm",
    "tier": "responsive",
    "path": [
      "fontsize",
      "body",
      "sm"
    ],
    "figmaName": "responsive/fontsize/body/sm",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--text-heading-h1",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h1"
    ],
    "figmaName": "responsive/fontsize/heading/h1",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--text-heading-h2",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h2"
    ],
    "figmaName": "responsive/fontsize/heading/h2",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--text-heading-h3",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h3"
    ],
    "figmaName": "responsive/fontsize/heading/h3",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--text-heading-h4",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h4"
    ],
    "figmaName": "responsive/fontsize/heading/h4",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--text-heading-h5",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h5"
    ],
    "figmaName": "responsive/fontsize/heading/h5",
    "kind": "font-size",
    "isAlias": false,
    "aliasTarget": null,
    "group": "fontsize"
  },
  {
    "cssVar": "--paragraph-body-lg",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "body",
      "lg"
    ],
    "figmaName": "responsive/paraghraph spacing/body/lg",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--paragraph-body-md",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "body",
      "md"
    ],
    "figmaName": "responsive/paraghraph spacing/body/md",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--paragraph-body-sm",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "body",
      "sm"
    ],
    "figmaName": "responsive/paraghraph spacing/body/sm",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--paragraph-heading-h1",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h1"
    ],
    "figmaName": "responsive/paraghraph spacing/heading/h1",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--paragraph-heading-h2",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h2"
    ],
    "figmaName": "responsive/paraghraph spacing/heading/h2",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--paragraph-heading-h3",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h3"
    ],
    "figmaName": "responsive/paraghraph spacing/heading/h3",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--paragraph-heading-h4",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h4"
    ],
    "figmaName": "responsive/paraghraph spacing/heading/h4",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--paragraph-heading-h5",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h5"
    ],
    "figmaName": "responsive/paraghraph spacing/heading/h5",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "aliasTarget": null,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--space-3xs",
    "tier": "responsive",
    "path": [
      "spacing",
      "3xs"
    ],
    "figmaName": "responsive/spacing/3xs",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-50",
    "group": "spacing"
  },
  {
    "cssVar": "--space-2xs",
    "tier": "responsive",
    "path": [
      "spacing",
      "2xs"
    ],
    "figmaName": "responsive/spacing/2xs",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-100",
    "group": "spacing"
  },
  {
    "cssVar": "--space-xs",
    "tier": "responsive",
    "path": [
      "spacing",
      "xs"
    ],
    "figmaName": "responsive/spacing/xs",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-200",
    "group": "spacing"
  },
  {
    "cssVar": "--space-sm",
    "tier": "responsive",
    "path": [
      "spacing",
      "sm"
    ],
    "figmaName": "responsive/spacing/sm",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-300",
    "group": "spacing"
  },
  {
    "cssVar": "--space-md",
    "tier": "responsive",
    "path": [
      "spacing",
      "md"
    ],
    "figmaName": "responsive/spacing/md",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-400",
    "group": "spacing"
  },
  {
    "cssVar": "--space-lg",
    "tier": "responsive",
    "path": [
      "spacing",
      "lg"
    ],
    "figmaName": "responsive/spacing/lg",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-600",
    "group": "spacing"
  },
  {
    "cssVar": "--space-xl",
    "tier": "responsive",
    "path": [
      "spacing",
      "xl"
    ],
    "figmaName": "responsive/spacing/xl",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-800",
    "group": "spacing"
  },
  {
    "cssVar": "--space-2xl",
    "tier": "responsive",
    "path": [
      "spacing",
      "2xl"
    ],
    "figmaName": "responsive/spacing/2xl",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-1200",
    "group": "spacing"
  },
  {
    "cssVar": "--space-3xl",
    "tier": "responsive",
    "path": [
      "spacing",
      "3xl"
    ],
    "figmaName": "responsive/spacing/3xl",
    "kind": "spacing",
    "isAlias": true,
    "aliasTarget": "--scale-1600",
    "group": "spacing"
  }
] as const;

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
