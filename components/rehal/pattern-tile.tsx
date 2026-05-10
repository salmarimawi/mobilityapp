// ─── Reusable pattern tile (one slice of the master polyline) ────────────
// Same animation engine as the design-system Patterns page, but a single
// tile that can be embedded into loading screens. Pick an `index` (0-8) to
// choose which tile of the 3×3 master to render. `bg` / `noodle` override
// the default colour pair.
//
// Tile indices follow row-major order:
//   0 1 2
//   3 4 5
//   6 7 8

type Point = [number, number];
const TILE_SIZE = 13;
const TILES_PER_SIDE = 3;
const CELL = 24;
const TILE_PX = CELL * TILE_SIZE;
const STROKE = 32;
const MAX_R_CELLS = 4;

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
    const inX = px(curr) - px(prev), inY = py(curr) - py(prev);
    const inLen = Math.hypot(inX, inY);
    const uInX = inX / inLen, uInY = inY / inLen;
    const outX = px(next) - px(curr), outY = py(next) - py(curr);
    const outLen = Math.hypot(outX, outY);
    const uOutX = outX / outLen, uOutY = outY / outLen;
    const cutInX = px(curr) - r * uInX, cutInY = py(curr) - r * uInY;
    const cutOutX = px(curr) + r * uOutX, cutOutY = py(curr) + r * uOutY;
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
const NUM_TILES = TILES_PER_SIDE * TILES_PER_SIDE;
const PERIOD_LEN = MASTER_DRAWING.length / NUM_TILES;
const WINDOW = PERIOD_LEN * 0.55;

export function PatternTile({
  index = 0,
  bg = 'var(--primary)',
  noodle = 'var(--accent-pink)',
  durationS = 2,
  className = '',
  style,
  fill = false,
  animated = true,
}: {
  /** 0-8 — which tile of the 3×3 master to slice (row-major). */
  index?: number;
  bg?: string;
  noodle?: string;
  /** Loop duration in seconds. */
  durationS?: number;
  className?: string;
  style?: React.CSSProperties;
  /** When true the tile uses `slice` aspect — fills the container by
   *  scaling up + cropping. Default `meet` preserves aspect. */
  fill?: boolean;
  /** When false the noodle is drawn as one solid line (no moving dash). */
  animated?: boolean;
}) {
  const tx = index % TILES_PER_SIDE;
  const ty = Math.floor(index / TILES_PER_SIDE);
  const minX = tx * TILE_PX;
  const minY = ty * TILE_PX;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: bg, ...style }}
    >
      <svg
        viewBox={`${minX} ${minY} ${TILE_PX} ${TILE_PX}`}
        width="100%"
        height="100%"
        preserveAspectRatio={fill ? 'xMidYMid slice' : 'xMidYMid meet'}
        role="img"
        aria-hidden="true"
      >
        <path
          d={MASTER_DRAWING.d}
          stroke={noodle}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          strokeDasharray={animated ? `${WINDOW} ${PERIOD_LEN - WINDOW}` : undefined}
          strokeDashoffset={0}
        >
          {animated && (
            <animate
              attributeName="stroke-dashoffset"
              from={0}
              to={-PERIOD_LEN}
              dur={`${durationS}s`}
              repeatCount="indefinite"
            />
          )}
        </path>
      </svg>
    </div>
  );
}
