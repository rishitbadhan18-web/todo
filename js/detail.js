// ===== DETAIL.JS =====
// Renders the detail view for each Chomsky level

function renderDetail(levelIndex) {
  const section = document.getElementById("detailSection");
  if (!section) return;

  const l = LEVELS[levelIndex];
  const ci = l.id;
  const colorHex = l.colorHex;

  // Icons per level
  const icons = ["◈", "⬡", "⬢", "∞"];
  const icon = icons[ci];

  // Big description card
  const descCard = `
    <div class="desc-card" style="border-color: ${colorHex}33">
      <div class="desc-card-top">
        <div>
          <div class="desc-badge bg-c${ci} c${ci}" style="border: 1px solid ${colorHex}44">
            ${l.type} &nbsp;/&nbsp; ${l.grammar}
          </div>
          <div class="desc-title" style="color: ${colorHex}; margin-top: 14px;">${l.name}</div>
          <div class="desc-subtitle">Recognized by: ${l.automaton}</div>
        </div>
        <div style="font-size: 56px; opacity: 0.4; color: ${colorHex}; font-family: var(--font-head);">${icon}</div>
      </div>
      <div class="desc-body">${l.description}</div>
    </div>
  `;

  // Three info cards
  const propertiesCard = `
    <div class="dcard">
      <div class="dcard-header">
        <div class="dcard-icon bg-c${ci}" style="color: ${colorHex}">⚙</div>
        <div class="dcard-title">Properties</div>
      </div>
      <div class="dcard-body">
        <ul style="padding-left: 16px; display: flex; flex-direction: column; gap: 8px;">
          ${l.properties.map(p => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  const examplesCard = `
    <div class="dcard">
      <div class="dcard-header">
        <div class="dcard-icon bg-c${ci}" style="color: ${colorHex}">◎</div>
        <div class="dcard-title">Example Languages</div>
      </div>
      <div class="dcard-body">
        <div class="tag-list">
          ${l.examples.map(e => `
            <span class="tag c${ci} border-c${ci}" title="${e.desc}">${e.label}</span>
          `).join("")}
        </div>
        <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 10px;">
          ${l.examples.map(e => `
            <div>
              <span class="c${ci}" style="font-family: var(--font-mono); font-size: 12px; font-weight: 700;">${e.label}</span>
              <span style="color: var(--text-dim); font-size: 12px;"> — ${e.desc}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;

  const grammarCard = `
    <div class="dcard">
      <div class="dcard-header">
        <div class="dcard-icon bg-c${ci}" style="color: ${colorHex}">⊢</div>
        <div class="dcard-title">Grammar Form</div>
      </div>
      <div class="dcard-body">
        <div style="margin-bottom: 14px;">
          <div style="font-size: 11px; color: var(--text-dim); letter-spacing: 1px; margin-bottom: 6px;">PRODUCTION RULE FORM</div>
          <div style="
            background: var(--bg2); border-radius: 8px; padding: 12px 16px;
            font-family: var(--font-mono); font-size: 13px; color: ${colorHex};
            border-left: 3px solid ${colorHex};
          ">${l.grammarRule}</div>
        </div>
        <div style="font-size: 11px; color: var(--text-dim); letter-spacing: 1px; margin-bottom: 8px;">SAMPLE RULES</div>
        ${l.grammarExamples.map(ge => `
          <div style="
            display: flex; gap: 8px; align-items: center;
            font-family: var(--font-mono); font-size: 12px; padding: 6px 0;
            border-bottom: 1px solid var(--border);
          ">
            <span class="c${ci}">${ge.lhs}</span>
            <span style="color: var(--text-dim)">→</span>
            <span style="color: var(--text-mid)">${ge.rhs}</span>
          </div>
        `).join("")}
        <div style="margin-top: 16px; padding: 10px 14px; background: rgba(255,77,109,0.07); border-radius: 8px; border-left: 3px solid var(--c3)">
          <div style="font-size: 10px; color: var(--c3); letter-spacing: 1px; margin-bottom: 4px;">LIMITATION</div>
          <div style="font-size: 12px; color: var(--text-dim);">${l.limitations}</div>
        </div>
      </div>
    </div>
  `;

  section.innerHTML = `
    ${descCard}
    <div class="detail-card">
      ${propertiesCard}
      ${examplesCard}
      ${grammarCard}
    </div>
  `;
}
