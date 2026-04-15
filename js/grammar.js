// ===== GRAMMAR.JS =====
// Renders the grammar rule explorer section

function renderGrammarGrid() {
  const grid = document.getElementById("grammarGrid");
  if (!grid) return;

  const fullGrammars = [
    {
      id: 0,
      title: "Regular Grammar",
      type: "Type 3",
      rule: "A → aB  or  A → a",
      ruleDesc: "Non-terminal produces terminal + non-terminal (right-linear), OR just a terminal",
      constraint: "All productions are right-linear (or left-linear, but not both)",
      examples: [
        { lhs: "S", rhs: "aS", note: "→ loop on 'a'" },
        { lhs: "S", rhs: "bA", note: "→ transition to A" },
        { lhs: "A", rhs: "b", note: "→ terminal, stop" },
        { lhs: "S", rhs: "ε", note: "→ accept empty" },
      ],
      generates: "Language: a*b — strings of a's followed by b",
    },
    {
      id: 1,
      title: "Context-Free Grammar",
      type: "Type 2",
      rule: "A → α",
      ruleDesc: "Single non-terminal on left side; any string on right side",
      constraint: "LHS must be exactly ONE non-terminal symbol",
      examples: [
        { lhs: "S", rhs: "aSb", note: "→ wrap with a...b" },
        { lhs: "S", rhs: "ε",   note: "→ base case" },
        { lhs: "E", rhs: "E+E", note: "→ addition" },
        { lhs: "E", rhs: "(E)", note: "→ grouping" },
      ],
      generates: "Language: aⁿbⁿ and arithmetic expressions",
    },
    {
      id: 2,
      title: "Context-Sensitive Grammar",
      type: "Type 1",
      rule: "αAβ → αγβ",
      ruleDesc: "Non-terminal A can only be replaced in the context of surrounding α and β",
      constraint: "Left side |α| ≤ |β| (non-contracting); context α and β must match",
      examples: [
        { lhs: "aAb", rhs: "acb",  note: "→ A→c only when between a,b" },
        { lhs: "AB",  rhs: "BA",   note: "→ swap A and B" },
        { lhs: "bBc", rhs: "bcc",  note: "→ B→c in context b_c" },
        { lhs: "S",   rhs: "abc",  note: "→ start rule" },
      ],
      generates: "Language: aⁿbⁿcⁿ (cross-serial dependencies)",
    },
    {
      id: 3,
      title: "Unrestricted Grammar",
      type: "Type 0",
      rule: "α → β",
      ruleDesc: "Any string of terminals/non-terminals on either side. No restrictions.",
      constraint: "Only restriction: LHS must contain at least one non-terminal",
      examples: [
        { lhs: "AB", rhs: "BA",   note: "→ swap symbols" },
        { lhs: "aAb", rhs: "bBa", note: "→ context rewrite" },
        { lhs: "ABC", rhs: "ε",   note: "→ can erase (Turing-complete)" },
        { lhs: "S",   rhs: "SS",  note: "→ can grow unboundedly" },
      ],
      generates: "Any recursively enumerable language (Turing-complete)",
    },
  ];

  grid.innerHTML = fullGrammars.map(g => {
    const colorHex = LEVELS[g.id].colorHex;

    return `
      <div class="grammar-card" style="border-color: ${colorHex}33">
        <div class="grammar-card-header" style="border-bottom-color: ${colorHex}22; background: ${colorHex}08">
          <div>
            <div class="grammar-card-type" style="color: ${colorHex};">${g.type}</div>
            <div class="grammar-card-title">${g.title}</div>
          </div>
          <div style="font-size: 28px; opacity: 0.3; color: ${colorHex}; margin-left: auto;">⊢</div>
        </div>
        <div class="grammar-card-body">
          <div class="rule-form" style="border-left-color: ${colorHex}">
            <code style="color: ${colorHex}">${g.rule}</code>
            <div class="rule-desc">${g.ruleDesc}</div>
          </div>

          <div style="font-size: 11px; color: var(--text-dim); letter-spacing: 1px; margin-bottom: 10px; margin-top: 16px;">
            CONSTRAINT
          </div>
          <div style="font-size: 12px; color: var(--text-mid); padding: 8px 12px; background: var(--bg2); border-radius: 6px; margin-bottom: 16px;">
            ${g.constraint}
          </div>

          <div style="font-size: 11px; color: var(--text-dim); letter-spacing: 1px; margin-bottom: 10px;">
            EXAMPLE PRODUCTIONS
          </div>
          <div class="rule-examples">
            ${g.examples.map(ex => `
              <div class="rule-example">
                <span class="rule-lhs" style="color: ${colorHex}">${ex.lhs}</span>
                <span class="rule-arrow">→</span>
                <span class="rule-rhs">${ex.rhs}</span>
                <span style="color: var(--text-dim); font-size: 11px; margin-left: 4px;">${ex.note}</span>
              </div>
            `).join("")}
          </div>

          <div style="
            margin-top: 16px; padding: 10px 14px;
            background: ${colorHex}0d; border-radius: 6px;
            font-size: 12px; color: var(--text-mid);
            border-left: 2px solid ${colorHex}55;
          ">
            <span style="color: ${colorHex}; font-weight: 700; font-size: 11px;">GENERATES: </span>
            ${g.generates}
          </div>
        </div>
      </div>
    `;
  }).join("");
}
