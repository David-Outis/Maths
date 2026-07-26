/* ============================================================
   Drillhouse — mental math practice
   All question generation happens client-side, no backend.
   ============================================================ */

const TOPICS = {
  squares: {
    label: "Squares",
    eg: "7² = 49",
    ranges: { easy: [2, 12], medium: [2, 20], hard: [13, 30] },
    gen(range, usedKeys) {
      const n = pickUnique(range[0], range[1], usedKeys, "sq");
      return {
        key: "sq" + n,
        text: `${n}²`,
        sub: `= ${n} × ${n}`,
        answer: n * n,
        type: "number"
      };
    }
  },
  cubes: {
    label: "Cubes",
    eg: "4³ = 64",
    ranges: { easy: [2, 8], medium: [2, 13], hard: [9, 20] },
    gen(range, usedKeys) {
      const n = pickUnique(range[0], range[1], usedKeys, "cb");
      return {
        key: "cb" + n,
        text: `${n}³`,
        sub: `= ${n} × ${n} × ${n}`,
        answer: n * n * n,
        type: "number"
      };
    }
  },
  percentages: {
    label: "Percentages",
    eg: "25% of 80 = 20",
    ranges: { easy: 1, medium: 2, hard: 3 },
    gen(level, usedKeys) {
      const niceBases = [4, 5, 8, 10, 20, 25, 40, 50];
      let attempts = 0, pct, base, key;
      do {
        if (level === 1) {
          pct = pick([5, 10, 20, 25, 50, 75]);
          base = niceBases[Math.floor(Math.random() * niceBases.length)] * (1 + Math.floor(Math.random() * 4));
        } else if (level === 2) {
          pct = pick([5, 10, 15, 20, 25, 30, 40, 60, 75, 90]);
          base = 10 + Math.floor(Math.random() * 39) * 5;
        } else {
          pct = 1 + Math.floor(Math.random() * 99);
          base = 10 + Math.floor(Math.random() * 190);
        }
        key = "pc" + pct + "_" + base;
        attempts++;
      } while (usedKeys.has(key) && attempts < 60);
      usedKeys.add(key);
      const answer = Math.round((pct / 100) * base * 100) / 100;
      return {
        key,
        text: `${pct}% of ${base}`,
        sub: "",
        answer,
        type: "number"
      };
    }
  },
  primes: {
    label: "Primes",
    eg: "Is 37 prime? Yes",
    ranges: { easy: [2, 50], medium: [2, 300], hard: [100, 1000] },
    gen(range, usedKeys) {
      const n = pickUnique(range[0], range[1], usedKeys, "pr");
      return {
        key: "pr" + n,
        text: `Is ${n} a prime number?`,
        sub: "Type yes or no",
        answer: isPrime(n) ? "yes" : "no",
        type: "yesno"
      };
    }
  },
  simplify: {
    label: "Simplify",
    eg: "18/24 → 3/4",
    ranges: { easy: 1, medium: 2, hard: 3 },
    gen(level, usedKeys) {
      let attempts = 0, a, b, key;
      const cap = level === 1 ? 30 : level === 2 ? 60 : 120;
      do {
        b = 2 + Math.floor(Math.random() * cap);
        const mult = 2 + Math.floor(Math.random() * 6);
        a = b * (1 + Math.floor(Math.random() * mult)); // a/b, sometimes >1 but keep proper-ish
        if (Math.random() < 0.6) { // bias toward proper fractions
          a = Math.floor(Math.random() * (b - 1)) + 1;
          const common = 2 + Math.floor(Math.random() * 8);
          a *= common; b *= common;
        }
        key = "sf" + a + "_" + b;
        attempts++;
      } while ((usedKeys.has(key) || gcd(a, b) === 1) && attempts < 80);
      usedKeys.add(key);
      const g = gcd(a, b);
      const sa = a / g, sb = b / g;
      return {
        key,
        text: `${a}/${b}`,
        sub: "Reduce to lowest terms (e.g. 3/4)",
        answer: `${sa}/${sb}`,
        type: "fraction"
      };
    }
  },
  tables: {
    label: "Times Table",
    eg: "13 × 17 = 221",
    ranges: { easy: [1, 10], medium: [1, 15], hard: [1, 20] },
    gen(range, usedKeys) {
      let attempts = 0, a, b, key;
      do {
        a = range[0] + Math.floor(Math.random() * (range[1] - range[0] + 1));
        b = range[0] + Math.floor(Math.random() * (range[1] - range[0] + 1));
        key = "tb" + a + "_" + b;
        attempts++;
      } while (usedKeys.has(key) && attempts < 80);
      usedKeys.add(key);
      return {
        key,
        text: `${a} × ${b}`,
        sub: "",
        answer: a * b,
        type: "number"
      };
    }
  },
  speed: {
    label: "Speed Calc",
    eg: "17 × 6 − 9",
    ranges: { easy: 1, medium: 2, hard: 3 },
    gen(level, usedKeys) {
      let attempts = 0, expr, answer, key, display;
      do {
        const ops = level === 1 ? ["+", "-"] : level === 2 ? ["+", "-", "×"] : ["+", "-", "×", "÷"];
        const op = pick(ops);
        let a, b;
        const span = level === 1 ? 20 : level === 2 ? 50 : 100;
        if (op === "×") {
          a = 2 + Math.floor(Math.random() * (level === 3 ? 18 : 12));
          b = 2 + Math.floor(Math.random() * (level === 3 ? 18 : 12));
          answer = a * b;
        } else if (op === "÷") {
          b = 2 + Math.floor(Math.random() * 12);
          answer = 2 + Math.floor(Math.random() * 12);
          a = b * answer;
        } else {
          a = 1 + Math.floor(Math.random() * span);
          b = 1 + Math.floor(Math.random() * span);
          answer = op === "+" ? a + b : a - b;
        }
        display = `${a} ${op} ${b}`;
        key = "sp" + display;
        attempts++;
      } while (usedKeys.has(key) && attempts < 80);
      usedKeys.add(key);
      return {
        key,
        text: display,
        sub: "",
        answer,
        type: "number"
      };
    }
  }
};

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function pickUnique(min, max, usedKeys, prefix) {
  const span = max - min + 1;
  if (span <= 0) return min;
  let n, key, attempts = 0;
  do {
    n = min + Math.floor(Math.random() * span);
    key = prefix + n;
    attempts++;
  } while (usedKeys.has(key) && attempts < span * 3);
  usedKeys.add(key);
  return n;
}

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

function isPrime(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) if (n % i === 0) return false;
  return true;
}

/* ============================================================
   STATE
   ============================================================ */
let state = {
  selectedTopics: new Set(),
  count: 20,
  perQTime: 0,
  wholeTime: 0,
  difficulty: "medium",
  questions: [],
  idx: 0,
  score: 0,
  results: [],
  timerHandle: null,
  timeLeft: 0,
  wholeTimerHandle: null,
  wholeTimeLeft: 0,
  paused: false,
  startedAt: null
};

/* ============================================================
   SETUP UI
   ============================================================ */
const topicGrid = document.getElementById("topicGrid");
Object.entries(TOPICS).forEach(([key, t]) => {
  const chip = document.createElement("label");
  chip.className = "chip";
  chip.innerHTML = `
    <input type="checkbox" data-topic="${key}">
    <span class="tick"></span>
    <span class="chip-name">${t.label}</span>
    <span class="chip-eg">${t.eg}</span>
  `;
  chip.addEventListener("click", (e) => {
    e.preventDefault();
    const input = chip.querySelector("input");
    input.checked = !input.checked;
    chip.classList.toggle("checked", input.checked);
    if (input.checked) state.selectedTopics.add(key);
    else state.selectedTopics.delete(key);
    document.getElementById("hint").style.display = "none";
    updateRangeControlsVisibility();
  });
  topicGrid.appendChild(chip);
});

const RANGE_ROW_BY_TOPIC = {
  squares: "rangeSquares",
  cubes: "rangeCubes",
  tables: "rangeTables",
  primes: "rangePrimes"
};
function updateRangeControlsVisibility() {
  Object.entries(RANGE_ROW_BY_TOPIC).forEach(([topic, rowId]) => {
    document.getElementById(rowId).style.display = state.selectedTopics.has(topic) ? "block" : "none";
  });
}

function setupSegmented(id, stateKey, isNumber = true) {
  const seg = document.getElementById(id);
  seg.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      seg.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state[stateKey] = isNumber ? Number(btn.dataset.val) : btn.dataset.val;
    });
  });
}
setupSegmented("countSeg", "count");
setupSegmented("timeSeg", "perQTime");
setupSegmented("wholeTimeSeg", "wholeTime");
setupSegmented("diffSeg", "difficulty", false);

document.getElementById("startBtn").addEventListener("click", () => {
  if (state.selectedTopics.size === 0) {
    document.getElementById("hint").style.display = "block";
    return;
  }
  beginQuiz();
});

/* ============================================================
   TICKER (hero decoration)
   ============================================================ */
(function buildTicker() {
  const bits = [];
  for (let i = 0; i < 24; i++) {
    const n = 2 + Math.floor(Math.random() * 30);
    bits.push(`<span>${n}² = ${n * n}</span>`);
  }
  document.getElementById("tickerTrack").innerHTML = bits.join("");
})();

/* ============================================================
   QUIZ FLOW
   ============================================================ */
const setupView = document.getElementById("setupView");
const quizView = document.getElementById("quizView");
const resultsView = document.getElementById("resultsView");

function getRangeOverrides() {
  const clamp = (v, lo, hi, fallback) => {
    const n = Number(v);
    if (isNaN(n)) return fallback;
    return Math.min(hi, Math.max(lo, Math.round(n)));
  };
  const squaresMax = clamp(document.getElementById("rangeSquaresInput").value, 2, 50, 20);
  const cubesMax = clamp(document.getElementById("rangeCubesInput").value, 2, 30, 13);
  const tablesMax = clamp(document.getElementById("rangeTablesInput").value, 2, 25, 15);
  const primesMax = clamp(document.getElementById("rangePrimesInput").value, 10, 1000, 300);
  return {
    squares: [2, squaresMax],
    cubes: [2, cubesMax],
    tables: [1, tablesMax],
    primes: [2, primesMax]
  };
}

function buildQuestionSet() {
  const usedKeysByTopic = {};
  const topics = Array.from(state.selectedTopics);
  topics.forEach(t => usedKeysByTopic[t] = new Set());
  const overrides = getRangeOverrides();
  const qs = [];
  for (let i = 0; i < state.count; i++) {
    const chosenTopic = topics[Math.floor(Math.random() * topics.length)];
    const topicDef = TOPICS[chosenTopic];
    const rangeOrLevel = overrides[chosenTopic] || topicDef.ranges[state.difficulty];
    const q = topicDef.gen(rangeOrLevel, usedKeysByTopic[chosenTopic]);
    q.topic = chosenTopic;
    q.topicLabel = topicDef.label;
    qs.push(q);
  }
  return qs;
}

function beginQuiz() {
  state.questions = buildQuestionSet();
  state.idx = 0;
  state.score = 0;
  state.results = [];
  state.startedAt = Date.now();
  state.paused = false;
  setupView.style.display = "none";
  resultsView.style.display = "none";
  quizView.style.display = "block";
  document.getElementById("pauseOverlay").classList.remove("active");
  const tagEl = document.getElementById("quizTopicTag");
  tagEl.textContent = state.selectedTopics.size > 1
    ? "MIXED"
    : TOPICS[Array.from(state.selectedTopics)[0]].label.toUpperCase();

  const wholeDisplay = document.getElementById("wholeTimerDisplay");
  clearWholeTimer();
  if (state.wholeTime > 0) {
    state.wholeTimeLeft = state.wholeTime;
    wholeDisplay.style.display = "inline";
    updateWholeTimerDisplay();
    state.wholeTimerHandle = setInterval(() => {
      if (state.paused) return;
      state.wholeTimeLeft--;
      updateWholeTimerDisplay();
      if (state.wholeTimeLeft <= 0) {
        clearWholeTimer();
        finishTestNow();
      }
    }, 1000);
  } else {
    wholeDisplay.style.display = "none";
  }

  renderQuestion();
}

function updateWholeTimerDisplay() {
  const wholeDisplay = document.getElementById("wholeTimerDisplay");
  const m = Math.floor(state.wholeTimeLeft / 60);
  const s = state.wholeTimeLeft % 60;
  wholeDisplay.textContent = `Test time ${m}:${s.toString().padStart(2, "0")}`;
  wholeDisplay.classList.toggle("low", state.wholeTimeLeft <= 30);
}

function clearWholeTimer() {
  if (state.wholeTimerHandle) clearInterval(state.wholeTimerHandle);
  state.wholeTimerHandle = null;
}

function finishTestNow() {
  // mark any remaining questions as unattempted, then show results with what we have
  clearTimer();
  showResults();
}

function renderQuestion() {
  clearTimer();
  const q = state.questions[state.idx];
  document.getElementById("qNumLabel").textContent = `Q${state.idx + 1} / ${state.questions.length}`;
  document.getElementById("quizScoreLive").textContent = `Score ${state.score}/${state.idx}`;
  document.getElementById("progressFill").style.width = `${(state.idx / state.questions.length) * 100}%`;
  document.getElementById("questionText").textContent = q.text;
  document.getElementById("questionSub").textContent = q.sub || (state.selectedTopics.size > 1 ? q.topicLabel : "");
  const input = document.getElementById("answerInput");
  input.value = "";
  input.focus();
  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "feedback";

  const timerEl = document.getElementById("qTimer");
  if (state.perQTime > 0) {
    state.timeLeft = state.perQTime;
    timerEl.textContent = state.timeLeft + "s";
    timerEl.classList.remove("low");
    state.timerHandle = setInterval(() => {
      if (state.paused) return;
      state.timeLeft--;
      timerEl.textContent = state.timeLeft + "s";
      if (state.timeLeft <= 3) timerEl.classList.add("low");
      if (state.timeLeft <= 0) {
        clearTimer();
        submitAnswer(true);
      }
    }, 1000);
  } else {
    timerEl.textContent = "";
  }
}

function clearTimer() {
  if (state.timerHandle) clearInterval(state.timerHandle);
  state.timerHandle = null;
}

function checkAnswer(q, raw) {
  const userAns = raw.trim().toLowerCase();
  if (q.type === "yesno") {
    return userAns === q.answer;
  }
  if (q.type === "fraction") {
    const clean = userAns.replace(/\s/g, "");
    return clean === q.answer;
  }
  const num = parseFloat(userAns);
  if (isNaN(num)) return false;
  return Math.abs(num - q.answer) < 0.01;
}

function submitAnswer(timedOut = false) {
  clearTimer();
  const q = state.questions[state.idx];
  const input = document.getElementById("answerInput");
  const raw = timedOut ? "" : input.value;
  const correct = !timedOut && checkAnswer(q, raw);
  if (correct) state.score++;
  state.results.push({
    text: q.text, topicLabel: q.topicLabel, given: timedOut ? "(no answer)" : (raw || "(blank)"),
    correctAnswer: q.answer, correct
  });

  const feedback = document.getElementById("feedback");
  if (correct) {
    feedback.textContent = "Correct!";
    feedback.className = "feedback correct";
  } else {
    feedback.textContent = `${timedOut ? "Time's up." : "Not quite."} Answer: ${q.answer}`;
    feedback.className = "feedback wrong";
  }

  setTimeout(() => {
    state.idx++;
    if (state.idx >= state.questions.length) {
      showResults();
    } else {
      renderQuestion();
    }
  }, 650);
}

document.getElementById("submitBtn").addEventListener("click", () => submitAnswer(false));
document.getElementById("answerInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitAnswer(false);
});
document.getElementById("skipBtn").addEventListener("click", () => submitAnswer(false));
document.getElementById("quitBtn").addEventListener("click", () => {
  clearTimer();
  clearWholeTimer();
  if (state.idx > 0) showResults();
  else { quizView.style.display = "none"; setupView.style.display = "block"; }
});

document.getElementById("pauseBtn").addEventListener("click", () => pauseTest());
document.getElementById("resumeBtn").addEventListener("click", () => resumeTest());

function pauseTest() {
  if (state.paused) return;
  state.paused = true;
  document.getElementById("pauseOverlay").classList.add("active");
  const input = document.getElementById("answerInput");
  input.disabled = true;
  input.blur();
}

function resumeTest() {
  state.paused = false;
  document.getElementById("pauseOverlay").classList.remove("active");
  const input = document.getElementById("answerInput");
  input.disabled = false;
  input.focus();
}

function showResults() {
  clearTimer();
  clearWholeTimer();
  quizView.style.display = "none";
  resultsView.style.display = "block";
  document.getElementById("scoreBig").textContent = `${state.score}/${state.results.length}`;
  const secs = Math.round((Date.now() - state.startedAt) / 1000);
  document.getElementById("scoreTime").textContent = `Completed in ${secs}s · avg ${(secs / Math.max(state.results.length,1)).toFixed(1)}s per question`;

  const list = document.getElementById("reviewList");
  list.innerHTML = "";
  state.results.forEach(r => {
    const row = document.createElement("div");
    row.className = "review-item" + (r.correct ? "" : " wrong");
    row.innerHTML = `
      <span class="q">${r.text} <span style="color:var(--chalk-dim)">(${r.topicLabel})</span></span>
      <span class="a">You: ${r.given} · Ans: ${r.correctAnswer}</span>
      <span class="badge ${r.correct ? "ok" : "no"}">${r.correct ? "OK" : "MISS"}</span>
    `;
    list.appendChild(row);
  });
}

document.getElementById("retryBtn").addEventListener("click", () => {
  resultsView.style.display = "none";
  setupView.style.display = "block";
});
document.getElementById("sameSetupBtn").addEventListener("click", () => {
  beginQuiz();
});

/* ============================================================
   TABS: Practice vs Study
   ============================================================ */
const tabPractice = document.getElementById("tabPractice");
const tabStudy = document.getElementById("tabStudy");
const studyView = document.getElementById("studyView");

tabPractice.addEventListener("click", () => {
  tabPractice.classList.add("active");
  tabStudy.classList.remove("active");
  studyView.style.display = "none";
  setupView.style.display = "block";
  quizView.style.display = "none";
  resultsView.style.display = "none";
});
tabStudy.addEventListener("click", () => {
  tabStudy.classList.add("active");
  tabPractice.classList.remove("active");
  setupView.style.display = "none";
  quizView.style.display = "none";
  resultsView.style.display = "none";
  studyView.style.display = "block";
});

/* ============================================================
   STUDY VIEW CONTENT (built once)
   ============================================================ */
function buildSquaresRef() {
  const grid = document.getElementById("squaresGrid");
  let html = "";
  for (let n = 1; n <= 50; n++) {
    html += `<div class="ref-cell"><span class="n">${n}²</span><span class="v">${n * n}</span></div>`;
  }
  grid.innerHTML = html;
}

function buildCubesRef() {
  const grid = document.getElementById("cubesGrid");
  let html = "";
  for (let n = 1; n <= 30; n++) {
    html += `<div class="ref-cell"><span class="n">${n}³</span><span class="v">${n * n * n}</span></div>`;
  }
  grid.innerHTML = html;
}

function buildTimesTableRef() {
  const table = document.getElementById("timesTable");
  let html = "<thead><tr><th>×</th>";
  for (let c = 1; c <= 25; c++) html += `<th>${c}</th>`;
  html += "</tr></thead><tbody>";
  for (let r = 1; r <= 25; r++) {
    html += `<tr><th>${r}</th>`;
    for (let c = 1; c <= 25; c++) {
      html += `<td>${r * c}</td>`;
    }
    html += "</tr>";
  }
  html += "</tbody>";
  table.innerHTML = html;
}

function buildPercentRef() {
  const grid = document.getElementById("pctGrid");
  // [numerator, denominator, percent-as-shown]
  const data = [
    [1,3,"33.33"],[2,3,"66.66"],
    [1,4,"25"],[2,4,"50"],[3,4,"75"],
    [1,5,"20"],[2,5,"40"],[3,5,"60"],[4,5,"80"],
    [1,6,"16.66"],[2,6,"33.33"],[3,6,"50"],[4,6,"66.66"],[5,6,"83.33"],
    [1,7,"14.28"],[2,7,"28.56"],[3,7,"42.84"],[4,7,"57.14"],[5,7,"71.42"],[6,7,"85.71"],
    [1,8,"12.5"],[2,8,"25"],[3,8,"37.50"],[4,8,"50"],[5,8,"62.50"],[6,8,"75"],[7,8,"87.50"],
    [1,9,"11.11"],[2,9,"22.22"],[3,9,"33.33"],[4,9,"44.44"],[5,9,"55.55"],[6,9,"66.66"],[7,9,"77.77"],[8,9,"88.88"],
    [1,11,"9.09"],[2,11,"18.18"],[3,11,"27.27"],[4,11,"36.36"],[5,11,"45.45"],[6,11,"54.54"],[7,11,"63.63"],[8,11,"72.72"],[9,11,"81.81"],[10,11,"90.90"],
    [1,12,"8.33"],
    [1,13,"7.69"],
    [1,14,"7.14"],
    [1,15,"6.66"],
    [1,16,"6.25"],
    [1,20,"5"],
    [1,24,"4.16"],
    [1,40,"2.50"]
  ];
  let html = "";
  data.forEach(([n, d, p]) => {
    html += `<div class="ref-cell"><span class="n">${n}/${d}</span><span class="v">${p}%</span></div>`;
  });
  grid.innerHTML = html;
}

function buildPrimesRef() {
  const grid = document.getElementById("primesGrid");
  const limit = 1000;
  const sieve = new Array(limit + 1).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i <= limit; i++) {
    if (sieve[i]) for (let j = i * i; j <= limit; j += i) sieve[j] = false;
  }
  const primes = [];
  for (let i = 2; i <= limit; i++) if (sieve[i]) primes.push(i);
  document.getElementById("primeCount").textContent = `${primes.length} primes between 2 and ${limit}.`;
  grid.innerHTML = primes.map(p => `<div class="ref-cell prime-cell">${p}</div>`).join("");

  const thresholds = [10, 50, 100, 200, 300, 500, 700, 1000];
  const countsGrid = document.getElementById("primeCountsGrid");
  countsGrid.innerHTML = thresholds.map(t => {
    const c = primes.filter(p => p <= t).length;
    return `<div class="ref-cell"><span class="n">≤ ${t}</span><span class="v">${c}</span></div>`;
  }).join("");
}

buildSquaresRef();
buildCubesRef();
buildTimesTableRef();
buildPercentRef();
buildPrimesRef();
