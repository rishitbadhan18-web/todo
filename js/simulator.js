// ===== SIMULATOR.JS =====
// Interactive string tester for each level's languages

let simState = {
  levelIndex: 0,
  langIndex: 0,
  inputStr: "",
};

function renderSimulator() {
  const card = document.getElementById("simulatorCard");
  if (!card) return;

  const levelOptions = LEVELS.map((l, i) =>
    `<option value="${i}" ${i === simState.levelIndex ? "selected" : ""}>${l.type}: ${l.shortName}</option>`
  ).join("");

  const currentLevel = LEVELS[simState.levelIndex];
  const langOptions = currentLevel.simulatorLangs.map((lang, i) =>
    `<option value="${i}" ${i === simState.langIndex ? "selected" : ""}>${lang.label}</option>`
  ).join("");

  card.innerHTML = `
    <div class="sim-controls">
      <div class="sim-group">
        <label class="sim-label">HIERARCHY LEVEL</label>
        <select class="sim-select" id="simLevel">${levelOptions}</select>
      </div>
      <div class="sim-group">
        <label class="sim-label">LANGUAGE</label>
        <select class="sim-select" id="simLang">${langOptions}</select>
      </div>
      <div class="sim-group">
        <label class="sim-label">INPUT STRING</label>
        <input
          class="sim-input"
          id="simInput"
          type="text"
          placeholder="e.g. aaabbb"
          value="${simState.inputStr}"
          autocomplete="off" autocorrect="off" spellcheck="false"
        />
      </div>
      <button class="sim-btn" id="simRun">▶ RUN</button>
    </div>

    <div class="sim-result result-idle" id="simResult">
      <div class="sim-result-icon">⊙</div>
      <div>
        <div class="sim-result-text">Enter a string and click RUN</div>
        <div class="sim-result-sub">The simulator will trace the automaton's execution</div>
      </div>
    </div>

    <div class="sim-steps" id="simSteps"></div>

    <div style="margin-top: 20px; padding: 14px 18px; background: var(--bg2); border-radius: 8px; border-left: 3px solid var(--border2);">
      <div style="font-size: 11px; color: var(--text-dim); letter-spacing: 1px; margin-bottom: 4px;">TRY THESE EXAMPLES</div>
      <div id="simExamples" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;"></div>
    </div>
  `;

  // Bind events
  document.getElementById("simLevel").addEventListener("change", (e) => {
    simState.levelIndex = parseInt(e.target.value);
    simState.langIndex = 0;
    simState.inputStr = "";
    renderSimulator();
  });

  document.getElementById("simLang").addEventListener("change", (e) => {
    simState.langIndex = parseInt(e.target.value);
    simState.inputStr = "";
    renderSimulator();
  });

  document.getElementById("simInput").addEventListener("input", (e) => {
    simState.inputStr = e.target.value;
  });

  document.getElementById("simRun").addEventListener("click", runSimulator);

  document.getElementById("simInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSimulator();
  });

  // Example buttons
  populateExamples();
}

function populateExamples() {
  const container = document.getElementById("simExamples");
  if (!container) return;

  const level = LEVELS[simState.levelIndex];
  const lang = level.simulatorLangs[simState.langIndex];

  // Generate example strings
  const examples = generateExamples(simState.levelIndex, simState.langIndex);

  examples.forEach(ex => {
    const btn = document.createElement("button");
    btn.textContent = `"${ex}"`;
    btn.style.cssText = `
      background: var(--panel); border: 1px solid var(--border2);
      color: var(--text-mid); font-family: var(--font-mono);
      font-size: 12px; padding: 6px 12px; border-radius: 6px;
      cursor: pointer; transition: all 0.2s;
    `;
    btn.addEventListener("mouseenter", () => btn.style.borderColor = LEVELS[simState.levelIndex].colorHex);
    btn.addEventListener("mouseleave", () => btn.style.borderColor = "var(--border2)");
    btn.addEventListener("click", () => {
      simState.inputStr = ex;
      document.getElementById("simInput").value = ex;
      runSimulator();
    });
    container.appendChild(btn);
  });
}

function generateExamples(levelIndex, langIndex) {
  const examples = {
    "0-0": ["", "aaa", "aabb", "b", "aaabbb", "ab"],
    "0-1": ["", "ab", "abab", "ababab", "a", "ba"],
    "1-0": ["ab", "aabb", "aaabbb", "aaaabbbb", "abc", "aab"],
    "1-1": ["()", "(())", "((()))", "()()", "(", ")("],
    "2-0": ["abc", "aabbcc", "aaabbbccc", "ab", "aabb", "abcc"],
    "2-1": ["abab", "abcabc", "aabb", "abba", "aa", "ababab"],
    "3-0": ["hello", "abc123", "", "TM:halt", "test"],
    "3-1": ["TM:abc", "TM:", "hello", "TM:turing", "program"],
  };

  const key = `${levelIndex}-${langIndex}`;
  return examples[key] || ["abc", "aaa", "bbb", "aaabbb"];
}

function runSimulator() {
  const inputEl = document.getElementById("simInput");
  const resultEl = document.getElementById("simResult");
  const stepsEl = document.getElementById("simSteps");

  if (!inputEl || !resultEl || !stepsEl) return;

  const str = inputEl.value;
  simState.inputStr = str;

  const level = LEVELS[simState.levelIndex];
  const lang = level.simulatorLangs[simState.langIndex];
  const colorHex = level.colorHex;

  const accepted = lang.test(str);
  const steps = lang.steps(str);

  // Result display
  resultEl.className = `sim-result ${accepted ? "result-accept" : "result-reject"}`;
  resultEl.style.borderColor = accepted ? "rgba(0,255,153,0.3)" : "rgba(255,77,109,0.3)";
  resultEl.style.background = accepted ? "rgba(0,255,153,0.05)" : "rgba(255,77,109,0.05)";

  resultEl.innerHTML = `
    <div class="sim-result-icon">${accepted ? "✓" : "✗"}</div>
    <div>
      <div class="sim-result-text">${accepted ? "STRING ACCEPTED" : "STRING REJECTED"}</div>
      <div class="sim-result-sub">
        "${str || "(empty string)"}" ${accepted ? "is" : "is NOT"} in the language: ${lang.label}
      </div>
    </div>
  `;

  // Steps display
  stepsEl.innerHTML = `
    <div style="font-size: 11px; color: var(--text-dim); letter-spacing: 1px; margin-bottom: 10px;">EXECUTION TRACE</div>
    ${steps.map((step, i) => `
      <div class="sim-step">
        <span class="step-num" style="color: ${colorHex}">S${i + 1}</span>
        <span>${step}</span>
      </div>
    `).join("")}
  `;
}
