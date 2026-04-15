// ===== TABLE.JS =====
// Renders the side-by-side comparison table

function renderTable() {
  const table = document.getElementById("comparisonTable");
  if (!table) return;

  const headers = ["Property", ...LEVELS.map(l => l.shortName)];

  let thead = "<thead><tr>";
  headers.forEach((h, i) => {
    if (i === 0) {
      thead += `<th style="width: 160px; color: var(--text-dim);">${h}</th>`;
    } else {
      const l = LEVELS[i - 1];
      thead += `<th class="c${l.id}">${h}</th>`;
    }
  });
  thead += "</tr></thead>";

  const rows = [
    {
      label: "Chomsky Type",
      vals: LEVELS.map(l => `<span class="badge-sm c${l.id} border-c${l.id}">${l.type}</span>`),
    },
    {
      label: "Grammar",
      vals: LEVELS.map(l => l.grammar),
    },
    {
      label: "Automaton",
      vals: LEVELS.map(l => l.automatonShort),
    },
    {
      label: "Rule Form",
      vals: LEVELS.map(l => `<span style="font-family: var(--font-mono); font-size: 11px; color: var(--text);">${l.grammarRule}</span>`),
    },
    {
      label: "Classic Example",
      vals: LEVELS.map(l => `<span style="font-family: var(--font-mono); font-size: 12px; color: var(--text);">${l.examples[0].label}</span><br/><span style="font-size:11px; color: var(--text-dim)">${l.examples[0].desc}</span>`),
    },
    {
      label: "Closed Under Complement?",
      vals: [
        tick(true),
        tick(false),
        tick(true),
        tick(false),
      ],
    },
    {
      label: "Membership Decidable?",
      vals: [
        tick(true),
        tick(true),
        tick(true),
        tick(false, "semi-decidable"),
      ],
    },
    {
      label: "Limitation",
      vals: LEVELS.map(l => `<span style="font-size: 12px;">${l.limitations}</span>`),
    },
  ];

  function tick(yes, note = "") {
    if (yes) {
      return `<span style="color: var(--c1); font-weight: 700;">✓ Yes${note ? ` <span style="font-weight:400;color:var(--text-dim)">(${note})</span>` : ""}</span>`;
    } else {
      return `<span style="color: var(--c3); font-weight: 700;">✗ No${note ? ` <span style="font-weight:400;color:var(--text-dim)">(${note})</span>` : ""}</span>`;
    }
  }

  let tbody = "<tbody>";
  rows.forEach(row => {
    tbody += "<tr>";
    tbody += `<td style="color: var(--text-mid); font-size: 12px; letter-spacing: 0.5px; font-weight: 700;">${row.label}</td>`;
    row.vals.forEach(v => {
      tbody += `<td>${v}</td>`;
    });
    tbody += "</tr>";
  });
  tbody += "</tbody>";

  table.innerHTML = thead + tbody;
}
