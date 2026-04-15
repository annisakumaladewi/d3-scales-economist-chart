import "./App.css";
import { scaleLinear, scaleBand } from "d3";

export const data = [
  { count: 6, name: "Hantavirus" },
  { count: 7, name: "Tularemia" },
  { count: 7, name: "Dengue" },
  { count: 9, name: "Ebola" },
  { count: 11, name: "E. coli" },
  { count: 15, name: "Tuberculosis" },
  { count: 17, name: "Salmonella" },
  { count: 18, name: "Vaccinia" },
  { count: 54, name: "Brucella" },
];

const names = data.map((d) => d.name);

const margin = { top: 20, right: 40, bottom: 10, left: 0 };

const width = 800;
const height = 400;

const innerWidth = width - margin.left - margin.right;
const innerHeight = height - margin.top - margin.bottom;

const sortedData = data.sort((a, b) => b.count - a.count);
const sortedNames = sortedData.map((d) => d.name);

function App() {
  const xScale = scaleLinear().domain([0, 55]).range([0, innerWidth]);

  const yScale = scaleBand()
    .domain(sortedNames)
    .range([0, innerHeight])
    .padding(0.4);

  const gridLines = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map(
    (d, i) => (
      <g key={i}>
        <line
          x1={xScale(d)}
          x2={xScale(d)}
          y1={10}
          y2={innerHeight}
          stroke="#f2f2f2"
          strokeWidth={2}
        />

        <text x={xScale(d)} y={0} fontSize={12} fill="grey">
          {d}
        </text>
      </g>
    ),
  );

  const allBars = sortedData.map((d, i) => {
    return (
      <g key={i}>
        <line />
        <rect
          key={i}
          x={0}
          y={yScale(d.name)}
          width={xScale(d.count)}
          height={yScale.bandwidth()}
          fill="#076fa2"
        />
        <text
          x={d.count <= 7 ? xScale(d.count) + 5 : 5}
          y={yScale(d.name) + yScale.bandwidth() / 2}
          textAnchor="start"
          fontSize="14"
          dominantBaseline="middle"
          fill={d.count <= 7 ? "#076fa2" : "white"}
        >
          {d.name}
        </text>
        <line
          x1={xScale(0)}
          x2={xScale(0)}
          y1={10}
          y2={innerHeight}
          stroke="black"
          strokeWidth={2}
        />
      </g>
    );
  });

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "24px 32px",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div style={{ width: 40, height: 6, background: "#e5011b" }} />
        <div style={{ flex: 1, height: 1, background: "#e5011b" }} />
      </div>
      <h1
        style={{
          fontSize: 20,
          fontWeight: "bold",
          textAlign: "left",
          margin: "0 0 6px 0",
        }}
      >
        Escape artists
      </h1>
      <h2 style={{ fontSize: 16, textAlign: "left", margin: "0 0 16px 0" }}>
        Number of laboratory-acquired infections, 1970-2021
      </h2>
      <svg width={width} height={height} style={{ display: "block" }}>
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {gridLines}
          {allBars}
        </g>
      </svg>
      <p
        style={{
          fontSize: 12,
          color: "#888888",
          textAlign: "left",
          margin: "0",
        }}
      >
        Sources: Laboratory-Acquired Infection Database; American Biological
        Safety Association
      </p>
      <p
        style={{
          fontSize: 12,
          color: "#888888",
          textAlign: "left",
          margin: "0",
        }}
      >
        The Economist
      </p>
    </div>
  );
}

export default App;
