import { PageHeading } from '@/components/docs/section-heading';

// ─── Tile system ───────────────────────────────────────────────────────────
// One master polyline lives on a 39×39 grid (3 tiles × 13 cells per side).
// Every tile renders the FULL master path inside its own SVG — but each
// SVG's viewBox is set to that tile's slice of the master coordinate space,
// so the browser only paints the portion of the line within that tile.
//
// A SINGLE animation runs on the dash and traverses the master path at
// constant speed, naturally crossing tile boundaries in master-path order
// (1→2→3→6→5→4→7→8→9 is the construction order). Each tile colours its own
// copy of the path, so the line appears to swap colours as it crosses the
// gaps between tiles. One drawing, nine views.

type Point = [number, number];
const TILE_SIZE = 13;
const TILES_PER_SIDE = 3;

const MASTER_PATH: Point[] = [
  [4, 0],
  [4, 8],   [9, 8],   [9, 3],   [12, 3],  [12, 11],
  [16, 11], [16, 5],  [20, 5],  [20, 9],  [18, 9],
  [18, 12], [24, 12], [24, 7],
  [28, 7],  [28, 3],  [33, 3],  [33, 11], [37, 11], [37, 7],
  [30, 7],
  [30, 16], [37, 16], [37, 22], [33, 22], [33, 18],
  [28, 18], [28, 23], [34, 23], [34, 25],
  [22, 25], [22, 17], [18, 17], [18, 21],
  [11, 21], [11, 16], [3, 16],  [3, 23],  [9, 23],
  [9, 14],  [6, 14],  [6, 25],  [10, 25],
  [10, 31], [3, 31],  [3, 36],  [8, 36],  [8, 28],
  [12, 28], [12, 38],
  [16, 38], [16, 30], [20, 30], [20, 35], [24, 35],
  [24, 28],
  [28, 28], [28, 33], [33, 33], [33, 30], [37, 30],
  [37, 36], [30, 36],
  [30, 39],
];

// ─── Render config ─────────────────────────────────────────────────────────
const CELL = 24;
const TILE_PX = CELL * TILE_SIZE;
const STROKE = 32;
const MAX_R_CELLS = 4;

// Sequence position (0-indexed) for each grid tile (tx, ty). Mirrors the
// master polyline's natural traversal: 1→2→3→6→5→4→7→8→9.
const SEQUENCE_INDEX: Record<string, number> = {
  '0,0': 0, '1,0': 1, '2,0': 2,  // 1 → 2 → 3 (top, L→R)
  '2,1': 3, '1,1': 4, '0,1': 5,  // 6 → 5 → 4 (middle, R→L)
  '0,2': 6, '1,2': 7, '2,2': 8,  // 7 → 8 → 9 (bottom, L→R)
};

// Background colour BY SEQUENCE position. Designed so adjacent-in-sequence
// (including wrap-around) backgrounds always differ — meaning "previous
// tile's background", which becomes the next tile's noodle colour, is
// guaranteed to contrast against the current tile's background.
//
//   seq 0  yellow   →  noodle = sky   (from seq 8 wrap)
//   seq 1  pink     →  noodle = yellow
//   seq 2  sky      →  noodle = pink
//   seq 3  lime     →  noodle = sky
//   seq 4  purple   →  noodle = lime
//   seq 5  mint     →  noodle = purple
//   seq 6  pink     →  noodle = mint
//   seq 7  yellow   →  noodle = pink
//   seq 8  sky      →  noodle = yellow
const BG_BY_SEQ: string[] = [
  'var(--primary)',      // seq 0
  'var(--accent-pink)',  // seq 1
  'var(--accent-sky)',   // seq 2
  'var(--accent-lime)',  // seq 3
  'var(--secondary)',    // seq 4
  'var(--accent-mint)',  // seq 5
  'var(--accent-pink)',  // seq 6
  'var(--primary)',      // seq 7
  'var(--accent-sky)',   // seq 8
];

// Build the curved master path in master-pixel coordinates. Returns the
// SVG `d` string and the approximate arc length.
function buildMasterPath(path: Point[]): { d: string; length: number } {
  if (path.length < 2) return { d: '', length: 0 };
  const px = (p: Point) => p[0] * CELL;
  const py = (p: Point) => p[1] * CELL;
  const segLen = (a: Point, b: Point) =>
    a[0] === b[0] ? Math.abs(b[1] - a[1]) * CELL : Math.abs(b[0] - a[0]) * CELL;
  const MAX_R_PX = MAX_R_CELLS * CELL;

  let d = `M ${px(path[0])} ${py(path[0])}`;
  let length = 0;

  for (let i = 1; i < path.length - 1; i++) {
    const prev = path[i - 1];
    const curr = path[i];
    const next = path[i + 1];
    const lenIn = segLen(prev, curr);
    const lenOut = segLen(curr, next);
    const r = Math.min(lenIn / 2, lenOut / 2, MAX_R_PX);

    if (r < 0.5) {
      d += ` L ${px(curr)} ${py(curr)}`;
      length += lenIn;
      continue;
    }

    const inX = px(curr) - px(prev);
    const inY = py(curr) - py(prev);
    const inLen = Math.hypot(inX, inY);
    const uInX = inX / inLen;
    const uInY = inY / inLen;
    const outX = px(next) - px(curr);
    const outY = py(next) - py(curr);
    const outLen = Math.hypot(outX, outY);
    const uOutX = outX / outLen;
    const uOutY = outY / outLen;

    const cutInX = px(curr) - r * uInX;
    const cutInY = py(curr) - r * uInY;
    const cutOutX = px(curr) + r * uOutX;
    const cutOutY = py(curr) + r * uOutY;

    const cross = uInX * uOutY - uInY * uOutX;
    const sweep = cross > 0 ? 1 : 0;

    d += ` L ${cutInX} ${cutInY} A ${r} ${r} 0 0 ${sweep} ${cutOutX} ${cutOutY}`;
    length += lenIn - r + (Math.PI * r) / 2;
  }

  const last = path[path.length - 1];
  d += ` L ${px(last)} ${py(last)}`;
  length += segLen(path[path.length - 2], last);
  return { d, length };
}

const MASTER_DRAWING = buildMasterPath(MASTER_PATH);

// One full traversal of the master path takes TOTAL_DUR_S. The dash pattern
// repeats every "tile slot" — period = master_length / 9 — so as one dash
// exits tile N, the next is already entering tile N. Roughly one dash per
// tile is on the path at any moment; together they flow as one conveyor.
const TOTAL_DUR_S = 18;
const NUM_TILES = TILES_PER_SIDE * TILES_PER_SIDE; // 9
const PERIOD_LEN = MASTER_DRAWING.length / NUM_TILES;
const LOOP_DUR_S = TOTAL_DUR_S / NUM_TILES;
const WINDOW = PERIOD_LEN * 0.55; // dash takes ~55% of a tile slot

function PatternTile({ tx, ty }: { tx: number; ty: number }) {
  const seqIdx = SEQUENCE_INDEX[`${tx},${ty}`] ?? 0;
  const bg = BG_BY_SEQ[seqIdx];
  // Noodle = previous tile's bg (cyclically) — gives the line a "carrying
  // forward" feel, like it's bringing the colour of the tile it just came from.
  const noodle = BG_BY_SEQ[(seqIdx + BG_BY_SEQ.length - 1) % BG_BY_SEQ.length];
  const minX = tx * TILE_PX;
  const minY = ty * TILE_PX;

  return (
    <div
      className="aspect-square overflow-hidden rounded-lg"
      style={{ background: bg }}
    >
      <svg
        viewBox={`${minX} ${minY} ${TILE_PX} ${TILE_PX}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`Pattern tile (${tx + 1}, ${ty + 1})`}
      >
        <path
          d={MASTER_DRAWING.d}
          stroke={noodle}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          strokeDasharray={`${WINDOW} ${PERIOD_LEN - WINDOW}`}
          strokeDashoffset={0}
        >
          <animate
            attributeName="stroke-dashoffset"
            from={0}
            to={-PERIOD_LEN}
            dur={`${LOOP_DUR_S}s`}
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </div>
  );
}

export default function PatternsPage() {
  return (
    <>
      <PageHeading title="Patterns" />

      <div className="mb-12 grid grid-cols-3 gap-3">
        {Array.from({ length: TILES_PER_SIDE }).map((_, ty) =>
          Array.from({ length: TILES_PER_SIDE }).map((__, tx) => (
            <PatternTile key={`${tx},${ty}`} tx={tx} ty={ty} />
          )),
        )}
      </div>
    </>
  );
}
