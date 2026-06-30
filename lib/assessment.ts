const ASSESSMENT_KEY = "koru_assessment";

function assessmentKey(childId: string) {
  return `koru_assessment_${childId}`;
}

export interface AssessmentResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  completedAt: string;
  timeTakenSeconds: number;
  learningStyle: "Visual" | "Logical" | "Balanced";
}

export interface AssessmentQuestion {
  id: number;
  subject: "Math" | "Language" | "Science";
  format: "Visual" | "Logical"; // determines HOW the question is presented, not a separate test
  question: string;
  diagram?: { blocks: { label: string; count?: number; color: string }[]; variant?: "dots" | "stacked" };
  steps?: string[];
  options: string[];
  correctIndex: number;
}

// QUESTION BANK — 24 questions shown here as a working set.
// Add more following this exact shape to grow toward 50; selection logic below
// will automatically scale to a larger bank without any other code changes.
export const QUESTION_BANK: AssessmentQuestion[] = [
  // --- Math / Visual ---
  {
    id: 1, subject: "Math", format: "Visual",
    question: "Look at the groups of squares below. How many squares in total?",
    diagram: { variant: "dots", blocks: [{ label: "Group A", count: 4, color: "bg-blue-400" }, { label: "Group B", count: 5, color: "bg-amber-400" }] },
    options: ["8", "9", "10", "11"], correctIndex: 1,
  },
  {
    id: 2, subject: "Math", format: "Visual",
    question: "Look at the shapes below grouped by size. Which group has more squares?",
    diagram: { variant: "dots", blocks: [{ label: "Small group", count: 3, color: "bg-green-400" }, { label: "Large group", count: 7, color: "bg-green-600" }] },
    options: ["Small group", "Large group", "They're equal", "Cannot tell"], correctIndex: 1,
  },
  {
    id: 3, subject: "Math", format: "Visual",
    question: "Count the squares in the multiplication groups below. What is the total?",
    diagram: { variant: "dots", blocks: [{ label: "Group 1", count: 3, color: "bg-blue-400" }, { label: "Group 2", count: 3, color: "bg-blue-400" }, { label: "Group 3", count: 3, color: "bg-blue-400" }] },
    options: ["6", "7", "8", "9"], correctIndex: 3,
  },
  {
    id: 4, subject: "Math", format: "Visual",
    question: "Look at the pattern of colored blocks below. Which color comes next?",
    diagram: { variant: "stacked", blocks: [{ label: "1st", color: "bg-blue-400" }, { label: "2nd", color: "bg-amber-400" }, { label: "3rd", color: "bg-blue-400" }, { label: "4th (?)", color: "bg-gray-200" }] },
    options: ["Blue", "Amber", "Green", "Cannot tell"], correctIndex: 1,
  },

  // --- Math / Logical ---
  {
    id: 5, subject: "Math", format: "Logical",
    question: "A sequence follows the rule 'add 2 each time': 3, 5, 7, 9... What comes next?",
    steps: ["Start at 3.", "Add 2 → 5.", "Add 2 → 7.", "Add 2 → 9.", "Add 2 → ?"],
    options: ["10", "11", "12", "13"], correctIndex: 1,
  },
  {
    id: 6, subject: "Math", format: "Logical",
    question: "Using the rounding rule (round to 10 first), what is 9 + 6?",
    steps: ["Rule: round numbers close to 10 first.", "9 is close to 10, so think of it as (10 - 1).", "10 + 6 = 16, then subtract 1."],
    options: ["14", "15", "16", "17"], correctIndex: 1,
  },
  {
    id: 7, subject: "Math", format: "Logical",
    question: "Following the pattern 3, 6, 9, 12... what comes next?",
    steps: ["Rule: each step adds exactly 3."],
    options: ["13", "14", "15", "16"], correctIndex: 2,
  },
  {
    id: 8, subject: "Math", format: "Logical",
    question: "A rule says: 'every even number can be split into two equal groups.' Which number fits this rule?",
    steps: ["Even numbers: 2, 4, 6, 8...", "Odd numbers cannot split evenly."],
    options: ["7", "8", "9", "11"], correctIndex: 1,
  },

  // --- Language / Visual ---
  {
    id: 9, subject: "Language", format: "Visual",
    question: "Look at the letter groups below. Which group does the letter 'O' belong to?",
    diagram: { variant: "stacked", blocks: [{ label: "Straight-line letters (A, E, F)", color: "bg-blue-400" }, { label: "Curved letters (C, O, S)", color: "bg-amber-400" }] },
    options: ["Straight-line letters", "Curved letters", "Neither", "Both"], correctIndex: 1,
  },
  {
    id: 10, subject: "Language", format: "Visual",
    question: "Look at the sentence blocks below. Which part comes first in a sentence?",
    diagram: { variant: "stacked", blocks: [{ label: "Subject (The cat)", color: "bg-blue-400" }, { label: "Verb (sleeps)", color: "bg-amber-400" }] },
    options: ["The verb", "The subject", "Neither matters", "The full stop"], correctIndex: 1,
  },
  {
    id: 11, subject: "Language", format: "Visual",
    question: "Look at the story structure blocks below. Where does 'something happens' belong?",
    diagram: { variant: "stacked", blocks: [{ label: "Beginning", color: "bg-blue-400" }, { label: "Middle", color: "bg-amber-400" }, { label: "End", color: "bg-green-400" }] },
    options: ["Beginning", "Middle", "End", "Nowhere"], correctIndex: 1,
  },
  {
    id: 12, subject: "Language", format: "Visual",
    question: "Look at the blocks below showing word opposites. Which block pairs with 'happy'?",
    diagram: { variant: "stacked", blocks: [{ label: "happy ↔ sad", color: "bg-blue-400" }, { label: "happy ↔ angry", color: "bg-gray-200" }] },
    options: ["Sad", "Angry", "Tired", "Excited"], correctIndex: 0,
  },

  // --- Language / Logical ---
  {
    id: 13, subject: "Language", format: "Logical",
    question: "Spelling rule: 'i before e, except after c.' Which word follows this rule correctly?",
    steps: ["Rule: i comes before e, unless the letter before is c."],
    options: ["Recieve", "Receive", "Receeve", "Receve"], correctIndex: 1,
  },
  {
    id: 14, subject: "Language", format: "Logical",
    question: "Following the rule 'opposite words have reversed meaning,' what is the opposite of 'happy'?",
    steps: ["Rule: find a word with the reversed feeling."],
    options: ["Sad", "Angry", "Tired", "Excited"], correctIndex: 0,
  },
  {
    id: 15, subject: "Language", format: "Logical",
    question: "Rule: Subject + Verb makes a complete simple sentence. Which option follows this rule?",
    steps: ["Rule: Subject + Verb (+ optional detail)."],
    options: ["Runs the dog", "The dog runs", "Dog the runs", "Runs dog the"], correctIndex: 1,
  },
  {
    id: 16, subject: "Language", format: "Logical",
    question: "Following alphabetical order, what letter comes right after 'D'?",
    steps: ["Rule: the alphabet always goes A, B, C, D, E..."],
    options: ["C", "E", "F", "B"], correctIndex: 1,
  },

  // --- Science / Visual ---
  {
    id: 17, subject: "Science", format: "Visual",
    question: "Look at the blocks below. Which group makes its own food?",
    diagram: { variant: "stacked", blocks: [{ label: "Plants", color: "bg-green-400" }, { label: "Animals", color: "bg-amber-400" }] },
    options: ["Animals", "Plants", "Both equally", "Neither"], correctIndex: 1,
  },
  {
    id: 18, subject: "Science", format: "Visual",
    question: "Look at the water cycle stages below in order. Which stage comes right after Evaporation?",
    diagram: { variant: "stacked", blocks: [{ label: "1. Evaporation", color: "bg-amber-300" }, { label: "2. Condensation", color: "bg-blue-300" }, { label: "3. Precipitation", color: "bg-blue-500" }] },
    options: ["Precipitation", "Condensation", "Evaporation again", "Nothing"], correctIndex: 1,
  },
  {
    id: 19, subject: "Science", format: "Visual",
    question: "Look at the ecosystem chain below. What do insects depend on for food?",
    diagram: { variant: "stacked", blocks: [{ label: "Sunlight → Algae", color: "bg-amber-300" }, { label: "Algae → Insects", color: "bg-green-400" }, { label: "Insects → Fish", color: "bg-blue-400" }] },
    options: ["Sunlight directly", "Algae", "Fish", "Nothing"], correctIndex: 1,
  },
  {
    id: 20, subject: "Science", format: "Visual",
    question: "Look at the living-things blocks below. Which block needs sunlight to make food?",
    diagram: { variant: "stacked", blocks: [{ label: "Plants (use sunlight)", color: "bg-green-400" }, { label: "Animals (eat others)", color: "bg-amber-400" }] },
    options: ["Plants", "Animals", "Both", "Neither"], correctIndex: 0,
  },

  // --- Science / Logical ---
  {
    id: 21, subject: "Science", format: "Logical",
    question: "Rule: if it makes its own food using sunlight, it's a plant. A cow eats grass and cannot make food. What is it?",
    steps: ["Rule: ask — does it make its own food using sunlight?", "If no, and it eats other living things, it's an animal."],
    options: ["A plant", "An animal", "Neither", "Both"], correctIndex: 1,
  },
  {
    id: 22, subject: "Science", format: "Logical",
    question: "Following the water cycle sequence rule, what happens right after clouds get heavy with water?",
    steps: ["Step 1: Sun heats water → evaporation.", "Step 2: Vapor cools → condensation.", "Step 3: Heavy clouds → precipitation (rain)."],
    options: ["Evaporation starts again", "Precipitation (rain) occurs", "Nothing happens", "The sun heats water"], correctIndex: 1,
  },
  {
    id: 23, subject: "Science", format: "Logical",
    question: "Dependency rule: if one link in a food chain disappears, the next link is affected. If algae disappeared, who is affected first?",
    steps: ["Chain: sunlight → algae → insects → fish.", "Rule: removing one link affects the next link directly."],
    options: ["The sun", "Insects", "Nothing changes", "Fish only"], correctIndex: 1,
  },
  {
    id: 24, subject: "Science", format: "Logical",
    question: "Rule: living things grow, breathe, and need food and water. Which of these fits the rule?",
    steps: ["Rule: check if it grows, breathes, and needs food/water."],
    options: ["A rock", "A tree", "A toy car", "A cloud"], correctIndex: 1,
  },
];

function getLevel(percentage: number): AssessmentResult["level"] {
  if (percentage >= 80) return "Advanced";
  if (percentage >= 60) return "Intermediate";
  return "Beginner";
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Selects a randomized 10-question set per attempt, stratified roughly evenly
// between Visual and Logical format so the style signal stays meaningful
// regardless of which random subset a child gets.
export function selectAssessmentQuestions(count = 10): AssessmentQuestion[] {
  const visualPool = shuffle(QUESTION_BANK.filter((q) => q.format === "Visual"));
  const logicalPool = shuffle(QUESTION_BANK.filter((q) => q.format === "Logical"));

  const half = Math.floor(count / 2);
  const selected = [
    ...visualPool.slice(0, half),
    ...logicalPool.slice(0, count - half),
  ];

  return shuffle(selected); // shuffle again so format order isn't predictable
}

export interface AnsweredQuestion {
  format: "Visual" | "Logical";
  correct: boolean;
  timeSeconds: number;
}

export function computeLearningStyle(answers: AnsweredQuestion[]): "Visual" | "Logical" | "Balanced" {
  const visual = answers.filter((a) => a.format === "Visual");
  const logical = answers.filter((a) => a.format === "Logical");

  const visualAccuracy = visual.length ? visual.filter((a) => a.correct).length / visual.length : 0;
  const logicalAccuracy = logical.length ? logical.filter((a) => a.correct).length / logical.length : 0;

  const accuracyDiff = visualAccuracy - logicalAccuracy;
  const meaningfulGap = visual.length ? 1 / visual.length : 0.34;

  if (Math.abs(accuracyDiff) >= meaningfulGap) {
    return accuracyDiff > 0 ? "Visual" : "Logical";
  }

  const avgTime = (arr: AnsweredQuestion[]) => {
    const correct = arr.filter((a) => a.correct);
    if (correct.length === 0) return null;
    return correct.reduce((sum, a) => sum + a.timeSeconds, 0) / correct.length;
  };

  const visualTime = avgTime(visual);
  const logicalTime = avgTime(logical);

  if (visualTime === null || logicalTime === null) return "Balanced";

  const timeDiff = Math.abs(visualTime - logicalTime);
  if (timeDiff < 3) return "Balanced";

  return visualTime < logicalTime ? "Visual" : "Logical";
}

export function saveAssessment(
  childId: string,
  score: number,
  total: number,
  timeTakenSeconds: number,
  learningStyle: "Visual" | "Logical" | "Balanced"
) {
  const percentage = Math.round((score / total) * 100);
  const result: AssessmentResult = {
    score,
    totalQuestions: total,
    percentage,
    level: getLevel(percentage),
    completedAt: new Date().toISOString(),
    timeTakenSeconds,
    learningStyle,
  };
  localStorage.setItem(assessmentKey(childId), JSON.stringify(result));
  return result;
}

export function getAssessment(childId: string): AssessmentResult | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(assessmentKey(childId));
  return raw ? JSON.parse(raw) : null;
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}