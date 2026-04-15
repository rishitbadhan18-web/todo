// ===== DATA.JS =====
// All content data for the Chomsky Hierarchy

const LEVELS = [
  {
    id: 0,
    type: "Type 3",
    name: "Regular Languages",
    shortName: "Regular",
    colorVar: "--c0",
    colorHex: "#00e5ff",
    automaton: "Finite Automaton (DFA/NFA)",
    automatonShort: "DFA / NFA",
    grammar: "Regular Grammar",
    grammarRule: "A → aB  or  A → a",
    description:
      "Regular languages are the simplest class. They can be described by regular expressions and are recognized by finite automata. These languages have no memory — the machine can only track which state it is in, not any unbounded history.",
    properties: [
      "Closed under union, intersection, complement",
      "Pumping Lemma applies for strings longer than |Q|",
      "Equivalent to regular expressions",
      "Decidable membership, emptiness, finiteness",
    ],
    examples: [
      { label: "a*b*", desc: "Zero or more a's followed by zero or more b's" },
      { label: "(ab)*", desc: "Repeated pairs ab" },
      { label: "Email pattern", desc: "Simple pattern matching with regex" },
      { label: "Binary divisible by 3", desc: "Tracked with 3 states" },
    ],
    limitations: "Cannot count arbitrarily — cannot recognize aⁿbⁿ",
    grammarExamples: [
      { lhs: "S", rhs: "aS | bA | ε" },
      { lhs: "A", rhs: "bA | ε" },
    ],
    simulatorLangs: [
      {
        label: "a*b* (zero or more a's then b's)",
        test: (s) => /^a*b*$/.test(s),
        steps: (s) => [
          `Check: does '${s}' match pattern a*b*?`,
          `Scan from left — all characters must be 'a' first, then 'b'`,
          /^a*b*$/.test(s)
            ? "Pattern matched — string ACCEPTED"
            : "Pattern violated — string REJECTED",
        ],
      },
      {
        label: "(ab)* (repeated 'ab' pairs)",
        test: (s) => /^(ab)*$/.test(s),
        steps: (s) => [
          `Check: does '${s}' consist only of 'ab' pairs?`,
          `Length must be even, alternating a then b`,
          /^(ab)*$/.test(s)
            ? "Pattern matched — string ACCEPTED"
            : "Pattern violated — string REJECTED",
        ],
      },
    ],
  },

  {
    id: 1,
    type: "Type 2",
    name: "Context-Free Languages",
    shortName: "Context-Free",
    colorVar: "--c1",
    colorHex: "#00ff99",
    automaton: "Pushdown Automaton (PDA)",
    automatonShort: "PDA",
    grammar: "Context-Free Grammar (CFG)",
    grammarRule: "A → α  (A is single non-terminal, α is any string)",
    description:
      "Context-free languages can be recognized by pushdown automata — finite automata augmented with a stack. The stack provides unlimited, but last-in-first-out memory. CFGs are fundamental to programming language design and parsing.",
    properties: [
      "Closed under union and concatenation (NOT intersection/complement)",
      "CYK algorithm decides membership in O(n³)",
      "Pumping Lemma for CFLs for strings longer than n",
      "Parse trees and derivations are key tools",
    ],
    examples: [
      { label: "aⁿbⁿ", desc: "Equal counts of a's and b's (n ≥ 0)" },
      { label: "Balanced parens", desc: "((())()) — matched bracket pairs" },
      { label: "Arithmetic exprs", desc: "a + (b * c) — most PLs" },
      { label: "Palindromes", desc: "abcba — mirror strings" },
    ],
    limitations: "Cannot handle cross-serial dependencies like aⁿbⁿcⁿ",
    grammarExamples: [
      { lhs: "S", rhs: "aSb | ε" },
      { lhs: "S", rhs: "SS | (S) | ε" },
    ],
    simulatorLangs: [
      {
        label: "aⁿbⁿ (equal a's and b's)",
        test: (s) => {
          if (s === "") return true;
          const m = s.match(/^(a*)(b*)$/);
          if (!m) return false;
          return m[1].length === m[2].length && m[1].length > 0;
        },
        steps: (s) => {
          const m = s.match(/^(a*)(b*)$/);
          const aCount = m ? m[1].length : 0;
          const bCount = m ? m[2].length : 0;
          return [
            `String: '${s}'`,
            `Push each 'a' onto stack → stack has ${aCount} items`,
            `Pop one item for each 'b' → remaining: ${Math.abs(aCount - bCount)}`,
            aCount === bCount && m
              ? "Stack empty at end — ACCEPTED"
              : "Stack mismatch — REJECTED",
          ];
        },
      },
      {
        label: "Balanced parentheses",
        test: (s) => {
          let count = 0;
          for (const c of s) {
            if (c === "(") count++;
            else if (c === ")") count--;
            if (count < 0) return false;
          }
          return count === 0 && s.length > 0;
        },
        steps: (s) => {
          const steps = [`String: '${s}'`, "Scan using stack counter"];
          let count = 0;
          for (const c of s) {
            if (c === "(") { count++; steps.push(`'(' → push (stack depth: ${count})`); }
            else if (c === ")") { count--; steps.push(`')' → pop (stack depth: ${count})`); }
          }
          steps.push(count === 0 ? "Stack empty — ACCEPTED" : "Stack non-empty — REJECTED");
          return steps;
        },
      },
    ],
  },

  {
    id: 2,
    type: "Type 1",
    name: "Context-Sensitive Languages",
    shortName: "Context-Sensitive",
    colorVar: "--c2",
    colorHex: "#ffb800",
    automaton: "Linear Bounded Automaton (LBA)",
    automatonShort: "LBA",
    grammar: "Context-Sensitive Grammar (CSG)",
    grammarRule: "αAβ → αγβ  (non-terminal A in context α_β)",
    description:
      "Context-sensitive languages are recognized by linear-bounded automata — Turing machines restricted to tape space proportional to the input length. Productions are context-dependent: a non-terminal can only be replaced when surrounded by specific symbols.",
    properties: [
      "Closed under union, intersection, and complement",
      "Membership is PSPACE-complete in general",
      "Every non-contracting grammar generates a CSL",
      "Strictly contains all context-free languages",
    ],
    examples: [
      { label: "aⁿbⁿcⁿ", desc: "Equal counts of three symbols" },
      { label: "ww", desc: "A string repeated twice (copy language)" },
      { label: "aⁿ where n is prime", desc: "Prime-length unary strings" },
      { label: "Natural language", desc: "Most cross-serial dependencies" },
    ],
    limitations: "Membership can be computationally expensive (PSPACE)",
    grammarExamples: [
      { lhs: "AB", rhs: "BA  (context: swap adjacent symbols)" },
      { lhs: "aBC", rhs: "abc  (context: a before BC)" },
    ],
    simulatorLangs: [
      {
        label: "aⁿbⁿcⁿ (equal counts of a, b, c)",
        test: (s) => {
          const m = s.match(/^(a+)(b+)(c+)$/);
          if (!m) return false;
          return m[1].length === m[2].length && m[2].length === m[3].length;
        },
        steps: (s) => {
          const m = s.match(/^(a+)(b+)(c+)$/);
          const a = m ? m[1].length : 0;
          const b = m ? m[2].length : 0;
          const c = m ? m[3].length : 0;
          return [
            `String: '${s}'`,
            `Count a's: ${a}, b's: ${b}, c's: ${c}`,
            `Verify form a*b*c* with correct groups`,
            a === b && b === c && m
              ? `All counts equal (${a}) — ACCEPTED`
              : `Counts differ (${a},${b},${c}) — REJECTED`,
          ];
        },
      },
      {
        label: "ww (string repeated twice)",
        test: (s) => {
          if (s.length % 2 !== 0) return false;
          const half = s.length / 2;
          return s.slice(0, half) === s.slice(half);
        },
        steps: (s) => [
          `String: '${s}' (length ${s.length})`,
          `Must have even length — ${s.length % 2 === 0 ? "✓" : "✗"}`,
          s.length % 2 === 0
            ? `First half: '${s.slice(0, s.length / 2)}' | Second half: '${s.slice(s.length / 2)}'`
            : "Odd length — REJECTED immediately",
          s.length % 2 === 0 && s.slice(0, s.length / 2) === s.slice(s.length / 2)
            ? "Halves match — ACCEPTED"
            : "Halves differ — REJECTED",
        ],
      },
    ],
  },

  {
    id: 3,
    type: "Type 0",
    name: "Recursively Enumerable Languages",
    shortName: "Rec. Enumerable",
    colorVar: "--c3",
    colorHex: "#ff4d6d",
    automaton: "Turing Machine (TM)",
    automatonShort: "Turing Machine",
    grammar: "Unrestricted Grammar",
    grammarRule: "α → β  (α, β are any strings of terminals/non-terminals)",
    description:
      "Recursively enumerable languages are recognized by Turing machines — the most powerful computational model. If a string is in the language, the TM will eventually accept. However, for strings NOT in the language, the TM may run forever. There is no guarantee of halting.",
    properties: [
      "Closed under union and concatenation (NOT complement)",
      "Membership is semi-decidable (may not halt)",
      "Equivalent to what any computer program can compute",
      "The Halting Problem is RE but not decidable",
    ],
    examples: [
      { label: "Halting Problem", desc: "Does TM M halt on input w?" },
      { label: "Post Correspondence", desc: "Classic undecidable problem" },
      { label: "Any RE language", desc: "All languages TMs can accept" },
      { label: "TM accepts empty input", desc: "Semi-decidable membership" },
    ],
    limitations: "Undecidable — no algorithm always halts with yes/no",
    grammarExamples: [
      { lhs: "AB", rhs: "BA" },
      { lhs: "aAb", rhs: "bBa" },
    ],
    simulatorLangs: [
      {
        label: "Any string (TM accepts all — simulated)",
        test: () => true,
        steps: (s) => [
          `String: '${s}'`,
          "Turing Machine begins scanning from left",
          "Unrestricted grammar can rewrite any portion",
          "TM halts in accepting state — ACCEPTED",
          "(Note: In general RE languages, TM may not halt for rejection)",
        ],
      },
      {
        label: "Strings encoding valid TM descriptions",
        test: (s) => s.startsWith("TM:") && s.length > 3,
        steps: (s) => [
          `String: '${s}'`,
          "Check prefix 'TM:' — " + (s.startsWith("TM:") ? "found ✓" : "missing ✗"),
          s.startsWith("TM:") && s.length > 3
            ? "Valid TM encoding detected — ACCEPTED"
            : "Not a valid TM encoding — REJECTED",
          "(Real recognition requires full Turing Machine simulation)",
        ],
      },
    ],
  },
];

const TABLE_ROWS = [
  { label: "Chomsky Type",   key: "type" },
  { label: "Name",           key: "name" },
  { label: "Grammar Rules",  key: "grammarRule" },
  { label: "Automaton",      key: "automaton" },
  { label: "Example Language", key: (l) => l.examples[0].label + " — " + l.examples[0].desc },
  { label: "Limitations",    key: "limitations" },
];
