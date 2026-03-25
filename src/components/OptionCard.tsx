"use client";

import Image from "next/image";
import type { QuizOption } from "@/config/quizConfig";
import OptionIcon from "./OptionIcon";

interface OptionCardProps {
  option: QuizOption;
  selected: boolean;
  onSelect: () => void;
  variant: "text" | "image";
}

const defaultBg = "#fff";
const defaultText = "#5e8e7e";
const defaultBorder = "#5e8e7e";
const activeBg = "#c8527e";

export default function OptionCard({ option, selected, onSelect, variant }: OptionCardProps) {
  if (variant === "image" && option.image) {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={`option-card option-card--image group relative rounded-xl overflow-hidden border-2 p-0 transition-all duration-200 focus:outline-none cursor-pointer text-left ${
          selected ? "option-card--active shadow-lg scale-[1.02]" : "hover:shadow-md"
        }`}
        style={{
          borderColor: selected ? activeBg : defaultBorder,
        }}
      >
        <div className="aspect-[4/3] relative">
          <Image
            src={option.image}
            alt={option.label}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {selected && (
            <div className="absolute inset-0 bg-[#c8527e]/20" />
          )}
        </div>
        <div
          className="option-card__label px-4 py-2 text-left text-sm font-medium transition-colors flex items-center min-h-[64px]"
          style={{
            backgroundColor: selected ? activeBg : defaultBg,
            color: selected ? "#fff" : defaultText,
          }}
        >
          <span className="flex-1">{option.label}</span>
          {selected && (
            <svg className="w-4 h-4 flex-shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`option-card w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 focus:outline-none cursor-pointer ${
        selected ? "option-card--active shadow-sm" : ""
      }`}
      style={{
        backgroundColor: selected ? activeBg : defaultBg,
        color: selected ? "#fff" : defaultText,
        borderColor: selected ? activeBg : defaultBorder,
      }}
    >
      <div className="flex items-center gap-4">
        {option.icon && (
          <div
            className="option-card__icon flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
            style={{
              backgroundColor: selected ? "rgba(255,255,255,0.2)" : "rgba(94, 142, 126, 0.1)",
              color: selected ? "#fff" : defaultText,
            }}
          >
            <OptionIcon name={option.icon} />
          </div>
        )}
        <span className={`text-base flex-1 ${selected ? "font-medium" : ""}`}>
          {option.label}
        </span>
        {selected && (
          <svg className="w-5 h-5 text-white ml-auto flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
    </button>
  );
}
