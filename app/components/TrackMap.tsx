// Hero illustration: a capture track across a street grid, with geotagged photo
// points and one selected point whose photo has faces and plates blurred.
// Pure SVG, rendered on the server.

const GRID = 80;
const ORIGIN = { x: 40, y: 30 };
const ROTATION = -12;
const CENTER = { x: 300, y: 280 };

const track: [number, number][] = [
  [120, 620],
  [120, 350],
  [280, 350],
  [280, 190],
  [520, 190],
  [520, -60],
];

const SELECTED: [number, number] = [280, 262];

function samplePoints(path: [number, number][], step: number) {
  const points: [number, number][] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const [x1, y1] = path[i];
    const [x2, y2] = path[i + 1];
    const length = Math.hypot(x2 - x1, y2 - y1);
    for (let d = i === 0 ? 0 : step / 2; d < length; d += step) {
      const t = d / length;
      points.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]);
    }
  }
  return points.filter(([x, y]) => Math.hypot(x - SELECTED[0], y - SELECTED[1]) > 22);
}

const photoPoints = samplePoints(track, 34);
const range = (from: number, to: number) =>
  Array.from({ length: Math.floor((to - from) / GRID) + 1 }, (_, i) => from + i * GRID);

const columns = range(ORIGIN.x - GRID * 3, 760);
const rows = range(ORIGIN.y - GRID * 3, 760);

function BlurBlock({ x, y, w, h, cell }: { x: number; y: number; w: number; h: number; cell: number }) {
  const tones = ["#9aa3ae", "#b3bac3", "#8b95a1", "#c3c9d0", "#a6aeb8"];
  const cells = [];
  let n = 0;
  for (let cy = 0; cy < h; cy += cell) {
    for (let cx = 0; cx < w; cx += cell) {
      cells.push(
        <rect key={`${cx}-${cy}`} x={x + cx} y={y + cy} width={cell} height={cell} fill={tones[(n * 7 + cy) % tones.length]} />,
      );
      n++;
    }
  }
  return <g>{cells}</g>;
}

export function TrackMap() {
  const trackD = track.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

  return (
    <figure className="track-map">
      <svg
        viewBox="0 0 600 560"
        role="img"
        aria-labelledby="track-map-title track-map-desc"
        preserveAspectRatio="xMidYMid slice"
      >
        <title id="track-map-title">Illustration of a street-level imagery capture track</title>
        <desc id="track-map-desc">
          A street map with a capture route drawn in blue. Photo points sit along the route, and one
          selected point shows the direction its camera faced.
        </desc>

        <rect width="600" height="560" className="map-land" />

        <path
          d="M-20 500 C 90 450, 170 540, 300 515 S 480 430, 620 470 L 620 600 L -20 600 Z"
          className="map-water"
        />

        <g transform={`rotate(${ROTATION} ${CENTER.x} ${CENTER.y})`}>
          <rect x="363" y="273" width="74" height="74" rx="6" className="map-park" />
          <rect x="43" y="-47" width="74" height="74" rx="6" className="map-park" />

          {columns.map((x) => (
            <line key={`c${x}`} x1={x} y1={-300} x2={x} y2={900} className={x === 280 ? "map-road major" : "map-road"} />
          ))}
          {rows.map((y) => (
            <line key={`r${y}`} x1={-300} y1={y} x2={900} y2={y} className={y === 350 ? "map-road major" : "map-road"} />
          ))}
          <line x1={-200} y1={780} x2={820} y2={-140} className="map-road avenue" />

          <path
            d={`M${SELECTED[0]} ${SELECTED[1]} L${SELECTED[0] - 46} ${SELECTED[1] - 96} A 106 106 0 0 1 ${SELECTED[0] + 46} ${SELECTED[1] - 96} Z`}
            className="map-cone"
          />

          <path d={trackD} className="map-track-casing" />
          <path d={trackD} className="map-track" pathLength={1} />

          <g className="map-points">
            {photoPoints.map(([x, y]) => (
              <circle key={`${x.toFixed(1)}-${y.toFixed(1)}`} cx={x} cy={y} r="4.5" className="map-point" />
            ))}
          </g>

          <circle cx={SELECTED[0]} cy={SELECTED[1]} r="13" className="map-selected-halo" />
          <circle cx={SELECTED[0]} cy={SELECTED[1]} r="7.5" className="map-selected" />
        </g>

        <g className="map-scale" transform="translate(28 524)">
          <line x1="0" y1="0" x2="80" y2="0" />
          <line x1="0" y1="-5" x2="0" y2="0" />
          <line x1="80" y1="-5" x2="80" y2="0" />
          <text x="88" y="4">200 m</text>
        </g>
      </svg>

      <figcaption className="photo-card">
        <svg viewBox="0 0 240 132" aria-hidden="true" className="photo-card-image">
          <rect width="240" height="132" fill="#dfe5ec" />
          <rect x="0" y="22" width="58" height="72" fill="#c7ced7" />
          <rect x="54" y="8" width="44" height="86" fill="#b9c1cb" />
          <rect x="168" y="14" width="72" height="80" fill="#c2c9d2" />
          <rect x="182" y="28" width="12" height="14" fill="#e9edf1" />
          <rect x="204" y="28" width="12" height="14" fill="#e9edf1" />
          <rect x="182" y="54" width="12" height="14" fill="#e9edf1" />
          <path d="M0 94 L240 94 L240 132 L0 132 Z" fill="#8f99a5" />
          <path d="M112 132 L118 96 L122 96 L128 132 Z" fill="#e9edf1" />
          <rect x="132" y="70" width="58" height="28" rx="7" fill="#4a5567" />
          <rect x="140" y="62" width="40" height="14" rx="5" fill="#5d687a" />
          <circle cx="144" cy="99" r="6" fill="#222b38" />
          <circle cx="178" cy="99" r="6" fill="#222b38" />
          <BlurBlock x={151} y={84} w={20} h={8} cell={4} />
          <rect x="149" y="82" width="24" height="12" className="photo-box" />
          <rect x="84" y="62" width="14" height="34" rx="5" fill="#3d4757" />
          <BlurBlock x={84} y={46} w={14} h={14} cell={3.5} />
          <rect x="82" y="44" width="18" height="18" className="photo-box" />
        </svg>
        <span className="photo-card-text">
          <strong>Photo 1,204 on this track</strong>
          <span>1 face and 1 plate blurred before publishing</span>
        </span>
      </figcaption>
    </figure>
  );
}
