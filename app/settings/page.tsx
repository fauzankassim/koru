"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { verifyPin, logoutParent } from "@/lib/auth";
import { getChildren, setActiveChildId, ChildProfile } from "@/lib/children";
import { getAssessment, AssessmentResult } from "@/lib/assessment";
import { getXP, getLevelInfo, getStreak } from "@/lib/gamification";
import { getCompletedCountBySubject, Material } from "@/lib/materials";
import { getAdaptiveSummary, SubjectSummary, Subject } from "@/lib/adaptive";

const SUBJECTS: Subject[] = ["Math", "Language", "Science"];

const SUBJECT_COLORS: Record<Material["subject"], string> = {
  Math: "bg-blue-100 text-blue-700",
  Language: "bg-amber-100 text-amber-700",
  Science: "bg-green-100 text-green-700",
};

export default function SettingsPage() {
  const router = useRouter();
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [children, setChildren] = useState<ChildProfile[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (verifyPin(pin)) {
      setUnlocked(true);
      setChildren(getChildren());
      setError("");
    } else {
      setError("Incorrect PIN. Try again.");
      setPin("");
    }
  }

  function handleLogout() {
    logoutParent();
    router.push("/");
  }

  function handleSwitchChild(childId: string) {
    setActiveChildId(childId);
    router.push("/dashboard");
  }

  function handleAddChild() {
    router.push("/child-setup?addNew=true");
  }

  function toggleExpand(childId: string) {
    setExpandedId((prev) => (prev === childId ? null : childId));
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary px-6 py-12">
        <div className="w-full max-w-sm flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-2xl font-bold text-primary">Parent Access</h1>
            <p className="text-sm text-foreground/60">
              Enter your 6-digit PIN to access settings
            </p>
          </div>

          <form onSubmit={handleUnlock} className="flex flex-col gap-4">
            <Input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="••••••"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="h-14 rounded-xl text-center text-2xl tracking-[0.5em]"
              autoFocus
            />
            {error && <p className="text-sm text-destructive text-center">{error}</p>}
            <Button type="submit" size="lg" className="w-full h-12 rounded-xl" disabled={pin.length !== 6}>
              Unlock
            </Button>
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="text-sm text-foreground/60 text-center"
            >
              Cancel
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-secondary px-6 py-8">
      <div className="w-full max-w-sm mx-auto flex flex-col gap-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm text-primary font-medium self-start"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-2xl font-bold text-primary">Settings</h1>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-foreground">Child Profiles</h2>

          {children.map((child) => {
            const isExpanded = expandedId === child.id;
            const assessment = getAssessment(child.id);
            const xp = getXP(child.id);
            const streak = getStreak(child.id);
            const { level } = getLevelInfo(xp);
            const adaptiveSummary: SubjectSummary[] = assessment
              ? getAdaptiveSummary(child.id, assessment.level)
              : [];
            const strugglingSubjects = adaptiveSummary.filter((s) => s.isStruggling);

            return (
              <Card key={child.id}>
                <CardContent className="flex flex-col gap-3 p-4">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => toggleExpand(child.id)}
                      className="text-left flex-1"
                    >
                      <p className="font-semibold text-foreground">{child.name}</p>
                      <p className="text-xs text-foreground/60">
                        Year {child.grade} {assessment ? `· Level ${level} · ${xp} XP` : "· No assessment yet"}
                      </p>
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleExpand(child.id)}
                        className="text-xs text-foreground/50 font-medium"
                      >
                        {isExpanded ? "Hide stats" : "View stats"}
                      </button>
                      <Button size="sm" variant="outline" onClick={() => handleSwitchChild(child.id)}>
                        Switch to
                      </Button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="flex flex-col gap-4 pt-3 border-t border-input">
                      {!assessment ? (
                        <p className="text-sm text-foreground/60">
                          {child.name} hasn't completed their initial assessment yet.
                        </p>
                      ) : (
                        <>
                          {/* Overview row */}
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div>
                              <p className="text-lg font-bold text-primary">{assessment.percentage}%</p>
                              <p className="text-xs text-foreground/50">assessment score</p>
                            </div>
                            <div>
                              <p className="text-lg font-bold text-primary">{streak.current}</p>
                              <p className="text-xs text-foreground/50">day streak</p>
                            </div>
                            <div>
                              <p className="text-lg font-bold text-primary">{assessment.learningStyle}</p>
                              <p className="text-xs text-foreground/50">learning style</p>
                            </div>
                          </div>

                          {/* Where they're at, per subject */}
                          <div className="flex flex-col gap-2">
                            <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">
                              Subject Breakdown
                            </p>
                            {adaptiveSummary.map((s) => {
                              const { completed, total } = getCompletedCountBySubject(
                                child.id,
                                child.grade,
                                s.subject
                              );
                              return (
                                <div
                                  key={s.subject}
                                  className="flex items-center justify-between bg-secondary rounded-xl px-3 py-2"
                                >
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`text-xs font-medium px-2 py-1 rounded-full ${SUBJECT_COLORS[s.subject]}`}
                                    >
                                      {s.subject}
                                    </span>
                                    <span className="text-xs text-foreground/60">
                                      {completed}/{total} done
                                    </span>
                                  </div>
                                  <span
                                    className={`text-xs font-medium ${
                                      s.isStruggling ? "text-destructive" : "text-foreground/60"
                                    }`}
                                  >
                                    {s.currentTier}
                                    {s.isStruggling ? " (adapted down)" : ""}
                                  </span>
                                </div>
                              );
                            })}
                          </div>

                          {/* Highlight where they're lacking */}
                          {strugglingSubjects.length > 0 ? (
                            <div className="bg-destructive/10 rounded-xl p-3">
                              <p className="text-xs font-semibold text-destructive mb-1">
                                Needs more practice
                              </p>
                              <p className="text-xs text-foreground/70">
                                {child.name} is currently working through{" "}
                                {strugglingSubjects.map((s) => s.subject).join(" and ")} at a lower
                                difficulty after some recent wrong answers. This is normal — Koru is
                                rebuilding their confidence before stepping back up.
                              </p>
                            </div>
                          ) : (
                            <div className="bg-primary/10 rounded-xl p-3">
                              <p className="text-xs font-semibold text-primary">
                                On track across all subjects
                              </p>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}

          <Button variant="outline" onClick={handleAddChild} className="w-full h-12 rounded-xl border-primary text-primary">
            + Add Another Child
          </Button>
        </div>

        <Button variant="destructive" onClick={handleLogout} className="w-full h-12 rounded-xl mt-4">
          Log Out
        </Button>
      </div>
    </main>
  );
}