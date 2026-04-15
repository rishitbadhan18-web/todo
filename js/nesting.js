// ===== NESTING.JS =====
// Renders the animated concentric ellipses nesting diagram

function renderNestingDiagram() {
  const container = document.getElementById("nestingDiagram");
  if (!container) return;

  const colors = ["#ff4d6d", "#ffb800", "#00ff99", "#00e5ff"];
  const labels = ["Type 0\nRec. Enum.", "Type 1\nContext-Sensitive", "Type 2\nContext-Free", "Type 3\nRegular"];
  const rx = [190, 150, 108, 66];
  const ry = [130, 100, 72, 44];

  let svgEllipses = "";
  let svgLabels = "";

  for (let i = 0; i < 4; i++) {
    const delay = i * 0.12;
    const lines = labels[i].split("\n");

    svgEllipses += `
      <ellipse
        cx="200" cy="145"
        rx="${rx[i]}" ry="${ry[i]}"
        fill="none"
        stroke="${colors[i]}"
        stroke-width="${i === 3 ? 2.5 : 1.5}"
        stroke-dasharray="${i === 0 ? 'none' : (i === 1 ? '6 3' : (i === 2 ? '4 4' : 'none'))}"
        opacity="${0.55 + i * 0.15}"
        style="animation: nestIn 0.6s ${delay}s cubic-bezier(0.4,0,0.2,1) both"
      />
    `;

    // Label at edge of ellipse
    const lx = 200 - rx[i] + 10;
    const ly = 145 - ry[i] - 10;

    svgLabels += `
      <g style="animation: nestIn 0.5s ${delay + 0.15}s ease both">
        <text x="${lx}" y="${ly}" fill="${colors[i]}" font-size="9" font-family="Space Mono,monospace" font-weight="700">${lines[0]}</text>
        <text x="${lx}" y="${ly + 12}" fill="${colors[i]}" font-size="8" font-family="Space Mono,monospace" opacity="0.7">${lines[1]}</text>
      </g>
    `;
  }

  // Fill inner oval lightly
  let svgFills = "";
  for (let i = 0; i < 4; i++) {
    svgFills += `
      <ellipse
        cx="200" cy="145"
        rx="${rx[i]}" ry="${ry[i]}"
        fill="${colors[i]}"
        opacity="0.04"
      />
    `;
  }

  // Arrows showing containment
  const arrowStyle = `stroke="#6b7fa8" stroke-width="1" fill="none" marker-end="url(#arrowhead)" opacity="0.5"`;

  const svgArrows = `
    <defs>
      <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#6b7fa8" opacity="0.5"/>
      </marker>
      <style>
        @keyframes nestIn {
          from { opacity: 0; transform: scale(0.8); transform-origin: 200px 145px; }
          to   { opacity: 1; transform: scale(1); transform-origin: 200px 145px; }
        }
      </style>
    </defs>
  `;

  // Legend at bottom
  const legendItems = [
    { color: "#00e5ff", label: "Regular (innermost)" },
    { color: "#00ff99", label: "Context-Free" },
    { color: "#ffb800", label: "Context-Sensitive" },
    { color: "#ff4d6d", label: "Rec. Enumerable (outermost)" },
  ];

  let legendSvg = "";
  legendItems.forEach((item, i) => {
    legendSvg += `
      <g transform="translate(18, ${290 + i * 18})">
        <rect x="0" y="-8" width="12" height="12" rx="2" fill="${item.color}" opacity="0.8"/>
        <text x="18" y="2" fill="#9aaace" font-size="10" font-family="Space Mono,monospace">${item.label}</text>
      </g>
    `;
  });

  container.innerHTML = `
    <svg viewBox="0 0 400 370" xmlns="http://www.w3.org/2000/svg">
      ${svgArrows}
      ${svgFills}
      ${svgEllipses}
      ${svgLabels}
      <!-- Center label -->
      <text x="200" y="138" text-anchor="middle" fill="#00e5ff" font-size="10" font-family="Space Mono,monospace" font-weight="700" style="animation: nestIn 0.5s 0.6s ease both">⊂ Regular</text>
      <text x="200" y="152" text-anchor="middle" fill="#6b7fa8" font-size="9" font-family="Space Mono,monospace" style="animation: nestIn 0.5s 0.7s ease both">innermost class</text>
      <!-- Legend -->
      ${legendSvg}
    </svg>
  `;
}
