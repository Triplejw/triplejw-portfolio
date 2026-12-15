// Small "how it works" diagrams for projects without a screenshot. Inline SVG,
// coloured with theme tokens in CSS, so they follow light and dark mode.
// Every fact here comes from the project's README.

type Node = { x: number; y: number; label: string; sub: string; key?: boolean };
type Diagram = {
  nodes: Node[];
  edges: string[];
  lanes?: { x: number; y: number; text: string }[];
  badges: { x: number; y: number; w: number; text: string }[];
};

const W = 124;
const H = 64;

const DIAGRAMS: Record<"edusync" | "expense-api", Diagram> = {
  edusync: {
    lanes: [
      { x: 18, y: 50, text: "Study content" },
      { x: 18, y: 178, text: "Engagement during quizzes" },
    ],
    nodes: [
      { x: 18, y: 62, label: "Notes", sub: "PDF, slides" },
      { x: 178, y: 62, label: "OCR", sub: "EasyOCR" },
      { x: 338, y: 62, label: "Llama 3", sub: "on device", key: true },
      { x: 498, y: 62, label: "Quizzes", sub: "and summaries" },
      { x: 18, y: 190, label: "Camera", sub: "student app" },
      { x: 178, y: 190, label: "Head pose", sub: "MediaPipe" },
      { x: 338, y: 190, label: "Attention", sub: "score", key: true },
      { x: 498, y: 190, label: "Dashboard", sub: "for teachers" },
    ],
    edges: [
      "M142 94H178", "M302 94H338", "M462 94H498",
      "M142 222H178", "M302 222H338", "M462 222H498",
    ],
    badges: [{ x: 160, y: 290, w: 320, text: "All AI runs on one local machine" }],
  },
  "expense-api": {
    nodes: [
      { x: 18, y: 56, label: "Client", sub: "HTTP + JSON" },
      { x: 258, y: 56, label: "FastAPI", sub: "route" },
      { x: 498, y: 56, label: "Pydantic", sub: "validation", key: true },
      { x: 498, y: 186, label: "Store", sub: "expenses" },
      { x: 258, y: 186, label: "Response", sub: "JSON, 201 / 200" },
    ],
    edges: ["M142 88H258", "M382 88H498", "M560 120V186", "M498 218H382", "M258 218H80V120"],
    badges: [
      { x: 84, y: 290, w: 228, text: "pytest, 100% coverage" },
      { x: 328, y: 290, w: 228, text: "OpenAPI docs at /docs" },
    ],
  },
};

export function ProjectDiagram({ name, label }: { name: keyof typeof DIAGRAMS; label: string }) {
  const diagram = DIAGRAMS[name];
  const marker = `arrow-${name}`;

  return (
    <svg className="diagram" viewBox="0 0 640 360" role="img" aria-label={label}>
      <defs>
        <marker id={marker} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="dg-head" />
        </marker>
      </defs>

      {diagram.lanes?.map((lane) => (
        <text key={lane.text} x={lane.x} y={lane.y} className="dg-lane">
          {lane.text}
        </text>
      ))}

      {diagram.edges.map((d) => (
        <g key={d}>
          <path d={d} className="dg-rail" />
          <path d={d} className="dg-flow" markerEnd={`url(#${marker})`} />
        </g>
      ))}

      {diagram.nodes.map((node) => (
        <g key={node.label} className={node.key ? "dg-node is-key" : "dg-node"}>
          <rect x={node.x} y={node.y} width={W} height={H} rx="12" />
          <text x={node.x + W / 2} y={node.y + 29} textAnchor="middle" className="dg-label">
            {node.label}
          </text>
          <text x={node.x + W / 2} y={node.y + 49} textAnchor="middle" className="dg-sub">
            {node.sub}
          </text>
        </g>
      ))}

      {diagram.badges.map((badge) => (
        <g key={badge.text} className="dg-badge">
          <rect x={badge.x} y={badge.y} width={badge.w} height="34" rx="17" />
          <circle cx={badge.x + 20} cy={badge.y + 17} r="4" />
          <text x={badge.x + 34} y={badge.y + 22}>
            {badge.text}
          </text>
        </g>
      ))}
    </svg>
  );
}
