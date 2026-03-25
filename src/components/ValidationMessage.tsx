interface ValidationMessageProps {
  message: string;
}

export default function ValidationMessage({ message }: ValidationMessageProps) {
  return (
    <div className="flex items-center gap-2 text-red-600 text-sm mt-3 animate-fade-in" role="alert">
      <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
      <span>{message}</span>
    </div>
  );
}
