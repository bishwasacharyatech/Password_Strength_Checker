(function () {
  const passwordEl = document.getElementById("password");
  const toggleBtn = document.getElementById("toggleBtn");
  const barFill = document.getElementById("barFill");
  const badge = document.getElementById("badge");
  const scoreText = document.getElementById("scoreText");
  const checksEl = document.getElementById("checks");
  const tipsEl = document.getElementById("tips");
  const statLength = document.getElementById("statLength");
  const statEntropy = document.getElementById("statEntropy");
  const statVariety = document.getElementById("statVariety");
  const statCrack = document.getElementById("statCrack");
  const statPatterns = document.getElementById("statPatterns");

  const CHECKS = [
    { key: "length",   label: "≥ 8 characters",  test: (p) => p.length >= 8 },
    { key: "length12", label: "≥ 12 characters", test: (p) => p.length >= 12 },
    { key: "length16", label: "≥ 16 characters", test: (p) => p.length >= 16 },
    { key: "lower",    label: "Lowercase (a-z)", test: (p) => /[a-z]/.test(p) },
    { key: "upper",    label: "Uppercase (A-Z)", test: (p) => /[A-Z]/.test(p) },
    { key: "digit",    label: "Digits (0-9)",    test: (p) => /[0-9]/.test(p) },
    { key: "special",  label: "Special chars",   test: (p) => /[!@#$%^&*()\-_=+\[\]{};:,.<>?\/\\|`~"']/.test(p) },
    { key: "noRepeat", label: "No repeats",      test: (p) => !/(.)\1{2,}/.test(p) },
    { key: "noSeq",    label: "No sequences",    test: (p) => !hasSequence(p) },
    { key: "noCommon", label: "Not common",      test: (p) => !isCommon(p) },
  ];

  function hasSequence(p) {
    const seqs = ["abcdefghijklmnopqrstuvwxyz", "0123456789", "qwertyuiop", "asdfghjkl", "zxcvbnm"];
    const lower = p.toLowerCase();
    for (const s of seqs) {
      for (let i = 0; i <= s.length - 3; i++) {
        if (lower.includes(s.slice(i, i + 3))) return true;
      }
    }
    return false;
  }

  function isCommon(p) {
    const common = [
      "password", "123456", "qwerty", "admin", "letmein", "welcome",
      "monkey", "dragon", "abc123", "iloveyou", "master", "sunshine",
      "princess", "football", "shadow", "superman", "michael", "trustno1",
    ];
    return common.some((c) => p.toLowerCase().includes(c));
  }

  function calcEntropy(p) {
    if (!p.length) return 0;
    let pool = 0;
    if (/[a-z]/.test(p)) pool += 26;
    if (/[A-Z]/.test(p)) pool += 26;
    if (/[0-9]/.test(p)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(p)) pool += 32;
    return p.length * Math.log2(pool || 1);
  }

  function crackTime(entropy) {
    if (entropy <= 0) return "—";
    const guesses = Math.pow(2, entropy);
    const seconds = guesses / 1e10; // 10 billion guesses/sec (assumption)
    if (seconds < 1) return "< 1 second";
    if (seconds < 60) return Math.round(seconds) + " seconds";
    if (seconds < 3600) return Math.round(seconds / 60) + " minutes";
    if (seconds < 86400) return Math.round(seconds / 3600) + " hours";
    if (seconds < 2592000) return Math.round(seconds / 86400) + " days";
    if (seconds < 31536000) return Math.round(seconds / 2592000) + " months";
    const years = seconds / 31536000;
    if (years > 1e6) return "> 1 million years";
    return Math.round(years).toLocaleString() + " years";
  }

  function variety(p) {
    let v = 0;
    if (/[a-z]/.test(p)) v++;
    if (/[A-Z]/.test(p)) v++;
    if (/[0-9]/.test(p)) v++;
    if (/[^a-zA-Z0-9]/.test(p)) v++;
    return v;
  }

  function analyze(p) {
    if (!p) {
      return {
        score: 0,
        checks: CHECKS.map((c) => ({ ...c, pass: false })),
        entropy: 0,
        variety: 0,
        patterns: "None",
        tips: [],
      };
    }

    const results = CHECKS.map((c) => ({ ...c, pass: c.test(p) }));
    const entropy = calcEntropy(p);
    const v = variety(p);
    const seq = hasSequence(p);
    const rep = /(.)\1{2,}/.test(p);
    const common = isCommon(p);

    let score = 0;
    if (p.length >= 8) score += 10;
    if (p.length >= 12) score += 10;
    if (p.length >= 16) score += 5;
    if (/[a-z]/.test(p)) score += 10;
    if (/[A-Z]/.test(p)) score += 10;
    if (/[0-9]/.test(p)) score += 10;
    if (/[^a-zA-Z0-9]/.test(p)) score += 15;

    score += v * 3;
    score += Math.min(20, Math.floor(entropy / 4));

    if (rep) score -= 10;
    if (seq) score -= 10;
    if (common) score -= 25;
    if (p.length < 8) score -= 10;

    score = Math.max(0, Math.min(100, Math.round(score)));

    const patterns = [];
    if (rep) patterns.push("Repeated chars");
    if (seq) patterns.push("Sequence");
    if (common) patterns.push("Common word");
    if (/^[0-9]+$/.test(p)) patterns.push("Digits only");
    if (/^[a-zA-Z]+$/.test(p)) patterns.push("Letters only");

    const tips = [];
    if (!results[0].pass) tips.push("Use at least 8 characters.");
    if (!results[1].pass) tips.push("12+ characters is much stronger.");
    if (!results[2].pass) tips.push("16+ characters gives extra strength.");
    if (!results[3].pass) tips.push("Add lowercase letters.");
    if (!results[4].pass) tips.push("Add uppercase letters.");
    if (!results[5].pass) tips.push("Add numbers.");
    if (!results[6].pass) tips.push("Add special characters.");
    if (!results[7].pass) tips.push("Avoid repeating characters (aaa).");
    if (!results[8].pass) tips.push("Avoid sequences (abc, 123, qwe).");
    if (!results[9].pass) tips.push("Avoid common passwords/words.");

    return {
      score,
      checks: results,
      entropy,
      variety: v,
      patterns: patterns.length ? patterns.join(", ") : "None",
      tips,
    };
  }

  function render() {
    const p = passwordEl.value;
    const a = analyze(p);

    barFill.style.width = a.score + "%";

    let color, label, cls;
    if (a.score < 30) {
      color = "var(--weak)"; label = "Weak"; cls = "weak";
    } else if (a.score < 55) {
      color = "var(--medium)"; label = "Medium"; cls = "medium";
    } else if (a.score < 80) {
      color = "var(--strong)"; label = "Strong"; cls = "strong";
    } else {
      color = "var(--excellent)"; label = "Excellent"; cls = "excellent";
    }

    barFill.style.background = color;
    badge.textContent = label;
    badge.className = "badge " + cls;
    scoreText.textContent = "Score: " + a.score + " / 100";

    checksEl.innerHTML = "";
    a.checks.forEach((c) => {
      const div = document.createElement("div");
      div.className = "check-item " + (c.pass ? "pass" : "fail");
      div.innerHTML =
        '<span class="check-icon">' + (c.pass ? "✓" : "✕") + "</span>" +
        '<span class="label">' + c.label + "</span>";
      checksEl.appendChild(div);
    });

    statLength.textContent = p.length;
    statEntropy.textContent = Math.round(a.entropy) + " bits";
    statVariety.textContent = a.variety + " / 4";
    statCrack.textContent = crackTime(a.entropy);
    statPatterns.textContent = a.patterns;

    tipsEl.innerHTML = "";
    a.tips.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = "💡 " + t;
      tipsEl.appendChild(li);
    });
  }

  passwordEl.addEventListener("input", render);
  toggleBtn.addEventListener("click", () => {
    const isPw = passwordEl.type === "password";
    passwordEl.type = isPw ? "text" : "password";
    toggleBtn.textContent = isPw ? "🙈" : "👁";
  });

  render();
})();