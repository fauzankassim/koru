"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { VisualDiagram } from "@/components/visual-diagram";
import { BadgeShape } from "@/components/badge-shape";
import {
  getMaterialById,
  isMaterialComplete,
  markMaterialComplete,
  getCompletedIds,
  Material,
} from "@/lib/materials";
import { getAssessment } from "@/lib/assessment";
import { getActiveChildId } from "@/lib/children";
import {
  getXP,
  getStreak,
  getNewlyUnlockedBadges,
  BadgeContext,
} from "@/lib/gamification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recordPracticeResult } from "@/lib/adaptive";

const SUBJECT_COLORS: Record<Material["subject"], string> = {
  Math: "bg-blue-100 text-blue-700",
  Language: "bg-amber-100 text-amber-700",
  Science: "bg-green-100 text-green-700",
};

type Phase = "notes" | "practice" | "done";

export default function MaterialDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  const [material, setMaterial] = useState<Material | null>(null);
  const [style, setStyle] = useState<"Visual" | "Logical">("Visual");
  const [completed, setCompleted] = useState(false);
  const [activeChildId, setActiveChildId] = useState<string | null>(null);

  const [phase, setPhase] = useState<Phase>("notes");
  const [tIndex, setTIndex] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    const childId = getActiveChildId();
    if (!childId) {
      router.replace("/login");
      return;
    }

    const found = getMaterialById(id);
    if (!found) {
      router.replace("/dashboard");
      return;
    }

    const assessment = getAssessment(childId);
    setActiveChildId(childId);
    setMaterial(found);
    setStyle(assessment?.learningStyle === "Logical" ? "Logical" : "Visual");
    setCompleted(isMaterialComplete(childId, id));
    setPhase("notes");
    setTIndex(0);
    setQIndex(0);
    setSelected(null);
    setAnswered(false);
    setCorrectCount(0);
  }, [id, router]);

  if (!material || !activeChildId) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary">
        <p className="text-foreground/60">Loading...</p>
      </main>
    );
  }

  const content = style === "Visual" ? material.visual : material.logical;
  const topics = content.topics;
  const hasTopics = !!topics && topics.length > 0;
  const currentTopic = hasTopics ? topics[tIndex] : null;
  const isLastTopic = hasTopics ? tIndex === topics.length - 1 : true;

  const questions = content.practice;
  const currentQuestion = questions[qIndex];
  const isLastQuestion = qIndex === questions.length - 1;
  const isCorrect = selected === currentQuestion.correctIndex;

  function handleNextTopic() {
    if (isLastTopic) {
      setPhase("practice");
      return;
    }
    setTIndex((i) => i + 1);
  }

  function handlePrevTopic() {
    setTIndex((i) => Math.max(0, i - 1));
  }

  function handleCheck() {
    if (selected === null || !activeChildId || !material) return;
    setAnswered(true);

    const assessment = getAssessment(activeChildId);
    const baseline = assessment?.level ?? "Beginner";
    recordPracticeResult(activeChildId, material.subject, baseline, isCorrect);

    if (isCorrect) setCorrectCount((c) => c + 1);
  }

  function handleNext() {
    if (isLastQuestion) {
      setPhase("done");
      return;
    }
    setQIndex((i) => i + 1);
    setSelected(null);
    setAnswered(false);
  }

  function buildBadgeContext(childId: string): BadgeContext {
    const assessment = getAssessment(childId);
    return {
      materialsCompleted: getCompletedIds(childId).length,
      streak: getStreak(childId),
      assessmentPercentage: assessment?.percentage ?? null,
      xp: getXP(childId),
    };
  }

  function handleComplete() {
    if (!activeChildId) return;

    const beforeCtx = buildBadgeContext(activeChildId);

    markMaterialComplete(activeChildId, id);
    setCompleted(true);

    toast.success("Material completed!", {
      description: "+20 XP earned",
    });

    const afterCtx = buildBadgeContext(activeChildId);
    const unlockedBadges = getNewlyUnlockedBadges(beforeCtx, afterCtx);

    unlockedBadges.forEach((badge, i) => {
      setTimeout(() => {
        toast(badge.name, {
          description: badge.description,
          icon: <BadgeShape shape={badge.shape} color={badge.color} size={32} />,
          duration: 4000,
        });
      }, 600 + i * 600);
    });
  }

  return (
    <main className="min-h-screen bg-secondary px-6 py-8">
      <div className="w-full max-w-sm mx-auto md:max-w-xl flex flex-col gap-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm text-primary font-medium self-start"
        >
          ← Back to Dashboard
        </button>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${SUBJECT_COLORS[material.subject]}`}>
              {material.subject}
            </span>
            <span className="text-xs text-foreground/40">{material.kssrStandard}</span>
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
              {style} mode
            </span>
            {completed && (
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                Completed
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold text-primary leading-snug">{material.title}</h1>
          <p className="text-sm text-foreground/60">{material.description}</p>
        </div>

        {/* PHASE 1: Notes */}
        {phase === "notes" && hasTopics && currentTopic && (
          <>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Notes</CardTitle>
                  <span className="text-xs text-foreground/50">
                    Topic {tIndex + 1} of {topics!.length}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden mt-2">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${((tIndex + 1) / topics!.length) * 100}%` }}
                  />
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 p-5 pt-0">
                <h3 className="text-sm font-bold text-primary">{currentTopic.title}</h3>
                <p className="text-sm text-foreground leading-relaxed">{currentTopic.explanation}</p>

                {style === "Visual" && currentTopic.diagram && (
                  <VisualDiagram blocks={currentTopic.diagram.blocks} variant={currentTopic.diagram.variant} />
                )}

                {style === "Logical" && currentTopic.steps && (
                  <ol className="flex flex-col gap-2">
                    {currentTopic.steps.map((s, j) => (
                      <li key={j} className="text-sm text-foreground flex gap-2">
                        <span className="font-bold text-primary">{j + 1}.</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </CardContent>
            </Card>

            <div className="flex gap-3">
              {tIndex > 0 && (
                <Button
                  onClick={handlePrevTopic}
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-xl px-5"
                >
                  Back
                </Button>
              )}
              <Button onClick={handleNextTopic} size="lg" className="flex-1 h-12 rounded-xl">
                {isLastTopic ? "I've Read This — Start Questions" : "Next Topic"}
              </Button>
            </div>
          </>
        )}

        {phase === "notes" && !hasTopics && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Notes</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 p-5 pt-0">
                <p className="text-sm text-foreground leading-relaxed">{content.explanation}</p>

                {style === "Visual" && content.diagram && (
                  <VisualDiagram blocks={content.diagram.blocks} variant={content.diagram.variant} />
                )}

                {style === "Logical" && content.steps && (
                  <ol className="flex flex-col gap-2">
                    {content.steps.map((s, i) => (
                      <li key={i} className="text-sm text-foreground flex gap-2">
                        <span className="font-bold text-primary">{i + 1}.</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </CardContent>
            </Card>

            <Button onClick={() => setPhase("practice")} size="lg" className="w-full h-12 rounded-xl">
              I've Read This — Start Questions
            </Button>
          </>
        )}

        {/* PHASE 2: Practice */}
        {phase === "practice" && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Practice</CardTitle>
                <span className="text-xs text-foreground/50">
                  Question {qIndex + 1} of {questions.length}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden mt-2">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((qIndex + (answered ? 1 : 0)) / questions.length) * 100}%` }}
                />
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="text-sm text-foreground">{currentQuestion.question}</p>

              <div className="flex flex-col gap-2">
                {currentQuestion.options.map((opt, i) => {
                  const active = selected === i;
                  const showCorrect = answered && i === currentQuestion.correctIndex;
                  const showWrong = answered && active && !isCorrect;
                  return (
                    <button
                      key={i}
                      disabled={answered}
                      onClick={() => setSelected(i)}
                      className={`text-left px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                        showCorrect
                          ? "bg-primary text-primary-foreground border-primary"
                          : showWrong
                          ? "bg-destructive/10 text-destructive border-destructive"
                          : active
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary text-foreground border-input"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {!answered ? (
                <Button onClick={handleCheck} disabled={selected === null} className="w-full h-11 rounded-xl">
                  Check Answer
                </Button>
              ) : (
                <div className="flex flex-col gap-3">
                  <p className={`text-sm font-medium ${isCorrect ? "text-primary" : "text-destructive"}`}>
                    {isCorrect ? "Correct! Well done." : "Not quite — that's okay, keep going."}
                  </p>
                  <Button onClick={handleNext} className="w-full h-11 rounded-xl">
                    {isLastQuestion ? "See Results" : "Next Question"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* PHASE 3: Done */}
        {phase === "done" && (
          <>
            <Card>
              <CardContent className="flex flex-col items-center gap-2 p-6 text-center">
                <p className="text-3xl font-bold text-primary">
                  {correctCount}/{questions.length}
                </p>
                <p className="text-sm text-foreground/60">questions answered correctly</p>
              </CardContent>
            </Card>

            <Button
              onClick={handleComplete}
              disabled={completed}
              size="lg"
              className="w-full h-12 rounded-xl"
            >
              {completed ? "Completed ✓" : "Mark as Complete"}
            </Button>
          </>
        )}
      </div>
    </main>
  );
}