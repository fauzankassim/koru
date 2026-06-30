"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { VisualDiagram } from "@/components/visual-diagram";
import {
  selectAssessmentQuestions,
  saveAssessment,
  computeLearningStyle,
  AnsweredQuestion,
  AssessmentQuestion,
} from "@/lib/assessment";
import { getActiveChildId } from "@/lib/children";

export default function AssessmentPage() {
  const router = useRouter();

  // Generated once per attempt — stays stable across re-renders via lazy init
  const [questions] = useState<AssessmentQuestion[]>(() => selectAssessmentQuestions(10));
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnsweredQuestion[]>([]);

  const startTimeRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());

  const question = questions[step];
  const isLast = step === questions.length - 1;
  const progress = ((step + 1) / questions.length) * 100;

  function handleNext() {
    if (selected === null) return;

    const timeSeconds = Math.round((Date.now() - questionStartRef.current) / 1000);
    const answered: AnsweredQuestion = {
      format: question.format,
      correct: selected === question.correctIndex,
      timeSeconds,
    };
    const newAnswers = [...answers, answered];
    setAnswers(newAnswers);

    if (isLast) {
      const childId = getActiveChildId();
      if (!childId) {
        router.replace("/login");
        return;
      }

      const score = newAnswers.filter((a) => a.correct).length;
      const totalSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const learningStyle = computeLearningStyle(newAnswers);

      saveAssessment(childId, score, questions.length, totalSeconds, learningStyle);
      router.push("/dashboard");
    } else {
      setStep((s) => s + 1);
      setSelected(null);
      questionStartRef.current = Date.now();
    }
  }

  return (
    <main className="min-h-screen flex flex-col bg-secondary px-6 py-8">
      <div className="w-full max-w-sm mx-auto flex flex-col gap-6 flex-1">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs text-foreground/60">
            <span>
              Question {step + 1} of {questions.length}
            </span>
            <span>{question.subject}</span>
          </div>
          <div className="h-2 rounded-full bg-background overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 flex-1">
          <h1 className="text-xl font-bold text-primary leading-snug">
            {question.question}
          </h1>

          {question.diagram && (
            <div className="bg-background rounded-xl p-4 border border-input">
              <VisualDiagram blocks={question.diagram.blocks} variant={question.diagram.variant} />
            </div>
          )}
          {question.steps && (
            <div className="bg-background rounded-xl p-4 border border-input">
              <ol className="flex flex-col gap-1.5">
                {question.steps.map((s, i) => (
                  <li key={i} className="text-sm text-foreground flex gap-2">
                    <span className="font-bold text-primary">{i + 1}.</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="flex flex-col gap-3">
            {question.options.map((option, i) => {
              const active = selected === i;
              return (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-input"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <Button
          onClick={handleNext}
          disabled={selected === null}
          size="lg"
          className="w-full h-12 rounded-xl"
        >
          {isLast ? "Finish Assessment" : "Next"}
        </Button>
      </div>
    </main>
  );
}