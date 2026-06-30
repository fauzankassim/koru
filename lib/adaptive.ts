export type Level = "Beginner" | "Intermediate" | "Advanced";
export type Subject = "Math" | "Language" | "Science";

const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced"];
const SUBJECTS: Subject[] = ["Math", "Language", "Science"];

interface SubjectAdaptiveState {
  currentTier: Level;     // what they're actually being shown right now
  baselineTier: Level;    // the tier assigned by their assessment — the target to recover toward
  consecutiveWrong: number;
  completionsAtTier: number; // successful completions since the last demotion/promotion
}

type AdaptiveData = Record<Subject, SubjectAdaptiveState>;

function storageKey(childId: string) {
  return `koru_adaptive_${childId}`;
}

function defaultState(baseline: Level): SubjectAdaptiveState {
  return { currentTier: baseline, baselineTier: baseline, consecutiveWrong: 0, completionsAtTier: 0 };
}

function levelIndex(l: Level) {
  return LEVELS.indexOf(l);
}

function loadData(childId: string, baseline: Level): AdaptiveData {
  if (typeof window === "undefined") {
    return { Math: defaultState(baseline), Language: defaultState(baseline), Science: defaultState(baseline) };
  }
  const raw = localStorage.getItem(storageKey(childId));
  if (raw) return JSON.parse(raw);

  const fresh: AdaptiveData = {
    Math: defaultState(baseline),
    Language: defaultState(baseline),
    Science: defaultState(baseline),
  };
  localStorage.setItem(storageKey(childId), JSON.stringify(fresh));
  return fresh;
}

function saveData(childId: string, data: AdaptiveData) {
  localStorage.setItem(storageKey(childId), JSON.stringify(data));
}

// What tier of material should currently be shown for this subject
export function getSubjectTier(childId: string, subject: Subject, baseline: Level): Level {
  return loadData(childId, baseline)[subject].currentTier;
}

// Call this every time a child checks a practice answer on a material.
// Combines both signals: an immediate "2 wrong in a row" drop, plus a
// slower "success streak" climb back toward their baseline.
export function recordPracticeResult(
  childId: string,
  subject: Subject,
  baseline: Level,
  correct: boolean
): SubjectAdaptiveState {
  const data = loadData(childId, baseline);
  const state = data[subject];

  if (correct) {
    state.consecutiveWrong = 0;

    if (levelIndex(state.currentTier) < levelIndex(state.baselineTier)) {
      state.completionsAtTier += 1;
      // After 3 solid completions at the lower tier, quietly step back up one level
      if (state.completionsAtTier >= 3) {
        state.currentTier = LEVELS[levelIndex(state.currentTier) + 1];
        state.completionsAtTier = 0;
      }
    }
  } else {
    state.consecutiveWrong += 1;
    // Two wrong answers in a row at the current tier → step down one level
    if (state.consecutiveWrong >= 2 && levelIndex(state.currentTier) > 0) {
      state.currentTier = LEVELS[levelIndex(state.currentTier) - 1];
      state.consecutiveWrong = 0;
      state.completionsAtTier = 0;
    }
  }

  data[subject] = state;
  saveData(childId, data);
  return state;
}

// While recovering toward baseline, occasionally surface ONE material from
// the next tier up, mixed in alongside their current-tier materials —
// this is the "slowly add back without them noticing" mechanism.
export function getBonusTier(childId: string, subject: Subject, baseline: Level): Level | null {
  const state = loadData(childId, baseline)[subject];
  const isRecovering = levelIndex(state.currentTier) < levelIndex(state.baselineTier);
  const readyForBonus = state.completionsAtTier >= 1 && state.completionsAtTier < 3;

  if (isRecovering && readyForBonus) {
    return LEVELS[levelIndex(state.currentTier) + 1];
  }
  return null;
}

export function getAllSubjectTiers(childId: string, baseline: Level): Record<Subject, Level> {
  const data = loadData(childId, baseline);
  return {
    Math: data.Math.currentTier,
    Language: data.Language.currentTier,
    Science: data.Science.currentTier,
  };
}

export interface SubjectSummary {
  subject: Subject;
  currentTier: Level;
  baselineTier: Level;
  isStruggling: boolean; // currently below their assessed baseline
  consecutiveWrong: number;
  completionsAtTier: number;
}

export function getAdaptiveSummary(childId: string, baseline: Level): SubjectSummary[] {
  const data = loadData(childId, baseline);
  return SUBJECTS.map((subject) => {
    const state = data[subject];
    return {
      subject,
      currentTier: state.currentTier,
      baselineTier: state.baselineTier,
      isStruggling: levelIndex(state.currentTier) < levelIndex(state.baselineTier),
      consecutiveWrong: state.consecutiveWrong,
      completionsAtTier: state.completionsAtTier,
    };
  });
}