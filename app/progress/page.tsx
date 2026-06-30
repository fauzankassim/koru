"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BadgeShape } from "@/components/badge-shape";
import { BADGES, getXP, getLevelInfo, getStreak, getUnlockedBadges, BadgeContext } from "@/lib/gamification";
import { getCompletedIds } from "@/lib/materials";
import { getAssessment } from "@/lib/assessment";
import { getActiveChildId } from "@/lib/children";
import { Card, CardContent } from "@/components/ui/card";

export default function ProgressPage() {
  const router = useRouter();
  const [ctx, setCtx] = useState<BadgeContext | null>(null);

  useEffect(() => {
    const childId = getActiveChildId();
    if (!childId) {
      router.replace("/login");
      return;
    }

    const xp = getXP(childId);
    const streak = getStreak(childId);
    const completedCount = getCompletedIds(childId).length;
    const assessment = getAssessment(childId);

    setCtx({
      materialsCompleted: completedCount,
      streak,
      assessmentPercentage: assessment?.percentage ?? null,
      xp,
    });
  }, [router]);

  if (!ctx) return null;

  const unlocked = getUnlockedBadges(ctx);
  const unlockedIds = new Set(unlocked.map((b) => b.id));
  const { level, progressPercent } = getLevelInfo(ctx.xp);

  return (
    <main className="min-h-screen bg-secondary px-6 py-8">
      <div className="w-full max-w-sm mx-auto md:max-w-2xl flex flex-col gap-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm text-primary font-medium self-start"
        >
          ← Back to Dashboard
        </button>

        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-primary">Your Progress</h1>
          <p className="text-sm text-foreground/60">
            Level {level} · {ctx.xp} XP · {ctx.streak.current} day streak
          </p>
        </div>

        <Card>
          <CardContent className="flex flex-col gap-2 p-5">
            <p className="text-sm font-semibold text-foreground">
              {unlocked.length} / {BADGES.length} badges unlocked
            </p>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${(unlocked.length / BADGES.length) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {BADGES.map((badge) => {
            const isUnlocked = unlockedIds.has(badge.id);
            return (
              <Card
                key={badge.id}
                className={isUnlocked ? "border-primary" : "border-input"}
              >
                <CardContent className="flex flex-col items-center gap-2 p-4">
                  <BadgeShape shape={badge.shape} color={badge.color} locked={!isUnlocked} />
                  <p className={`text-sm font-semibold text-center ${isUnlocked ? "text-foreground" : "text-foreground/40"}`}>
                    {badge.name}
                  </p>
                  <p className={`text-xs text-center ${isUnlocked ? "text-foreground/60" : "text-foreground/30"}`}>
                    {badge.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}