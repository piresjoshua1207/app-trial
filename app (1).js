const ENTRIES_KEY = "iaib_studysprint_entries_v2";
const GOAL_KEY = "iaib_studysprint_goal_v2";
const EXAM_KEY = "iaib_studysprint_exam_v2";
const SCHEDULE_KEY = "iaib_studysprint_schedule_v2";
const CARDS_KEY = "iaib_studysprint_cards_v2";
const PROOF_KEY = "iaib_studysprint_proof_v2";

const SUBJECTS = ["Maths", "Science", "English", "History", "Geography"];
const MILESTONES = [3, 7, 14, 30];

let chartRef = null;
let timerInterval = null;
let elapsedSeconds = 0;
let currentCardIndex = 0;

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {}
}

function daysAgoIso(offsetDays) {
  const dt = new Date();
  dt.setDate(dt.getDate() + offsetDays);
  return dt.toISOString().split("T")[0];
}

function daysBetween(olderIso, newerIso) {
  const a = new Date(olderIso + "T00:00:00");
  const b = new Date(newerIso + "T00:00:00");
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

function isValidCalendarDate(isoStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return false;
  const [y, m, d] = isoStr.split("-").map(Number);
  if (y < 2020 || y > 2100) return false;
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function createSampleEntries() {
  return [
    { id: "s1", date: daysAgoIso(0), subject: "Maths", topic: "Algebra — Quadratic equations", minutes: 45, confidence: 3 },
    { id: "s2", date: daysAgoIso(-1), subject: "English", topic: "Reading comprehension practice", minutes: 40, confidence: 4 },
    { id: "s3", date: daysAgoIso(-2), subject: "History", topic: "Modern world timelines", minutes: 50, confidence: 2 },
    { id: "s4", date: daysAgoIso(-4), subject: "Science", topic: "Chemical reactions & equations", minutes: 60, confidence: 3 }
  ];
}

function createSampleSchedule() {
  return [
    { id: "sch1", day: "Monday", subject: "Science", topic: "Physics Numericals & Diagrams", minutes: 45 },
    { id: "sch2", day: "Wednesday", subject: "Maths", topic: "Geometry & Trigonometry Drills", minutes: 60 },
    { id: "sch3", day: "Saturday", subject: "History", topic: "Chapter Summaries & Map Work", minutes: 40 }
  ];
}

function createSampleCards() {
  return [
    { id: "fc1", subject: "Science", question: "What is the SI unit of electric current?", answer: "Ampere (A)" },
    { id: "fc2", subject: "Maths", question: "What is the quadratic formula for ax^2 + bx + c = 0?", answer: "x = (-b ± √(b^2 - 4ac)) / 2a" },
    { id: "fc3", subject: "History", question: "In which year did the Quit India Movement begin?", answer: "1942" },
    { id: "fc4", subject: "Geography", question: "Which soil type is ideal for growing cotton in India?", answer: "Black soil (Regur soil)" }
  ];
}

function getEntries() {
  const raw = localStorage.getItem(ENTRIES_KEY);
  if (!raw) {
    const defaults = createSampleEntries();
    setEntries(defaults);
    return defaults;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function setEntries(list) { localStorage.setItem(ENTRIES_KEY, JSON.stringify(list)); }

function getSchedule() {
  const raw = localStorage.getItem(SCHEDULE_KEY);
  if (!raw) {
    const defaults = createSampleSchedule();
    setSchedule(defaults);
    return defaults;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function setSchedule(list) { localStorage.setItem(SCHEDULE_KEY, JSON.stringify(list)); }

function getCards() {
  const raw = localStorage.getItem(CARDS_KEY);
  if (!raw) {
    const defaults = createSampleCards();
    setCards(defaults);
    return defaults;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function setCards(list) { localStorage.setItem(CARDS_KEY, JSON.stringify(list)); }

function getProofMap() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PROOF_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
function setProofMap(map) { localStorage.setItem(PROOF_KEY, JSON.stringify(map)); }

function isInLast7Days(isoDate) {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const start = new Date();
  start.setDate(start.getDate() - 6);
  start.setHours(0, 0, 0, 0);
  const target = new Date(isoDate + "T12:00:00");
  return target >= start && target <= end;
}

function escapeText(val) {
  return String(val).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

// Pill selection helpers
function selectSubjectPill(subj) {
  document.getElementById("entrySubject").value = subj;
  document.querySelectorAll("#subjectPills .choice-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.subject === subj);
  });
}
function selectConfidencePill(conf) {
  document.getElementById("entryConfidence").value = String(conf);
  document.querySelectorAll("#confidencePills .conf-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.conf) === Number(conf));
  });
}
function syncDurationChips(mins) {
  document.querySelectorAll("#durationChips .time-chip").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.mins) === Number(mins));
  });
}

// F1: Strict Validation (including year limit 2020-2100)
function checkInputs(date, subject, topic, minutes, confidence) {
  if (!date || !isValidCalendarDate(date)) return "Please enter a valid date with a year between 2020 and 2100.";
  if (date > daysAgoIso(0)) return "Date cannot be in the future.";
  if (!SUBJECTS.includes(subject)) return "Please choose a valid subject.";
  if (!topic || topic.trim().length < 2) return "Topic is required (at least 2 characters).";
  if (!Number.isFinite(minutes) || minutes < 1 || minutes > 600) {
    return "Minutes studied must be a positive number between 1 and 600.";
  }
  if (!Number.isFinite(confidence) || confidence < 1 || confidence > 5) {
    return "Confidence rating must be between 1 and 5.";
  }
  return "";
}

// Duolingo-Inspired Streak Flame, Milestones, XP & Daily Quests
function drawGamification(allEntries) {
  const todayIso = daysAgoIso(0);
  const uniqueDates = new Set(allEntries.map(e => e.date));
  const ignitedToday = uniqueDates.has(todayIso);

  let streak = 0;
  for (let offset = 0; offset >= -365; offset--) {
    const dayIso = daysAgoIso(offset);
    if (uniqueDates.has(dayIso)) {
      streak++;
    } else if (offset === 0) {
      continue;
    } else {
      break;
    }
  }

  const nextGoal = MILESTONES.find(m => streak < m) || 30;
  const pctToMilestone = Math.min(100, Math.round((streak / nextGoal) * 100));

  const streakPill = document.getElementById("streakPill");
  const heroFlame = document.getElementById("heroFlame");
  streakPill.classList.toggle("ignited", ignitedToday && streak > 0);
  heroFlame.classList.toggle("ignited", ignitedToday && streak > 0);

  document.getElementById("streakCountText").textContent = `${streak}d Streak`;
  document.getElementById("streakMilestoneTag").textContent = `Goal: ${nextGoal}d`;
  document.getElementById("heroStreakTitle").textContent = `${streak}-Day Study Streak`;

  if (ignitedToday && streak > 0) {
    document.getElementById("flameStatusTag").textContent = "Flame Ignited!";
    document.getElementById("heroStreakSub").textContent =
      nextGoal - streak > 0
        ? `${nextGoal - streak} more day(s) to reach your ${nextGoal}-day streak milestone!`
        : "30-Day Legend milestone unlocked!";
  } else {
    document.getElementById("flameStatusTag").textContent = "Log today to ignite!";
    document.getElementById("heroStreakSub").textContent =
      "Log a study session today to ignite your flame and protect your streak!";
  }

  document.getElementById("streakBarFill").style.width = `${pctToMilestone}%`;
  document.querySelectorAll("#milestoneChips .m-chip").forEach(chip => {
    const targetDays = Number(chip.dataset.days);
    chip.classList.toggle("reached", streak >= targetDays);
  });

  // XP & Rank
  const totalMinsAllTime = allEntries.reduce((sum, e) => sum + Number(e.minutes), 0);
  const proofMap = getProofMap();
  const totalPassedCards = Object.values(proofMap).reduce((sum, v) => sum + Number(v || 0), 0);
  const totalXp = totalMinsAllTime * 2 + totalPassedCards * 25;

  let rank = "Beginner";
  if (totalXp >= 1500) rank = "Exam Legend";
  else if (totalXp >= 750) rank = "Scholar";
  else if (totalXp >= 300) rank = "Consistent";

  document.getElementById("rankLabel").textContent = rank;
  document.getElementById("xpTotalText").textContent = `${totalXp} XP`;
  document.getElementById("quizScoreBadge").textContent = `Verified Correct: ${totalPassedCards}`;

  // 3 Daily Quests
  const todayMins = allEntries
    .filter(e => e.date === todayIso)
    .reduce((sum, e) => sum + Number(e.minutes), 0);
  const studiedScienceRecently = allEntries.some(
    e => e.subject === "Science" && daysBetween(e.date, todayIso) < 3
  );

  const quests = [
    { done: todayMins >= 30, label: `Log 30+ mins today (${todayMins}/30m)` },
    { done: totalPassedCards >= 1, label: "Pass at least 1 flashcard self-test" },
    { done: studiedScienceRecently, label: "Keep Science revised (< 3 day gap)" }
  ];

  document.getElementById("dailyQuestsBox").innerHTML = quests
    .map(q => `
      <div class="quest-item ${q.done ? "done" : ""}">
        <span class="quest-check">${q.done ? "✓" : "•"}</span>
        <span>${escapeText(q.label)}</span>
      </div>
    `)
    .join("");
}

// F6: Smart Alerts & Study Coach
function drawAlertsAndCoach(allEntries, weekEntries, weekHours, goalHours, weakestSubject) {
  const box = document.getElementById("alertsBox");
  const coachBox = document.getElementById("coachBox");
  const todayIso = daysAgoIso(0);
  const messages = [];

  const shortfall = +(goalHours - weekHours).toFixed(1);
  if (shortfall > 0) {
    messages.push({
      kind: "info",
      text: `You’re ${shortfall} hours short of this week’s target (${goalHours}h goal over last 7 days).`
    });
  } else {
    messages.push({
      kind: "good",
      text: `Weekly target reached! You’ve studied ${weekHours.toFixed(1)}h against your ${goalHours}h goal.`
    });
  }

  const neglected = [];
  SUBJECTS.forEach(subj => {
    const subjLogs = allEntries
      .filter(e => e.subject === subj)
      .sort((a, b) => b.date.localeCompare(a.date));

    if (subjLogs.length === 0) {
      neglected.push({ subj, days: null });
    } else {
      const gap = daysBetween(subjLogs[0].date, todayIso);
      if (gap >= 3) neglected.push({ subj, days: gap });
    }
  });

  if (neglected.length > 0) {
    const item = neglected[0];
    messages.push({
      kind: "warn",
      text: item.days !== null
        ? `You haven’t studied ${item.subj} for ${item.days} days. Time to revise it!`
        : `You haven’t logged any ${item.subj} sessions yet. Time to revise it!`
    });
  } else {
    messages.push({ kind: "good", text: "Every subject has been revised within the last 3 days." });
  }

  if (allEntries.length === 0) {
    messages.push({ kind: "warn", text: "No study sessions logged yet. Add a session to ignite your streak!" });
  } else {
    const newest = [...allEntries].sort((a, b) => b.date.localeCompare(a.date))[0];
    const latestGap = daysBetween(newest.date, todayIso);
    messages.push(
      latestGap === 0
        ? { kind: "good", text: "Latest session logged today — your streak flame is active." }
        : { kind: "warn", text: `${latestGap} day(s) since your last session (${newest.date}).` }
    );
  }

  box.innerHTML = messages
    .map(m => `<div class="alert alert-${m.kind}">${escapeText(m.text)}</div>`)
    .join("");

  if (weekEntries.length === 0) {
    coachBox.innerHTML = `<strong>Study Coach:</strong> Log a 30–45 minute focus session and verify your recall with a flashcard to boost your Subject Readiness %.`;
  } else if (neglected.length > 0) {
    coachBox.innerHTML = `<strong>Study Coach:</strong> Revise <strong>${escapeText(neglected[0].subj)}</strong> next to clear your 3+ day gap, then pass a flashcard in ${escapeText(neglected[0].subj)} for +40% proof readiness.`;
  } else if (weakestSubject) {
    coachBox.innerHTML = `<strong>Study Coach:</strong> Your lowest confidence is in <strong>${escapeText(weakestSubject)}</strong>. Test yourself with flashcards to raise both confidence and readiness %.`;
  } else {
    coachBox.innerHTML = `<strong>Study Coach:</strong> Strong momentum across all subjects—keep pushing toward your next streak milestone!`;
  }
}

// Subject Readiness % (Study Sessions up to 60% + Flashcard Self-Test Proof up to 40%)
function drawSubjectReadiness(allEntries) {
  const proofMap = getProofMap();
  const grid = document.getElementById("readinessGrid");

  grid.innerHTML = SUBJECTS.map(subj => {
    const subjLogs = allEntries.filter(e => e.subject === subj);
    const totalMins = subjLogs.reduce((sum, e) => sum + Number(e.minutes), 0);
    const avgConf = subjLogs.length
      ? subjLogs.reduce((sum, e) => sum + Number(e.confidence), 0) / subjLogs.length
      : 0;

    const timeScore = Math.min(40, Math.round((totalMins / 180) * 40));
    const confScore = subjLogs.length ? Math.round((avgConf / 5) * 20) : 0;
    const studyPct = Math.min(60, timeScore + confScore);

    const passes = Number(proofMap[subj] || 0);
    const proofPct = Math.min(40, passes * 10);

    const totalPct = Math.min(100, studyPct + proofPct);

    return `
      <div class="ready-card">
        <div class="ready-top">
          <strong>${escapeText(subj)}</strong>
          <span class="ready-pct">${totalPct}%</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill" style="width:${totalPct}%"></div>
        </div>
        <div class="ready-sub">Study: ${studyPct}%/60% &bull; Test Proof: ${proofPct}%/40%</div>
      </div>
    `;
  }).join("");
}

// F5: Dashboard & Chart
function drawDashboard(allEntries) {
  drawGamification(allEntries);
  drawSubjectReadiness(allEntries);

  const goalHours = parseFloat(localStorage.getItem(GOAL_KEY)) || 10;
  document.getElementById("goalHoursInput").value = goalHours;

  const weekEntries = allEntries.filter(e => isInLast7Days(e.date));
  const totalMins = weekEntries.reduce((sum, e) => sum + Number(e.minutes), 0);
  const totalHrs = totalMins / 60;

  document.getElementById("statHours").textContent = `${totalHrs.toFixed(1)}h`;
  document.getElementById("statCount").textContent = String(weekEntries.length);

  let weakestName = null;
  if (weekEntries.length > 0) {
    const grouped = {};
    weekEntries.forEach(e => {
      if (!grouped[e.subject]) grouped[e.subject] = { sum: 0, n: 0 };
      grouped[e.subject].sum += Number(e.confidence);
      grouped[e.subject].n += 1;
    });
    let weakestDisplay = "—";
    let minAvg = Infinity;
    for (const [subj, info] of Object.entries(grouped)) {
      const avg = info.sum / info.n;
      if (avg < minAvg) {
        minAvg = avg;
        weakestName = subj;
        weakestDisplay = `${subj} (${avg.toFixed(1)}/5)`;
      }
    }
    document.getElementById("statWeakest").textContent = weakestDisplay;
  } else {
    document.getElementById("statWeakest").textContent = "—";
  }

  const pct = Math.min(100, Math.round((totalHrs / goalHours) * 100));
  document.getElementById("goalPercentLabel").textContent = `${pct}% (${totalHrs.toFixed(1)}h / ${goalHours}h)`;
  document.getElementById("goalBarFill").style.width = `${pct}%`;

  const hoursData = SUBJECTS.map(subj => {
    const mins = weekEntries
      .filter(e => e.subject === subj)
      .reduce((acc, cur) => acc + Number(cur.minutes), 0);
    return +(mins / 60).toFixed(2);
  });

  const ctx = document.getElementById("hoursChart").getContext("2d");
  if (chartRef) chartRef.destroy();
  chartRef = new Chart(ctx, {
    type: "bar",
    data: {
      labels: SUBJECTS,
      datasets: [{
        label: "Study Hours (Last 7 Days)",
        data: hoursData,
        backgroundColor: "#3b82f6",
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: "#cbd5e1" } } },
      scales: {
        x: { ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } },
        y: { beginAtZero: true, ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } }
      }
    }
  });

  drawAlertsAndCoach(allEntries, weekEntries, totalHrs, goalHours, weakestName);
}

// Custom Flashcard Self-Test Rendering
function getFilteredDeck() {
  const filterSubj = document.getElementById("quizFilterSubject").value;
  const cards = getCards();
  return filterSubj === "ALL" ? cards : cards.filter(c => c.subject === filterSubj);
}

function drawFlashcardDeck() {
  const deck = getFilteredDeck();
  const counter = document.getElementById("deckCounter");
  const subjTag = document.getElementById("cardSubjectTag");
  const qText = document.getElementById("cardQuestionText");
  const ansReveal = document.getElementById("cardAnswerReveal");
  const ansText = document.getElementById("cardAnswerText");
  const guessInput = document.getElementById("userQuizGuess");
  const feedback = document.getElementById("quizFeedbackBanner");

  ansReveal.classList.add("hidden");
  feedback.classList.add("hidden");
  document.getElementById("markRightBtn").classList.add("hidden");
  document.getElementById("markWrongBtn").classList.add("hidden");
  guessInput.value = "";

  if (deck.length === 0) {
    counter.textContent = "0 cards";
    subjTag.textContent = "Empty";
    qText.textContent = "No flashcards in this subject yet. Create one on the left!";
    ansText.textContent = "";
    return;
  }

  if (currentCardIndex >= deck.length) currentCardIndex = 0;
  const card = deck[currentCardIndex];

  counter.textContent = `Card ${currentCardIndex + 1} of ${deck.length}`;
  subjTag.textContent = card.subject;
  qText.textContent = card.question;
  ansText.textContent = card.answer;
}

// Exam Timetable Rendering
function drawSchedule() {
  const list = getSchedule();
  const container = document.getElementById("scheduleList");
  if (list.length === 0) {
    container.innerHTML = `<p class="feed-meta">No scheduled slots yet. Add your exam timetable above.</p>`;
    return;
  }
  container.innerHTML = list.map(slot => `
    <div class="sched-card">
      <div>
        <div class="sched-day">${escapeText(slot.day)} &bull; ${escapeText(slot.subject)}</div>
        <div class="sched-title">${escapeText(slot.topic)}</div>
        <div class="sched-meta">Target: ${Number(slot.minutes)} mins</div>
      </div>
      <div class="sched-actions">
        <button type="button" class="btn btn-timer" onclick="focusScheduledSlot('${escapeText(slot.id)}')">Focus Now</button>
        <button type="button" class="btn btn-del" onclick="deleteScheduledSlot('${escapeText(slot.id)}')">Remove</button>
      </div>
    </div>
  `).join("");
}

window.focusScheduledSlot = function(id) {
  const slot = getSchedule().find(s => s.id === id);
  if (!slot) return;
  selectSubjectPill(slot.subject);
  document.getElementById("entryTopic").value = slot.topic;
  document.getElementById("entryMinutes").value = slot.minutes;
  document.getElementById("entryDate").value = daysAgoIso(0);
  syncDurationChips(slot.minutes);
  document.querySelector(".log-panel").scrollIntoView({ behavior: "smooth" });
};

window.deleteScheduledSlot = function(id) {
  setSchedule(getSchedule().filter(s => s.id !== id));
  drawSchedule();
};

// F2 & F4: Saved History + Search + Subject + Date Range Filter
function drawHistory(allEntries) {
  const term = document.getElementById("searchBox").value.trim().toLowerCase();
  const subjFilter = document.getElementById("filterSubject").value;
  const fromDate = document.getElementById("filterFromDate").value;
  const toDate = document.getElementById("filterToDate").value;
  const filterErr = document.getElementById("filterError");

  if (fromDate && toDate && fromDate > toDate) {
    filterErr.textContent = "From Date cannot be after To Date.";
  } else {
    filterErr.textContent = "";
  }

  const visible = [...allEntries]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter(item => {
      const subjectOk = subjFilter === "ALL" || item.subject === subjFilter;
      const textOk = item.topic.toLowerCase().includes(term) || item.subject.toLowerCase().includes(term);
      const fromOk = !fromDate || item.date >= fromDate;
      const toOk = !toDate || item.date <= toDate;
      return subjectOk && textOk && fromOk && toOk;
    });

  const container = document.getElementById("historyContainer");
  if (visible.length === 0) {
    container.innerHTML = `<p class="feed-meta">No matching study sessions found.</p>`;
    return;
  }

  container.innerHTML = visible.map(item => `
    <div class="feed-item">
      <div>
        <div class="feed-top">
          <span class="subj-badge">${escapeText(item.subject)}</span>
          <strong>${escapeText(item.topic)}</strong>
        </div>
        <div class="feed-meta">
          ${escapeText(item.date)} &bull; ${Number(item.minutes)} mins &bull; Confidence ${Number(item.confidence)}/5 &bull; +${Number(item.minutes) * 2} XP
        </div>
      </div>
      <div class="item-actions">
        <button type="button" class="btn btn-edit" onclick="beginEdit('${escapeText(item.id)}')">Edit</button>
        <button type="button" class="btn btn-del" onclick="removeEntry('${escapeText(item.id)}')">Delete</button>
      </div>
    </div>
  `).join("");
}

// F3: Edit & Delete
window.beginEdit = function(id) {
  const target = getEntries().find(e => e.id === id);
  if (!target) return;
  document.getElementById("editingId").value = target.id;
  document.getElementById("entryDate").value = target.date;
  document.getElementById("entryTopic").value = target.topic;
  document.getElementById("entryMinutes").value = target.minutes;
  selectSubjectPill(target.subject);
  selectConfidencePill(target.confidence);
  syncDurationChips(target.minutes);

  document.getElementById("formHeading").textContent = "Edit Study Session";
  document.getElementById("saveEntryBtn").textContent = "Update Session";
  document.getElementById("cancelEditBtn").classList.remove("hidden");
  document.getElementById("formError").textContent = "";
  document.querySelector(".log-panel").scrollIntoView({ behavior: "smooth" });
};

window.removeEntry = function(id) {
  setEntries(getEntries().filter(e => e.id !== id));
  renderAll();
};

function clearFormState() {
  document.getElementById("editingId").value = "";
  document.getElementById("entryTopic").value = "";
  document.getElementById("entryDate").value = daysAgoIso(0);
  document.getElementById("entryMinutes").value = 45;
  selectSubjectPill("Maths");
  selectConfidencePill(3);
  syncDurationChips(45);

  document.getElementById("formHeading").textContent = "Log Study Session (+2 XP / min)";
  document.getElementById("saveEntryBtn").textContent = "+ Save Study Session";
  document.getElementById("cancelEditBtn").classList.add("hidden");
  document.getElementById("formError").textContent = "";
}

// Exam Countdown
function drawCountdown() {
  const saved = localStorage.getItem(EXAM_KEY);
  const input = document.getElementById("examDateInput");
  const badge = document.getElementById("examCountdownText");
  if (!saved || !isValidCalendarDate(saved)) {
    badge.textContent = "Set date";
    return;
  }
  input.value = saved;
  const diff = daysBetween(daysAgoIso(0), saved);
  if (diff > 0) badge.textContent = `${diff}d left`;
  else if (diff === 0) badge.textContent = "Today!";
  else badge.textContent = "Passed";
}

function renderAll() {
  const entries = getEntries();
  drawDashboard(entries);
  drawHistory(entries);
  drawSchedule();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("entryDate").value = daysAgoIso(0);
  drawCountdown();
  drawFlashcardDeck();
  renderAll();

  document.querySelectorAll("#subjectPills .choice-pill").forEach(btn => {
    btn.addEventListener("click", () => selectSubjectPill(btn.dataset.subject));
  });
  document.querySelectorAll("#durationChips .time-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const mins = Number(btn.dataset.mins);
      document.getElementById("entryMinutes").value = mins;
      syncDurationChips(mins);
    });
  });
  document.getElementById("entryMinutes").addEventListener("input", evt => {
    syncDurationChips(Number(evt.target.value));
  });
  document.querySelectorAll("#confidencePills .conf-btn").forEach(btn => {
    btn.addEventListener("click", () => selectConfidencePill(btn.dataset.conf));
  });

  // Focus Timer
  const timerToggleBtn = document.getElementById("timerToggleBtn");
  const timerDisplay = document.getElementById("timerDisplay");
  timerToggleBtn.addEventListener("click", () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerToggleBtn.textContent = "Resume";
    } else {
      timerToggleBtn.textContent = "Pause";
      timerInterval = setInterval(() => {
        elapsedSeconds += 1;
        const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
        const secs = String(elapsedSeconds % 60).padStart(2, "0");
        timerDisplay.textContent = `${mins}:${secs}`;
      }, 1000);
    }
  });
  document.getElementById("timerUseBtn").addEventListener("click", () => {
    const mins = Math.max(1, Math.min(600, Math.round(elapsedSeconds / 60) || 1));
    document.getElementById("entryMinutes").value = mins;
    syncDurationChips(mins);
  });

  // Flashcard Creation & Self-Test Controls
  document.getElementById("flashcardForm").addEventListener("submit", evt => {
    evt.preventDefault();
    const subject = document.getElementById("fcSubject").value;
    const question = document.getElementById("fcQuestion").value.trim();
    const answer = document.getElementById("fcAnswer").value.trim();
    const errEl = document.getElementById("fcError");

    if (!SUBJECTS.includes(subject) || question.length < 3 || answer.length < 1) {
      errEl.textContent = "Enter both a question (3+ chars) and a correct answer.";
      return;
    }
    errEl.textContent = "";
    const cards = getCards();
    cards.push({ id: "fc_" + Date.now(), subject, question, answer });
    setCards(cards);
    document.getElementById("fcQuestion").value = "";
    document.getElementById("fcAnswer").value = "";
    document.getElementById("quizFilterSubject").value = subject;
    currentCardIndex = getFilteredDeck().length - 1;
    drawFlashcardDeck();
  });

  document.getElementById("quizFilterSubject").addEventListener("change", () => {
    currentCardIndex = 0;
    drawFlashcardDeck();
  });

  document.getElementById("flipCardBtn").addEventListener("click", () => {
    const deck = getFilteredDeck();
    if (deck.length === 0) return;
    document.getElementById("cardAnswerReveal").classList.remove("hidden");
    document.getElementById("markRightBtn").classList.remove("hidden");
    document.getElementById("markWrongBtn").classList.remove("hidden");
  });

  document.getElementById("markRightBtn").addEventListener("click", () => {
    const deck = getFilteredDeck();
    if (deck.length === 0) return;
    const card = deck[currentCardIndex];
    const proofMap = getProofMap();
    proofMap[card.subject] = Number(proofMap[card.subject] || 0) + 1;
    setProofMap(proofMap);

    const fb = document.getElementById("quizFeedbackBanner");
    fb.className = "quiz-feedback right";
    fb.textContent = `Nailed it! +25 XP & +10% Test Proof added to ${card.subject}.`;
    fb.classList.remove("hidden");
    playChime();
    renderAll();
  });

  document.getElementById("markWrongBtn").addEventListener("click", () => {
    const deck = getFilteredDeck();
    if (deck.length === 0) return;
    const card = deck[currentCardIndex];
    const fb = document.getElementById("quizFeedbackBanner");
    fb.className = "quiz-feedback wrong";
    fb.textContent = `Keep practicing ${card.subject} — review the saved answer and try again!`;
    fb.classList.remove("hidden");
  });

  document.getElementById("nextCardBtn").addEventListener("click", () => {
    const deck = getFilteredDeck();
    if (deck.length === 0) return;
    currentCardIndex = (currentCardIndex + 1) % deck.length;
    drawFlashcardDeck();
  });

  document.getElementById("deleteCardBtn").addEventListener("click", () => {
    const deck = getFilteredDeck();
    if (deck.length === 0) return;
    const targetId = deck[currentCardIndex].id;
    setCards(getCards().filter(c => c.id !== targetId));
    drawFlashcardDeck();
  });

  // Exam Timetable Add Slot
  document.getElementById("scheduleForm").addEventListener("submit", evt => {
    evt.preventDefault();
    const day = document.getElementById("schedDay").value;
    const subject = document.getElementById("schedSubject").value;
    const topic = document.getElementById("schedTopic").value.trim();
    const minutes = Number(document.getElementById("schedMinutes").value);
    const errEl = document.getElementById("scheduleError");

    if (!SUBJECTS.includes(subject) || topic.length < 2 || !Number.isFinite(minutes) || minutes < 5 || minutes > 600) {
      errEl.textContent = "Enter a valid topic (2+ chars) and target minutes (5–600).";
      return;
    }
    errEl.textContent = "";
    const list = getSchedule();
    list.push({ id: "sch_" + Date.now(), day, subject, topic, minutes });
    setSchedule(list);
    document.getElementById("schedTopic").value = "";
    drawSchedule();
  });

  // F1 & F3: Add / Edit Study Session
  document.getElementById("entryForm").addEventListener("submit", evt => {
    evt.preventDefault();
    const editId = document.getElementById("editingId").value;
    const date = document.getElementById("entryDate").value;
    const subject = document.getElementById("entrySubject").value;
    const topic = document.getElementById("entryTopic").value.trim();
    const minutes = Number(document.getElementById("entryMinutes").value);
    const confidence = Number(document.getElementById("entryConfidence").value);

    const err = checkInputs(date, subject, topic, minutes, confidence);
    if (err) {
      document.getElementById("formError").textContent = err;
      return;
    }

    const list = getEntries();
    if (editId) {
      const idx = list.findIndex(item => item.id === editId);
      if (idx !== -1) list[idx] = { id: editId, date, subject, topic, minutes, confidence };
    } else {
      list.push({ id: "entry_" + Date.now(), date, subject, topic, minutes, confidence });
    }

    setEntries(list);
    playChime();
    clearFormState();
    renderAll();
  });

  document.getElementById("cancelEditBtn").addEventListener("click", clearFormState);

  document.getElementById("updateGoalBtn").addEventListener("click", () => {
    const val = parseFloat(document.getElementById("goalHoursInput").value);
    if (Number.isFinite(val) && val >= 1 && val <= 120) {
      localStorage.setItem(GOAL_KEY, String(val));
      renderAll();
    }
  });

  document.getElementById("examDateInput").addEventListener("change", evt => {
    if (isValidCalendarDate(evt.target.value)) {
      localStorage.setItem(EXAM_KEY, evt.target.value);
      drawCountdown();
    }
  });

  ["searchBox", "filterSubject", "filterFromDate", "filterToDate"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => drawHistory(getEntries()));
    document.getElementById(id).addEventListener("change", () => drawHistory(getEntries()));
  });

  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    document.getElementById("searchBox").value = "";
    document.getElementById("filterSubject").value = "ALL";
    document.getElementById("filterFromDate").value = "";
    document.getElementById("filterToDate").value = "";
    drawHistory(getEntries());
  });

  document.getElementById("loadSampleBtn").addEventListener("click", () => {
    setEntries(createSampleEntries());
    setSchedule(createSampleSchedule());
    setCards(createSampleCards());
    setProofMap({});
    clearFormState();
    drawFlashcardDeck();
    renderAll();
  });
});
