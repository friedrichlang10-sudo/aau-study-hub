/* ==========================================================================
   AAU Study Hub — Application Logic, Semester Calendar & Flexible Day Engine
   Bespoke duotone rounded-stroke SVG icon set (zero basic emojis).
   ========================================================================== */

const ICONS = {
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.16"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="4" fill="currentColor" fill-opacity="0.12"/><path d="M8 2.8v3.4M16 2.8v3.4M3.5 9.5h17"/><circle cx="8.5" cy="14" r="1" fill="currentColor"/><circle cx="12" cy="14" r="1" fill="currentColor"/><circle cx="15.5" cy="14" r="1" fill="currentColor"/></svg>`,
  flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 20.5V4.5" /><path d="M5.5 5h11.2c.8 0 1.2.9.7 1.5L15.2 9l2.2 2.5c.5.6.1 1.5-.7 1.5H5.5V5z" fill="currentColor" fill-opacity="0.15"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5L3.5 8l8.5 4.5L20.5 8 12 3.5z" fill="currentColor" fill-opacity="0.16"/><path d="M3.5 12.2l8.5 4.5 8.5-4.5"/><path d="M3.5 16.4l8.5 4.5 8.5-4.5"/></svg>`,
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
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3.5" fill="currentColor" fill-opacity="0.12"/><path d="M12 15.5V8.5M9 11.2l3-3 3 3"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="3.5" width="7" height="11" rx="3.5" fill="currentColor" fill-opacity="0.16"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.8 21h6.4"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="13" width="3.8" height="7" rx="1.2" fill="currentColor" fill-opacity="0.18"/><rect x="10.1" y="9" width="3.8" height="11" rx="1.2" fill="currentColor" fill-opacity="0.18"/><rect x="16.2" y="4.5" width="3.8" height="15.5" rx="1.2" fill="currentColor" fill-opacity="0.18"/></svg>`,
  flask: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.2l-5.2 9.1A2 2 0 0 0 7 20.8h10a2 2 0 0 0 1.7-3L13.5 8.7V3.5" fill="currentColor" fill-opacity="0.13"/><path d="M7.5 15.5h9"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.12"/><path d="M3.8 12h16.4M12 3.5c2.6 2.5 3.8 5.4 3.8 8.5s-1.2 6-3.8 8.5c-2.6-2.5-3.8-5.4-3.8-8.5s1.2-6 3.8-8.5z"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.12"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" fill="currentColor" fill-opacity="0.22"/></svg>`,
  scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8l-2.5 5.5a2.8 2.8 0 0 0 5 0L5 8zM19 8l-2.5 5.5a2.8 2.8 0 0 0 5 0L19 8z" fill="currentColor" fill-opacity="0.15"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.2" cy="8.5" r="3" fill="currentColor" fill-opacity="0.16"/><path d="M3.8 19c.6-3.2 2.8-5 5.4-5s4.8 1.8 5.4 5"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M16.5 14.5c2 0 3.6 1.2 4.1 3.7"/></svg>`,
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

const FALLBACK_PLAN = window.__EMBEDDED_PLAN__ || {
  date_label: 'Thursday, 10 December 2026',
  date_iso: '2026-12-10',
  synced_label: 'Synced with AAU Moodle & Syllabi',
  fresh_upload: {
    date: 'Dec 9',
    course: 'Introduction to Scientific Work',
    filename: '5session introduction to scientific work (1).pdf',
    master_doc_url: 'https://docs.google.com/document/d/1QDFuU0Yid3xmqeTL4Qg18XdTvIZ4fh4-Fx7AMBE6B-A/edit',
  },
  blocks: [
    {
      id: 'uni-816232-2026-12-10',
      kind: 'uni',
      icon: 'chart',
      course: 'Quantitative Methods',
      title: 'Session 5: Bivariate Analysis & Linear Regressions',
      detail: 'Lecture · Room Z.0.19 / Z.0.18 (auto-extracted from syllabus)',
      duration: 195,
      fixedTime: '08:15',
    },
    {
      id: 'study-2026-12-10-1',
      kind: 'study',
      icon: 'chart',
      course: 'Quantitative Methods',
      title: 'Assignment 1 in R (20%)',
      detail: 'Work through QM-Assignment-1 instructions in R using Assignment 1 Template.R.',
      duration: 60,
      fixedTime: '',
    },
    {
      id: 'study-2026-12-10-2',
      kind: 'study',
      icon: 'mic',
      course: 'Qualitative Methods',
      title: 'Interview Guides — 2nd (revised) version',
      detail: 'Revise interview questions using feedback + Brinkmann & Kvale Ch. 7 & 9.',
      duration: 60,
      fixedTime: '',
    },
    {
      id: 'study-2026-12-10-3',
      kind: 'study',
      icon: 'globe',
      course: 'Global Challenges',
      title: 'Review Week 8 Slides & Research Clinic 4',
      detail: 'Summarize key concepts from Week8_Challenges.pdf for your notes.',
      duration: 50,
      fixedTime: '',
    },
    {
      id: 'study-2026-12-10-4',
      kind: 'study',
      icon: 'campus',
      course: 'Intro to Study Program',
      title: 'Early Prep: Final Written Reflection',
      detail: 'Outline reflection notes & reading takeaways from ISP Day 1–3 handouts.',
      duration: 40,
      fixedTime: '',
    },
  ],
  deadlines: [
    { course: 'Qualitative Methods', title: 'Interview Guides — 2nd (revised) version', due: 'Fri, 18 Dec 2026 · 18:00', date_iso: '2026-12-18', days_left: 8, step: 'Polish question sequence & ethics prompts using Brinkmann & Kvale Ch. 7 & 9.' },
    { course: 'Quantitative Methods', title: 'Home Assignment 1 (20%)', due: 'Sun, 20 Dec 2026 · 23:59', date_iso: '2026-12-20', days_left: 10, step: 'Complete R analysis using Assignment 1 Template.R and ESS11 dataset.' },
    { course: 'Quantitative Methods', title: 'Home Assignment 2: Regression Analysis (20%)', due: 'Sun, 17 Jan 2027 · 23:59', date_iso: '2027-01-17', days_left: 38, step: 'Submit R Markdown / R syntax covering OLS regression diagnostics.' },
    { course: 'Intro to Study Program', title: 'Final Written Reflection', due: 'Sun, 17 Jan 2027 · 23:59', date_iso: '2027-01-17', days_left: 38, step: 'Draft key study-program reflection points & link to ISP Day 1–3 handouts.' },
    { course: 'Intro to Scientific Work', title: 'Homework (panels) session 5th', due: 'Tue, 19 Jan 2027 · 23:59', date_iso: '2027-01-19', days_left: 40, step: 'Review Session 5 slides uploaded Dec 9 and prepare panel notes.' },
    { course: 'Intro to Scientific Work', title: 'Your paper here!', due: 'Tue, 19 Jan 2027 · 23:59', date_iso: '2027-01-19', days_left: 40, step: 'Draft paper outline, research question, and bibliography.' },
    { course: 'Qualitative Methods', title: 'Qualitative Methods Term Paper', due: 'Mon, 01 Mar 2027 · 23:59', date_iso: '2027-03-01', days_left: 81, step: 'Document and reflect on your semester empirical research work.' },
  ],
  calendar_events: [
    { id: 'uni-816232-2026-12-10', date: '2026-12-10', start: '08:15', end: '11:30', type: 'lecture', course: 'Quantitative Methods', course_code: '816.232', title: 'Session 5: Bivariate Analysis & Linear Regressions', room: 'Z.0.19 / Z.0.18' },
    { id: 'uni-816222-2026-12-14', date: '2026-12-14', start: '10:00', end: '13:15', type: 'lecture', course: 'State, Law & Society', course_code: '816.222', title: 'Lecture 5: Political Economy, Revolution & Religion (Smith to Lenin)', room: 'HS 11' },
    { id: 'uni-816221-2026-12-15', date: '2026-12-15', start: '08:15', end: '09:45', type: 'lecture', course: 'Theories of Society & Change', course_code: '816.221', title: 'Week 9: Collective Action — Why Do People Participate?', room: 'HS 3' },
    { id: 'uni-816213-2026-12-15', date: '2026-12-15', start: '13:30', end: '15:00', type: 'lecture', course: 'Global Challenges', course_code: '816.213', title: 'Research Clinic IV', room: 'V.1.03' },
    { id: 'uni-816211-2026-12-16', date: '2026-12-16', start: '11:45', end: '15:00', type: 'lecture', course: 'Intro to Study Program', course_code: '816.211', title: 'Social Sciences Changing the World & Career Paths', room: 'AAU Campus (check Moodle vs Fri 18 Dec)' },
    { id: 'uni-816232-2026-12-17', date: '2026-12-17', start: '08:15', end: '11:30', type: 'lecture', course: 'Quantitative Methods', course_code: '816.232', title: 'Session 6: Multivariate Linear Regressions & OLS Assumptions', room: 'Z.0.19 / Z.0.18' },
    { id: 'dl-2026-12-18', date: '2026-12-18', start: '18:00', end: '', type: 'deadline', course: 'Qualitative Methods', title: 'Due: Interview Guides — 2nd (revised) version', room: 'Submit via Moodle' },
    { id: 'dl-2026-12-20', date: '2026-12-20', start: '23:59', end: '', type: 'deadline', course: 'Quantitative Methods', title: 'Due: Home Assignment 1 (20%)', room: 'R Markdown / R syntax via Moodle' },
    { id: 'uni-816232-2027-01-07', date: '2027-01-07', start: '08:15', end: '11:30', type: 'lecture', course: 'Quantitative Methods', course_code: '816.232', title: 'Session 7: Regression Applications & Guest Talks', room: 'Z.0.19 / Z.0.18' },
    { id: 'uni-816223-2027-01-08', date: '2027-01-08', start: '14:45', end: '18:00', type: 'lecture', course: 'Individuals, Groups & Society', course_code: '816.223', title: 'Groups, Power & Deviance', room: 'S.2.05' },
    { id: 'uni-816221-2027-01-12', date: '2027-01-12', start: '08:15', end: '09:45', type: 'lecture', course: 'Theories of Society & Change', course_code: '816.221', title: 'Week 10: Thresholds, Protest Waves & Revolutions', room: 'HS 3' },
    { id: 'uni-816213-2027-01-12', date: '2027-01-12', start: '13:30', end: '15:00', type: 'lecture', course: 'Global Challenges', course_code: '816.213', title: 'Research Clinic V', room: 'V.1.03' },
    { id: 'uni-816231-2027-01-13', date: '2027-01-13', start: '10:00', end: '13:15', type: 'lecture', course: 'Qualitative Methods', course_code: '816.231', title: 'Session 6: Research Design & Data Analysis I', room: 'AAU Campus' },
    { id: 'uni-816223-2027-01-15', date: '2027-01-15', start: '14:45', end: '18:00', type: 'lecture', course: 'Individuals, Groups & Society', course_code: '816.223', title: 'Back-up Session & Review', room: 'HS 3' },
    { id: 'dl-2027-01-17-qm2', date: '2027-01-17', start: '23:59', end: '', type: 'deadline', course: 'Quantitative Methods', title: 'Due: Home Assignment 2 — Regression Analysis (20%)', room: 'Submit via Moodle' },
    { id: 'dl-2027-01-17-isp', date: '2027-01-17', start: '23:59', end: '', type: 'deadline', course: 'Intro to Study Program', title: 'Due: Final Written Reflection', room: 'Submit via Moodle' },
    { id: 'uni-816222-2027-01-18', date: '2027-01-18', start: '10:00', end: '13:15', type: 'lecture', course: 'State, Law & Society', course_code: '816.222', title: 'Lecture 6: Modern Politics — Sociology, Psychology & Pluralism', room: 'HS 11' },
    { id: 'uni-816221-2027-01-19', date: '2027-01-19', start: '08:15', end: '09:45', type: 'lecture', course: 'Theories of Society & Change', course_code: '816.221', title: 'Week 11: Critical Events & Social Transformation', room: 'HS 3' },
    { id: 'uni-816213-2027-01-19', date: '2027-01-19', start: '13:30', end: '15:00', type: 'lecture', course: 'Global Challenges', course_code: '816.213', title: 'Research Clinic VI', room: 'V.1.03' },
    { id: 'dl-2027-01-19-sw', date: '2027-01-19', start: '23:59', end: '', type: 'deadline', course: 'Intro to Scientific Work', title: 'Due: Homework (panels) & Paper Draft', room: 'Submit via Moodle' },
    { id: 'exam-816232-2027-01-21', date: '2027-01-21', start: '10:00', end: '11:30', type: 'exam', course: 'Quantitative Methods', course_code: '816.232', title: 'EXAM: Final In-Class Assignment (40%)', room: 'Z.0.18' },
    { id: 'uni-816223-2027-01-22-rev', date: '2027-01-22', start: '14:45', end: '16:15', type: 'lecture', course: 'Individuals, Groups & Society', course_code: '816.223', title: 'Exam Revision Session', room: 'HS 4' },
    { id: 'exam-816223-2027-01-22', date: '2027-01-22', start: '16:30', end: '18:00', type: 'exam', course: 'Individuals, Groups & Society', course_code: '816.223', title: 'EXAM: Written Examination', room: 'HS 4' },
    { id: 'uni-816212-2027-01-25', date: '2027-01-25', start: '10:00', end: '13:15', type: 'lecture', course: 'Intro to Scientific Work', course_code: '816.212', title: 'Session 6: Integrity, AI & Peer Feedback (verify clock time)', room: 'AAU Campus' },
    { id: 'exam-816221-2027-01-26', date: '2027-01-26', start: '08:15', end: '11:15', type: 'exam', course: 'Theories of Society & Change', course_code: '816.221', title: 'EXAM: First Written Examination (180 min)', room: 'HS 9' },
    { id: 'exam-816213-2027-01-26', date: '2027-01-26', start: '13:30', end: '15:30', type: 'exam', course: 'Global Challenges', course_code: '816.213', title: 'EXAM: Written Examination (120 min, 70%)', room: 'V.1.03' },
    { id: 'uni-816231-2027-01-27', date: '2027-01-27', start: '10:00', end: '13:15', type: 'lecture', course: 'Qualitative Methods', course_code: '816.231', title: 'Session 7: Writing Up Qualitative Research & Closing Discussion', room: 'AAU Campus' },
    { id: 'dl-2027-03-01', date: '2027-03-01', start: '23:59', end: '', type: 'deadline', course: 'Qualitative Methods', title: 'Due: Qualitative Methods Term Paper', room: 'Empirical research documentation & reflection' },
  ],
  courses: [
    { code: '816.231', name: 'Qualitative Methods', files: 15, latest: '7-8_Presentation_Merz_QualMethods.pdf', doc: 'https://docs.google.com/document/d/1wduZeebFl82u6fUG5Lxd31th66zym5lhjMRiqzAGO-s/edit', folder: 'https://drive.google.com/drive/folders/1_9WO9QjclMgENUHL3mwQ0UiD5B-A5wzZ' },
    { code: '816.232', name: 'Quantitative Methods', files: 19, latest: 'QM Slides Day 4 Handout.pdf', doc: 'https://docs.google.com/document/d/18KTQWs1aknojdMJuoB2jAVOw6aPtgC7fBKhAf2I7WyM/edit', folder: 'https://drive.google.com/drive/folders/19TxVbzCbO5mLZdtpChsLXfLdqPFmU1Fj' },
    { code: '816.212', name: 'Intro to Scientific Work', files: 7, latest: '5session introduction to scientific work (1).pdf', doc: 'https://docs.google.com/document/d/1QDFuU0Yid3xmqeTL4Qg18XdTvIZ4fh4-Fx7AMBE6B-A/edit', folder: 'https://drive.google.com/drive/folders/1VS1ZGTxUPhenXB6RBmm6gugil4_2Tqvh' },
    { code: '816.213', name: 'Global Challenges', files: 18, latest: 'Week8_Challenges.pdf', doc: 'https://docs.google.com/document/d/1Jom-09a0TL4MtWQ7UcZzb8iYPixwpmmfcb66ZmFsVJE/edit', folder: 'https://drive.google.com/drive/folders/1z-GNw5OBIOQD3MLeip3zjKO8Nn-TP52B' },
    { code: '816.221', name: 'Theories of Society & Change', files: 9, latest: 'Week8_Theory.pdf', doc: 'https://docs.google.com/document/d/1qJYbODeOphxV5aiyCoyF9Kyau4h0JAyYdEEVqJzO-X4/edit', folder: 'https://drive.google.com/drive/folders/1T-1K7ZlXckpyeLwej4lx21-GShPAJUFR' },
    { code: '816.222', name: 'State, Law & Society', files: 7, latest: 'Beyond Liberalism - Presentation.pdf', doc: 'https://docs.google.com/document/d/1kLFOih4pAkULsLx8mHoWYYcWTTEw4tJi8bxpPS7M44o/edit', folder: 'https://drive.google.com/drive/folders/1ejnCbHY9etm8T40LSmjeJKOpHDGDH-Zg' },
    { code: '816.223', name: 'Individuals, Groups & Society', files: 4, latest: '3_26.11.20_Development II_attachment.pdf', doc: 'https://docs.google.com/document/d/1DAIfAtFISca04idtGTlniFBraHuQz3IxjNXcddpoLVc/edit', folder: 'https://drive.google.com/drive/folders/1f1l3De7nxvR7ZvUUCRxPcPRvLEXa58hP' },
    { code: '816.211', name: 'Intro to Study Program', files: 8, latest: 'ISP Slides Day 3 Handout To Share.pdf', doc: 'https://docs.google.com/document/d/1Y8qQJFH1k5FZzjgKUJ_-jYppgseH2HezpV7ExI2IEVw/edit', folder: 'https://drive.google.com/drive/folders/1VcncV5E428HJ6p_rdlDhkaW9kslZgSt-' },
  ],
};

const STORE_KEY = 'aau_study_hub_m3_v3';
let planData = structuredClone(FALLBACK_PLAN);

let uiState = {
  palette: 'sage',
  view: 'today',
  pace: 'normal',        // 'light' | 'normal' | 'deep'
  doneMap: {},
  skippedIds: [],        // IDs of default blocks skipped for today
  durationOverrides: {}, // blockId -> custom duration in minutes
  customActivities: [],
  calYear: 2026,
  calMonth: 11,          // 0-indexed (11 = December)
  calSelectedDate: '2026-12-10',
};

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    const key = el.dataset.icon;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function loadUiState(dateIso) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (saved) {
      uiState.palette = saved.palette || 'sage';
      uiState.view = saved.view || 'today';
      if (saved.dateIso === dateIso) {
        uiState.pace = saved.pace || 'normal';
        uiState.doneMap = saved.doneMap || {};
        uiState.skippedIds = Array.isArray(saved.skippedIds) ? saved.skippedIds : [];
        uiState.durationOverrides = saved.durationOverrides || {};
        uiState.customActivities = Array.isArray(saved.customActivities) ? saved.customActivities : [];
      }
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
        pace: uiState.pace,
        doneMap: uiState.doneMap,
        skippedIds: uiState.skippedIds,
        durationOverrides: uiState.durationOverrides,
        customActivities: uiState.customActivities,
      })
    );
  } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('is-visible'), 2300);
}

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

function triggerAnim(el, className, durationMs = 650) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth; // Force reflow so re-tapping replays smoothly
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
    const dist = 34 + Math.random() * 44;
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
  ['today', 'calendar', 'deadlines', 'courses'].forEach((v) => {
    const panel = document.getElementById(`view-${v}`);
    if (panel) panel.classList.toggle('is-hidden', v !== viewName);
  });
  if (viewName === 'calendar') renderCalendar();
  saveUiState();
}

function setPace(pace) {
  uiState.pace = pace;
  // Clear manual study overrides so pace change takes immediate, obvious effect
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
    light: 'Lighter study pace active — blocks trimmed for more breathing room.',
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
  if (uiState.pace === 'light') {
    return Math.max(20, Math.round((base * 0.65) / 5) * 5);
  }
  if (uiState.pace === 'deep') {
    return Math.min(120, Math.round((base * 1.3) / 5) * 5);
  }
  return base;
}

/**
 * Weave fixed-time events (e.g. auto-extracted AAU lectures) with flexible
 * sport/break resets and study blocks cleanly across the day.
 */
function buildSchedule() {
  const skippedSet = new Set(uiState.skippedIds);
  const defaultBlocks = (planData.blocks || []).filter((b) => !skippedSet.has(b.id));

  // On Lighter pace, also trim the lowest-priority 4th study block automatically unless user already has <=2 study blocks
  let studySeen = 0;
  const filteredDefaults = defaultBlocks.filter((b) => {
    if (b.kind === 'study') {
      studySeen += 1;
      if (uiState.pace === 'light' && studySeen > 3) return false;
    }
    return true;
  });

  const combined = [
    ...filteredDefaults,
    ...(uiState.customActivities || []),
  ];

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

  // Interleave flexible study blocks with flexible sport/breaks (2 study -> 1 active reset)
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
  let cursor = 9 * 60; // 09:00 default start

  function overlapsFixed(start, end) {
    return fixed.find((f) => start < f.endMin + 10 && end + 10 > f.startMin);
  }

  flexQueue.forEach((item) => {
    const dur = item.duration;
    while (true) {
      // Natural lunch pause around 12:30–13:30 if free
      if (cursor >= 12 * 60 + 20 && cursor < 13 * 60 + 30) {
        cursor = 13 * 60 + 30;
      }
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

  const studyMins = schedule.filter((b) => b.kind === 'study').reduce((s, b) => s + b.duration, 0);
  const uniMins = schedule.filter((b) => b.kind === 'uni').reduce((s, b) => s + b.duration, 0);
  const lifeMins = schedule.filter((b) => b.kind === 'sport' || b.kind === 'break').reduce((s, b) => s + b.duration, 0);

  document.getElementById('metric-study').textContent = `${(studyMins / 60).toFixed(1)}h study`;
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

  // Restore skipped pill
  const restoreBtn = document.getElementById('btn-restore-skipped');
  if (restoreBtn) {
    const skippedCount = uiState.skippedIds.length;
    restoreBtn.classList.toggle('is-hidden', skippedCount === 0);
    restoreBtn.textContent = `Restore ${skippedCount} skipped`;
  }

  // Fresh upload banner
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

  schedule.forEach((b) => {
    const km = KIND_META[b.kind] || KIND_META.study;
    const iconSvg = ICONS[b.icon] || ICONS[km.icon] || ICONS.book;
    const isCustom = uiState.customActivities.some((c) => c.id === b.id);
    const canAdjustDur = b.kind !== 'uni' || isCustom;

    const card = document.createElement('article');
    card.className = `block-card${b.done ? ' is-done' : ''}`;
    card.innerHTML = `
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
        </div>
      </div>
      <div class="block-actions">
        ${canAdjustDur ? `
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
    `;
    list.appendChild(card);
  });

  list.querySelectorAll('[data-toggle-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleId;
      const nowDone = !uiState.doneMap[id];
      if (nowDone) burstConfetti(btn, 14);
      uiState.doneMap[id] = nowDone;
      saveUiState();
      renderToday();
      const ringWrap = document.querySelector('.ring-wrap');
      if (nowDone) {
        triggerAnim(ringWrap, 'anim-jiggle', 540);
        const updated = buildSchedule();
        const allDone = updated.length > 0 && updated.every((x) => x.done);
        if (allDone) {
          burstConfetti(ringWrap, 22);
          showToast('100% done for today — enjoy your evening!');
        } else {
          showToast('Block completed — nice progress.');
        }
      }
    });
  });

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
  // Monday = 0 ... Sunday = 6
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
  // Add semester lectures, exams, deadlines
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

  // If inspecting today, also show live study/sport/break blocks from Today's Flow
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

function renderCourses() {
  const list = planData.courses || [];
  document.getElementById('badge-courses').textContent = String(list.length);
  const host = document.getElementById('courses-container');
  host.innerHTML = list
    .map((c) => {
      const vis = COURSE_VISUALS[c.code] || { icon: 'book', bg: 'var(--tonal)', ink: 'var(--on-tonal)' };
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
          <div class="course-actions">
            <a href="${c.doc}" target="_blank" rel="noopener" class="link-pill is-primary">Master Doc ${ICONS.arrowUpRight}</a>
            <a href="${c.folder}" target="_blank" rel="noopener" class="link-pill is-secondary">Drive Folder ${ICONS.arrowUpRight}</a>
          </div>
        </article>
      `;
    })
    .join('');
}

function addCustomActivity(kind, title, duration, fixedTime = '') {
  const iconByKind = {
    sport: title.toLowerCase().includes('gym') || title.toLowerCase().includes('train') ? 'dumbbell' : 'run',
    uni: 'campus',
    break: 'coffee',
    study: 'book',
  };
  uiState.customActivities.push({
    id: `custom-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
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
  });
  saveUiState();
  renderToday();
  showToast(`Added "${title}" and rebalanced today.`);
}

async function init() {
  hydrateIcons();

  // Attempt live data/plan.json fetch (falls back seamlessly to embedded snapshot)
  try {
    const res = await fetch('./data/plan.json', { cache: 'no-store' });
    if (res.ok) {
      const live = await res.json();
      if (live && live.blocks) planData = live;
    }
  } catch (e) {}

  document.getElementById('date-display').textContent = planData.date_label || '';
  document.getElementById('sync-status').textContent = planData.synced_label || 'AAU Moodle · WS 26';

  loadUiState(planData.date_iso);
  setPalette(uiState.palette);
  setView(uiState.view);
  renderToday();
  renderCalendar();
  renderDeadlines();
  renderCourses();

  // Palette swatches
  document.querySelectorAll('[data-set-palette]').forEach((btn) => {
    btn.addEventListener('click', () => setPalette(btn.dataset.setPalette, true));
  });

  // Floating bottom dock tabs (triggers bespoke icon animations on every press)
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view, true));
  });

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

  // Study Pace segmented pill (Lighter / Normal / More)
  document.querySelectorAll('[data-pace]').forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerAnim(btn, 'anim-squish', 340);
      setPace(btn.dataset.pace);
    });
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
      .register('./sw.js?v=4')
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }
}

init();
