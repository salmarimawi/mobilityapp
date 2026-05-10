// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Rehal · Design Tokens Manifest
// GENERATED FILE — do not edit by hand.
// Source: tokens/{tier}/Mode 1.tokens.json
// Regenerate with: npm run tokens:generate
//
// This file contains STRUCTURE ONLY (token names, kinds, groups).
// Values live in the generated CSS files and are read at runtime.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type TokenKind =
  | 'color'
  | 'string'
  | 'number'
  | 'font-size'
  | 'line-height'
  | 'paragraph-spacing'
  | 'radius'
  | 'stroke'
  | 'spacing'
  | 'unknown';

export type TokenTier = 'brand' | 'alias' | 'mapped' | 'responsive';

export interface TokenEntry {
  /** CSS custom property name (e.g. "--brand-color-yellow-500") */
  cssVar: string;
  /** Tier this token belongs to */
  tier: TokenTier;
  /** Normalized path segments (e.g. ["color","yellow","500"]) */
  path: string[];
  /** Original Figma path with typos preserved, for cross-reference */
  figmaName: string;
  /** What kind of value this is — used to pick the right specimen renderer */
  kind: TokenKind;
  /** True if the token aliases another token rather than holding a literal */
  isAlias: boolean;
  /** First path segment — used for sub-section grouping in the docs */
  group: string;
}

export const TOKENS: readonly TokenEntry[] = [
  {
    "cssVar": "--brand-sky",
    "tier": "brand",
    "path": [
      "sky"
    ],
    "figmaName": "brand/sky",
    "kind": "color",
    "isAlias": false,
    "group": "sky"
  },
  {
    "cssVar": "--brand-fern",
    "tier": "brand",
    "path": [
      "fern"
    ],
    "figmaName": "brand/fern",
    "kind": "color",
    "isAlias": false,
    "group": "fern"
  },
  {
    "cssVar": "--brand-neon",
    "tier": "brand",
    "path": [
      "neon"
    ],
    "figmaName": "brand/neon",
    "kind": "color",
    "isAlias": false,
    "group": "neon"
  },
  {
    "cssVar": "--brand-pink",
    "tier": "brand",
    "path": [
      "pink"
    ],
    "figmaName": "brand/Pink",
    "kind": "color",
    "isAlias": false,
    "group": "pink"
  },
  {
    "cssVar": "--brand-color-yellow-100",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "100"
    ],
    "figmaName": "brand/color/yellow/100",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-200",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "200"
    ],
    "figmaName": "brand/color/yellow/200",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-300",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "300"
    ],
    "figmaName": "brand/color/yellow/300",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-400",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "400"
    ],
    "figmaName": "brand/color/yellow/400",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-500",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "500"
    ],
    "figmaName": "brand/color/yellow/500",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-600",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "600"
    ],
    "figmaName": "brand/color/yellow/600",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-650",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "650"
    ],
    "figmaName": "brand/color/yellow/650",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-700",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "700"
    ],
    "figmaName": "brand/color/yellow/700",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-800",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "800"
    ],
    "figmaName": "brand/color/yellow/800",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-yellow-900",
    "tier": "brand",
    "path": [
      "color",
      "yellow",
      "900"
    ],
    "figmaName": "brand/color/yellow/900",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-100",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "100"
    ],
    "figmaName": "brand/color/purple/100",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-200",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "200"
    ],
    "figmaName": "brand/color/purple/200",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-300",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "300"
    ],
    "figmaName": "brand/color/purple/300",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-400",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "400"
    ],
    "figmaName": "brand/color/purple/400",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-500",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "500"
    ],
    "figmaName": "brand/color/purple/500",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-600",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "600"
    ],
    "figmaName": "brand/color/purple/600",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-700",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "700"
    ],
    "figmaName": "brand/color/purple/700",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-750",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "750"
    ],
    "figmaName": "brand/color/purple/750",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-800",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "800"
    ],
    "figmaName": "brand/color/purple/800",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-purple-900",
    "tier": "brand",
    "path": [
      "color",
      "purple",
      "900"
    ],
    "figmaName": "brand/color/purple/900",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-100",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "100"
    ],
    "figmaName": "brand/color/gray/100",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-200",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "200"
    ],
    "figmaName": "brand/color/gray/200",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-300",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "300"
    ],
    "figmaName": "brand/color/gray/300",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-400",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "400"
    ],
    "figmaName": "brand/color/gray/400",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-450",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "450"
    ],
    "figmaName": "brand/color/gray/450",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-500",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "500"
    ],
    "figmaName": "brand/color/gray/500",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-550",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "550"
    ],
    "figmaName": "brand/color/gray/550",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-600",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "600"
    ],
    "figmaName": "brand/color/gray/600",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-700",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "700"
    ],
    "figmaName": "brand/color/gray/700",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-800",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "800"
    ],
    "figmaName": "brand/color/gray/800",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-900",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "900"
    ],
    "figmaName": "brand/color/gray/900",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-white",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "white"
    ],
    "figmaName": "brand/color/gray/white",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-gray-black",
    "tier": "brand",
    "path": [
      "color",
      "gray",
      "black"
    ],
    "figmaName": "brand/color/gray/black",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-100",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "100"
    ],
    "figmaName": "brand/color/orange/100",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-200",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "200"
    ],
    "figmaName": "brand/color/orange/200",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-300",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "300"
    ],
    "figmaName": "brand/color/orange/300",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-400",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "400"
    ],
    "figmaName": "brand/color/orange/400",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-500",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "500"
    ],
    "figmaName": "brand/color/orange/500",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-600",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "600"
    ],
    "figmaName": "brand/color/orange/600",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-700",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "700"
    ],
    "figmaName": "brand/color/orange/700",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-800",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "800"
    ],
    "figmaName": "brand/color/orange/800",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-orange-900",
    "tier": "brand",
    "path": [
      "color",
      "orange",
      "900"
    ],
    "figmaName": "brand/color/orange/900",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-100",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "100"
    ],
    "figmaName": "brand/color/green/100",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-200",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "200"
    ],
    "figmaName": "brand/color/green/200",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-300",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "300"
    ],
    "figmaName": "brand/color/green/300",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-400",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "400"
    ],
    "figmaName": "brand/color/green/400",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-500",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "500"
    ],
    "figmaName": "brand/color/green/500",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-600",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "600"
    ],
    "figmaName": "brand/color/green/600",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-700",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "700"
    ],
    "figmaName": "brand/color/green/700",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-800",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "800"
    ],
    "figmaName": "brand/color/green/800",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-green-900",
    "tier": "brand",
    "path": [
      "color",
      "green",
      "900"
    ],
    "figmaName": "brand/color/green/900",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-100",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "100"
    ],
    "figmaName": "brand/color/red/100",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-200",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "200"
    ],
    "figmaName": "brand/color/red/200",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-300",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "300"
    ],
    "figmaName": "brand/color/red/300",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-400",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "400"
    ],
    "figmaName": "brand/color/red/400",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-500",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "500"
    ],
    "figmaName": "brand/color/red/500",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-600",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "600"
    ],
    "figmaName": "brand/color/red/600",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-700",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "700"
    ],
    "figmaName": "brand/color/red/700",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-800",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "800"
    ],
    "figmaName": "brand/color/red/800",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-red-900",
    "tier": "brand",
    "path": [
      "color",
      "red",
      "900"
    ],
    "figmaName": "brand/color/red/900",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-100",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "100"
    ],
    "figmaName": "brand/color/blue/100",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-200",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "200"
    ],
    "figmaName": "brand/color/blue/200",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-300",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "300"
    ],
    "figmaName": "brand/color/blue/300",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-400",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "400"
    ],
    "figmaName": "brand/color/blue/400",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-500",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "500"
    ],
    "figmaName": "brand/color/blue/500",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-600",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "600"
    ],
    "figmaName": "brand/color/blue/600",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-700",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "700"
    ],
    "figmaName": "brand/color/blue/700",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-800",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "800"
    ],
    "figmaName": "brand/color/blue/800",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-color-blue-900",
    "tier": "brand",
    "path": [
      "color",
      "blue",
      "900"
    ],
    "figmaName": "brand/color/blue/900",
    "kind": "color",
    "isAlias": false,
    "group": "color"
  },
  {
    "cssVar": "--brand-type-font-family-heading",
    "tier": "brand",
    "path": [
      "type",
      "font-family",
      "heading"
    ],
    "figmaName": "brand/type/font-family/heading",
    "kind": "string",
    "isAlias": false,
    "group": "type"
  },
  {
    "cssVar": "--brand-type-font-family-body",
    "tier": "brand",
    "path": [
      "type",
      "font-family",
      "body"
    ],
    "figmaName": "brand/type/font-family/body",
    "kind": "string",
    "isAlias": false,
    "group": "type"
  },
  {
    "cssVar": "--brand-type-font-weight-semibold",
    "tier": "brand",
    "path": [
      "type",
      "font-weight",
      "semibold"
    ],
    "figmaName": "brand/type/font-weight/semibold",
    "kind": "string",
    "isAlias": false,
    "group": "type"
  },
  {
    "cssVar": "--brand-type-font-weight-medium",
    "tier": "brand",
    "path": [
      "type",
      "font-weight",
      "medium"
    ],
    "figmaName": "brand/type/font-weight/medium",
    "kind": "string",
    "isAlias": false,
    "group": "type"
  },
  {
    "cssVar": "--brand-type-font-weight-regular",
    "tier": "brand",
    "path": [
      "type",
      "font-weight",
      "regular"
    ],
    "figmaName": "brand/type/font-weight/regular",
    "kind": "string",
    "isAlias": false,
    "group": "type"
  },
  {
    "cssVar": "--brand-scale-0",
    "tier": "brand",
    "path": [
      "scale",
      "0"
    ],
    "figmaName": "brand/scale/0",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-25",
    "tier": "brand",
    "path": [
      "scale",
      "25"
    ],
    "figmaName": "brand/scale/25",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-50",
    "tier": "brand",
    "path": [
      "scale",
      "50"
    ],
    "figmaName": "brand/scale/50",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-100",
    "tier": "brand",
    "path": [
      "scale",
      "100"
    ],
    "figmaName": "brand/scale/100",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-200",
    "tier": "brand",
    "path": [
      "scale",
      "200"
    ],
    "figmaName": "brand/scale/200",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-300",
    "tier": "brand",
    "path": [
      "scale",
      "300"
    ],
    "figmaName": "brand/scale/300",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-400",
    "tier": "brand",
    "path": [
      "scale",
      "400"
    ],
    "figmaName": "brand/scale/400",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-500",
    "tier": "brand",
    "path": [
      "scale",
      "500"
    ],
    "figmaName": "brand/scale/500",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-600",
    "tier": "brand",
    "path": [
      "scale",
      "600"
    ],
    "figmaName": "brand/scale/600",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-700",
    "tier": "brand",
    "path": [
      "scale",
      "700"
    ],
    "figmaName": "brand/scale/700",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-800",
    "tier": "brand",
    "path": [
      "scale",
      "800"
    ],
    "figmaName": "brand/scale/800",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-900",
    "tier": "brand",
    "path": [
      "scale",
      "900"
    ],
    "figmaName": "brand/scale/900",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-1000",
    "tier": "brand",
    "path": [
      "scale",
      "1000"
    ],
    "figmaName": "brand/scale/1000",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-1100",
    "tier": "brand",
    "path": [
      "scale",
      "1100"
    ],
    "figmaName": "brand/scale/1100",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-1200",
    "tier": "brand",
    "path": [
      "scale",
      "1200"
    ],
    "figmaName": "brand/scale/1200",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-1300",
    "tier": "brand",
    "path": [
      "scale",
      "1300"
    ],
    "figmaName": "brand/scale/1300",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-1400",
    "tier": "brand",
    "path": [
      "scale",
      "1400"
    ],
    "figmaName": "brand/scale/1400",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-1500",
    "tier": "brand",
    "path": [
      "scale",
      "1500"
    ],
    "figmaName": "brand/scale/1500",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--brand-scale-1600",
    "tier": "brand",
    "path": [
      "scale",
      "1600"
    ],
    "figmaName": "brand/scale/1600",
    "kind": "number",
    "isAlias": false,
    "group": "scale"
  },
  {
    "cssVar": "--alias-primary-100",
    "tier": "alias",
    "path": [
      "primary",
      "100"
    ],
    "figmaName": "alias/primary/100",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-200",
    "tier": "alias",
    "path": [
      "primary",
      "200"
    ],
    "figmaName": "alias/primary/200",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-300",
    "tier": "alias",
    "path": [
      "primary",
      "300"
    ],
    "figmaName": "alias/primary/300",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-400",
    "tier": "alias",
    "path": [
      "primary",
      "400"
    ],
    "figmaName": "alias/primary/400",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-600",
    "tier": "alias",
    "path": [
      "primary",
      "600"
    ],
    "figmaName": "alias/primary/600",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-650",
    "tier": "alias",
    "path": [
      "primary",
      "650"
    ],
    "figmaName": "alias/primary/650",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-700",
    "tier": "alias",
    "path": [
      "primary",
      "700"
    ],
    "figmaName": "alias/primary/700",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-800",
    "tier": "alias",
    "path": [
      "primary",
      "800"
    ],
    "figmaName": "alias/primary/800",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-900",
    "tier": "alias",
    "path": [
      "primary",
      "900"
    ],
    "figmaName": "alias/primary/900",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-primary-default",
    "tier": "alias",
    "path": [
      "primary",
      "default"
    ],
    "figmaName": "alias/primary/default",
    "kind": "color",
    "isAlias": true,
    "group": "primary"
  },
  {
    "cssVar": "--alias-secondary-100",
    "tier": "alias",
    "path": [
      "secondary",
      "100"
    ],
    "figmaName": "alias/secondary/100",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-200",
    "tier": "alias",
    "path": [
      "secondary",
      "200"
    ],
    "figmaName": "alias/secondary/200",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-300",
    "tier": "alias",
    "path": [
      "secondary",
      "300"
    ],
    "figmaName": "alias/secondary/300",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-400",
    "tier": "alias",
    "path": [
      "secondary",
      "400"
    ],
    "figmaName": "alias/secondary/400",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-600",
    "tier": "alias",
    "path": [
      "secondary",
      "600"
    ],
    "figmaName": "alias/secondary/600",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-700",
    "tier": "alias",
    "path": [
      "secondary",
      "700"
    ],
    "figmaName": "alias/secondary/700",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-750",
    "tier": "alias",
    "path": [
      "secondary",
      "750"
    ],
    "figmaName": "alias/secondary/750",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-800",
    "tier": "alias",
    "path": [
      "secondary",
      "800"
    ],
    "figmaName": "alias/secondary/800",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-900",
    "tier": "alias",
    "path": [
      "secondary",
      "900"
    ],
    "figmaName": "alias/secondary/900",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-secondary-default",
    "tier": "alias",
    "path": [
      "secondary",
      "default"
    ],
    "figmaName": "alias/secondary/default",
    "kind": "color",
    "isAlias": true,
    "group": "secondary"
  },
  {
    "cssVar": "--alias-error-100",
    "tier": "alias",
    "path": [
      "error",
      "100"
    ],
    "figmaName": "alias/error/100",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-200",
    "tier": "alias",
    "path": [
      "error",
      "200"
    ],
    "figmaName": "alias/error/200",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-300",
    "tier": "alias",
    "path": [
      "error",
      "300"
    ],
    "figmaName": "alias/error/300",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-400",
    "tier": "alias",
    "path": [
      "error",
      "400"
    ],
    "figmaName": "alias/error/400",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-600",
    "tier": "alias",
    "path": [
      "error",
      "600"
    ],
    "figmaName": "alias/error/600",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-700",
    "tier": "alias",
    "path": [
      "error",
      "700"
    ],
    "figmaName": "alias/error/700",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-800",
    "tier": "alias",
    "path": [
      "error",
      "800"
    ],
    "figmaName": "alias/error/800",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-900",
    "tier": "alias",
    "path": [
      "error",
      "900"
    ],
    "figmaName": "alias/error/900",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-error-default",
    "tier": "alias",
    "path": [
      "error",
      "default"
    ],
    "figmaName": "alias/error/default",
    "kind": "color",
    "isAlias": true,
    "group": "error"
  },
  {
    "cssVar": "--alias-success-100",
    "tier": "alias",
    "path": [
      "success",
      "100"
    ],
    "figmaName": "alias/success/100",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-200",
    "tier": "alias",
    "path": [
      "success",
      "200"
    ],
    "figmaName": "alias/success/200",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-300",
    "tier": "alias",
    "path": [
      "success",
      "300"
    ],
    "figmaName": "alias/success/300",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-400",
    "tier": "alias",
    "path": [
      "success",
      "400"
    ],
    "figmaName": "alias/success/400",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-600",
    "tier": "alias",
    "path": [
      "success",
      "600"
    ],
    "figmaName": "alias/success/600",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-700",
    "tier": "alias",
    "path": [
      "success",
      "700"
    ],
    "figmaName": "alias/success/700",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-800",
    "tier": "alias",
    "path": [
      "success",
      "800"
    ],
    "figmaName": "alias/success/800",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-900",
    "tier": "alias",
    "path": [
      "success",
      "900"
    ],
    "figmaName": "alias/success/900",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-success-default",
    "tier": "alias",
    "path": [
      "success",
      "default"
    ],
    "figmaName": "alias/success/default",
    "kind": "color",
    "isAlias": true,
    "group": "success"
  },
  {
    "cssVar": "--alias-neutral-100",
    "tier": "alias",
    "path": [
      "neutral",
      "100"
    ],
    "figmaName": "alias/neutral/100",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-200",
    "tier": "alias",
    "path": [
      "neutral",
      "200"
    ],
    "figmaName": "alias/neutral/200",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-300",
    "tier": "alias",
    "path": [
      "neutral",
      "300"
    ],
    "figmaName": "alias/neutral/300",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-400",
    "tier": "alias",
    "path": [
      "neutral",
      "400"
    ],
    "figmaName": "alias/neutral/400",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-450",
    "tier": "alias",
    "path": [
      "neutral",
      "450"
    ],
    "figmaName": "alias/neutral/450",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-550",
    "tier": "alias",
    "path": [
      "neutral",
      "550"
    ],
    "figmaName": "alias/neutral/550",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-600",
    "tier": "alias",
    "path": [
      "neutral",
      "600"
    ],
    "figmaName": "alias/neutral/600",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-700",
    "tier": "alias",
    "path": [
      "neutral",
      "700"
    ],
    "figmaName": "alias/neutral/700",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-800",
    "tier": "alias",
    "path": [
      "neutral",
      "800"
    ],
    "figmaName": "alias/neutral/800",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-900",
    "tier": "alias",
    "path": [
      "neutral",
      "900"
    ],
    "figmaName": "alias/neutral/900",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-default",
    "tier": "alias",
    "path": [
      "neutral",
      "default"
    ],
    "figmaName": "alias/neutral/default",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-black",
    "tier": "alias",
    "path": [
      "neutral",
      "black"
    ],
    "figmaName": "alias/neutral/black",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-neutral-white",
    "tier": "alias",
    "path": [
      "neutral",
      "white"
    ],
    "figmaName": "alias/neutral/white",
    "kind": "color",
    "isAlias": true,
    "group": "neutral"
  },
  {
    "cssVar": "--alias-warning-100",
    "tier": "alias",
    "path": [
      "warning",
      "100"
    ],
    "figmaName": "alias/warning/100",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-200",
    "tier": "alias",
    "path": [
      "warning",
      "200"
    ],
    "figmaName": "alias/warning/200",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-300",
    "tier": "alias",
    "path": [
      "warning",
      "300"
    ],
    "figmaName": "alias/warning/300",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-400",
    "tier": "alias",
    "path": [
      "warning",
      "400"
    ],
    "figmaName": "alias/warning/400",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-600",
    "tier": "alias",
    "path": [
      "warning",
      "600"
    ],
    "figmaName": "alias/warning/600",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-700",
    "tier": "alias",
    "path": [
      "warning",
      "700"
    ],
    "figmaName": "alias/warning/700",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-800",
    "tier": "alias",
    "path": [
      "warning",
      "800"
    ],
    "figmaName": "alias/warning/800",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-900",
    "tier": "alias",
    "path": [
      "warning",
      "900"
    ],
    "figmaName": "alias/warning/900",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-warning-default",
    "tier": "alias",
    "path": [
      "warning",
      "default"
    ],
    "figmaName": "alias/warning/default",
    "kind": "color",
    "isAlias": true,
    "group": "warning"
  },
  {
    "cssVar": "--alias-info-600",
    "tier": "alias",
    "path": [
      "info",
      "600"
    ],
    "figmaName": "alias/info/600",
    "kind": "color",
    "isAlias": true,
    "group": "info"
  },
  {
    "cssVar": "--alias-info-700",
    "tier": "alias",
    "path": [
      "info",
      "700"
    ],
    "figmaName": "alias/info/700",
    "kind": "color",
    "isAlias": true,
    "group": "info"
  },
  {
    "cssVar": "--alias-info-750",
    "tier": "alias",
    "path": [
      "info",
      "750"
    ],
    "figmaName": "alias/info/750",
    "kind": "color",
    "isAlias": true,
    "group": "info"
  },
  {
    "cssVar": "--alias-info-800",
    "tier": "alias",
    "path": [
      "info",
      "800"
    ],
    "figmaName": "alias/info/800",
    "kind": "color",
    "isAlias": true,
    "group": "info"
  },
  {
    "cssVar": "--alias-info-900",
    "tier": "alias",
    "path": [
      "info",
      "900"
    ],
    "figmaName": "alias/info/900",
    "kind": "color",
    "isAlias": true,
    "group": "info"
  },
  {
    "cssVar": "--alias-accent-sky",
    "tier": "alias",
    "path": [
      "accent",
      "sky"
    ],
    "figmaName": "alias/accent/sky",
    "kind": "color",
    "isAlias": true,
    "group": "accent"
  },
  {
    "cssVar": "--alias-accent-fern",
    "tier": "alias",
    "path": [
      "accent",
      "fern"
    ],
    "figmaName": "alias/accent/fern",
    "kind": "color",
    "isAlias": true,
    "group": "accent"
  },
  {
    "cssVar": "--alias-accent-neon",
    "tier": "alias",
    "path": [
      "accent",
      "neon"
    ],
    "figmaName": "alias/accent/neon",
    "kind": "color",
    "isAlias": true,
    "group": "accent"
  },
  {
    "cssVar": "--alias-accent-pink",
    "tier": "alias",
    "path": [
      "accent",
      "pink"
    ],
    "figmaName": "alias/accent/pink",
    "kind": "color",
    "isAlias": true,
    "group": "accent"
  },
  {
    "cssVar": "--alias-border-width-none",
    "tier": "alias",
    "path": [
      "border-width",
      "none"
    ],
    "figmaName": "alias/border-width/none",
    "kind": "number",
    "isAlias": true,
    "group": "border-width"
  },
  {
    "cssVar": "--alias-border-width-sm",
    "tier": "alias",
    "path": [
      "border-width",
      "sm"
    ],
    "figmaName": "alias/border-width/sm",
    "kind": "number",
    "isAlias": true,
    "group": "border-width"
  },
  {
    "cssVar": "--alias-border-width-md",
    "tier": "alias",
    "path": [
      "border-width",
      "md"
    ],
    "figmaName": "alias/border-width/md",
    "kind": "number",
    "isAlias": true,
    "group": "border-width"
  },
  {
    "cssVar": "--alias-border-width-lg",
    "tier": "alias",
    "path": [
      "border-width",
      "lg"
    ],
    "figmaName": "alias/border-width/lg",
    "kind": "number",
    "isAlias": true,
    "group": "border-width"
  },
  {
    "cssVar": "--alias-border-radius-none",
    "tier": "alias",
    "path": [
      "border-radius",
      "none"
    ],
    "figmaName": "alias/border-radius/none",
    "kind": "radius",
    "isAlias": true,
    "group": "border-radius"
  },
  {
    "cssVar": "--alias-border-radius-sm",
    "tier": "alias",
    "path": [
      "border-radius",
      "sm"
    ],
    "figmaName": "alias/border-radius/sm",
    "kind": "radius",
    "isAlias": true,
    "group": "border-radius"
  },
  {
    "cssVar": "--alias-border-radius-md",
    "tier": "alias",
    "path": [
      "border-radius",
      "md"
    ],
    "figmaName": "alias/border-radius/md",
    "kind": "radius",
    "isAlias": true,
    "group": "border-radius"
  },
  {
    "cssVar": "--alias-border-radius-lg",
    "tier": "alias",
    "path": [
      "border-radius",
      "lg"
    ],
    "figmaName": "alias/border-radius/lg",
    "kind": "radius",
    "isAlias": true,
    "group": "border-radius"
  },
  {
    "cssVar": "--mapped-text-headings",
    "tier": "mapped",
    "path": [
      "text",
      "headings"
    ],
    "figmaName": "mapped/text/headings",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-on-secondary-action",
    "tier": "mapped",
    "path": [
      "text",
      "on-secondary-action"
    ],
    "figmaName": "mapped/text/on-secodary-action",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-body-2",
    "tier": "mapped",
    "path": [
      "text",
      "body-2"
    ],
    "figmaName": "mapped/text/body 2",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-body-3",
    "tier": "mapped",
    "path": [
      "text",
      "body-3"
    ],
    "figmaName": "mapped/text/body 3",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-action",
    "tier": "mapped",
    "path": [
      "text",
      "action"
    ],
    "figmaName": "mapped/text/action",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-action-hover",
    "tier": "mapped",
    "path": [
      "text",
      "action-hover"
    ],
    "figmaName": "mapped/text/action-hover",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-disabled",
    "tier": "mapped",
    "path": [
      "text",
      "disabled"
    ],
    "figmaName": "mapped/text/disabled",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-information",
    "tier": "mapped",
    "path": [
      "text",
      "information"
    ],
    "figmaName": "mapped/text/information",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-success",
    "tier": "mapped",
    "path": [
      "text",
      "success"
    ],
    "figmaName": "mapped/text/success",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-warning",
    "tier": "mapped",
    "path": [
      "text",
      "warning"
    ],
    "figmaName": "mapped/text/warning",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-error",
    "tier": "mapped",
    "path": [
      "text",
      "error"
    ],
    "figmaName": "mapped/text/error",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-on-action",
    "tier": "mapped",
    "path": [
      "text",
      "on-action"
    ],
    "figmaName": "mapped/text/on-action",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-on-disabled",
    "tier": "mapped",
    "path": [
      "text",
      "on-disabled"
    ],
    "figmaName": "mapped/text/on-disbaled",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-text-status",
    "tier": "mapped",
    "path": [
      "text",
      "status"
    ],
    "figmaName": "mapped/text/status",
    "kind": "color",
    "isAlias": true,
    "group": "text"
  },
  {
    "cssVar": "--mapped-surface-page",
    "tier": "mapped",
    "path": [
      "surface",
      "page"
    ],
    "figmaName": "mapped/surface/page",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-primary",
    "tier": "mapped",
    "path": [
      "surface",
      "primary"
    ],
    "figmaName": "mapped/surface/primary",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-secondary",
    "tier": "mapped",
    "path": [
      "surface",
      "secondary"
    ],
    "figmaName": "mapped/surface/secondary",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-tertiary-1",
    "tier": "mapped",
    "path": [
      "surface",
      "tertiary-1"
    ],
    "figmaName": "mapped/surface/Tertiary-1",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-tertiary-2",
    "tier": "mapped",
    "path": [
      "surface",
      "tertiary-2"
    ],
    "figmaName": "mapped/surface/Tertiary-2",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-success",
    "tier": "mapped",
    "path": [
      "surface",
      "success"
    ],
    "figmaName": "mapped/surface/success",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-disabled",
    "tier": "mapped",
    "path": [
      "surface",
      "disabled"
    ],
    "figmaName": "mapped/surface/disabled",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-error",
    "tier": "mapped",
    "path": [
      "surface",
      "error"
    ],
    "figmaName": "mapped/surface/error",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-warning",
    "tier": "mapped",
    "path": [
      "surface",
      "warning"
    ],
    "figmaName": "mapped/surface/warning",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-information",
    "tier": "mapped",
    "path": [
      "surface",
      "information"
    ],
    "figmaName": "mapped/surface/information",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-action",
    "tier": "mapped",
    "path": [
      "surface",
      "action"
    ],
    "figmaName": "mapped/surface/action",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-action-pressed",
    "tier": "mapped",
    "path": [
      "surface",
      "action-pressed"
    ],
    "figmaName": "mapped/surface/action-pressed",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-secondary-action",
    "tier": "mapped",
    "path": [
      "surface",
      "secondary-action"
    ],
    "figmaName": "mapped/surface/secodary-action",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-secondary-action-pressed",
    "tier": "mapped",
    "path": [
      "surface",
      "secondary-action-pressed"
    ],
    "figmaName": "mapped/surface/secodary-action-pressed",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-card-sky",
    "tier": "mapped",
    "path": [
      "surface",
      "card-sky"
    ],
    "figmaName": "mapped/surface/card-sky",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-card-fern",
    "tier": "mapped",
    "path": [
      "surface",
      "card-fern"
    ],
    "figmaName": "mapped/surface/card-fern",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-card-neon",
    "tier": "mapped",
    "path": [
      "surface",
      "card-neon"
    ],
    "figmaName": "mapped/surface/card-neon",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-surface-card-pink",
    "tier": "mapped",
    "path": [
      "surface",
      "card-pink"
    ],
    "figmaName": "mapped/surface/card-pink",
    "kind": "color",
    "isAlias": true,
    "group": "surface"
  },
  {
    "cssVar": "--mapped-icon-primary",
    "tier": "mapped",
    "path": [
      "icon",
      "primary"
    ],
    "figmaName": "mapped/icon/primary",
    "kind": "color",
    "isAlias": true,
    "group": "icon"
  },
  {
    "cssVar": "--mapped-icon-secondary",
    "tier": "mapped",
    "path": [
      "icon",
      "secondary"
    ],
    "figmaName": "mapped/icon/secondary",
    "kind": "color",
    "isAlias": true,
    "group": "icon"
  },
  {
    "cssVar": "--mapped-icon-information",
    "tier": "mapped",
    "path": [
      "icon",
      "information"
    ],
    "figmaName": "mapped/icon/information",
    "kind": "color",
    "isAlias": true,
    "group": "icon"
  },
  {
    "cssVar": "--mapped-icon-success",
    "tier": "mapped",
    "path": [
      "icon",
      "success"
    ],
    "figmaName": "mapped/icon/success",
    "kind": "color",
    "isAlias": true,
    "group": "icon"
  },
  {
    "cssVar": "--mapped-icon-warning",
    "tier": "mapped",
    "path": [
      "icon",
      "warning"
    ],
    "figmaName": "mapped/icon/warning",
    "kind": "color",
    "isAlias": true,
    "group": "icon"
  },
  {
    "cssVar": "--mapped-icon-error",
    "tier": "mapped",
    "path": [
      "icon",
      "error"
    ],
    "figmaName": "mapped/icon/error",
    "kind": "color",
    "isAlias": true,
    "group": "icon"
  },
  {
    "cssVar": "--mapped-border-primary",
    "tier": "mapped",
    "path": [
      "border",
      "primary"
    ],
    "figmaName": "mapped/border/primary",
    "kind": "color",
    "isAlias": true,
    "group": "border"
  },
  {
    "cssVar": "--mapped-border-secondary-action",
    "tier": "mapped",
    "path": [
      "border",
      "secondary-action"
    ],
    "figmaName": "mapped/border/secondary-action",
    "kind": "color",
    "isAlias": true,
    "group": "border"
  },
  {
    "cssVar": "--mapped-border-secondary-action-selected",
    "tier": "mapped",
    "path": [
      "border",
      "secondary-action-selected"
    ],
    "figmaName": "mapped/border/secondary-action-selected",
    "kind": "color",
    "isAlias": true,
    "group": "border"
  },
  {
    "cssVar": "--responsive-line-height-body-lg",
    "tier": "responsive",
    "path": [
      "line-height",
      "body",
      "lg"
    ],
    "figmaName": "responsive/line-height/body/lg",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-line-height-body-md",
    "tier": "responsive",
    "path": [
      "line-height",
      "body",
      "md"
    ],
    "figmaName": "responsive/line-height/body/md",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-line-height-body-sm",
    "tier": "responsive",
    "path": [
      "line-height",
      "body",
      "sm"
    ],
    "figmaName": "responsive/line-height/body/sm",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-line-height-heading-h1",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h1"
    ],
    "figmaName": "responsive/line-height/heading/h1",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-line-height-heading-h2",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h2"
    ],
    "figmaName": "responsive/line-height/heading/h2",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-line-height-heading-h3",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h3"
    ],
    "figmaName": "responsive/line-height/heading/h3",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-line-height-heading-h4",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h4"
    ],
    "figmaName": "responsive/line-height/heading/h4",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-line-height-heading-h5",
    "tier": "responsive",
    "path": [
      "line-height",
      "heading",
      "h5"
    ],
    "figmaName": "responsive/line-height/heading/h5",
    "kind": "line-height",
    "isAlias": false,
    "group": "line-height"
  },
  {
    "cssVar": "--responsive-fontsize-body-lg",
    "tier": "responsive",
    "path": [
      "fontsize",
      "body",
      "lg"
    ],
    "figmaName": "responsive/fontsize/body/lg",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-fontsize-body-md",
    "tier": "responsive",
    "path": [
      "fontsize",
      "body",
      "md"
    ],
    "figmaName": "responsive/fontsize/body/md",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-fontsize-body-sm",
    "tier": "responsive",
    "path": [
      "fontsize",
      "body",
      "sm"
    ],
    "figmaName": "responsive/fontsize/body/sm",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-fontsize-heading-h1",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h1"
    ],
    "figmaName": "responsive/fontsize/heading/h1",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-fontsize-heading-h2",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h2"
    ],
    "figmaName": "responsive/fontsize/heading/h2",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-fontsize-heading-h3",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h3"
    ],
    "figmaName": "responsive/fontsize/heading/h3",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-fontsize-heading-h4",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h4"
    ],
    "figmaName": "responsive/fontsize/heading/h4",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-fontsize-heading-h5",
    "tier": "responsive",
    "path": [
      "fontsize",
      "heading",
      "h5"
    ],
    "figmaName": "responsive/fontsize/heading/h5",
    "kind": "font-size",
    "isAlias": false,
    "group": "fontsize"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-body-lg",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "body",
      "lg"
    ],
    "figmaName": "responsive/paragraph-spacing/body/lg",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-body-md",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "body",
      "md"
    ],
    "figmaName": "responsive/paragraph-spacing/body/md",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-body-sm",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "body",
      "sm"
    ],
    "figmaName": "responsive/paragraph-spacing/body/sm",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-heading-h1",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h1"
    ],
    "figmaName": "responsive/paragraph-spacing/heading/h1",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-heading-h2",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h2"
    ],
    "figmaName": "responsive/paragraph-spacing/heading/h2",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-heading-h3",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h3"
    ],
    "figmaName": "responsive/paragraph-spacing/heading/h3",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-heading-h4",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h4"
    ],
    "figmaName": "responsive/paragraph-spacing/heading/h4",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-paragraph-spacing-heading-h5",
    "tier": "responsive",
    "path": [
      "paragraph-spacing",
      "heading",
      "h5"
    ],
    "figmaName": "responsive/paragraph-spacing/heading/h5",
    "kind": "paragraph-spacing",
    "isAlias": false,
    "group": "paragraph-spacing"
  },
  {
    "cssVar": "--responsive-spacing-3xs",
    "tier": "responsive",
    "path": [
      "spacing",
      "3xs"
    ],
    "figmaName": "responsive/spacing/3xs",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-2xs",
    "tier": "responsive",
    "path": [
      "spacing",
      "2xs"
    ],
    "figmaName": "responsive/spacing/2xs",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-xs",
    "tier": "responsive",
    "path": [
      "spacing",
      "xs"
    ],
    "figmaName": "responsive/spacing/xs",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-sm",
    "tier": "responsive",
    "path": [
      "spacing",
      "sm"
    ],
    "figmaName": "responsive/spacing/sm",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-md",
    "tier": "responsive",
    "path": [
      "spacing",
      "md"
    ],
    "figmaName": "responsive/spacing/md",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-lg",
    "tier": "responsive",
    "path": [
      "spacing",
      "lg"
    ],
    "figmaName": "responsive/spacing/lg",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-xl",
    "tier": "responsive",
    "path": [
      "spacing",
      "xl"
    ],
    "figmaName": "responsive/spacing/xl",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-2xl",
    "tier": "responsive",
    "path": [
      "spacing",
      "2xl"
    ],
    "figmaName": "responsive/spacing/2xl",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  },
  {
    "cssVar": "--responsive-spacing-3xl",
    "tier": "responsive",
    "path": [
      "spacing",
      "3xl"
    ],
    "figmaName": "responsive/spacing/3xl",
    "kind": "spacing",
    "isAlias": true,
    "group": "spacing"
  }
] as const;

// ─── Convenience accessors ─────────────────────────────────────────────
export const TOKENS_BY_TIER = {
  brand: TOKENS.filter((t) => t.tier === 'brand'),
  alias: TOKENS.filter((t) => t.tier === 'alias'),
  mapped: TOKENS.filter((t) => t.tier === 'mapped'),
  responsive: TOKENS.filter((t) => t.tier === 'responsive'),
} as const;

export function tokensInGroup(tier: TokenTier, group: string): TokenEntry[] {
  return TOKENS.filter((t) => t.tier === tier && t.group === group);
}

export function groupsForTier(tier: TokenTier): string[] {
  const groups = new Set<string>();
  for (const t of TOKENS) if (t.tier === tier) groups.add(t.group);
  return Array.from(groups);
}
