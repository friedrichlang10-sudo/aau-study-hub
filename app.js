/* ==========================================================================
   AAU Study Hub (v6) — Auto-Sink Completed Drawer, Smart Study Time Credits,
   Focus Clock, Step Checklists, Reading Zeitachse & Interactive Exam Study Kits
   ========================================================================== */

const ICONS = {
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.16"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="4" fill="currentColor" fill-opacity="0.12"/><path d="M8 2.8v3.4M16 2.8v3.4M3.5 9.5h17"/><circle cx="8.5" cy="14" r="1" fill="currentColor"/><circle cx="12" cy="14" r="1" fill="currentColor"/><circle cx="15.5" cy="14" r="1" fill="currentColor"/></svg>`,
  flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 20.5V4.5" /><path d="M5.5 5h11.2c.8 0 1.2.9.7 1.5L15.2 9l2.2 2.5c.5.6.1 1.5-.7 1.5H5.5V5z" fill="currentColor" fill-opacity="0.15"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5L3.5 8l8.5 4.5L20.5 8 12 3.5z" fill="currentColor" fill-opacity="0.16"/><path d="M3.5 12.2l8.5 4.5 8.5-4.5"/><path d="M3.5 16.4l8.5 4.5 8.5-4.5"/></svg>`,
  gradCap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5L12 4.5l9.5 5-9.5 5-9.5-5z" fill="currentColor" fill-opacity="0.16"/><path d="M6.2 11.8v4.7c0 1.3 2.6 2.7 5.8 2.7s5.8-1.4 5.8-2.7v-4.7"/><path d="M21 10.5v5.5"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 15.5h11.6c-1.1-1.2-1.8-2.6-1.8-5a4 4 0 1 0-8 0c0 2.4-.7 3.8-1.8 5z" fill="currentColor" fill-opacity="0.14"/><path d="M9.8 18.5a2.4 2.4 0 0 0 4.4 0"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.13"/><path d="M12 7.5v4.8l3.2 2"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 6.2c0-1 1.1-1.6 1.9-1.1l8.6 5.8c.7.5.7 1.7 0 2.2l-8.6 5.8c-.8.5-1.9-.1-1.9-1.1V6.2z"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5.5" width="4" height="13" rx="1.5"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.5"/></svg>`,
  listCheck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7.5l1.8 1.8 3.2-3.3M4.5 14.5l1.8 1.8 3.2-3.3M12 7.5h7.5M12 14.5h7.5M12 19.5h5"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h11.5v16.5H7a2.5 2.5 0 0 0-2.5 2V5.5z" fill="currentColor" fill-opacity="0.13"/><path d="M18.5 19.5H7a2.5 2.5 0 0 1 0-5h11.5"/></svg>`,
  run: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14.5" cy="5" r="2" fill="currentColor" fill-opacity="0.22"/><path d="M9.5 10.5l2.5-2 3 2.5 3.5-.5"/><path d="M12 8.5l-1.5 5 3.5 2.5 1 4.5"/><path d="M10.5 13.5L7 17.5l-2.5-.5"/></svg>`,
  dumbbell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8.5" width="3.2" height="7" rx="1.4" fill="currentColor" fill-opacity="0.18"/><rect x="17.8" y="8.5" width="3.2" height="7" rx="1.4" fill="currentColor" fill-opacity="0.18"/><path d="M6.2 12h11.6M8.2 7v10M15.8 7v10"/></svg>`,
  campus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5L12 4.5l9.5 5-9.5 5-9.5-5z" fill="currentColor" fill-opacity="0.16"/><path d="M6 11.5v5.2c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-5.2"/><path d="M20 10.5v5"/></svg>`,
  coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 9.5h11.5v5.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5V9.5z" fill="currentColor" fill-opacity="0.14"/><path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 5.5c0-1 .8-1.5.8-2.3M12 5.5c0-1 .8-1.5.8-2.3"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg>`,
  circle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>`,
  chevLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>`,
  chevRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`,
  chevDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3.5" fill="currentColor" fill-opacity="0.12"/><path d="M12 15.5V8.5M9 11.2l3-3 3 3"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="3.5" width="7" height="11" rx="3.5" fill="currentColor" fill-opacity="0.16"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.8 21h6.4"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="13" width="3.8" height="7" rx="1.2" fill="currentColor" fill-opacity="0.18"/><rect x="10.1" y="9" width="3.8" height="11" rx="1.2" fill="currentColor" fill-opacity="0.18"/><rect x="16.2" y="4.5" width="3.8" height="15.5" rx="1.2" fill="currentColor" fill-opacity="0.18"/></svg>`,
  flask: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.2l-5.2 9.1A2 2 0 0 0 7 20.8h10a2 2 0 0 0 1.7-3L13.5 8.7V3.5" fill="currentColor" fill-opacity="0.13"/><path d="M7.5 15.5h9"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.12"/><path d="M3.8 12h16.4M12 3.5c2.6 2.5 3.8 5.4 3.8 8.5s-1.2 6-3.8 8.5c-2.6-2.5-3.8-5.4-3.8-8.5s1.2-6 3.8-8.5z"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.12"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" fill="currentColor" fill-opacity="0.22"/></svg>`,
  scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8l-2.5 5.5a2.8 2.8 0 0 0 5 0L5 8zM19 8l-2.5 5.5a2.8 2.8 0 0 0 5 0L19 8z" fill="currentColor" fill-opacity="0.15"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.2" cy="8.5" r="3" fill="currentColor" fill-opacity="0.16"/><path d="M3.8 19c.6-3.2 2.8-5 5.4-5s4.8 1.8 5.4 5"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M16.5 14.5c2 0 3.6 1.2 4.1 3.7"/></svg>`,
  table: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="currentColor" fill-opacity="0.12"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/></svg>`,
  fileText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h7.5l4 4v13a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20.5V5a1.5 1.5 0 0 1 1.5-1.5z" fill="currentColor" fill-opacity="0.12"/><path d="M14 3.5v4h4M8.5 12h7M8.5 15.5h5"/></svg>`,
  slides: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12.5" rx="2.5" fill="currentColor" fill-opacity="0.14"/><path d="M12 17v3.5M8.5 20.5h7M8 9.5h8M8 13h5"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5" fill="currentColor" fill-opacity="0.2"/></svg>`,
  arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="M7 17L17 7M9 7h8v8"/></svg>`,
};

const KIND_META = {
  study: { label: 'Study',      icon: 'book',   bg: 'var(--cat-study-bg)', ink: 'var(--cat-study-ink)' },
  sport: { label: 'Sport',      icon: 'run',    bg: 'var(--cat-sport-bg)', ink: 'var(--cat-sport-ink)' },
  uni:   { label: 'University', icon: 'campus', bg: 'var(--cat-uni-bg)',   ink: 'var(--cat-uni-ink)'   },
  break: { label: 'Recharge',   icon: 'coffee', bg: 'var(--cat-break-bg)', ink: 'var(--cat-break-ink)' },
};

const COURSE_VISUALS = {
  '816.231': { icon: 'mic',     bg: '#E2F2E7', ink: '#22613F' },
  '816.232': { icon: 'chart',   bg: '#E3EFF7', ink: '#1D5578' },
  '816.212': { icon: 'flask',   bg: '#ECE7FA', ink: '#4E3B8C' },
  '816.213': { icon: 'globe',   bg: '#FCECE4', ink: '#9A482B' },
  '816.221': { icon: 'compass', bg: '#FCF1D6', ink: '#8E570E' },
  '816.222': { icon: 'scale',   bg: '#E8EEF5', ink: '#334E68' },
  '816.223': { icon: 'users',   bg: '#F7E7EE', ink: '#8C355A' },
  '816.211': { icon: 'campus',  bg: '#E3F3F1', ink: '#1E615B' },
};

const PALETTE_CONFETTI = {
  sage:    ['#2E6B4B', '#6DB08A', '#F2C166', '#6A9BC3', '#C98AD8'],
  sky:     ['#256485', '#68A8C9', '#F2C166', '#6DB08A', '#E8927C'],
  apricot: ['#B55438', '#E8927C', '#F2C166', '#6DB08A', '#7D6EC7'],
  iris:    ['#5B4BA8', '#988AE0', '#F2C166', '#68A8C9', '#6DB08A'],
};

const RING_ENCOURAGEMENTS = [
  'Steady rhythm beats marathon cramming.',
  'Every 15-minute sprint counts.',
  'Good energy today, Friedrich.',
  'Progress over perfection — keep moving.',
  'Uni + sport + life in balance.',
];

const FALLBACK_PLAN = window.__EMBEDDED_PLAN__ || {
  date_label: 'Thursday, 10 December 2026',
  date_iso: '2026-12-10',
  synced_label: 'Synced with AAU Moodle & Syllabi',
  fresh_upload: null,
  notifications: [],
  blocks: [],
  deadlines: [],
  roadmap: [],
  calendar_events: [],
  courses: [],
};

const STORE_KEY = 'aau_study_hub_m3_v5';
const SEMESTER_STORE_KEY = 'aau_study_hub_semester_v1';

let planData = structuredClone(FALLBACK_PLAN);
let studySheetsData = { courses: {} };

let uiState = {
  palette: 'sage',
  view: 'today',
  planSub: 'zeitachse',   // 'zeitachse' | 'deadlines'
  pace: 'normal',         // 'light' | 'normal' | 'deep'
  doneMap: {},
  stepDoneMap: {},        // stepId -> boolean
  customStepsByBlock: {}, // blockId -> [{id, text}]
  expandedBlocks: {},     // blockId -> boolean
  skippedIds: [],
  durationOverrides: {},
  customActivities: [],
  trackedSecondsToday: 0,
  trackedSecondsByBlock: {}, // blockId (or '__free__') -> seconds tracked via Focus Clock
  completedCollapsed: null,  // null = auto (collapse when >= 2 done), true/false = user override
  seenNotifIds: [],
  roadmapDoneMap: {},        // persisted across the whole semester
  studyCourse: '816.232',
  studySub: 'concepts',      // 'concepts' | 'quiz' | 'sessions' | 'blueprint'
  studySearch: '',
  studyNeedsReviewOnly: false,
  studyConfidence: {},       // "816.232-q0" -> 1..5 (persisted across semester)
  studyChecklistDone: {},    // "816.232-c0" -> boolean (persisted across semester)
  revealedQuizIds: {},       // ephemeral toggle per session
  calYear: 2026,
  calMonth: 11,
  calSelectedDate: '2026-12-10',
};

let timerState = {
  blockId: null,
  title: 'Focused Study Sprint',
  blockDurationMin: 25,
  mode: 'block',       // 'block' | 'pomo'
  phase: 'focus',      // 'focus' | 'break'
  totalSec: 25 * 60,
  remainingSec: 25 * 60,
  running: false,
  intervalId: null,
};

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    const key = el.dataset.icon;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadUiState(dateIso) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (saved) {
      uiState.palette = saved.palette || 'sage';
      uiState.view = saved.view || 'today';
      uiState.planSub = saved.planSub || 'zeitachse';
      uiState.studyCourse = saved.studyCourse || '816.232';
      uiState.studySub = saved.studySub || 'concepts';
      uiState.seenNotifIds = Array.isArray(saved.seenNotifIds) ? saved.seenNotifIds : [];
      if (saved.dateIso === dateIso) {
        uiState.pace = saved.pace || 'normal';
        uiState.doneMap = saved.doneMap || {};
        uiState.stepDoneMap = saved.stepDoneMap || {};
        uiState.customStepsByBlock = saved.customStepsByBlock || {};
        uiState.expandedBlocks = saved.expandedBlocks || {};
        uiState.skippedIds = Array.isArray(saved.skippedIds) ? saved.skippedIds : [];
        uiState.durationOverrides = saved.durationOverrides || {};
        uiState.customActivities = Array.isArray(saved.customActivities) ? saved.customActivities : [];
        uiState.trackedSecondsToday = Number(saved.trackedSecondsToday || 0);
        uiState.trackedSecondsByBlock = saved.trackedSecondsByBlock && typeof saved.trackedSecondsByBlock === 'object'
          ? saved.trackedSecondsByBlock
          : {};
        if (Object.keys(uiState.trackedSecondsByBlock).length === 0 && uiState.trackedSecondsToday > 0) {
          uiState.trackedSecondsByBlock.__free__ = uiState.trackedSecondsToday;
        }
        uiState.completedCollapsed = typeof saved.completedCollapsed === 'boolean' ? saved.completedCollapsed : null;
      }
    }
    const sem = JSON.parse(localStorage.getItem(SEMESTER_STORE_KEY) || 'null');
    if (sem) {
      if (sem.roadmapDoneMap) uiState.roadmapDoneMap = sem.roadmapDoneMap;
      if (sem.studyConfidence) uiState.studyConfidence = sem.studyConfidence;
      if (sem.studyChecklistDone) uiState.studyChecklistDone = sem.studyChecklistDone;
    }
  } catch (e) {}

  if (dateIso && /^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
    const [y, m] = dateIso.split('-').map(Number);
    uiState.calYear = y;
    uiState.calMonth = m - 1;
    uiState.calSelectedDate = dateIso;
  }
}

function saveUiState() {
  try {
    localStorage.setItem(
      STORE_KEY,
      JSON.stringify({
        dateIso: planData.date_iso,
        palette: uiState.palette,
        view: uiState.view,
        planSub: uiState.planSub,
        studyCourse: uiState.studyCourse,
        studySub: uiState.studySub,
        pace: uiState.pace,
        doneMap: uiState.doneMap,
        stepDoneMap: uiState.stepDoneMap,
        customStepsByBlock: uiState.customStepsByBlock,
        expandedBlocks: uiState.expandedBlocks,
        skippedIds: uiState.skippedIds,
        durationOverrides: uiState.durationOverrides,
        customActivities: uiState.customActivities,
        trackedSecondsToday: uiState.trackedSecondsToday,
        trackedSecondsByBlock: uiState.trackedSecondsByBlock,
        completedCollapsed: uiState.completedCollapsed,
        seenNotifIds: uiState.seenNotifIds,
      })
    );
    localStorage.setItem(
      SEMESTER_STORE_KEY,
      JSON.stringify({
        roadmapDoneMap: uiState.roadmapDoneMap,
        studyConfidence: uiState.studyConfidence,
        studyChecklistDone: uiState.studyChecklistDone,
      })
    );
  } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('is-visible'), 2500);
}

function triggerAnim(el, className, durationMs = 650) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  clearTimeout(el._animT);
  el._animT = setTimeout(() => el.classList.remove(className), durationMs);
}

function burstConfetti(originEl, count = 12) {
  if (!originEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = PALETTE_CONFETTI[uiState.palette] || PALETTE_CONFETTI.sage;

  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'confetti-dot';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const dist = 30 + Math.random() * 44;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 14;
    const isPill = i % 2 === 0;
    dot.style.left = `${cx}px`;
    dot.style.top = `${cy}px`;
    dot.style.width = isPill ? '8px' : '6px';
    dot.style.height = isPill ? '4.5px' : '6px';
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    dot.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    dot.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 320)}deg`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 760);
  }
}

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.14;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.14, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.52);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.55);
    });
  } catch (e) {}
}

function notifyTimerDone(title, body) {
  playChime();
  if (navigator.vibrate) {
    try { navigator.vibrate([180, 90, 180]); } catch (e) {}
  }
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body, icon: './icon.svg' });
    } catch (e) {}
  }
}

/* ==========================================================================
   Notifications Bell & Drawer
   ========================================================================== */

function renderNotifications() {
  const notifs = planData.notifications || [];
  const seen = new Set(uiState.seenNotifIds);
  const hasUnread = notifs.some((n) => !seen.has(n.id));
  const dot = document.getElementById('notif-dot');
  if (dot) dot.classList.toggle('is-hidden', !hasUnread);

  const permBtn = document.getElementById('btn-enable-browser-notif');
  if (permBtn) {
    if (!('Notification' in window)) {
      permBtn.textContent = 'Calendar alerts active';
      permBtn.disabled = true;
    } else if (Notification.permission === 'granted') {
      permBtn.textContent = 'Timer alerts ON';
    } else if (Notification.permission === 'denied') {
      permBtn.textContent = 'Blocked in browser';
    } else {
      permBtn.textContent = 'Enable timer alerts';
    }
  }

  const host = document.getElementById('notif-list');
  if (!host) return;
  if (!notifs.length) {
    host.innerHTML = `<div class="cal-empty">No new alerts right now. Daily sync runs at 07:00 CET.</div>`;
    return;
  }
  host.innerHTML = notifs
    .map(
      (n) => `
      <div class="notif-item">
        <div style="min-width:0">
          <div class="notif-title">${n.title}</div>
          <p class="notif-body">${n.body}</p>
          ${n.url ? `<a href="${n.url}" target="_blank" rel="noopener" class="link-pill is-primary" style="margin-top:8px">Open Master Doc ${ICONS.arrowUpRight}</a>` : ''}
        </div>
        <span class="notif-time">${n.time || ''}</span>
      </div>
    `
    )
    .join('');
}

/* ==========================================================================
   Focus Clock / Study Timer
   ========================================================================== */

function formatMMSS(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function formatMinutesCompact(mins) {
  const m = Math.max(0, Math.round(mins));
  if (m >= 60) {
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h}h ${rem}m` : `${h}h`;
  }
  return `${m}m`;
}

function computeStudyTimeStats(schedule) {
  const blocks = schedule || buildSchedule();
  let plannedStudySec = 0;
  let studiedSec = 0;
  let remainingStudySec = 0;

  blocks.forEach((b) => {
    if (b.kind !== 'study') return;
    const plannedSec = Math.max(0, Number(b.duration || 0) * 60);
    plannedStudySec += plannedSec;
    const steps = getStepsForBlock(b);
    const stepsDone = steps.filter((s) => uiState.stepDoneMap[s.id]).length;
    let manualCreditSec = 0;
    if (b.done) {
      manualCreditSec = plannedSec;
    } else if (steps.length > 0 && stepsDone > 0) {
      manualCreditSec = Math.round((stepsDone / steps.length) * plannedSec);
    }
    const timerSec = Math.max(0, Number(uiState.trackedSecondsByBlock[b.id] || 0));
    const effectiveSec = Math.max(manualCreditSec, timerSec);
    studiedSec += effectiveSec;
    remainingStudySec += Math.max(0, plannedSec - effectiveSec);
  });

  // Add any unattached Focus Clock sprint seconds (and subtract from remaining study)
  const freeSec = Math.max(0, Number(uiState.trackedSecondsByBlock.__free__ || 0));
  studiedSec += freeSec;
  remainingStudySec = Math.max(0, remainingStudySec - freeSec);

  return {
    plannedStudyMins: Math.round(plannedStudySec / 60),
    studiedMins: Math.round(studiedSec / 60),
    remainingStudyMins: Math.round(remainingStudySec / 60),
  };
}

function updateTrackedMetric(schedule) {
  const stats = computeStudyTimeStats(schedule);
  const studyEl = document.getElementById('metric-study');
  if (studyEl) {
    const chip = studyEl.parentElement;
    if (stats.plannedStudyMins > 0 && stats.remainingStudyMins <= 0) {
      studyEl.textContent = 'All study done';
      chip.classList.add('is-study-done');
    } else {
      studyEl.textContent = `${formatMinutesCompact(stats.remainingStudyMins)} study left`;
      chip.classList.remove('is-study-done');
    }
  }

  const loggedEl = document.getElementById('metric-logged');
  if (loggedEl) {
    const chip = loggedEl.parentElement;
    loggedEl.textContent = `${formatMinutesCompact(stats.studiedMins)} studied`;
    chip.classList.toggle('is-study-done', stats.studiedMins > 0);
  }
}

function renderTimerUi() {
  const clockEl = document.getElementById('timer-clock');
  const ringEl = document.getElementById('timer-ring');
  const phaseEl = document.getElementById('timer-phase-label');
  const kickerEl = document.getElementById('timer-kicker');
  const titleEl = document.getElementById('timer-task-title');
  const toggleBtn = document.getElementById('btn-timer-toggle');

  if (!clockEl) return;
  clockEl.textContent = formatMMSS(timerState.remainingSec);
  const frac = timerState.totalSec > 0 ? timerState.remainingSec / timerState.totalSec : 0;
  const circ = 314.16;
  ringEl.style.strokeDashoffset = String(circ * (1 - frac));
  phaseEl.textContent = timerState.phase === 'break' ? 'Break' : 'Focus';
  kickerEl.textContent = timerState.running
    ? (timerState.phase === 'break' ? 'Pomodoro Break · Running' : 'Focus Timer · Running')
    : 'Focus Timer · Paused';
  titleEl.textContent = timerState.title;

  toggleBtn.innerHTML = timerState.running
    ? `<span class="btn-icon">${ICONS.pause}</span><span>Pause</span>`
    : `<span class="btn-icon">${ICONS.play}</span><span>Start</span>`;

  document.querySelectorAll('[data-timer-mode]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.timerMode === timerState.mode);
  });
  updateTrackedMetric();
}

function stopTimerInterval() {
  if (timerState.intervalId) {
    clearInterval(timerState.intervalId);
    timerState.intervalId = null;
  }
  timerState.running = false;
}

function loadBlockIntoTimer(block, autoStart = false) {
  stopTimerInterval();
  timerState.blockId = block ? block.id : null;
  timerState.title = block ? `${block.course ? block.course + ' — ' : ''}${block.title}` : 'Focused Study Sprint';
  timerState.blockDurationMin = block ? Math.max(15, Number(block.duration || 45)) : 25;
  timerState.phase = 'focus';
  const mins = timerState.mode === 'pomo' ? 25 : timerState.blockDurationMin;
  timerState.totalSec = mins * 60;
  timerState.remainingSec = mins * 60;

  const card = document.getElementById('timer-card');
  card.classList.remove('is-hidden');
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  renderTimerUi();
  if (autoStart) toggleTimerRunning();
}

function setTimerMode(mode) {
  stopTimerInterval();
  timerState.mode = mode;
  timerState.phase = 'focus';
  const mins = mode === 'pomo' ? 25 : timerState.blockDurationMin;
  timerState.totalSec = mins * 60;
  timerState.remainingSec = mins * 60;
  renderTimerUi();
  showToast(mode === 'pomo' ? 'Switched to 25 / 5 Pomodoro.' : `Switched to full block (${mins} min).`);
}

function toggleTimerRunning() {
  if (timerState.running) {
    stopTimerInterval();
    renderTimerUi();
    return;
  }
  timerState.running = true;
  timerState.intervalId = setInterval(() => {
    if (timerState.remainingSec > 0) {
      timerState.remainingSec -= 1;
      if (timerState.phase === 'focus') {
        uiState.trackedSecondsToday += 1;
        const bKey = timerState.blockId || '__free__';
        uiState.trackedSecondsByBlock[bKey] = Number(uiState.trackedSecondsByBlock[bKey] || 0) + 1;
        if (uiState.trackedSecondsToday % 15 === 0) saveUiState();
      }
      renderTimerUi();
    } else {
      stopTimerInterval();
      saveUiState();
      const card = document.getElementById('timer-card');
      burstConfetti(card, 18);
      if (timerState.mode === 'pomo' && timerState.phase === 'focus') {
        notifyTimerDone('25 min Focus complete!', 'Take a 5-minute stretch break.');
        timerState.phase = 'break';
        timerState.totalSec = 5 * 60;
        timerState.remainingSec = 5 * 60;
        renderTimerUi();
        showToast('Focus sprint done — 5 min break ready!');
      } else if (timerState.mode === 'pomo' && timerState.phase === 'break') {
        notifyTimerDone('Break over!', 'Ready for the next 25-minute focus sprint.');
        timerState.phase = 'focus';
        timerState.totalSec = 25 * 60;
        timerState.remainingSec = 25 * 60;
        renderTimerUi();
        showToast('Break finished — ready for next sprint!');
      } else {
        notifyTimerDone('Study block finished!', timerState.title);
        showToast('Timer complete — tap Finish & Check Off!');
        renderTimerUi();
      }
    }
  }, 1000);
  renderTimerUi();
}

/* ==========================================================================
   Palette, Views & Flexible Day Engine
   ========================================================================== */

function setPalette(name, fromClick = false) {
  uiState.palette = name;
  document.body.setAttribute('data-palette', name);
  document.querySelectorAll('[data-set-palette]').forEach((btn) => {
    const selected = btn.dataset.setPalette === name;
    btn.classList.toggle('is-selected', selected);
    if (selected && fromClick) {
      triggerAnim(btn, 'anim-ripple', 500);
      burstConfetti(btn, 7);
    }
  });
  saveUiState();
}

function setView(viewName, fromClick = false) {
  uiState.view = viewName;
  const animByView = {
    today: 'anim-sun',
    calendar: 'anim-calendar',
    deadlines: 'anim-deadlines',
    study: 'anim-study',
    courses: 'anim-courses',
  };
  document.querySelectorAll('[data-view]').forEach((btn) => {
    const active = btn.dataset.view === viewName;
    btn.classList.toggle('is-active', active);
    if (active && fromClick) {
      const iconAnim = animByView[viewName];
      if (iconAnim) triggerAnim(btn, iconAnim, 640);
      triggerAnim(btn, 'anim-pop', 360);
    }
  });
  ['today', 'calendar', 'deadlines', 'study', 'courses'].forEach((v) => {
    const panel = document.getElementById(`view-${v}`);
    if (panel) panel.classList.toggle('is-hidden', v !== viewName);
  });
  if (viewName === 'calendar') renderCalendar();
  if (viewName === 'deadlines') setPlanSub(uiState.planSub);
  if (viewName === 'study') renderStudy();
  saveUiState();
}

function setPlanSub(subName) {
  uiState.planSub = subName;
  document.querySelectorAll('[data-plan-sub]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.planSub === subName);
  });
  const z = document.getElementById('subview-zeitachse');
  const d = document.getElementById('subview-deadlines');
  if (z && d) {
    z.classList.toggle('is-hidden', subName !== 'zeitachse');
    d.classList.toggle('is-hidden', subName !== 'deadlines');
  }
  saveUiState();
}

function setPace(pace) {
  uiState.pace = pace;
  Object.keys(uiState.durationOverrides).forEach((id) => {
    if (id.startsWith('study-')) delete uiState.durationOverrides[id];
  });
  document.querySelectorAll('[data-pace]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.pace === pace);
  });
  saveUiState();
  renderToday();
  if (uiState.view === 'calendar') renderCalendar();
  const labels = {
    light: 'Lighter study pace active — blocks trimmed for breathing room.',
    normal: 'Balanced study pace active.',
    deep: 'Focused study pace active — extended study blocks.',
  };
  showToast(labels[pace] || 'Pace updated.');
}

function parseMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return null;
  const [h, m] = hhmm.split(':').map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
}

function formatClock(totalMins) {
  const h = Math.floor(totalMins / 60) % 24;
  const m = totalMins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function effectiveDuration(block) {
  if (uiState.durationOverrides[block.id] != null) {
    return Math.max(15, Math.min(240, Number(uiState.durationOverrides[block.id])));
  }
  const base = Number(block.duration || 45);
  if (block.kind !== 'study') return base;
  if (uiState.pace === 'light') return Math.max(20, Math.round((base * 0.65) / 5) * 5);
  if (uiState.pace === 'deep') return Math.min(120, Math.round((base * 1.3) / 5) * 5);
  return base;
}

function getStepsForBlock(block) {
  const base = Array.isArray(block.steps) ? block.steps : [];
  const custom = Array.isArray(uiState.customStepsByBlock[block.id]) ? uiState.customStepsByBlock[block.id] : [];
  return [...base, ...custom];
}

function buildSchedule() {
  const skippedSet = new Set(uiState.skippedIds);
  const defaultBlocks = (planData.blocks || []).filter((b) => !skippedSet.has(b.id));

  let studySeen = 0;
  const filteredDefaults = defaultBlocks.filter((b) => {
    if (b.kind === 'study') {
      studySeen += 1;
      if (uiState.pace === 'light' && studySeen > 3) return false;
    }
    return true;
  });

  const combined = [...filteredDefaults, ...(uiState.customActivities || [])];

  const fixed = [];
  const flexStudy = [];
  const flexLife = [];

  combined.forEach((b) => {
    const dur = effectiveDuration(b);
    const startMin = parseMinutes(b.fixedTime);
    if (startMin !== null) {
      fixed.push({ ...b, duration: dur, startMin, endMin: startMin + dur });
    } else if (b.kind === 'study') {
      flexStudy.push({ ...b, duration: dur });
    } else {
      flexLife.push({ ...b, duration: dur });
    }
  });

  fixed.sort((a, b) => a.startMin - b.startMin);

  const flexQueue = [];
  let si = 0, li = 0;
  while (si < flexStudy.length || li < flexLife.length) {
    if (si < flexStudy.length) flexQueue.push(flexStudy[si++]);
    if (si < flexStudy.length && li < flexLife.length && flexQueue.length === 1) {
      flexQueue.push(flexStudy[si++]);
    }
    if (li < flexLife.length) flexQueue.push(flexLife[li++]);
  }

  const placed = [...fixed];
  let cursor = 9 * 60;

  function overlapsFixed(start, end) {
    return fixed.find((f) => start < f.endMin + 10 && end + 10 > f.startMin);
  }

  flexQueue.forEach((item) => {
    const dur = item.duration;
    while (true) {
      if (cursor >= 12 * 60 + 20 && cursor < 13 * 60 + 30) cursor = 13 * 60 + 30;
      const blocker = overlapsFixed(cursor, cursor + dur);
      if (!blocker) {
        placed.push({ ...item, startMin: cursor, endMin: cursor + dur });
        cursor += dur + 15;
        break;
      }
      cursor = blocker.endMin + 15;
    }
  });

  placed.sort((a, b) => a.startMin - b.startMin);
  return placed.map((item) => ({
    ...item,
    timeLabel: `${formatClock(item.startMin)} – ${formatClock(item.endMin)}`,
    done: Boolean(uiState.doneMap[item.id]),
  }));
}

function renderToday() {
  const schedule = buildSchedule();
  const total = schedule.length;
  const completed = schedule.filter((b) => b.done).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  const circ = 289.03;
  document.getElementById('ring-progress').style.strokeDashoffset = String(circ * (1 - pct / 100));
  document.getElementById('ring-pct').textContent = `${pct}%`;
  document.getElementById('ring-frac').textContent = `${completed} / ${total}`;

  const uniMins = schedule.filter((b) => b.kind === 'uni').reduce((s, b) => s + b.duration, 0);
  const lifeMins = schedule.filter((b) => b.kind === 'sport' || b.kind === 'break').reduce((s, b) => s + b.duration, 0);

  updateTrackedMetric(schedule);
  const uniEl = document.getElementById('metric-uni');
  if (uniEl) {
    uniEl.parentElement.classList.toggle('is-hidden', uniMins === 0);
    uniEl.textContent = `${(uniMins / 60).toFixed(1)}h uni`;
  }
  document.getElementById('metric-life').textContent = lifeMins ? `${lifeMins}m sport & breaks` : 'Add sport or breaks';

  document.querySelectorAll('[data-pace]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.pace === uiState.pace);
  });

  const headline = document.getElementById('hero-headline');
  if (total === 0) {
    headline.textContent = 'Wide-open day — add only what you want';
  } else if (completed === total) {
    headline.textContent = 'All blocks finished for today';
  } else if (completed > 0) {
    headline.textContent = `${total - completed} block${total - completed === 1 ? '' : 's'} left in today's flow`;
  } else if (uiState.pace === 'light') {
    headline.textContent = 'Lighter study day active';
  } else if (uiState.pace === 'deep') {
    headline.textContent = 'Focused study day ready';
  } else {
    headline.textContent = 'Your day is balanced and ready';
  }

  const nextDl = (planData.deadlines || [])[0];
  document.getElementById('hero-subline').textContent = nextDl
    ? `Next deadline in ${nextDl.days_left} days — ${nextDl.course}`
    : 'No urgent deadlines — great day to stay ahead';

  const restoreBtn = document.getElementById('btn-restore-skipped');
  if (restoreBtn) {
    const skippedCount = uiState.skippedIds.length;
    restoreBtn.classList.toggle('is-hidden', skippedCount === 0);
    restoreBtn.textContent = `Restore ${skippedCount} skipped`;
  }

  const bannerHost = document.getElementById('fresh-upload-banner');
  const fu = planData.fresh_upload;
  if (fu && fu.filename) {
    bannerHost.innerHTML = `
      <div class="upload-banner">
        <div class="upload-left">
          <div class="upload-icon-box">${ICONS.upload}</div>
          <div style="min-width:0">
            <div class="upload-kicker">Latest Moodle Material · ${fu.date || 'Recent'}</div>
            <div class="upload-name">${fu.filename} — ${fu.course}</div>
          </div>
        </div>
        ${fu.master_doc_url ? `<a href="${fu.master_doc_url}" target="_blank" rel="noopener" class="link-pill is-primary">Master Doc ${ICONS.arrowUpRight}</a>` : ''}
      </div>
    `;
  } else {
    bannerHost.innerHTML = '';
  }

  const list = document.getElementById('timeline-container');
  list.innerHTML = '';

  if (schedule.length === 0) {
    list.innerHTML = `<div class="cal-empty">No blocks scheduled right now. Tap <strong>Restore skipped</strong> or <strong>Adjust / Add</strong> above.</div>`;
    return;
  }

  function createBlockCard(b) {
    const km = KIND_META[b.kind] || KIND_META.study;
    const iconSvg = ICONS[b.icon] || ICONS[km.icon] || ICONS.book;
    const isCustom = uiState.customActivities.some((c) => c.id === b.id);
    const canAdjustDur = b.kind !== 'uni' || isCustom;
    const steps = getStepsForBlock(b);
    const stepsDone = steps.filter((s) => uiState.stepDoneMap[s.id]).length;
    const isExpanded = Boolean(uiState.expandedBlocks[b.id]);
    const showTools = b.kind === 'study' || steps.length > 0;

    const card = document.createElement('article');
    card.className = `block-card${b.done ? ' is-done' : ''}${showTools ? ' has-steps' : ''}`;
    card.innerHTML = `
      <div class="block-top-row">
        <div class="block-main">
          <div class="block-icon" style="background:${km.bg}; color:${km.ink};">
            ${b.done ? ICONS.check : iconSvg}
          </div>
          <div class="block-content">
            <div class="block-meta">
              <span class="time-tag">${b.timeLabel}</span>
              <span class="cat-tag" style="background:${km.bg}; color:${km.ink};">${b.course || km.label}</span>
              <span class="dur-tag">${b.duration} min</span>
            </div>
            <h4 class="block-title">${b.title}</h4>
            <p class="block-detail">${b.detail || ''}</p>
            ${showTools ? `
              <div class="block-tools-row">
                <button type="button" class="mini-pill-btn${isExpanded ? ' is-active' : ''}" data-expand-id="${b.id}">
                  ${ICONS.listCheck}
                  <span>Plan · ${stepsDone}/${steps.length} steps</span>
                </button>
                ${b.kind === 'study' && !b.done ? `
                  <button type="button" class="mini-pill-btn" data-timer-block="${b.id}">
                    ${ICONS.clock}
                    <span>Start Timer</span>
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>
        </div>
        <div class="block-actions">
          ${canAdjustDur && !b.done ? `
            <div class="dur-stepper" aria-label="Adjust duration">
              <button type="button" class="step-btn" data-step-id="${b.id}" data-delta="-15" title="15 minutes less" aria-label="15 minutes less">−</button>
              <span class="step-val">${b.duration}m</span>
              <button type="button" class="step-btn" data-step-id="${b.id}" data-delta="15" title="15 minutes more" aria-label="15 minutes more">+</button>
            </div>
          ` : ''}
          <button type="button" class="remove-btn" data-skip-id="${b.id}" data-is-custom="${isCustom ? '1' : '0'}" title="${isCustom ? 'Remove activity' : 'Skip for today'}" aria-label="${isCustom ? 'Remove activity' : 'Skip for today'}">
            ${ICONS.close}
          </button>
          <button type="button" class="check-btn${b.done ? ' is-checked' : ''}" data-toggle-id="${b.id}">
            ${b.done ? `${ICONS.check}<span>Done</span>` : `${ICONS.circle}<span>Mark done</span>`}
          </button>
        </div>
      </div>
      ${showTools && isExpanded ? `
        <div class="steps-drawer">
          <div class="mini-progress-track">
            <div class="mini-progress-fill" style="width:${steps.length ? Math.round((stepsDone / steps.length) * 100) : 0}%"></div>
          </div>
          <ul class="step-checklist">
            ${steps.map((s) => {
              const checked = Boolean(uiState.stepDoneMap[s.id]);
              return `
                <li class="step-row${checked ? ' is-checked' : ''}" data-block-id="${b.id}" data-step-toggle="${s.id}">
                  <span class="step-box">${ICONS.check}</span>
                  <span class="step-text">${s.text}</span>
                </li>
              `;
            }).join('')}
          </ul>
          <form class="add-step-form" data-add-step-block="${b.id}">
            <input type="text" class="add-step-input" placeholder="+ Add your own step (e.g. Read pp. 12–24)" required />
            <button type="submit" class="btn-ghost">Add</button>
          </form>
        </div>
      ` : ''}
    `;
    return card;
  }

  // Feature 1: Active blocks always stay at the top; completed blocks sink into
  // a compact collapsible "Completed today" section at the bottom (auto-collapsed at 2+).
  const activeBlocks = schedule.filter((b) => !b.done);
  const doneBlocks = schedule.filter((b) => b.done);

  if (activeBlocks.length === 0 && doneBlocks.length > 0) {
    const allDoneBanner = document.createElement('div');
    allDoneBanner.className = 'cal-empty';
    allDoneBanner.innerHTML = 'Everything on your list is checked off for today — great work, Friedrich!';
    list.appendChild(allDoneBanner);
  } else {
    activeBlocks.forEach((b) => list.appendChild(createBlockCard(b)));
  }

  if (doneBlocks.length > 0) {
    const isCollapsed = uiState.completedCollapsed !== null ? uiState.completedCollapsed : doneBlocks.length >= 2;
    const doneMins = doneBlocks.reduce((sum, b) => sum + Number(b.duration || 0), 0);

    const doneSection = document.createElement('div');
    doneSection.className = `completed-section${isCollapsed ? ' is-collapsed' : ''}`;
    doneSection.innerHTML = `
      <button type="button" class="completed-toggle" id="btn-toggle-completed" aria-expanded="${isCollapsed ? 'false' : 'true'}">
        <span class="completed-toggle-left">
          <span class="completed-check-badge">${ICONS.check}</span>
          <span>Completed today (${doneBlocks.length})</span>
          <span class="completed-meta-pill">${formatMinutesCompact(doneMins)}</span>
        </span>
        <span class="completed-chevron">${ICONS.chevDown}</span>
      </button>
      <div class="completed-body"></div>
    `;
    const doneBody = doneSection.querySelector('.completed-body');
    doneBlocks.forEach((b) => doneBody.appendChild(createBlockCard(b)));
    doneSection.querySelector('#btn-toggle-completed').addEventListener('click', () => {
      uiState.completedCollapsed = !isCollapsed;
      saveUiState();
      renderToday();
    });
    list.appendChild(doneSection);
  }

  // Expand / collapse step-by-step plan
  list.querySelectorAll('[data-expand-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.expandId;
      uiState.expandedBlocks[id] = !uiState.expandedBlocks[id];
      saveUiState();
      renderToday();
    });
  });

  // Start Focus Timer on specific study block
  list.querySelectorAll('[data-timer-block]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const block = schedule.find((x) => x.id === btn.dataset.timerBlock);
      if (block) loadBlockIntoTimer(block, true);
    });
  });

  // Toggle individual sub-step checkbox (proportionally credits study time & auto-completes when all ticked)
  list.querySelectorAll('[data-step-toggle]').forEach((row) => {
    row.addEventListener('click', () => {
      const stepId = row.dataset.stepToggle;
      const blockId = row.dataset.blockId;
      const beforeStats = computeStudyTimeStats(schedule);
      const nowChecked = !uiState.stepDoneMap[stepId];
      uiState.stepDoneMap[stepId] = nowChecked;
      if (nowChecked) burstConfetti(row.querySelector('.step-box'), 7);

      let autoFinished = false;
      const blk = schedule.find((x) => x.id === blockId);
      if (blk) {
        const allSteps = getStepsForBlock(blk);
        const allChecked = allSteps.length > 0 && allSteps.every((s) => uiState.stepDoneMap[s.id]);
        if (allChecked && !uiState.doneMap[blockId]) {
          uiState.doneMap[blockId] = true;
          autoFinished = true;
          burstConfetti(document.querySelector('.ring-wrap'), 18);
        } else if (!allChecked && uiState.doneMap[blockId]) {
          uiState.doneMap[blockId] = false;
        }
      }
      saveUiState();
      const afterStats = computeStudyTimeStats();
      const deltaMin = afterStats.studiedMins - beforeStats.studiedMins;
      renderToday();

      if (autoFinished) {
        showToast(deltaMin > 0
          ? `All steps done — block moved to Completed (+${deltaMin}m credited)!`
          : 'All steps checked — block moved to Completed!');
      } else if (nowChecked && deltaMin > 0) {
        showToast(`Step checked — +${deltaMin}m study credited.`);
      }
    });
  });

  // Add custom sub-step to a block
  list.querySelectorAll('[data-add-step-block]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const blockId = form.dataset.addStepBlock;
      const input = form.querySelector('input');
      const text = input.value.trim();
      if (!text) return;
      if (!uiState.customStepsByBlock[blockId]) uiState.customStepsByBlock[blockId] = [];
      uiState.customStepsByBlock[blockId].push({ id: `cs-${Date.now()}`, text });
      uiState.doneMap[blockId] = false;
      saveUiState();
      renderToday();
      showToast('Added step to your study plan.');
    });
  });

  // Check off entire block (moves to Completed today + credits planned study minutes!)
  list.querySelectorAll('[data-toggle-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleId;
      const beforeStats = computeStudyTimeStats(schedule);
      const nowDone = !uiState.doneMap[id];
      if (nowDone) burstConfetti(btn, 14);
      uiState.doneMap[id] = nowDone;
      if (nowDone) {
        uiState.expandedBlocks[id] = false;
      }
      saveUiState();
      const updated = buildSchedule();
      const afterStats = computeStudyTimeStats(updated);
      const deltaMin = afterStats.studiedMins - beforeStats.studiedMins;
      renderToday();

      const ringWrap = document.querySelector('.ring-wrap');
      if (nowDone) {
        triggerAnim(ringWrap, 'anim-jiggle', 540);
        const allDone = updated.length > 0 && updated.every((x) => x.done);
        if (allDone) {
          burstConfetti(ringWrap, 22);
          showToast('100% done for today — enjoy your evening!');
        } else if (deltaMin > 0) {
          showToast(`Done! +${deltaMin}m credited & moved to Completed.`);
        } else {
          showToast('Moved to Completed today.');
        }
      } else {
        showToast('Moved back to Today\'s Flow.');
      }
    });
  });

  // Adjust block duration (-15m / +15m)
  list.querySelectorAll('[data-step-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.stepId;
      const delta = Number(btn.dataset.delta);
      const currentBlock = schedule.find((x) => x.id === id);
      if (!currentBlock) return;
      const nextDur = Math.max(15, Math.min(240, currentBlock.duration + delta));
      if (nextDur === currentBlock.duration) return;
      uiState.durationOverrides[id] = nextDur;
      saveUiState();
      renderToday();
      const newVal = document.querySelector(`[data-step-id="${id}"]`)?.parentElement;
      triggerAnim(newVal, 'anim-squish', 360);
      showToast(`${delta > 0 ? 'Extended' : 'Shortened'} to ${nextDur} min and rebalanced.`);
    });
  });

  // Skip or remove block
  list.querySelectorAll('[data-skip-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.skipId;
      const isCustom = btn.dataset.isCustom === '1';
      if (isCustom) {
        uiState.customActivities = uiState.customActivities.filter((a) => a.id !== id);
        delete uiState.durationOverrides[id];
        delete uiState.doneMap[id];
        showToast('Activity removed and day rebalanced.');
      } else {
        if (!uiState.skippedIds.includes(id)) uiState.skippedIds.push(id);
        delete uiState.doneMap[id];
        showToast('Skipped for today — tap Restore anytime.');
      }
      saveUiState();
      renderToday();
    });
  });
}

/* ==========================================================================
   Built-in Semester Calendar (Monday-first, Dec 2026 – Mar 2027)
   ========================================================================== */

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function toIsoDate(year, month0, day) {
  return `${year}-${String(month0 + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatLongDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
}

function renderCalendar() {
  const year = uiState.calYear;
  const month = uiState.calMonth;
  document.getElementById('cal-month-label').textContent = `${MONTH_NAMES[month]} ${year}`;

  const eventsByDate = {};
  (planData.calendar_events || []).forEach((ev) => {
    if (!eventsByDate[ev.date]) eventsByDate[ev.date] = [];
    eventsByDate[ev.date].push(ev);
  });

  const firstOfMonth = new Date(year, month, 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const grid = document.getElementById('cal-grid');
  grid.innerHTML = '';

  for (let i = 0; i < totalCells; i++) {
    let cellDay, cellIso, isOutside = false;
    if (i < startOffset) {
      cellDay = prevMonthDays - startOffset + 1 + i;
      isOutside = true;
    } else if (i >= startOffset + daysInMonth) {
      cellDay = i - (startOffset + daysInMonth) + 1;
      isOutside = true;
    } else {
      cellDay = i - startOffset + 1;
      cellIso = toIsoDate(year, month, cellDay);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-cell';

    if (isOutside) {
      btn.classList.add('is-outside');
      btn.disabled = true;
      btn.innerHTML = `<span class="cal-day-num">${cellDay}</span><span class="cal-dot-row"></span>`;
    } else {
      if (cellIso === planData.date_iso) btn.classList.add('is-today');
      if (cellIso === uiState.calSelectedDate) btn.classList.add('is-selected');

      const dayEvs = eventsByDate[cellIso] || [];
      const hasLecture = dayEvs.some((e) => e.type === 'lecture');
      const hasExam = dayEvs.some((e) => e.type === 'exam');
      const hasDeadline = dayEvs.some((e) => e.type === 'deadline');

      const dots = [];
      if (hasLecture) dots.push('<span class="cal-dot is-lecture"></span>');
      if (hasExam) dots.push('<span class="cal-dot is-exam"></span>');
      if (hasDeadline) dots.push('<span class="cal-dot is-deadline"></span>');
      if (!dots.length && cellIso === planData.date_iso) dots.push('<span class="cal-dot is-today"></span>');

      btn.innerHTML = `<span class="cal-day-num">${cellDay}</span><span class="cal-dot-row">${dots.join('')}</span>`;
      btn.addEventListener('click', () => {
        uiState.calSelectedDate = cellIso;
        renderCalendar();
      });
    }
    grid.appendChild(btn);
  }

  renderCalendarDayDetail(uiState.calSelectedDate, eventsByDate[uiState.calSelectedDate] || []);
}

function renderCalendarDayDetail(dateIso, semesterEvents) {
  const isToday = dateIso === planData.date_iso;
  document.getElementById('cal-selected-kicker').textContent = isToday ? "Today's Full Schedule" : 'Semester Schedule';
  document.getElementById('cal-selected-date').textContent = formatLongDate(dateIso);

  const items = [];
  semesterEvents.forEach((ev) => {
    items.push({
      badgeClass: `is-${ev.type}`,
      badgeLabel: ev.type === 'exam' ? 'Exam' : ev.type === 'deadline' ? 'Deadline' : 'Uni Lecture',
      time: ev.end ? `${ev.start} – ${ev.end}` : `Due ${ev.start}`,
      course: ev.course_code ? `${ev.course} (${ev.course_code})` : ev.course,
      title: ev.title,
      meta: ev.room ? (ev.type === 'deadline' ? ev.room : `Room ${ev.room}`) : '',
    });
  });

  if (isToday) {
    const liveBlocks = buildSchedule().filter((b) => b.kind !== 'uni');
    liveBlocks.forEach((b) => {
      items.push({
        badgeClass: `is-${b.kind}`,
        badgeLabel: KIND_META[b.kind]?.label || 'Study',
        time: b.timeLabel,
        course: b.course || KIND_META[b.kind]?.label || '',
        title: b.done ? `${b.title} (Done)` : b.title,
        meta: `${b.duration} min · ${b.detail || ''}`,
      });
    });
  }

  document.getElementById('cal-selected-count').textContent = String(items.length);
  const host = document.getElementById('cal-day-events');

  if (!items.length) {
    host.innerHTML = `<div class="cal-empty">No lectures, exams, or deadlines on this date — open for flexible study, sport, or rest.</div>`;
    return;
  }

  host.innerHTML = items
    .map(
      (it) => `
      <div class="cal-ev-item">
        <div class="cal-ev-top">
          <span class="cal-ev-badge ${it.badgeClass}">${it.badgeLabel}</span>
          <span class="cal-ev-time">${it.time}</span>
        </div>
        <div class="cal-ev-course">${it.course}</div>
        <h5 class="cal-ev-title">${it.title}</h5>
        ${it.meta ? `<p class="cal-ev-room">${it.meta}</p>` : ''}
      </div>
    `
    )
    .join('');
}

/* ==========================================================================
   WS 26/27 Visual Reading & Exam Zeitachse + Deadlines
   ========================================================================== */

function renderRoadmap() {
  const phases = planData.roadmap || [];
  let totalItems = 0;
  let doneItems = 0;
  phases.forEach((p) => {
    (p.items || []).forEach((it) => {
      totalItems += 1;
      if (uiState.roadmapDoneMap[it.id]) doneItems += 1;
    });
  });

  const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
  const pctEl = document.getElementById('roadmap-pct');
  const barEl = document.getElementById('roadmap-bar-fill');
  const lblEl = document.getElementById('roadmap-progress-label');
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (barEl) barEl.style.width = `${pct}%`;
  if (lblEl) lblEl.textContent = `${doneItems} / ${totalItems} chunks done`;

  const host = document.getElementById('roadmap-container');
  if (!host) return;
  host.innerHTML = phases
    .map((p) => {
      const items = p.items || [];
      const phaseDone = items.length > 0 && items.every((it) => uiState.roadmapDoneMap[it.id]);
      return `
        <article class="zeit-phase${phaseDone ? ' is-complete' : ''}">
          <span class="zeit-node" aria-hidden="true"></span>
          <div class="zeit-head">
            <h4 class="zeit-phase-title">${p.phase}</h4>
            <span class="zeit-dates">${p.dates}</span>
          </div>
          <p class="zeit-meta">
            <span class="zeit-pace-pill">${p.pace}</span>
            <span>${p.focus}</span>
          </p>
          <ul class="step-checklist">
            ${items
              .map((it) => {
                const checked = Boolean(uiState.roadmapDoneMap[it.id]);
                return `
                  <li class="step-row${checked ? ' is-checked' : ''}" data-roadmap-toggle="${it.id}">
                    <span class="step-box">${ICONS.check}</span>
                    <span class="step-text">
                      <strong>${it.course}:</strong> ${it.title}
                      <span class="zeit-chunk-tag">${it.chunk}</span>
                    </span>
                  </li>
                `;
              })
              .join('')}
          </ul>
        </article>
      `;
    })
    .join('');

  host.querySelectorAll('[data-roadmap-toggle]').forEach((row) => {
    row.addEventListener('click', () => {
      const id = row.dataset.roadmapToggle;
      const nowChecked = !uiState.roadmapDoneMap[id];
      uiState.roadmapDoneMap[id] = nowChecked;
      if (nowChecked) burstConfetti(row.querySelector('.step-box'), 8);
      saveUiState();
      renderRoadmap();
    });
  });
}

function renderDeadlines() {
  const list = planData.deadlines || [];
  document.getElementById('badge-deadlines').textContent = String(list.length);
  const host = document.getElementById('deadlines-container');
  host.innerHTML = list
    .map((d) => {
      const soon = d.days_left <= 14;
      return `
        <article class="info-card">
          <div>
            <div class="card-top" style="margin-bottom:10px">
              <span class="countdown-pill ${soon ? 'is-soon' : 'is-calm'}">${d.days_left} days left</span>
              <span class="due-text">${d.due}</span>
            </div>
            <div class="course-kicker">${d.course}</div>
            <h4 class="card-title">${d.title}</h4>
            <p class="card-desc">${d.step || ''}</p>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Interactive Exam Study Kits & Active Recall View (sync-safe study_sheets.json)
   ========================================================================== */

function getOrderedStudyCourses() {
  const map = studySheetsData.courses || {};
  const priorityOrder = ['816.232', '816.223', '816.221', '816.213', '816.222', '816.231', '816.212', '816.211'];
  const keys = Object.keys(map);
  return priorityOrder.filter((k) => map[k]).concat(keys.filter((k) => !priorityOrder.includes(k)));
}

function getCourseMasteryStats(course) {
  const qa = course.qa || [];
  const total = qa.length;
  let mastered = 0;
  let ratedSum = 0;
  let ratedCount = 0;
  qa.forEach((_, idx) => {
    const key = `${course.code}-q${idx}`;
    const score = Number(uiState.studyConfidence[key] || 0);
    if (score >= 4) mastered += 1;
    if (score > 0) {
      ratedSum += score;
      ratedCount += 1;
    }
  });
  return {
    total,
    mastered,
    pct: total ? Math.round((mastered / total) * 100) : 0,
    avg: ratedCount ? (ratedSum / ratedCount).toFixed(1) : '—',
  };
}

function openCourseInStudy(code) {
  uiState.studyCourse = code;
  uiState.studySearch = '';
  const searchInput = document.getElementById('study-search');
  if (searchInput) searchInput.value = '';
  setView('study', true);
}

function setStudySub(subName) {
  uiState.studySub = subName;
  document.querySelectorAll('[data-study-sub]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.studySub === subName);
  });
  const revBtn = document.getElementById('btn-study-needs-review');
  if (revBtn) {
    revBtn.classList.toggle('is-hidden', subName !== 'quiz');
    revBtn.classList.toggle('is-active', uiState.studyNeedsReviewOnly);
  }
  const searchEl = document.getElementById('study-search');
  if (searchEl) {
    searchEl.classList.toggle('is-hidden', subName === 'blueprint');
  }
  saveUiState();
  renderStudy();
}

function renderStudy() {
  const strip = document.getElementById('study-course-strip');
  const hero = document.getElementById('study-hero-card');
  const host = document.getElementById('study-content');
  if (!strip || !hero || !host) return;

  const codes = getOrderedStudyCourses();
  if (!codes.length) {
    strip.innerHTML = '';
    hero.innerHTML = `<div class="cal-empty">Study kits are loading…</div>`;
    host.innerHTML = '';
    return;
  }

  if (!studySheetsData.courses[uiState.studyCourse]) {
    uiState.studyCourse = codes[0];
  }

  strip.innerHTML = codes
    .map((code) => {
      const c = studySheetsData.courses[code];
      const st = getCourseMasteryStats(c);
      const active = code === uiState.studyCourse;
      return `
        <button type="button" class="study-course-pill${active ? ' is-active' : ''}" data-pick-study-course="${code}">
          <span>${escapeHtml(c.short_name)}</span>
          <span class="study-pill-pct">${st.pct}%</span>
        </button>
      `;
    })
    .join('');

  strip.querySelectorAll('[data-pick-study-course]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.studyCourse = btn.dataset.pickStudyCourse;
      saveUiState();
      renderStudy();
    });
  });

  const course = studySheetsData.courses[uiState.studyCourse];
  const mastery = getCourseMasteryStats(course);
  const files = course.files || {};

  hero.innerHTML = `
    <div class="study-hero-top">
      <div>
        <div class="upload-kicker">${escapeHtml(course.code)} · ${escapeHtml(course.exam_date || 'WS 26/27')}</div>
        <h3 class="study-hero-title">${escapeHtml(course.short_name)}</h3>
        <p class="study-hero-meta">${escapeHtml(course.exam_format || '')}</p>
      </div>
    </div>
    <p class="study-hero-desc">${escapeHtml(course.big_picture || '')}</p>
    ${course.fun_hook ? `<div class="study-hook-box"><strong>Why it matters:</strong> ${escapeHtml(course.fun_hook)}</div>` : ''}
    <div class="study-hero-bottom">
      <div class="study-readiness-box">
        <div class="roadmap-bar-meta" style="margin-bottom:6px">
          <span class="due-text" style="color:var(--ink-secondary);font-weight:700">Recall Mastery · ${mastery.mastered}/${mastery.total} (Avg ${mastery.avg}/5)</span>
          <span class="roadmap-pct">${mastery.pct}%</span>
        </div>
        <div class="mini-progress-track">
          <div class="mini-progress-fill" style="width:${mastery.pct}%"></div>
        </div>
      </div>
      <div class="course-actions" style="padding-top:0">
        ${files.xlsx ? `<a href="${files.xlsx}" target="_blank" rel="noopener" class="study-file-pill is-excel">${ICONS.table}<span>Excel Sheet</span></a>` : ''}
        ${files.docx ? `<a href="${files.docx}" target="_blank" rel="noopener" class="study-file-pill is-word">${ICONS.fileText}<span>Word Guide</span></a>` : ''}
        ${files.pptx ? `<a href="${files.pptx}" target="_blank" rel="noopener" class="study-file-pill is-slides">${ICONS.slides}<span>Slides Deck</span></a>` : ''}
      </div>
    </div>
  `;

  document.querySelectorAll('[data-study-sub]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.studySub === uiState.studySub);
  });
  const revBtn = document.getElementById('btn-study-needs-review');
  if (revBtn) {
    revBtn.classList.toggle('is-hidden', uiState.studySub !== 'quiz');
    revBtn.classList.toggle('is-active', uiState.studyNeedsReviewOnly);
  }
  const searchEl = document.getElementById('study-search');
  if (searchEl) {
    searchEl.classList.toggle('is-hidden', uiState.studySub === 'blueprint');
  }

  const q = (uiState.studySearch || '').trim().toLowerCase();

  if (uiState.studySub === 'concepts') {
    const cols = course.matrix_columns || ['Concept', 'Source', 'Explanation', 'Example', 'Exam Note'];
    const rows = (course.concepts || []).filter((r) => !q || r.join(' ').toLowerCase().includes(q));
    if (!rows.length) {
      host.innerHTML = `<div class="cal-empty">No concepts matched "${escapeHtml(uiState.studySearch)}".</div>`;
      return;
    }
    host.innerHTML = `<div class="concept-grid">${rows
      .map((r) => `
        <article class="concept-card">
          <div class="concept-head">
            <h4 class="concept-name">${escapeHtml(r[0])}</h4>
            <span class="concept-source" title="${escapeHtml(r[1])}">${escapeHtml(r[1])}</span>
          </div>
          <p class="concept-body">${escapeHtml(r[2])}</p>
          ${r[3] ? `<div class="concept-example"><strong>${escapeHtml(cols[3] || 'Example')}:</strong> ${escapeHtml(r[3])}</div>` : ''}
          ${r[4] ? `<div class="concept-exam-note">${escapeHtml(cols[4] || 'Exam Note')}: ${escapeHtml(r[4])}</div>` : ''}
        </article>
      `)
      .join('')}</div>`;
  } else if (uiState.studySub === 'quiz') {
    const qaList = (course.qa || [])
      .map((item, idx) => ({ item, idx, key: `${course.code}-q${idx}` }))
      .filter(({ item, key }) => {
        if (q && !`${item.topic} ${item.question} ${item.answer} ${item.source}`.toLowerCase().includes(q)) return false;
        if (uiState.studyNeedsReviewOnly) {
          const score = Number(uiState.studyConfidence[key] || 0);
          return score < 4;
        }
        return true;
      });

    if (!qaList.length) {
      host.innerHTML = `<div class="cal-empty">${uiState.studyNeedsReviewOnly ? 'Every card here is rated 4–5 (Mastered)!' : 'No questions match your search.'}</div>`;
      return;
    }

    host.innerHTML = `<div class="recall-list">${qaList
      .map(({ item, idx, key }) => {
        const revealed = Boolean(uiState.revealedQuizIds[key]);
        const conf = Number(uiState.studyConfidence[key] || 0);
        const statusBadge = conf >= 4 ? 'Mastered' : conf === 3 ? 'Review soon' : conf > 0 ? 'Needs focus' : 'Unrated';
        return `
          <article class="recall-card">
            <div class="recall-top">
              <span class="cat-tag" style="background:var(--tonal);color:var(--on-tonal)">Q${idx + 1} · ${escapeHtml(item.topic)}</span>
              <span class="due-text">${statusBadge}${conf ? ` (${conf}/5)` : ''}</span>
            </div>
            <h4 class="recall-q">${escapeHtml(item.question)}</h4>
            <button type="button" class="mini-pill-btn${revealed ? ' is-active' : ''}" data-reveal-q="${key}">
              ${ICONS.eye}
              <span>${revealed ? 'Hide Model Answer' : 'Tap to Reveal Answer'}</span>
            </button>
            ${revealed ? `
              <div class="recall-answer-box">
                <p class="recall-answer-text">${escapeHtml(item.answer)}</p>
                ${item.memory_tip ? `<div class="recall-tip">Memory Trick: ${escapeHtml(item.memory_tip)}</div>` : ''}
                <div class="due-text">Source: ${escapeHtml(item.source || '')}</div>
                <div class="conf-row">
                  <span class="conf-label">Rate confidence:</span>
                  ${[1, 2, 3, 4, 5].map((n) => `
                    <button type="button" class="conf-btn${conf === n ? ' is-active' : ''}" data-conf-key="${key}" data-conf-val="${n}" title="Confidence ${n}/5">${n}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </article>
        `;
      })
      .join('')}</div>`;

    host.querySelectorAll('[data-reveal-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.revealQ;
        uiState.revealedQuizIds[k] = !uiState.revealedQuizIds[k];
        renderStudy();
      });
    });

    host.querySelectorAll('[data-conf-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.confKey;
        const val = Number(btn.dataset.confVal);
        uiState.studyConfidence[k] = val;
        if (val >= 4) burstConfetti(btn, 8);
        saveUiState();
        renderStudy();
      });
    });
  } else if (uiState.studySub === 'sessions') {
    const sessions = (course.sessions || []).filter((s) =>
      !q || `${s.session} ${s.topic_reading} ${s.takeaway} ${s.key_terms} ${s.exam_link}`.toLowerCase().includes(q)
    );
    if (!sessions.length) {
      host.innerHTML = `<div class="cal-empty">No sessions matched "${escapeHtml(uiState.studySearch)}".</div>`;
      return;
    }
    host.innerHTML = `<div class="session-list">${sessions
      .map((s) => {
        const terms = String(s.key_terms || '').split(',').map((t) => t.trim()).filter(Boolean);
        return `
          <article class="session-card">
            <div class="zeit-head">
              <h4 class="concept-name">${escapeHtml(s.topic_reading)}</h4>
              <span class="zeit-dates">${escapeHtml(s.session)}</span>
            </div>
            <p class="concept-body" style="margin-top:6px">${escapeHtml(s.takeaway)}</p>
            ${s.exam_link ? `<div class="concept-exam-note" style="margin-top:6px">Exam Link: ${escapeHtml(s.exam_link)}</div>` : ''}
            ${terms.length ? `<div class="term-pills">${terms.map((t) => `<span class="term-pill">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
          </article>
        `;
      })
      .join('')}</div>`;
  } else {
    // Blueprint tab: Pillars + Head-to-Head Comparisons + Traps vs Tips + Checklist
    const pillarsHtml = (course.pillars || [])
      .map((p, i) => `
        <article class="concept-card">
          <div class="upload-kicker">Pillar 0${i + 1}</div>
          <h4 class="concept-name">${escapeHtml(p.title)}</h4>
          <p class="concept-body">${escapeHtml(p.summary)}</p>
        </article>
      `)
      .join('');

    const cmpHtml = (course.comparisons || [])
      .map((c) => `
        <article class="compare-card">
          <div class="upload-kicker">Head-to-Head Comparison</div>
          <h4 class="concept-name" style="margin-top:2px">${escapeHtml(c.title)}</h4>
          <div class="compare-grid">
            <div class="compare-side">
              <h5>${escapeHtml(c.left_title)}</h5>
              <ul>${(c.left_points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
            </div>
            <div class="compare-side">
              <h5>${escapeHtml(c.right_title)}</h5>
              <ul>${(c.right_points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
            </div>
          </div>
          ${c.takeaway ? `<div class="recall-tip" style="margin-bottom:0">Exam Takeaway: ${escapeHtml(c.takeaway)}</div>` : ''}
        </article>
      `)
      .join('');

    const trapsHtml = (course.traps_vs_tips || [])
      .map((t) => `
        <div class="trap-row">
          <div class="trap-box is-trap"><strong>Avoid:</strong> ${escapeHtml(t.trap)}</div>
          <div class="trap-box is-tip"><strong>Pro Tip:</strong> ${escapeHtml(t.tip)}</div>
        </div>
      `)
      .join('');

    const chkItems = course.checklist || [];
    const chkHtml = chkItems
      .map((txt, idx) => {
        const key = `${course.code}-c${idx}`;
        const checked = Boolean(uiState.studyChecklistDone[key]);
        return `
          <li class="step-row${checked ? ' is-checked' : ''}" data-study-chk="${key}">
            <span class="step-box">${ICONS.check}</span>
            <span class="step-text">${escapeHtml(txt)}</span>
          </li>
        `;
      })
      .join('');

    host.innerHTML = `
      <div class="blueprint-stack">
        <div class="pillar-grid">${pillarsHtml}</div>
        ${cmpHtml}
        <article class="compare-card">
          <div class="upload-kicker" style="margin-bottom:8px">Exam Traps vs. Pro Tips</div>
          <div class="blueprint-stack" style="gap:10px">${trapsHtml}</div>
        </article>
        <article class="compare-card">
          <div class="upload-kicker">Exam-Day Readiness Checklist</div>
          <ul class="step-checklist">${chkHtml}</ul>
        </article>
      </div>
    `;

    host.querySelectorAll('[data-study-chk]').forEach((row) => {
      row.addEventListener('click', () => {
        const k = row.dataset.studyChk;
        const now = !uiState.studyChecklistDone[k];
        uiState.studyChecklistDone[k] = now;
        if (now) burstConfetti(row.querySelector('.step-box'), 7);
        saveUiState();
        renderStudy();
      });
    });
  }
}

function renderCourses() {
  const list = planData.courses || [];
  document.getElementById('badge-courses').textContent = String(list.length);
  const host = document.getElementById('courses-container');
  host.innerHTML = list
    .map((c) => {
      const vis = COURSE_VISUALS[c.code] || { icon: 'book', bg: 'var(--tonal)', ink: 'var(--on-tonal)' };
      const kit = (studySheetsData.courses || {})[c.code];
      const files = kit?.files || {};
      return `
        <article class="info-card">
          <div>
            <div class="card-top" style="margin-bottom:12px">
              <div class="course-icon-badge" style="background:${vis.bg}; color:${vis.ink};">
                ${ICONS[vis.icon] || ICONS.book}
              </div>
              <span class="due-text">${c.code} · ${c.files} files</span>
            </div>
            <h4 class="card-title">${c.name}</h4>
            <p class="card-desc course-latest">Latest: ${c.latest}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div class="course-actions">
              <a href="${c.doc}" target="_blank" rel="noopener" class="link-pill is-primary">Master Doc ${ICONS.arrowUpRight}</a>
              <a href="${c.folder}" target="_blank" rel="noopener" class="link-pill is-secondary">Drive Folder ${ICONS.arrowUpRight}</a>
            </div>
            ${kit ? `
              <div class="course-study-row">
                <button type="button" class="study-file-pill is-hub" data-open-study="${c.code}">${ICONS.gradCap}<span>Study Kit</span></button>
                ${files.xlsx ? `<a href="${files.xlsx}" target="_blank" rel="noopener" class="study-file-pill is-excel">${ICONS.table}<span>Excel</span></a>` : ''}
                ${files.docx ? `<a href="${files.docx}" target="_blank" rel="noopener" class="study-file-pill is-word">${ICONS.fileText}<span>Word</span></a>` : ''}
                ${files.pptx ? `<a href="${files.pptx}" target="_blank" rel="noopener" class="study-file-pill is-slides">${ICONS.slides}<span>Slides</span></a>` : ''}
              </div>
            ` : ''}
          </div>
        </article>
      `;
    })
    .join('');

  host.querySelectorAll('[data-open-study]').forEach((btn) => {
    btn.addEventListener('click', () => openCourseInStudy(btn.dataset.openStudy));
  });
}

function addCustomActivity(kind, title, duration, fixedTime = '') {
  const iconByKind = {
    sport: title.toLowerCase().includes('gym') || title.toLowerCase().includes('train') ? 'dumbbell' : 'run',
    uni: 'campus',
    break: 'coffee',
    study: 'book',
  };
  const newId = `custom-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
  uiState.customActivities.push({
    id: newId,
    kind,
    icon: iconByKind[kind] || 'run',
    course: KIND_META[kind]?.label || 'Activity',
    title,
    detail: fixedTime
      ? `Fixed at ${fixedTime} — rest of your day arranged around it.`
      : kind === 'study'
        ? 'Extra study sprint added by you.'
        : 'Woven between study blocks to keep focus fresh.',
    duration: Number(duration) || 45,
    fixedTime,
    steps: kind === 'study'
      ? [
          { id: `${newId}-s1`, text: 'Set your exact goal for this sprint (pages or topic)' },
          { id: `${newId}-s2`, text: 'Work distraction-free with the Focus Clock' },
          { id: `${newId}-s3`, text: 'Write 3 short takeaway bullets at the end' },
        ]
      : [],
  });
  saveUiState();
  renderToday();
  showToast(`Added "${title}" and rebalanced today.`);
}

async function init() {
  hydrateIcons();

  try {
    const [planRes, studyRes] = await Promise.all([
      fetch('./data/plan.json', { cache: 'no-store' }).catch(() => null),
      fetch('./data/study_sheets.json', { cache: 'no-store' }).catch(() => null),
    ]);
    if (planRes && planRes.ok) {
      const live = await planRes.json();
      if (live && live.blocks) planData = live;
    }
    if (studyRes && studyRes.ok) {
      const sheets = await studyRes.json();
      if (sheets && sheets.courses) studySheetsData = sheets;
    }
  } catch (e) {}

  document.getElementById('date-display').textContent = planData.date_label || '';
  document.getElementById('sync-status').textContent = planData.synced_label || 'AAU Moodle · WS 26';

  loadUiState(planData.date_iso);
  setPalette(uiState.palette);
  setView(uiState.view);
  setPlanSub(uiState.planSub);
  renderNotifications();
  renderToday();
  renderCalendar();
  renderRoadmap();
  renderDeadlines();
  renderStudy();
  renderCourses();
  renderTimerUi();

  // Notification Bell drawer
  document.getElementById('btn-notifs').addEventListener('click', () => {
    const drawer = document.getElementById('notif-drawer');
    const opening = drawer.classList.contains('is-hidden');
    drawer.classList.toggle('is-hidden');
    if (opening) {
      uiState.seenNotifIds = (planData.notifications || []).map((n) => n.id);
      saveUiState();
      renderNotifications();
    }
  });

  document.getElementById('btn-enable-browser-notif').addEventListener('click', async () => {
    if (!('Notification' in window)) return;
    const perm = await Notification.requestPermission();
    renderNotifications();
    showToast(perm === 'granted' ? 'Timer alerts enabled on this device!' : 'Timer alerts blocked — chime & vibrate still work.');
  });

  // Palette swatches
  document.querySelectorAll('[data-set-palette]').forEach((btn) => {
    btn.addEventListener('click', () => setPalette(btn.dataset.setPalette, true));
  });

  // Floating bottom dock tabs
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view, true));
  });

  // Plan subtabs (Zeitachse vs Deadlines)
  document.querySelectorAll('[data-plan-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerAnim(btn, 'anim-squish', 340);
      setPlanSub(btn.dataset.planSub);
    });
  });

  // Study view subtabs & search
  document.querySelectorAll('[data-study-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerAnim(btn, 'anim-squish', 340);
      setStudySub(btn.dataset.studySub);
    });
  });

  const studySearchEl = document.getElementById('study-search');
  if (studySearchEl) {
    studySearchEl.addEventListener('input', (e) => {
      uiState.studySearch = e.target.value;
      renderStudy();
    });
  }

  const revBtn = document.getElementById('btn-study-needs-review');
  if (revBtn) {
    revBtn.addEventListener('click', () => {
      uiState.studyNeedsReviewOnly = !uiState.studyNeedsReviewOnly;
      renderStudy();
    });
  }

  // Interactive progress ring Easter egg
  const ringWrap = document.querySelector('.ring-wrap');
  if (ringWrap) {
    let ringTaps = 0;
    ringWrap.title = 'Tap for a little boost';
    ringWrap.addEventListener('click', () => {
      triggerAnim(ringWrap, 'anim-jiggle', 540);
      burstConfetti(ringWrap, 10);
      showToast(RING_ENCOURAGEMENTS[ringTaps % RING_ENCOURAGEMENTS.length]);
      ringTaps += 1;
    });
  }

  // Study Pace segmented pill
  document.querySelectorAll('[data-pace]').forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerAnim(btn, 'anim-squish', 340);
      setPace(btn.dataset.pace);
    });
  });

  // Focus Timer button & controls
  document.getElementById('btn-open-timer').addEventListener('click', () => {
    const card = document.getElementById('timer-card');
    if (card.classList.contains('is-hidden')) {
      const nextStudy = buildSchedule().find((b) => b.kind === 'study' && !b.done);
      loadBlockIntoTimer(nextStudy || null, false);
    } else {
      card.classList.add('is-hidden');
    }
  });

  document.getElementById('btn-close-timer').addEventListener('click', () => {
    document.getElementById('timer-card').classList.add('is-hidden');
  });

  document.querySelectorAll('[data-timer-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setTimerMode(btn.dataset.timerMode));
  });

  document.getElementById('btn-timer-toggle').addEventListener('click', toggleTimerRunning);

  document.getElementById('btn-timer-plus5').addEventListener('click', () => {
    timerState.remainingSec += 5 * 60;
    timerState.totalSec += 5 * 60;
    renderTimerUi();
    showToast('Added +5 minutes to timer.');
  });

  document.getElementById('btn-timer-reset').addEventListener('click', () => {
    stopTimerInterval();
    const mins = timerState.mode === 'pomo' ? (timerState.phase === 'break' ? 5 : 25) : timerState.blockDurationMin;
    timerState.totalSec = mins * 60;
    timerState.remainingSec = mins * 60;
    renderTimerUi();
  });

  document.getElementById('btn-timer-finish').addEventListener('click', () => {
    stopTimerInterval();
    if (timerState.blockId) {
      uiState.doneMap[timerState.blockId] = true;
      uiState.expandedBlocks[timerState.blockId] = false;
      saveUiState();
      renderToday();
    }
    burstConfetti(document.getElementById('btn-timer-finish'), 18);
    document.getElementById('timer-card').classList.add('is-hidden');
    showToast('Great session — full block credited & moved to Completed!');
  });

  // Composer toggle
  document.getElementById('btn-open-composer').addEventListener('click', () => {
    document.getElementById('activity-composer').classList.toggle('is-hidden');
  });

  // Restore skipped blocks
  document.getElementById('btn-restore-skipped').addEventListener('click', () => {
    uiState.skippedIds = [];
    saveUiState();
    renderToday();
    showToast('Restored all skipped blocks.');
  });

  // Reset today completely
  document.getElementById('btn-reset-today').addEventListener('click', () => {
    uiState.pace = 'normal';
    uiState.skippedIds = [];
    uiState.durationOverrides = {};
    uiState.customActivities = [];
    uiState.doneMap = {};
    uiState.stepDoneMap = {};
    uiState.customStepsByBlock = {};
    uiState.completedCollapsed = null;
    saveUiState();
    renderToday();
    showToast('Today reset to default Moodle & timetable plan.');
  });

  // Quick presets
  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      addCustomActivity(chip.dataset.kind, chip.dataset.title, chip.dataset.dur);
    });
  });

  // Custom activity form
  document.getElementById('custom-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const titleEl = document.getElementById('input-title');
    const title = titleEl.value.trim();
    if (!title) return;
    addCustomActivity(
      document.getElementById('input-kind').value,
      title,
      document.getElementById('input-dur').value,
      document.getElementById('input-time').value
    );
    titleEl.value = '';
    document.getElementById('input-time').value = '';
  });

  // Calendar month navigation
  document.getElementById('cal-prev').addEventListener('click', () => {
    uiState.calMonth -= 1;
    if (uiState.calMonth < 0) {
      uiState.calMonth = 11;
      uiState.calYear -= 1;
    }
    renderCalendar();
  });

  document.getElementById('cal-next').addEventListener('click', () => {
    uiState.calMonth += 1;
    if (uiState.calMonth > 11) {
      uiState.calMonth = 0;
      uiState.calYear += 1;
    }
    renderCalendar();
  });

  document.getElementById('cal-today').addEventListener('click', () => {
    const iso = planData.date_iso || '2026-12-10';
    const [y, m] = iso.split('-').map(Number);
    uiState.calYear = y;
    uiState.calMonth = m - 1;
    uiState.calSelectedDate = iso;
    renderCalendar();
  });

  if ('serviceWorker' in navigator) {
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
    navigator.serviceWorker
      .register('./sw.js?v=6')
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }
}

init();
