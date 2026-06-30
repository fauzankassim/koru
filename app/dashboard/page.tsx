"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getParent } from "@/lib/auth";
import { getActiveChild, getActiveChildId, ChildProfile } from "@/lib/children";
import { getAssessment, AssessmentResult } from "@/lib/assessment";
import { getXP, getLevelInfo, getStreak } from "@/lib/gamification";
import { getMaterialsByGradeSubjectLevel, isMaterialComplete, Material, getCompletedIds } from "@/lib/materials";
import { getSubjectTier, getBonusTier, Subject } from "@/lib/adaptive";

const SUBJECT_COLORS: Record<Material["subject"], string> = {
  Math: "bg-blue-100 text-blue-700",
  Language: "bg-amber-100 text-amber-700",
  Science: "bg-green-100 text-green-700",
};

export default function DashboardPage() {
  const router = useRouter();
  const [child, setChild] = useState<ChildProfile | null>(null);
  const [activeChildId, setActiveChildId] = useState<string | null>(null);
  const [assessment, setAssessment] = useState<AssessmentResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const parent = getParent();
    const childId = getActiveChildId();
    const childData = getActiveChild();

    if (!parent?.authenticated) {
      router.replace("/login");
      return;
    }
    if (!childId || !childData) {
      router.replace("/child-setup");
      return;
    }

    const assessmentData = getAssessment(childId);
    if (!assessmentData) {
      router.replace("/assessment");
      return;
    }

    setActiveChildId(childId);
    setChild(childData);
    setAssessment(assessmentData);
    setReady(true);
  }, [router]);

  if (!ready || !child || !assessment || !activeChildId) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary">
        <p className="text-foreground/60">Loading...</p>
      </main>
    );
  }

  // Gamification stats
  const xp = getXP(activeChildId);
  const { level, xpIntoLevel, xpForNextLevel, progressPercent } = getLevelInfo(xp);
  const streak = getStreak(activeChildId);
  const completedCount = getCompletedIds(activeChildId).length;

  // Adaptive, grade-aware material selection
  const SUBJECTS: Subject[] = ["Math", "Language", "Science"];
  const baseline = assessment.level;

  const subjectMaterials = SUBJECTS.flatMap((subject) => {
    const tier = getSubjectTier(activeChildId, subject, baseline);
    const main = getMaterialsByGradeSubjectLevel(child.grade, subject, tier);

    const bonusTier = getBonusTier(activeChildId, subject, baseline);
    const bonus = bonusTier
      ? getMaterialsByGradeSubjectLevel(child.grade, subject, bonusTier).slice(0, 1)
      : [];

    return [...main, ...bonus];
  });

  return (
    <main className="min-h-screen bg-secondary px-6 py-8">
      <div className="w-full max-w-sm mx-auto md:max-w-2xl flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-foreground/60">Welcome back,</p>
            <h1 className="text-xl font-bold text-primary">{child.name}</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={() => router.push("/settings")} className="text-foreground/60">
            Settings
          </Button>
        </div>

        {/* Level badge */}
        <Card className="bg-primary border-none">
          <CardContent className="flex flex-col gap-3 px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary/80 text-sm">Level {level}</p>
                <p className="text-secondary text-lg font-bold">{xp} XP</p>
              </div>
              <div className="text-secondary text-right">
                <p className="text-2xl font-bold">{streak.current}</p>
                <p className="text-xs text-secondary/80">day streak</p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="h-2 rounded-full bg-secondary/20 overflow-hidden">
                <div
                  className="h-full bg-secondary transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-xs text-secondary/70">
                {xpIntoLevel} / {xpForNextLevel} XP to Level {level + 1}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">{completedCount}/9</p>
              <p className="text-xs text-foreground/60">materials done</p>
            </CardContent>
          </Card>
          <Card
            className="cursor-pointer hover:border-primary transition-colors"
            onClick={() => router.push("/progress")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">View</p>
              <p className="text-xs text-foreground/60">badges & progress</p>
            </CardContent>
          </Card>
        </div>

        {/* Materials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {subjectMaterials.map((material) => {
            const completed = isMaterialComplete(activeChildId, material.id);
            return (
              <Card
                key={material.id}
                className="cursor-pointer hover:border-primary transition-colors"
                onClick={() => router.push(`/materials/${material.id}`)}
              >
                <CardContent className="flex flex-col gap-2 p-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        SUBJECT_COLORS[material.subject]
                      }`}
                    >
                      {material.subject}
                    </span>
                    {completed && (
                      <span className="text-xs font-medium text-primary">Done</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-foreground">{material.title}</h3>
                  <p className="text-sm text-foreground/60">{material.description}</p>
                  <p className="text-xs text-foreground/40">{material.kssrStandard}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}