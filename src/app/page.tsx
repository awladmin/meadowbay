"use client";

import { useState, useCallback, useRef } from "react";
import { quizSteps } from "@/config/quizConfig";
import Header from "@/components/Header";
import HeroIntro from "@/components/HeroIntro";
import ProgressBar from "@/components/ProgressBar";
import QuizStep from "@/components/QuizStep";
import LeadForm from "@/components/LeadForm";
import SuccessScreen from "@/components/SuccessScreen";

type Phase = "intro" | "quiz" | "lead" | "success";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const totalSteps = quizSteps.length + 1; // quiz steps + lead form

  const handleStart = useCallback(() => {
    setPhase("quiz");
    scrollToTop();
  }, [scrollToTop]);

  const handleSelect = useCallback(
    (answer: string) => {
      setAnswers((prev) => ({ ...prev, [quizSteps[currentStep].id]: answer }));
      setValidationError(null);
    },
    [currentStep]
  );

  const handleNext = useCallback(() => {
    const step = quizSteps[currentStep];
    if (!answers[step.id]) {
      setValidationError("Please select an option to continue");
      return;
    }
    setValidationError(null);
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setPhase("lead");
    }
    scrollToTop();
  }, [currentStep, answers, scrollToTop]);

  const handleBack = useCallback(() => {
    setValidationError(null);
    if (phase === "lead") {
      setPhase("quiz");
      return;
    }
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    } else {
      setPhase("intro");
    }
    scrollToTop();
  }, [phase, currentStep, scrollToTop]);

  const handleSubmit = useCallback(
    async (formData: Record<string, string>) => {
      setSubmitting(true);
      try {
        const response = await fetch("/api/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers, contact: formData }),
        });
        if (!response.ok) throw new Error("Submission failed");
        setPhase("success");
      } catch {
        alert("Something went wrong. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [answers]
  );

  const progressStep = phase === "lead" ? quizSteps.length : currentStep;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#faf4f8" }}>
      <Header />
      <main className="flex-1 flex flex-col justify-center max-w-5xl w-full mx-auto px-4 py-8 md:py-12">
        {phase !== "intro" && phase !== "success" && (
          <ProgressBar currentStep={progressStep} totalSteps={totalSteps} />
        )}

        {phase === "intro" && <HeroIntro onStart={handleStart} />}

        {phase === "quiz" && (
          <QuizStep
            key={quizSteps[currentStep].id}
            step={quizSteps[currentStep]}
            selectedAnswer={answers[quizSteps[currentStep].id] || null}
            onSelect={handleSelect}
            onNext={handleNext}
            onBack={handleBack}
            showBack={true}
            validationError={validationError}
          />
        )}

        {phase === "lead" && (
          <LeadForm
            onSubmit={handleSubmit}
            onBack={handleBack}
            submitting={submitting}
          />
        )}

        {phase === "success" && <SuccessScreen />}
      </main>
    </div>
  );
}
