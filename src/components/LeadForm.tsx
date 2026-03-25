"use client";

import { useState } from "react";
import { leadFormFields, leadFormContent } from "@/config/quizConfig";
import ValidationMessage from "./ValidationMessage";

interface LeadFormProps {
  onSubmit: (data: Record<string, string>) => void;
  onBack: () => void;
  submitting: boolean;
}

export default function LeadForm({ onSubmit, onBack, submitting }: LeadFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    for (const field of leadFormFields) {
      const value = (formData[field.name] || "").trim();
      if (field.validation.required && !value) {
        newErrors[field.name] = field.validation.message;
      } else if (field.validation.pattern && value && !field.validation.pattern.test(value)) {
        newErrors[field.name] = field.validation.message;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleBlur(name: string) {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const field = leadFormFields.find((f) => f.name === name);
    if (!field) return;
    const value = (formData[name] || "").trim();
    if (field.validation.required && !value) {
      setErrors((prev) => ({ ...prev, [name]: field.validation.message }));
    } else if (field.validation.pattern && value && !field.validation.pattern.test(value)) {
      setErrors((prev) => ({ ...prev, [name]: field.validation.message }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-meadow-text mb-2">
          {leadFormContent.title}
        </h2>
        <p className="text-warm-gray text-base md:text-lg">
          {leadFormContent.description}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="max-w-lg mx-auto space-y-5">
        {leadFormFields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              {field.label} <span className="text-red-500">*</span>
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              value={formData[field.name] || ""}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
              }
              onBlur={() => handleBlur(field.name)}
              autoComplete={
                field.name === "firstName"
                  ? "given-name"
                  : field.name === "lastName"
                  ? "family-name"
                  : field.name === "phone"
                  ? "tel"
                  : "email"
              }
              className={`w-full px-4 py-3 rounded-lg border-2 text-base transition-colors focus:outline-none focus:ring-2 focus:ring-meadow-dark focus:ring-offset-1 placeholder:text-gray-400 ${
                errors[field.name] && touched[field.name]
                  ? "border-red-400 bg-red-50/50"
                  : "border-meadow-dark bg-white hover:border-meadow-deeper focus:border-meadow-deeper"
              }`}
            />
            {errors[field.name] && touched[field.name] && (
              <ValidationMessage message={errors[field.name]} />
            )}
          </div>
        ))}

        <div className="flex justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="rounded-full border-2 border-meadow-dark bg-white text-meadow-dark font-medium hover:bg-meadow/10 transition-colors focus:outline-none cursor-pointer"
            style={{ padding: "0.75rem 1.125rem" }}
          >
            Back
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full border-2 border-berry bg-berry text-white font-medium hover:bg-white hover:text-berry transition-colors focus:outline-none shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            style={{ padding: "0.75rem 1.125rem" }}
          >
            {submitting ? "Submitting..." : "Submit Enquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}
