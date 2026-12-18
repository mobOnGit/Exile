'use strict';

/* =========================================================================
   EXILE SYSTEM — a personal leveling system
   Daily quests scale with your stats; finishing them raises those stats.
   ========================================================================= */

const STORE_KEY = 'exile.system.v1';
const STAT_KEYS = ['str', 'end', 'int', 'res'];

const STATS = {
  str: { name: 'Strength', abbr: 'STR', color: 'var(--str)', desc: 'Bodyweight & resistance training' },
  end: { name: 'Endurance', abbr: 'END', color: 'var(--end)', desc: 'Cardio, running & stamina' },
  int: { name: 'Intelligence', abbr: 'INT', color: 'var(--int)', desc: 'Reading, study & skill practice' },
  res: { name: 'Resilience', abbr: 'RES', color: 'var(--res)', desc: 'Discipline, habits & streaks' },
};

const UNITS = {
  reps: { label: 'reps' }, sec: { label: 'sec', timer: true }, min: { label: 'min', timer: true },
  km: { label: 'km' }, pages: { label: 'pages' }, glasses: { label: 'glasses' }, hrs: { label: 'hrs' },
  words: { label: 'words' }, steps: { label: 'steps' }, check: { label: '' },
};

const DIFFICULTY = {
  easy: { label: 'Easy', mult: 0.75, xp: 0.8 },
  normal: { label: 'Normal', mult: 1, xp: 1 },
  hard: { label: 'Hard', mult: 1.35, xp: 1.25 },
};

// base = target at stat 10; per = extra target for each stat point above 10.
const TEMPLATES = [
  { id: 'pushups', name: 'Push-ups', stat: 'str', unit: 'reps', base: 10, per: 0.4, step: 1, max: 150 },
  { id: 'squats', name: 'Squats', stat: 'str', unit: 'reps', base: 15, per: 0.5, step: 5, max: 200 },
  { id: 'situps', name: 'Sit-ups', stat: 'str', unit: 'reps', base: 10, per: 0.4, step: 1, max: 150 },
  { id: 'plank', name: 'Plank hold', stat: 'str', unit: 'sec', base: 30, per: 1.5, step: 5, max: 300 },
  { id: 'lunges', name: 'Lunges (each leg)', stat: 'str', unit: 'reps', base: 8, per: 0.25, step: 1, max: 60 },
  { id: 'pullups', name: 'Pull-ups', stat: 'str', unit: 'reps', base: 3, per: 0.12, step: 1, max: 40, off: true },
  { id: 'dips', name: 'Dips', stat: 'str', unit: 'reps', base: 5, per: 0.2, step: 1, max: 60, off: true },

  { id: 'run', name: 'Run', stat: 'end', unit: 'km', base: 1, per: 0.04, step: 0.5, max: 15 },
  { id: 'walk', name: 'Walk', stat: 'end', unit: 'steps', base: 5000, per: 60, step: 500, max: 20000, fixed: true },
  { id: 'burpees', name: 'Burpees', stat: 'end', unit: 'reps', base: 10, per: 0.3, step: 1, max: 100 },
  { id: 'jacks', name: 'Jumping jacks', stat: 'end', unit: 'reps', base: 30, per: 1, step: 5, max: 300 },
  { id: 'jumprope', name: 'Jump rope', stat: 'end', unit: 'min', base: 3, per: 0.1, step: 1, max: 30, off: true },
  { id: 'cycle', name: 'Cycling', stat: 'end', unit: 'km', base: 3, per: 0.15, step: 1, max: 40, off: true },

  { id: 'read', name: 'Read', stat: 'int', unit: 'pages', base: 10, per: 0.4, step: 5, max: 100 },
  { id: 'study', name: 'Focused study', stat: 'int', unit: 'min', base: 15, per: 0.6, step: 5, max: 120 },
  { id: 'language', name: 'Language practice', stat: 'int', unit: 'min', base: 10, per: 0.3, step: 5, max: 60 },
  { id: 'journal', name: 'Write / journal', stat: 'int', unit: 'words', base: 150, per: 6, step: 50, max: 1500 },
  { id: 'puzzle', name: 'Puzzles / chess', stat: 'int', unit: 'min', base: 10, per: 0.25, step: 5, max: 45, off: true },

  { id: 'meditate', name: 'Meditate', stat: 'res', unit: 'min', base: 5, per: 0.2, step: 1, max: 30 },
  { id: 'cold', name: 'Cold shower', stat: 'res', unit: 'min', base: 1, per: 0.04, step: 1, max: 5 },
  { id: 'nosocial', name: 'No social media', stat: 'res', unit: 'hrs', base: 2, per: 0.08, step: 1, max: 10 },
  { id: 'water', name: 'Drink water', stat: 'res', unit: 'glasses', base: 6, per: 0.05, step: 1, max: 10 },
  { id: 'stretch', name: 'Stretch / mobility', stat: 'res', unit: 'min', base: 5, per: 0.2, step: 1, max: 30 },
  { id: 'wake', name: 'Wake up on time', stat: 'res', unit: 'check', base: 1, per: 0, step: 1, max: 1 },
  { id: 'nosugar', name: 'No junk food today', stat: 'res', unit: 'check', base: 1, per: 0, step: 1, max: 1, off: true },
];

const RANKS = [
  { r: 'E', min: 1, color: '#9aa4b2' }, { r: 'D', min: 10, color: '#4ade80' },
  { r: 'C', min: 20, color: '#4cc9ff' }, { r: 'B', min: 35, color: '#a78bfa' },
  { r: 'A', min: 50, color: '#fbbf24' }, { r: 'S', min: 75, color: '#ff4d6d' },
];

const TITLES = [
  { id: 'awakened', name: 'The Awakened', desc: 'Complete your first quest', test: s => totalDone(s) >= 1 },
  { id: 'streak7', name: 'Iron Will', desc: '7-day streak', test: s => s.bestStreak >= 7 },
  { id: 'streak30', name: 'Unbroken', desc: '30-day streak', test: s => s.bestStreak >= 30 },
  { id: 'streak100', name: 'Sovereign of Discipline', desc: '100-day streak', test: s => s.bestStreak >= 100 },
  { id: 'survivor', name: 'Survivor', desc: 'Clear a penalty quest', test: () => false },
  { id: 'str50', name: 'Juggernaut', desc: 'Reach 50 STR', test: s => s.stats.str >= 50 },
  { id: 'end50', name: 'Tireless', desc: 'Reach 50 END', test: s => s.stats.end >= 50 },
  { id: 'int50', name: 'Sage', desc: 'Reach 50 INT', test: s => s.stats.int >= 50 },
  { id: 'res50', name: 'Stoic', desc: 'Reach 50 RES', test: s => s.stats.res >= 50 },
  { id: 'rankC', name: 'Ascendant', desc: 'Reach rank C', test: s => s.level >= 20 },
  { id: 'rankA', name: 'Elite', desc: 'Reach rank A', test: s => s.level >= 50 },
  { id: 'rankS', name: 'Apex', desc: 'Reach rank S', test: s => s.level >= 75 },
];

// Smallest increment offered when logging progress, per unit.
const LOG_STEP = { km: 0.5, steps: 500, words: 50, sec: 5 };

// Assessment: what the player can do right now. `share` is how much of that best
// effort becomes the daily target (the daily total may be split into sets).
const TESTS = [
  { id: 'pushups', name: 'Push-ups', ask: 'Most in one go', unit: 'reps', share: 1, max: 500 },
  { id: 'squats', name: 'Squats', ask: 'Most in one go', unit: 'reps', share: 1, max: 1000 },
  { id: 'situps', name: 'Sit-ups', ask: 'Most in one go', unit: 'reps', share: 1, max: 500 },
  { id: 'plank', name: 'Plank', ask: 'Longest hold', unit: 'sec', share: 1, max: 1800 },
  { id: 'run', name: 'Run', ask: 'Furthest without stopping', unit: 'km', share: 0.5, max: 100 },
];
const MAX_START_STAT = 40;

const POINTS_PER_LEVEL = 2;
const STAT_FLOOR = 10;

/* ---------------- Utilities ---------------- */
const $ = sel => document.querySelector(sel);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = n => (Math.round(n * 10) / 10).toLocaleString(undefined, { maximumFractionDigits: 1 });
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function addDays(key, n) { const [y, m, d] = key.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); }
function roundTo(v, step) { return Math.max(step, parseFloat((Math.round(v / step) * step).toFixed(2))); }
const xpNeeded = lvl => 50 + 25 * lvl;
const rankFor = lvl => [...RANKS].reverse().find(r => lvl >= r.min);
const totalDone = s => Object.values(s.mastery).reduce((a, b) => a + b, 0);

/* ---------------- State ---------------- */
let state = null;
const ui = { tab: 'quests', sheet: null, assess: null };

function newState(name) {
  return {
    v: 1, name, created: Date.now(),
    level: 1, xp: 0, totalXp: 0, points: 0,
    stats: { str: 10, end: 10, int: 10, res: 10 },
    streak: 0, bestStreak: 0, pendingPenalty: false,
    today: null, history: {}, mastery: {},
    toggles: {}, custom: [], titles: [], activeTitle: null, log: [], timer: null,
    start: { str: 10, end: 10, int: 10, res: 10 }, // stat value at which each stat's targets equal their baseline
    baseline: {}, assessment: null, assessOff: [],
    profile: { heightCm: null, weights: [] },
    settings: { resetHour: 0, difficulty: 'normal', sound: true, vibrate: true, units: 'metric' },
  };
}

// Fills in fields that saves from older versions don't have.
function upgrade(data) {
  const fresh = newState(data.name || 'Player');
  return { ...fresh, ...data,
    start: { ...fresh.start, ...data.start }, profile: { ...fresh.profile, ...data.profile },
    settings: { ...fresh.settings, ...data.settings } };
}

function load() {
  try { const raw = localStorage.getItem(STORE_KEY); if (raw) return JSON.parse(raw); } catch (e) { /* storage unavailable */ }
  return null;
}
function save() {
  if (!state) return;
  if (state.today) recordHistory(state.today);
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}
function log(msg) {
  state.log.unshift({ t: Date.now(), msg });
  state.log.length = Math.min(state.log.length, 80);
}

function dayKey(t = Date.now()) {
  const h = state ? state.settings.resetHour : 0;
  return ymd(new Date(t - h * 3600e3));
}
function nextResetTime() {
  const [y, m, d] = state.today.date.split('-').map(Number);
  return new Date(y, m - 1, d + 1, state.settings.resetHour).getTime();
}

/* ---------------- Quest generation ---------------- */
const allTemplates = () => [...TEMPLATES, ...state.custom];
const tplById = id => allTemplates().find(t => t.id === id);
const isEnabled = t => (t.id in state.toggles ? state.toggles[t.id] : !t.off);
const pool = stat => allTemplates().filter(t => t.stat === stat && isEnabled(t));

function targetFor(t, mult = 1) {
  if (t.unit === 'check') return 1;
  const d = DIFFICULTY[state.settings.difficulty] || DIFFICULTY.normal;
  const base = state.baseline[t.id] ?? t.base;
  const per = t.per * Math.min(1, base / t.base); // beginners progress in smaller steps
  const raw = (base + per * Math.max(0, state.stats[t.stat] - state.start[t.stat])) * d.mult * mult;
  return roundTo(Math.min(raw, Math.max(t.max, base * 1.5) * mult), t.step);
}
function xpFor(t) {
  const d = DIFFICULTY[state.settings.difficulty] || DIFFICULTY.normal;
  return Math.round((15 + Math.floor(state.stats[t.stat] / 5)) * d.xp);
}
function makeQuest(t) {
  return { id: Math.random().toString(36).slice(2, 9), tplId: t.id, name: t.name, stat: t.stat, unit: t.unit,
    target: targetFor(t), progress: 0, done: false, xp: xpFor(t) };
}
function makePenalty() {
  const physical = [...pool('str'), ...pool('end')].filter(t => t.unit !== 'check');
  const candidates = physical.length ? physical : STAT_KEYS.flatMap(pool);
  const t = candidates.length ? pick(candidates) : tplById('walk');
  return { id: 'pen' + Math.random().toString(36).slice(2, 7), tplId: t.id, name: `Penalty: ${t.name}`,
    stat: t.stat, unit: t.unit, target: targetFor(t, 2), progress: 0, done: false, xp: 0, penalty: true };
}

function generateDay(date) {
  const used = new Set();
  const quests = [];
  for (const s of STAT_KEYS) {
    const p = pool(s);
    if (!p.length) continue;
    const t = pick(p); used.add(t.id); quests.push(makeQuest(t));
  }
  const extra = ['str', 'end', 'int'].flatMap(pool).filter(t => !used.has(t.id));
  if (extra.length) quests.push(makeQuest(pick(extra)));
  if (!quests.length) quests.push(makeQuest(TEMPLATES[0]));
  if (state.pendingPenalty) { quests.push(makePenalty()); state.pendingPenalty = false; }
  return { date, quests, rerolls: 1, cleared: false, rest: false };
}

function recordHistory(d) {
  state.history[d.date] = { done: d.quests.filter(q => q.done).length, total: d.quests.length, cleared: !!d.cleared, rest: !!d.rest };
}

/* ---------------- Assessment ---------------- */
// results: { pushups: 50, ... }; a missing test is unknown, 0 means "can't do it yet".
function applyAssessment(results) {
  const ratios = { str: [], end: [] };
  state.baseline = {};
  state.assessOff.forEach(id => { delete state.toggles[id]; });
  state.assessOff = [];
  for (const test of TESTS) {
    const best = results[test.id];
    if (best == null) continue;
    const t = tplById(test.id);
    ratios[t.stat].push(best * test.share / t.base);
    if (best > 0) state.baseline[t.id] = best * test.share;
    else { state.toggles[t.id] = false; state.assessOff.push(t.id); }
  }
  for (const stat of ['str', 'end']) {
    if (!ratios[stat].length) continue;
    const avg = ratios[stat].reduce((a, b) => a + b, 0) / ratios[stat].length;
    // Exercises that weren't tested get a cautious estimate from the ones that were.
    const guess = avg > 1 ? Math.sqrt(avg) : Math.max(0.3, avg);
    for (const t of TEMPLATES) {
      if (t.stat === stat && !t.fixed && results[t.id] == null) state.baseline[t.id] = t.base * guess;
    }
    const start = clamp(Math.round(STAT_FLOOR + 8 * Math.log2(Math.max(1, avg))), STAT_FLOOR, MAX_START_STAT);
    state.stats[stat] = Math.max(state.stats[stat], start);
    state.start[stat] = state.stats[stat];
  }
  state.assessment = { date: dayKey(), results: { ...results } };
  if (state.today) retargetToday();
}

// Applies new targets to today's untouched quests; finished or started ones stay as they are.
function retargetToday() {
  const d = state.today;
  if (d.cleared || d.rest) return;
  d.quests = d.quests.flatMap(q => {
    const t = tplById(q.tplId);
    if (q.done || q.progress > 0 || !t) return [q];
    if (state.assessOff.includes(t.id)) {
      if (q.penalty) return [makePenalty()];
      const used = new Set(d.quests.map(x => x.tplId));
      const options = pool(t.stat).filter(x => !used.has(x.id));
      return options.length ? [makeQuest(pick(options))] : [];
    }
    return [{ ...q, target: targetFor(t, q.penalty ? 2 : 1), xp: q.penalty ? 0 : xpFor(t) }];
  });
  if (!d.quests.length) d.quests.push(makeQuest(tplById('walk')));
}

/* ---------------- Body profile (stored in metric, shown in the chosen units) ---------------- */
const KG_PER_LB = 0.45359237;
const num = v => (v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v));
const latestWeight = () => state.profile.weights.at(-1)?.kg ?? null;
const showWeight = kg => (state.settings.units === 'imperial' ? `${fmt(kg / KG_PER_LB)} lb` : `${fmt(kg)} kg`);
function showHeight(cm) {
  if (state.settings.units !== 'imperial') return `${fmt(cm)} cm`;
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)}′ ${inches % 12}″`;
}
function bodyToFields(cm, kg, units) {
  const r = v => (v == null ? '' : String(Math.round(v * 10) / 10));
  if (units !== 'imperial') return { cm: r(cm), kg: r(kg) };
  const inches = cm == null ? null : Math.round(cm / 2.54);
  return { ft: inches == null ? '' : String(Math.floor(inches / 12)), in: inches == null ? '' : String(inches % 12), lb: r(kg == null ? null : kg / KG_PER_LB) };
}
function bodyFromFields(v, units) {
  if (units !== 'imperial') return { cm: num(v.cm), kg: num(v.kg) };
  const ft = num(v.ft), inch = num(v.in), lb = num(v.lb);
  return { cm: ft == null && inch == null ? null : ((ft || 0) * 12 + (inch || 0)) * 2.54, kg: lb == null ? null : lb * KG_PER_LB };
}
function saveBody({ cm, kg }) {
  state.profile.heightCm = cm;
  if (kg == null) return;
  const today = dayKey(), w = state.profile.weights, last = w.at(-1);
  if (last && Math.abs(last.kg - kg) < 0.05) return; // unchanged (allowing for lb rounding)
  if (last?.d === today) last.kg = kg; else w.push({ d: today, kg });
}

/* ---------------- Day rollover & penalties ---------------- */
function syncDay() {
  const today = dayKey();
  if (!state.today) { state.today = generateDay(today); save(); return; }
  if (state.today.date >= today) return;

  let failures = 0;
  const prevStreak = state.streak;
  const d = state.today;
  recordHistory(d);
  if (!d.cleared && !d.rest) failures++;
  for (let k = addDays(d.date, 1); k < today; k = addDays(k, 1)) {
    state.history[k] = state.history[k] || { done: 0, total: 0, cleared: false, missed: true };
    failures++;
  }
  if (failures) {
    const loss = Math.min(10, failures + 1, state.stats.res - STAT_FLOOR);
    state.stats.res -= Math.max(0, loss);
    state.streak = 0;
    state.pendingPenalty = true;
    log(`Daily quest failed${failures > 1 ? ` (${failures} days)` : ''}. Streak lost, RES −${Math.max(0, loss)}.`);
    showModal({
      kind: 'penalty', tag: 'Warning', title: 'Penalty',
      body: `You failed to complete the daily quest${failures > 1 ? ` on ${failures} days` : ''}.<div class="rewards">
        <div>Streak <span>${prevStreak} → 0</span></div><div>Resilience <span>−${Math.max(0, loss)}</span></div>
        <div>A penalty quest has been added to today.</div></div>`,
    });
  }
  state.timer = null;
  state.today = generateDay(today);
  save();
}

/* ---------------- Progression ---------------- */
function gainXp(n) {
  state.xp += n; state.totalXp += n;
  while (state.xp >= xpNeeded(state.level)) {
    state.xp -= xpNeeded(state.level);
    const oldRank = rankFor(state.level).r;
    state.level++;
    state.points += POINTS_PER_LEVEL;
    const newRank = rankFor(state.level).r;
    log(`Level up! Now level ${state.level}.`);
    showModal({ kind: 'levelup', tag: 'Notification', title: 'Level Up!',
      body: `You have reached <b>Level ${state.level}</b>.<div class="rewards"><div>Ability points <span>+${POINTS_PER_LEVEL}</span></div>
      ${newRank !== oldRank ? `<div>Rank up <span>${oldRank} → ${newRank}</span></div>` : ''}</div>` });
  }
}

function checkTitles() {
  for (const t of TITLES) {
    if (!state.titles.includes(t.id) && t.test(state)) unlockTitle(t.id);
  }
}
function unlockTitle(id) {
  if (state.titles.includes(id)) return;
  const t = TITLES.find(x => x.id === id);
  state.titles.push(id);
  if (!state.activeTitle) state.activeTitle = id;
  log(`Title acquired: ${t.name}.`);
  showModal({ tag: 'Notification', title: 'Title Acquired', body: `<b>[${esc(t.name)}]</b><br><span style="color:var(--muted)">${esc(t.desc)}</span>` });
}

function addProgress(q, amount) {
  if (q.done || state.today.rest) return;
  q.progress = clamp(parseFloat((q.progress + amount).toFixed(2)), 0, q.target * 10);
  if (q.progress >= q.target) completeQuest(q);
  save(); render();
}

function completeQuest(q) {
  if (q.done) return;
  q.done = true;
  q.progress = Math.max(q.progress, q.target);
  buzz([30, 40, 60]);
  if (q.penalty) {
    log(`Penalty quest cleared: ${q.name.replace('Penalty: ', '')}.`);
    toast('Penalty quest cleared.');
    unlockTitle('survivor');
  } else {
    state.mastery[q.tplId] = (state.mastery[q.tplId] || 0) + 1;
    state.stats[q.stat] += 1;
    toast(`Quest complete: ${esc(q.name)} &nbsp;<b>+${q.xp} XP</b> · ${STATS[q.stat].abbr} +1`);
    sound('tick');
    gainXp(q.xp);
  }
  if (state.timer && state.timer.qid === q.id) state.timer = null;
  checkClear();
  checkTitles();
}

function checkClear() {
  const d = state.today;
  if (d.cleared || d.rest || !d.quests.every(q => q.done)) return;
  d.cleared = true;
  state.streak++;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.stats.res += 1;
  const bonus = 25 + 2 * Math.min(state.streak, 30);
  log(`Daily quest cleared. Streak ${state.streak}.`);
  showModal({ tag: 'Quest Info', title: 'Daily Quest Complete',
    body: `All quests cleared. Rewards have been issued.<div class="rewards">
      <div>Bonus XP <span>+${bonus}</span></div><div>Resilience <span>+1</span></div>
      <div>Streak <span>${state.streak} day${state.streak === 1 ? '' : 's'}</span></div></div>` });
  gainXp(bonus);
}

function restAvailable() {
  const d = state.today;
  if (d.rest || d.cleared || d.quests.some(q => q.penalty && !q.done)) return false;
  for (let i = 1; i <= 6; i++) if (state.history[addDays(d.date, -i)]?.rest) return false;
  return true;
}

function reroll(q) {
  const d = state.today;
  if (d.rerolls < 1 || q.done || q.penalty || q.progress > 0) return;
  const inDay = new Set(d.quests.map(x => x.tplId));
  const options = pool(q.stat).filter(t => !inDay.has(t.id));
  if (!options.length) { toast('No other quests available for this stat.'); return; }
  const nq = makeQuest(pick(options));
  d.quests[d.quests.indexOf(q)] = nq;
  d.rerolls--;
  ui.sheet = nq.id;
  save(); render();
}

const jobFor = s => {
  const vals = STAT_KEYS.map(k => s.stats[k]);
  const max = Math.max(...vals);
  if (max - Math.min(...vals) <= 3) return 'Adventurer';
  return { str: 'Warrior', end: 'Ranger', int: 'Scholar', res: 'Monk' }[STAT_KEYS[vals.indexOf(max)]];
};

/* ---------------- Feedback: sound, vibration, toasts, modals ---------------- */
let audioCtx = null;
function sound(kind) {
  if (!state?.settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { tick: [880, 1320], levelup: [523, 659, 784, 1047], penalty: [220, 165], notice: [660, 990] }[kind] || [660, 990];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      const t0 = audioCtx.currentTime + i * 0.09;
      o.type = kind === 'penalty' ? 'sawtooth' : 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
      o.connect(g).connect(audioCtx.destination);
      o.start(t0); o.stop(t0 + 0.3);
    });
  } catch (e) { /* audio unavailable */ }
}
function buzz(p) { if (state?.settings.vibrate && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* */ } }

function toast(html) {
  const el = document.createElement('div');
  el.className = 'toast'; el.innerHTML = html;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

const modalQueue = [];
let modalOpen = false;
function showModal(m) { modalQueue.push(m); if (!modalOpen) nextModal(); }
function nextModal() {
  const el = $('#modal');
  const m = modalQueue.shift();
  if (!m) { modalOpen = false; el.classList.add('hidden'); el.innerHTML = ''; return; }
  modalOpen = true;
  el.innerHTML = `<div class="panel modal-card ${m.kind || ''} ${m.kind === 'penalty' ? 'danger' : ''}">
    <div class="sys-tag">${esc(m.tag || 'Notification')}</div>
    <h3>${esc(m.title)}</h3><div class="modal-body">${m.body}</div>
    <button class="btn primary block" data-action="modal-ok">Confirm</button></div>`;
  el.classList.remove('hidden');
  sound(m.kind === 'levelup' ? 'levelup' : m.kind === 'penalty' ? 'penalty' : 'notice');
  if (m.kind === 'levelup') buzz([60, 60, 120]);
}

/* ---------------- Rendering ---------------- */
function render() {
  const view = $('#view');
  if (ui.assess) {
    $('#tabbar').classList.add('hidden');
    $('#topInfo').innerHTML = '';
    view.innerHTML = renderAssess();
    renderSheet();
    return;
  }
  if (!state) {
    $('#tabbar').classList.add('hidden');
    $('#topInfo').innerHTML = '';
    view.innerHTML = renderAwaken();
    return;
  }
  $('#tabbar').classList.remove('hidden');
  document.querySelectorAll('.tabbar button').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === ui.tab);
    b.querySelector('.ti').classList.toggle('dot', b.dataset.tab === 'status' && state.points > 0);
  });
  $('#topInfo').innerHTML = `<span>LV <b>${state.level}</b></span><span class="streak-chip">🔥 <b>${state.streak}</b></span>`;
  view.innerHTML = { quests: renderQuests, status: renderStatus, log: renderLog, settings: renderSettings }[ui.tab]();
  renderSheet();
  tickClock();
}

function renderAwaken() {
  return `<div class="awaken"><div class="panel">
    <div class="sys-tag">Notification</div>
    <h2>A System Has Bonded To You</h2>
    <p>Every day you will receive quests to train your body, mind and will.<br>
    Clear them to level up. Fail them and face the penalty.</p>
    <input type="text" id="playerName" maxlength="24" placeholder="Enter your name" autocomplete="off">
    <button class="btn primary block" data-action="accept">Accept</button>
  </div></div>`;
}

function renderAssess() {
  const a = ui.assess, v = a.v;
  const input = (key, label, ph, dec) => `<label class="field"><span>${label}</span>
    <input type="number" data-assess="${key}" inputmode="${dec ? 'decimal' : 'numeric'}" min="0" step="any" placeholder="${ph}" value="${esc(v[key] ?? '')}"></label>`;
  if (a.step === 'body') {
    const imp = a.units === 'imperial';
    return `<section class="panel">
      <div class="panel-head"><span class="sys-tag">Profile</span></div>
      <h2 class="title">Player Data</h2>
      <p class="sub">Only for you. It stays on this device and doesn't change your quests.</p>
      <label class="field"><span>Units</span><select data-assess-units>
        <option value="metric" ${imp ? '' : 'selected'}>Metric (cm, kg)</option>
        <option value="imperial" ${imp ? 'selected' : ''}>Imperial (ft, lb)</option></select></label>
      ${imp ? `<div class="grid2">${input('ft', 'Height (ft)', '5')}${input('in', 'Height (in)', '9', true)}</div>${input('lb', 'Weight (lb)', '155', true)}`
        : input('cm', 'Height (cm)', '175', true) + input('kg', 'Weight (kg)', '70', true)}
      <button class="btn primary block" data-action="assess-body">${a.only ? 'Save' : 'Next'}</button>
      <button class="btn ghost block" style="margin-top:8px" data-action="${a.only ? 'assess-cancel' : 'assess-skip-body'}">${a.only ? 'Cancel' : 'Skip this'}</button>
    </section>`;
  }
  return `<section class="panel">
    <div class="panel-head"><span class="sys-tag">Assessment</span></div>
    <h2 class="title">Ability Test</h2>
    <p class="sub">What can you do right now? Your quests will start from here. Leave anything you don't know blank, or enter 0 if you can't do it yet.</p>
    ${TESTS.map(t => `<div class="test-row"><span><b>${t.name}</b><small>${t.ask}</small></span>
      ${t.unit === 'sec' ? `<button class="btn sm ${a.timer ? 'danger' : ''}" data-action="assess-timer" id="assessTimer">${a.timer ? '■ 0s' : '▶ Time it'}</button>` : ''}
      <input type="number" data-assess="${t.id}" aria-label="${t.name}: ${t.ask.toLowerCase()} (${t.unit})" inputmode="${t.unit === 'km' ? 'decimal' : 'numeric'}" min="0" step="any" placeholder="?" value="${esc(v[t.id] ?? '')}"><em>${t.unit}</em></div>`).join('')}
    <p class="note">Testing now? Warm up first, and stop if anything hurts.</p>
    <button class="btn primary block" data-action="assess-finish">Finish assessment</button>
    <button class="btn ghost block" style="margin-top:8px" data-action="${a.retake ? 'assess-cancel' : 'assess-skip'}">${a.retake ? 'Cancel' : 'Skip and start as a beginner'}</button>
  </section>`;
}

function renderProfile() {
  const p = state.profile, kg = latestWeight(), first = p.weights[0]?.kg;
  const change = p.weights.length > 1 ? kg - first : null;
  const r = state.assessment?.results || {};
  const tested = TESTS.filter(t => r[t.id] != null);
  return `<section class="panel">
    <p class="section-label">Profile · private</p>
    <dl class="kv">
      <dt>Height</dt><dd>${p.heightCm ? showHeight(p.heightCm) : '—'}</dd>
      <dt>Weight</dt><dd>${kg ? showWeight(kg) : '—'}${change != null ? ` <small class="dim">${change < 0 ? '−' : '+'}${showWeight(Math.abs(change))} since ${p.weights[0].d}</small>` : ''}</dd>
      ${tested.map(t => `<dt>${t.name}</dt><dd>${fmt(r[t.id])} ${t.unit}</dd>`).join('')}
    </dl>
    <p class="note" style="margin-top:10px">${state.assessment ? `Assessed ${state.assessment.date}. ` : ''}Stored only on this device, and in any backup you export.</p>
    <div class="row">
      <button class="btn sm" data-action="edit-body">Edit body data</button>
      <button class="btn sm" data-action="assess">${state.assessment ? 'Retake assessment' : 'Take assessment'}</button>
    </div>
  </section>`;
}

function questCard(q) {
  const pct = Math.min(100, (q.progress / q.target) * 100);
  const c = q.penalty ? 'var(--danger)' : STATS[q.stat].color;
  const prog = q.unit === 'check' ? (q.done ? '[✓]' : '[ ]') : `[${fmt(q.progress)}/${fmt(q.target)}${UNITS[q.unit].label ? ' ' + UNITS[q.unit].label : ''}]`;
  const running = state.timer && state.timer.qid === q.id;
  return `<button class="quest ${q.done ? 'done' : ''} ${q.penalty ? 'penalty' : ''}" data-action="open" data-id="${q.id}" style="--c:${c}">
    <span class="q-stat">${q.penalty ? 'PEN' : STATS[q.stat].abbr}</span>
    <span class="q-name">${esc(q.name)}${running ? '<span class="timer-dot">●</span>' : ''}</span>
    <span class="q-prog">${prog}</span>
    <span class="bar"><i style="width:${pct}%"></i></span></button>`;
}

function renderQuests() {
  const d = state.today;
  const done = d.quests.filter(q => q.done).length;
  const banner = d.cleared ? `<div class="banner">✓ Daily quest cleared · streak ${state.streak}</div>`
    : d.rest ? `<div class="banner rest">Rest day · streak protected</div>` : '';
  const xpTotal = d.quests.reduce((a, q) => a + q.xp, 0);
  const prompt = state.assessment ? '' : `<button class="btn block" style="margin-bottom:12px" data-action="assess">◈ Take the assessment to match quests to your level</button>`;
  return `${banner}${prompt}
  <section class="panel ${d.quests.some(q => q.penalty && !q.done) ? 'danger' : ''}">
    <div class="panel-head"><span class="sys-tag">Quest Info</span></div>
    <h2 class="title">Daily Quest</h2>
    <p class="sub">Train to become stronger · ${done}/${d.quests.length} complete</p>
    <div class="countdown">RESETS IN <b id="clock">--:--:--</b></div>
    <div class="quest-list">${d.quests.map(questCard).join('')}</div>
    <div class="reward-line">Rewards: <b>+${xpTotal + 25 + 2 * Math.min(state.streak + 1, 30)} XP</b> · stat gains · RES +1</div>
    ${!d.cleared && !d.rest ? `<div class="warning">⚠ Failing to clear every quest before reset triggers a penalty.</div>` : ''}
  </section>
  <div class="row">
    <button class="btn ghost" data-action="rest" ${restAvailable() ? '' : 'disabled'}>☾ Take rest day</button>
  </div>
  <p class="note" style="text-align:center">One rest day per 7 days. Tap a quest to log progress · ${d.rerolls} reroll left today.</p>`;
}

function renderSheet() {
  const el = $('#sheet');
  const q = ui.sheet && state?.today.quests.find(x => x.id === ui.sheet);
  if (!q) { el.classList.add('hidden'); el.innerHTML = ''; return; }
  const c = q.penalty ? 'var(--danger)' : STATS[q.stat].color;
  const unit = UNITS[q.unit];
  const pct = Math.min(100, (q.progress / q.target) * 100);
  const step = LOG_STEP[q.unit] || 1;
  const remaining = Math.max(0, q.target - q.progress);
  const chips = [...new Set([step, roundTo(q.target / 4, step), roundTo(q.target / 2, step)])].filter(v => v > 0 && v < q.target);
  const entering = el.classList.contains('hidden');
  const running = state.timer && state.timer.qid === q.id;
  const locked = q.done || state.today.rest;

  let controls = '';
  if (q.done) controls = `<div class="banner">✓ Quest complete</div>`;
  else if (state.today.rest) controls = `<div class="banner rest">Rest day — quests paused</div>`;
  else if (q.unit === 'check') controls = `<button class="btn primary block" data-action="complete">Mark complete</button>`;
  else controls = `
    <div class="chips">
      <button class="btn" data-action="add" data-amt="${-step}" ${q.progress <= 0 ? 'disabled' : ''}>−${fmt(step)}</button>
      ${chips.map(v => `<button class="btn" data-action="add" data-amt="${v}">+${fmt(v)}</button>`).join('')}
    </div>
    <div class="log-input">
      <input type="number" id="amt" inputmode="decimal" step="any" min="0" placeholder="Log amount (${esc(unit.label)})">
      <button class="btn" data-action="add-input">Log</button>
    </div>
    ${unit.timer ? `<div class="timer-box"><span class="t ${running ? 'running' : ''}" id="timerDisplay">00:00</span>
      <button class="btn ${running ? 'danger' : ''}" data-action="timer">${running ? '■ Stop & log' : '▶ Start timer'}</button></div>` : ''}
    <button class="btn primary block" data-action="complete">Complete (+${fmt(remaining)} ${esc(unit.label)})</button>`;

  el.innerHTML = `<div class="sheet-card ${entering ? 'enter' : ''}" style="--c:${c}">
    <div class="sheet-head"><span class="sys-tag" style="--accent:${c};--line:${c}">${q.penalty ? 'Penalty' : STATS[q.stat].name}</span>
      <h3>${esc(q.name)}</h3><button class="close" data-action="close-sheet" aria-label="Close">✕</button></div>
    <div class="big-num">${q.unit === 'check' ? (q.done ? '✓' : '—') : fmt(q.progress)}
      ${q.unit === 'check' ? '' : `<small>/ ${fmt(q.target)} ${esc(unit.label)}</small>`}</div>
    <div class="bar" style="margin:12px 0 4px"><i style="width:${pct}%"></i></div>
    <p class="note" style="text-align:center">${q.penalty ? 'No XP. Required to clear today.' : `Reward: +${q.xp} XP · ${STATS[q.stat].abbr} +1`}${q.unit === 'reps' && !q.done ? '<br>Split it into as many sets as you need.' : ''}</p>
    ${controls}
    ${!locked && !q.penalty && q.progress === 0 && state.today.rerolls > 0 ? `<button class="btn ghost block" style="margin-top:8px" data-action="reroll">↻ Reroll this quest (${state.today.rerolls} left)</button>` : ''}
  </div>`;
  el.classList.remove('hidden');
}

function renderStatus() {
  const rank = rankFor(state.level);
  const need = xpNeeded(state.level);
  const titleOpts = state.titles.length
    ? `<select data-setting="activeTitle">${state.titles.map(id => { const t = TITLES.find(x => x.id === id); return `<option value="${id}" ${state.activeTitle === id ? 'selected' : ''}>${esc(t.name)}</option>`; }).join('')}</select>`
    : '<span style="color:var(--muted)">None</span>';
  return `<section class="panel">
    <div class="panel-head"><span class="sys-tag">Status</span></div>
    <div class="status-top">
      <dl class="kv">
        <dt>Name</dt><dd>${esc(state.name)}</dd>
        <dt>Job</dt><dd>${jobFor(state)}</dd>
        <dt>Title</dt><dd>${titleOpts}</dd>
        <dt>Rank</dt><dd><span class="rank-badge" style="--rc:${rank.color}"><span>${rank.r}</span></span></dd>
      </dl>
      <div class="lvl-block"><div class="n">${state.level}</div><div class="l">LEVEL</div></div>
    </div>
    <div class="xp-row"><span>EXP</span><span>${state.xp} / ${need}</span></div>
    <div class="bar" style="height:8px"><i style="width:${(state.xp / need) * 100}%"></i></div>
    <div class="streak-row">
      <div><b style="color:var(--res)">${state.streak}</b><small>Streak</small></div>
      <div><b>${state.bestStreak}</b><small>Best</small></div>
      <div><b>${state.totalXp.toLocaleString()}</b><small>Total XP</small></div>
    </div>
  </section>
  <section class="panel">
    <div class="stat-grid">${STAT_KEYS.map(k => `<div class="stat" style="--c:${STATS[k].color}">
      <span class="sn">${STATS[k].abbr}</span>
      ${state.points > 0 ? `<button class="plus" data-action="alloc" data-stat="${k}" aria-label="Add point to ${STATS[k].name}">+</button>` : ''}
      <span class="sv">${state.stats[k]}</span>
      <span class="sd">${STATS[k].desc}</span></div>`).join('')}</div>
    ${state.points > 0 ? `<div class="points">Available ability points: ${state.points}</div>
      <p class="note" style="text-align:center;margin-bottom:0">Higher stats make that stat's quests harder — and worth more XP.</p>` : ''}
  </section>
  ${renderProfile()}
  <section class="panel">
    <p class="section-label">Titles</p>
    <div class="title-list">${TITLES.map(t => `<div class="title-item ${state.titles.includes(t.id) ? '' : 'locked'}">
      <span>${state.titles.includes(t.id) ? '◆' : '◇'} ${esc(t.name)}</span><small>${esc(t.desc)}</small></div>`).join('')}</div>
  </section>`;
}

function renderLog() {
  const today = state.today.date;
  const [y, m, d] = today.split('-').map(Number);
  const wd = (new Date(y, m - 1, d).getDay() + 6) % 7; // Monday = 0
  const start = addDays(today, -(7 * 15 + wd));
  const cells = [];
  for (let i = 0; i < 16 * 7; i++) {
    const k = addDays(start, i);
    if (k > today) { cells.push('<i class="x"></i>'); continue; }
    const h = k === today ? { ...state.history[k], ...{ cleared: state.today.cleared, rest: state.today.rest } } : state.history[k];
    let cls = '';
    if (h) cls = h.rest ? 'r' : h.cleared ? 'c' : k === today ? (h.done ? 'p' : '') : 'f';
    cells.push(`<i class="${cls} ${k === today ? 't' : ''}" title="${k}"></i>`);
  }
  const hist = Object.values(state.history);
  const cleared = hist.filter(h => h.cleared).length;
  const masteryRows = Object.entries(state.mastery).sort((a, b) => b[1] - a[1]).slice(0, 10)
    .map(([id, n]) => { const t = tplById(id); return t ? `<div><span style="color:${STATS[t.stat].color}">${esc(t.name)}</span><b>×${n}</b></div>` : ''; }).join('');
  return `<section class="panel">
    <div class="panel-head"><span class="sys-tag">Records</span></div>
    <div class="totals">
      <div><b>${cleared}</b><small>Days cleared</small></div>
      <div><b>${totalDone(state)}</b><small>Quests done</small></div>
      <div><b>${Math.max(1, Math.round((Date.now() - state.created) / 864e5))}</b><small>Days active</small></div>
    </div>
  </section>
  <section class="panel">
    <p class="section-label">Last 16 weeks</p>
    <div class="heat">${cells.join('')}</div>
    <div class="legend">
      <span><i style="background:var(--accent)"></i>Cleared</span>
      <span><i style="background:rgba(255,77,109,.45)"></i>Failed</span>
      <span><i style="border:1px solid var(--muted)"></i>Rest</span>
      <span><i style="outline:1px solid var(--gold)"></i>Today</span>
    </div>
  </section>
  ${masteryRows ? `<section class="panel"><p class="section-label">Quest mastery</p><div class="mastery">${masteryRows}</div></section>` : ''}
  <section class="panel">
    <p class="section-label">System log</p>
    ${state.log.length ? `<ul class="logs">${state.log.slice(0, 40).map(l => `<li><time>${new Date(l.t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time><span>${esc(l.msg)}</span></li>`).join('')}</ul>`
      : '<p class="note">No entries yet.</p>'}
  </section>`;
}

function renderSettings() {
  const s = state.settings;
  const groups = STAT_KEYS.map(k => `<div class="pool-group" style="--c:${STATS[k].color}">
    <h4>${STATS[k].name.toUpperCase()}</h4>
    ${allTemplates().filter(t => t.stat === k).map(t => `<label class="toggle">
      <span>${esc(t.name)} <span class="meta">· now ${t.unit === 'check' ? 'yes/no' : fmt(targetFor(t)) + ' ' + esc(UNITS[t.unit].label)}</span>
      ${t.custom ? `<button class="del" data-action="del-custom" data-id="${t.id}">delete</button>` : ''}</span>
      <span class="switch"><input type="checkbox" data-toggle="${t.id}" ${isEnabled(t) ? 'checked' : ''}><i></i></span>
    </label>`).join('')}
  </div>`).join('');
  return `<section class="panel">
    <div class="panel-head"><span class="sys-tag">System Settings</span></div>
    <label class="field"><span>Player name</span><input type="text" data-setting="name" maxlength="24" value="${esc(state.name)}"></label>
    <div class="grid2">
      <label class="field"><span>Difficulty</span><select data-setting="difficulty">
        ${Object.entries(DIFFICULTY).map(([k, v]) => `<option value="${k}" ${s.difficulty === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></label>
      <label class="field"><span>Day resets at</span><select data-setting="resetHour">
        ${[0, 1, 2, 3, 4, 5, 6].map(h => `<option value="${h}" ${s.resetHour === h ? 'selected' : ''}>${String(h).padStart(2, '0')}:00</option>`).join('')}</select></label>
    </div>
    <p class="note">Difficulty applies from the next daily quest.</p>
    <label class="toggle"><span>Sound effects</span><span class="switch"><input type="checkbox" data-setting="sound" ${s.sound ? 'checked' : ''}><i></i></span></label>
    <label class="toggle"><span>Vibration</span><span class="switch"><input type="checkbox" data-setting="vibrate" ${s.vibrate ? 'checked' : ''}><i></i></span></label>
  </section>
  <section class="panel">
    <p class="section-label">Quest pool</p>
    <p class="note">Each day draws one quest per stat plus one bonus. Targets grow as the stat grows.</p>
    ${groups}
  </section>
  <section class="panel">
    <p class="section-label">Create custom quest</p>
    <label class="field"><span>Name</span><input type="text" id="cqName" maxlength="32" placeholder="e.g. Practice guitar"></label>
    <div class="grid2">
      <label class="field"><span>Stat</span><select id="cqStat">${STAT_KEYS.map(k => `<option value="${k}">${STATS[k].name}</option>`).join('')}</select></label>
      <label class="field"><span>Unit</span><select id="cqUnit">${Object.keys(UNITS).map(u => `<option value="${u}">${u === 'check' ? 'yes/no' : u}</option>`).join('')}</select></label>
      <label class="field"><span>Starting target</span><input type="number" id="cqBase" inputmode="decimal" min="0" step="any" placeholder="20"></label>
      <label class="field"><span>Growth</span><select id="cqGrowth">
        <option value="0">None</option><option value="0.01">Slow</option><option value="0.025" selected>Normal</option><option value="0.05">Fast</option></select></label>
    </div>
    <button class="btn block" data-action="add-custom">+ Add quest</button>
  </section>
  <section class="panel">
    <p class="section-label">Save data</p>
    <p class="note">Progress is stored on this device. Export a backup now and then.</p>
    <div class="row" style="margin-bottom:8px">
      <button class="btn" data-action="export">⇩ Export</button>
      <button class="btn" data-action="import">⇧ Import</button>
    </div>
    <button class="btn danger block" data-action="reset">Reset everything</button>
  </section>`;
}

/* ---------------- Clock / timers ---------------- */
function tickClock() {
  const at = $('#assessTimer');
  if (at && ui.assess?.timer) at.textContent = `■ ${Math.floor((Date.now() - ui.assess.timer) / 1000)}s`;
  if (!state) return;
  const c = $('#clock');
  if (c) {
    const ms = Math.max(0, nextResetTime() - Date.now());
    const h = Math.floor(ms / 36e5), m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    c.textContent = [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  }
  const t = $('#timerDisplay');
  if (t && state.timer) {
    const sec = Math.floor((Date.now() - state.timer.start) / 1000);
    t.textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }
}

function checkRollover() {
  if (!state) return;
  const before = state.today?.date;
  syncDay();
  if (state.today.date !== before) { ui.sheet = null; render(); }
}

/* ---------------- Events ---------------- */
const currentQuest = () => state.today.quests.find(q => q.id === ui.sheet);

function finishAssessment(results) {
  const a = ui.assess;
  if (!a.retake) {
    state = newState(a.name);
    state.settings.units = a.units;
    saveBody(a.body);
    log(`${a.name} has awakened.`);
    try { navigator.storage?.persist?.(); } catch (e) { /* */ }
  }
  if (results) {
    applyAssessment(results);
    log(`Assessment complete. STR ${state.stats.str}, END ${state.stats.end}.`);
  }
  if (!state.today) state.today = generateDay(dayKey());
  ui.assess = null; ui.tab = 'quests';
  window.scrollTo(0, 0);
  if (results) {
    const rows = TESTS.filter(t => results[t.id] > 0).map(t => `<div>${t.name} <span>${fmt(targetFor(tplById(t.id)))} ${t.unit} a day</span></div>`).join('');
    showModal({ tag: 'Assessment', title: 'Ability Measured',
      body: `Your quests now start from your real level.<div class="rewards"><div>Strength <span>${state.stats.str}</span></div>
        <div>Endurance <span>${state.stats.end}</span></div>${rows}</div>` });
  }
  if (!a.retake) showModal({ tag: 'Quest Info', title: 'Daily Quest Arrived', body: 'Your first daily quest is ready. Tap a quest to log your progress.' });
  checkClear(); checkTitles(); save(); render();
}

const actions = {
  tab: el => { ui.tab = el.dataset.tab; window.scrollTo(0, 0); render(); },
  accept: () => {
    const name = ($('#playerName').value || '').trim() || 'Player';
    ui.assess = { step: 'body', name, units: 'metric', v: {}, body: { cm: null, kg: null } };
    window.scrollTo(0, 0); render();
  },
  assess: () => {
    const v = {};
    for (const [k, n] of Object.entries(state.assessment?.results || {})) v[k] = String(n);
    ui.sheet = null;
    ui.assess = { step: 'tests', retake: true, v };
    window.scrollTo(0, 0); render();
  },
  'edit-body': () => {
    const units = state.settings.units;
    ui.assess = { step: 'body', only: true, units, v: bodyToFields(state.profile.heightCm, latestWeight(), units) };
    window.scrollTo(0, 0); render();
  },
  'assess-cancel': () => { ui.assess = null; window.scrollTo(0, 0); render(); },
  'assess-skip-body': () => { ui.assess.step = 'tests'; window.scrollTo(0, 0); render(); },
  'assess-body': () => {
    const a = ui.assess, body = bodyFromFields(a.v, a.units);
    if (body.cm != null && !(body.cm >= 50 && body.cm <= 275)) { toast('Check your height.'); return; }
    if (body.kg != null && !(body.kg >= 20 && body.kg <= 500)) { toast('Check your weight.'); return; }
    if (a.only) {
      state.settings.units = a.units; saveBody(body);
      ui.assess = null; save(); render(); toast('Profile saved.');
      return;
    }
    a.body = body; a.step = 'tests';
    window.scrollTo(0, 0); render();
  },
  'assess-timer': () => {
    const a = ui.assess;
    if (a.timer) { a.v.plank = String(Math.floor((Date.now() - a.timer) / 1000)); a.timer = null; }
    else a.timer = Date.now();
    render(); tickClock();
  },
  'assess-skip': () => finishAssessment(null),
  'assess-finish': () => {
    const results = {};
    if (ui.assess.timer) { toast('Stop the plank timer first.'); return; }
    for (const t of TESTS) {
      const n = num(ui.assess.v[t.id]);
      if (n == null) continue;
      if (n < 0 || n > t.max) { toast(`Check your ${t.name.toLowerCase()} result.`); return; }
      results[t.id] = t.unit === 'km' ? n : Math.round(n);
    }
    if (!Object.keys(results).length) { toast('Enter at least one result, or go back without it.'); return; }
    finishAssessment(results);
  },
  open: el => { ui.sheet = el.dataset.id; renderSheet(); tickClock(); },
  'close-sheet': () => { ui.sheet = null; renderSheet(); },
  add: el => { const q = currentQuest(); if (q) addProgress(q, parseFloat(el.dataset.amt)); },
  'add-input': () => {
    const q = currentQuest(); const v = parseFloat($('#amt').value);
    if (q && v > 0) addProgress(q, v);
  },
  complete: () => { const q = currentQuest(); if (q) { q.progress = q.target; completeQuest(q); save(); render(); } },
  timer: () => {
    const q = currentQuest(); if (!q) return;
    if (state.timer && state.timer.qid === q.id) {
      const sec = (Date.now() - state.timer.start) / 1000;
      state.timer = null;
      const amt = q.unit === 'sec' ? Math.floor(sec) : Math.round(sec / 6) / 10;
      if (amt > 0) addProgress(q, amt); else { save(); render(); }
    } else {
      state.timer = { qid: q.id, start: Date.now() };
      save(); render();
    }
  },
  reroll: () => { const q = currentQuest(); if (q) reroll(q); },
  rest: () => {
    if (!restAvailable() || !confirm('Take a rest day? Today\'s quests are skipped and your streak is kept. Available once per 7 days.')) return;
    state.today.rest = true; state.timer = null;
    log('Rest day taken.');
    save(); render();
  },
  alloc: el => {
    if (state.points < 1) return;
    state.points--; state.stats[el.dataset.stat]++;
    buzz(15); checkTitles(); save(); render();
  },
  'modal-ok': () => nextModal(),
  'add-custom': () => {
    const name = $('#cqName').value.trim();
    const base = parseFloat($('#cqBase').value);
    const unit = $('#cqUnit').value;
    if (!name) { toast('Give the quest a name.'); return; }
    if (unit !== 'check' && !(base > 0)) { toast('Set a starting target.'); return; }
    const b = unit === 'check' ? 1 : base;
    const step = unit === 'check' ? 1 : unit === 'km' ? 0.5 : b >= 1000 ? 100 : b >= 100 ? 10 : b >= 20 ? 5 : 1;
    state.custom.push({ id: 'c_' + Date.now().toString(36), name, stat: $('#cqStat').value, unit, base: b,
      per: unit === 'check' ? 0 : b * parseFloat($('#cqGrowth').value), step, max: b * 5, custom: true });
    save(); render(); toast(`Custom quest added: ${esc(name)}`);
  },
  'del-custom': (el, e) => {
    e.preventDefault();
    const t = tplById(el.dataset.id);
    if (!t || !confirm(`Delete custom quest "${t.name}"?`)) return;
    state.custom = state.custom.filter(c => c.id !== t.id);
    save(); render();
  },
  export: () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `exile-save-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  import: () => $('#importFile').click(),
  reset: () => {
    if (!confirm('Erase all progress? This cannot be undone.')) return;
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* */ }
    state = null; ui.tab = 'quests'; ui.sheet = null; render();
  },
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (el && actions[el.dataset.action] && !el.disabled) { actions[el.dataset.action](el, e); return; }
  if (e.target.id === 'sheet') actions['close-sheet']();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'amt') actions['add-input']();
  if (e.key === 'Enter' && e.target.id === 'playerName') actions.accept();
  if (e.key === 'Escape' && ui.sheet) actions['close-sheet']();
});

document.addEventListener('input', e => {
  if (ui.assess && e.target.dataset.assess) ui.assess.v[e.target.dataset.assess] = e.target.value;
});

document.addEventListener('change', e => {
  const el = e.target;
  if (ui.assess && 'assessUnits' in el.dataset) {
    const a = ui.assess, b = bodyFromFields(a.v, a.units);
    a.units = el.value; a.v = bodyToFields(b.cm, b.kg, a.units);
    render(); return;
  }
  if (!state) return;
  if (el.dataset.toggle) {
    state.toggles[el.dataset.toggle] = el.checked;
    save(); return;
  }
  const key = el.dataset.setting;
  if (!key) return;
  if (key === 'name') state.name = el.value.trim() || state.name;
  else if (key === 'activeTitle') state.activeTitle = el.value;
  else if (key === 'resetHour') { state.settings.resetHour = parseInt(el.value, 10); syncDay(); }
  else if (key === 'sound' || key === 'vibrate') state.settings[key] = el.checked;
  else state.settings[key] = el.value;
  save(); render();
});

$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data || !data.stats || typeof data.level !== 'number') throw new Error('bad file');
    state = upgrade(data);
    syncDay(); save(); render(); toast('Save data imported.');
  } catch (err) { toast('That file is not a valid save.'); }
});

document.addEventListener('visibilitychange', () => { if (!document.hidden) checkRollover(); });
setInterval(tickClock, 1000);
setInterval(checkRollover, 30000);

/* ---------------- Boot ---------------- */
state = load();
if (state) {
  state = upgrade(state);
  syncDay();
  checkTitles();
}
render();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
