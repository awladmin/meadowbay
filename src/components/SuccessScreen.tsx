import { successContent } from "@/config/quizConfig";

export default function SuccessScreen() {
  return (
    <div className="animate-fade-in text-center max-w-lg mx-auto py-8">
      <div className="w-16 h-16 rounded-full bg-meadow/30 flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-meadow-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl md:text-3xl font-semibold text-meadow-text mb-2">
        {successContent.title}
      </h2>
      <p className="text-lg text-meadow-dark mb-4 font-medium">
        {successContent.subtitle}
      </p>
      <p className="text-warm-gray text-base leading-relaxed">
        {successContent.message}
      </p>
      <div className="mt-8 pt-8 border-t border-sand-dark">
        <p className="text-sm text-warm-gray">
          Meadow Bay Villages
        </p>
      </div>
    </div>
  );
}
