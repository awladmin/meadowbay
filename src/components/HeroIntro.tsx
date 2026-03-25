interface HeroIntroProps {
  onStart: () => void;
}

export default function HeroIntro({ onStart }: HeroIntroProps) {
  return (
    <div className="animate-fade-in text-center max-w-2xl mx-auto py-8">
      <h1 className="text-3xl md:text-4xl font-bold text-meadow-text mb-4">
        Discover Your Ownership Journey
      </h1>
      <p className="text-lg text-warm-gray mb-3 leading-relaxed">
        Answer a few quick questions and we&apos;ll help you find the perfect holiday home at Meadow Bay Villages.
      </p>
      <p className="text-base text-warm-gray/80 mb-8">
        It only takes a couple of minutes.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="rounded-full border-2 border-berry bg-berry text-white text-lg font-medium hover:bg-white hover:text-berry transition-colors focus:outline-none shadow-md hover:shadow-lg cursor-pointer"
        style={{ padding: "0.75rem 1.125rem" }}
      >
        Get Started
      </button>
    </div>
  );
}
