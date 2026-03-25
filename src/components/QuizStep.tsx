"use client";

import type { QuizStep as QuizStepType } from "@/config/quizConfig";
import OptionCard from "./OptionCard";
import ValidationMessage from "./ValidationMessage";

interface QuizStepProps {
  step: QuizStepType;
  selectedAnswer: string | null;
  onSelect: (answer: string) => void;
  onNext: () => void;
  onBack: () => void;
  showBack: boolean;
  validationError: string | null;
}

export default function QuizStep({
  step,
  selectedAnswer,
  onSelect,
  onNext,
  onBack,
  showBack,
  validationError,
}: QuizStepProps) {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-meadow-text mb-2">
          {step.title}
        </h2>
        <p className="text-warm-gray text-base md:text-lg">{step.description}</p>
      </div>

      <div
        className={
          step.type === "image"
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            : "flex flex-col gap-3 max-w-xl mx-auto"
        }
      >
        {step.options.map((option) => (
          <OptionCard
            key={option.label}
            option={option}
            selected={selectedAnswer === option.label}
            onSelect={() => onSelect(option.label)}
            variant={step.type}
          />
        ))}
      </div>

      {validationError && (
        <div className="flex justify-center">
          <ValidationMessage message={validationError} />
        </div>
      )}

      <div className="flex justify-center gap-4 mt-8">
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            className="rounded-full border-2 border-meadow-dark bg-white text-meadow-dark font-medium hover:bg-meadow/10 transition-colors focus:outline-none cursor-pointer"
            style={{ padding: "0.75rem 1.125rem" }}
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={onNext}
          className="rounded-full border-2 border-berry bg-berry text-white font-medium hover:bg-white hover:text-berry transition-colors focus:outline-none shadow-sm hover:shadow-md cursor-pointer"
          style={{ padding: "0.75rem 1.125rem" }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
