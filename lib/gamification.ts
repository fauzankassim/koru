// --- XP & Levels ---
const XP_KEY = "koru_xp";
const STREAK_KEY = "koru_streak";

function xpKey(childId: string) {
  return `koru_xp_${childId}`;
}
function streakKey(childId: string) {
  return `koru_streak_${childId}`;
}

export const XP_PER_MATERIAL = 20;
export const XP_BONUS_FIRST_TRY = 10;

export function getXP(childId: string): number {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem(xpKey(childId)) ?? 0);
}

export function addXP(childId: string, amount: number): number {
  const current = getXP(childId);
  const updated = current + amount;
  localStorage.setItem(xpKey(childId), String(updated));
  return updated;
}

// Level curve: each level needs progressively more XP (100, 150, 200...)
export function getLevelInfo(xp: number) {
  let level = 1;
  let xpForNextLevel = 100;
  let xpFloor = 0;

  while (xp >= xpFloor + xpForNextLevel) {
    xpFloor += xpForNextLevel;
    level += 1;
    xpForNextLevel += 50; // each level requires 50 more XP than the last
  }

  const xpIntoLevel = xp - xpFloor;
  const progressPercent = Math.round((xpIntoLevel / xpForNextLevel) * 100);

  return {
    level,
    xpIntoLevel,
    xpForNextLevel,
    progressPercent,
    xpToNextLevel: xpForNextLevel - xpIntoLevel,
  };
}

// --- Streaks ---
export interface StreakData {
  current: number;
  longest: number;
  lastActiveDate: string;
}

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}
function daysBetween(a: string, b: string): number {
  const d1 = new Date(a).getTime();
  const d2 = new Date(b).getTime();
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}

export function getStreak(childId: string): StreakData {
  if (typeof window === "undefined") return { current: 0, longest: 0, lastActiveDate: "" };
  const raw = localStorage.getItem(streakKey(childId));
  return raw ? JSON.parse(raw) : { current: 0, longest: 0, lastActiveDate: "" };
}

export function recordActivity(childId: string): StreakData {
  const today = todayStr();
  const data = getStreak(childId);

  if (data.lastActiveDate === today) return data;

  let newCurrent: number;
  if (data.lastActiveDate === "") {
    newCurrent = 1;
  } else {
    const gap = daysBetween(data.lastActiveDate, today);
    newCurrent = gap === 1 ? data.current + 1 : 1;
  }

  const updated: StreakData = {
    current: newCurrent,
    longest: Math.max(newCurrent, data.longest),
    lastActiveDate: today,
  };
  localStorage.setItem(streakKey(childId), JSON.stringify(updated));
  return updated;
}

// --- Badges ---
export interface Badge {
  id: string;
  name: string;
  description: string;
  shape: "circle" | "star" | "diamond";
  color: string; // tailwind bg class
  check: (ctx: BadgeContext) => boolean;
}

export interface BadgeContext {
  materialsCompleted: number;
  streak: StreakData;
  assessmentPercentage: number | null;
  xp: number;
}

export const BADGES: Badge[] = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Complete your first material",
    shape: "circle",
    color: "bg-blue-400",
    check: (ctx) => ctx.materialsCompleted >= 1,
  },
  {
    id: "halfway-hero",
    name: "Halfway Hero",
    description: "Complete 5 materials",
    shape: "star",
    color: "bg-amber-400",
    check: (ctx) => ctx.materialsCompleted >= 5,
  },
  {
    id: "completionist",
    name: "Completionist",
    description: "Complete all 9 materials",
    shape: "diamond",
    color: "bg-green-500",
    check: (ctx) => ctx.materialsCompleted >= 9,
  },
  {
    id: "streak-3",
    name: "3-Day Streak",
    description: "Learn 3 days in a row",
    shape: "circle",
    color: "bg-orange-400",
    check: (ctx) => ctx.streak.current >= 3,
  },
  {
    id: "streak-7",
    name: "Week Warrior",
    description: "Learn 7 days in a row",
    shape: "star",
    color: "bg-red-500",
    check: (ctx) => ctx.streak.current >= 7,
  },
  {
    id: "sharp-mind",
    name: "Sharp Mind",
    description: "Score 100% on your assessment",
    shape: "diamond",
    color: "bg-purple-500",
    check: (ctx) => ctx.assessmentPercentage === 100,
  },
  {
    id: "rising-star",
    name: "Rising Star",
    description: "Reach Level 3",
    shape: "star",
    color: "bg-teal-500",
    check: (ctx) => getLevelInfo(ctx.xp).level >= 3,
  },
];

export function getUnlockedBadges(ctx: BadgeContext): Badge[] {
  return BADGES.filter((b) => b.check(ctx));
}
// Add this function at the end of the file
export function getNewlyUnlockedBadges(
  beforeCtx: BadgeContext,
  afterCtx: BadgeContext
): Badge[] {
  const before = new Set(getUnlockedBadges(beforeCtx).map((b) => b.id));
  const after = getUnlockedBadges(afterCtx);
  return after.filter((b) => !before.has(b.id));
}