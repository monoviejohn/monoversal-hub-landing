"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/assessment/ProgressBar";
import { OptionTile } from "@/components/assessment/OptionTile";
import { PrimaryButton } from "@/components/assessment/PrimaryButton";
import { STEPS, TOTAL_STEPS, INTRO } from "@/lib/assessment/questions";
import { loadState, saveState } from "@/lib/assessment/storage";
import { track } from "@/lib/assessment/analytics";
import type { AssessmentAnswers } from "@/types/assessment";

const INITIAL: AssessmentAnswers = {
  name: "",
  business_type: "",
  traffic_source: "",
  conversion_path: "",
  landing_place: "",
  biggest_problem: "",
  email: "",
  phone: "",
  consent: false,
  website: "",
};

export default function AssessmentPage() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>(INITIAL);
  const [hydrated, setHydrated] = useState(false);

  // Resume from localStorage
  useEffect(() => {
    const stored = loadState();
    if (stored) {
      setAnswers((prev) => ({ ...prev, ...stored.answers }));
      setStepIndex(Math.min(stored.stepIndex, TOTAL_STEPS - 1));
    }
    setHydrated(true);
    track("assessment_start");
  }, []);

  // Persist
  useEffect(() => {
    if (!hydrated) return;
    saveState({ answers, stepIndex, updatedAt: Date.now() });
  }, [answers, stepIndex, hydrated]);

  const step = STEPS[stepIndex];
  const progress = stepIndex + 1;

  const setField = useCallback(
    <K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) => {
      setAnswers((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const goNext = useCallback(() => {
    track("step_complete", {
      step_number: stepIndex + 1,
      step_name: step.id,
    });

    if (stepIndex >= TOTAL_STEPS - 1) {
      // Save final answers then go to result
      saveState({ answers, stepIndex: TOTAL_STEPS, updatedAt: Date.now() });
      track("assessment_complete");
      router.push("/assessment/result");
      return;
    }
    setStepIndex((i) => i + 1);
  }, [stepIndex, step.id, answers, router]);

  const goBack = () => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  };

  const canContinue = (): boolean => {
    switch (step.id) {
      case "name":
        return answers.name.trim().length >= 2;
      case "business_type":
        return !!answers.business_type;
      case "traffic_source":
        return !!answers.traffic_source;
      case "conversion_path":
        return !!answers.conversion_path;
      case "landing_place":
        return !!answers.landing_place;
      case "biggest_problem":
        return !!answers.biggest_problem;
      case "reflection":
        return true;
      case "contact":
        return true; // optional
      default:
        return false;
    }
  };

  const handleSelect = (value: string) => {
    const key = step.id as keyof AssessmentAnswers;
    setField(key, value as never);
    if (step.autoAdvance) {
      // slight delay so user sees selection
      setTimeout(() => {
        track("step_complete", {
          step_number: stepIndex + 1,
          step_name: step.id,
        });
        setStepIndex((i) => Math.min(i + 1, TOTAL_STEPS - 1));
      }, 220);
    }
  };

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-brown">
        <div className="text-assessMuted">Loading…</div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col px-4 pb-10 pt-6">
      {/* Top bar */}
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-medium tracking-wide text-assessMuted">
            Monoversal Hub
          </div>
          {stepIndex > 0 && (
            <button
              type="button"
              onClick={goBack}
              className="text-sm text-assessMuted hover:text-cream"
            >
              ← Back
            </button>
          )}
        </div>
        <ProgressBar
          current={progress}
          total={TOTAL_STEPS}
          label="The gap between interest and yes"
        />
      </div>

      {/* Intro only on first step */}
      {stepIndex === 0 && (
        <div className="mb-6 rounded-card border border-brown-muted bg-brown-card p-5">
          <p className="mb-2 text-[15px] font-medium text-cream">{INTRO.headline}</p>
          <p className="mb-2 text-[15px] leading-relaxed text-assessMuted">{INTRO.body}</p>
          <p className="mb-2 text-[14px] leading-relaxed text-assessMuted">{INTRO.detail}</p>
          <p className="text-sm text-assessMuted">{INTRO.note}</p>
        </div>
      )}

      {/* Question area */}
      <div className="flex flex-1 flex-col">
        <h1 className="mb-2 text-2xl font-bold leading-tight text-cream sm:text-[28px]">
          {step.title(answers.name)}
        </h1>
        {step.subtitle && (
          <p className="mb-6 text-[15px] leading-relaxed text-assessMuted">
            {step.subtitle}
          </p>
        )}

        {/* Name input */}
        {step.type === "text" && (
          <div className="mt-4">
            <input
              type="text"
              value={answers.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="Your first name"
              className="w-full rounded-tile border border-brown-muted bg-brown-card px-4 py-4 text-lg text-cream placeholder:text-assessMuted-dark focus:border-orange focus:outline-none"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && canContinue()) goNext();
              }}
            />
            <p className="mt-3 text-sm text-assessMuted">
              We save as you go. Leave and come back, you&apos;ll pick up here.
            </p>
          </div>
        )}

        {/* Single choice */}
        {step.type === "single" && step.options && (
          <div className="mt-2 flex flex-col gap-3">
            {step.options.map((opt) => (
              <OptionTile
                key={opt.value}
                label={opt.label}
                helper={opt.helper}
                selected={answers[step.id as keyof AssessmentAnswers] === opt.value}
                onSelect={() => handleSelect(opt.value)}
              />
            ))}
          </div>
        )}

        {/* Reflection */}
        {step.type === "reflection" && (
          <div className="mt-4 rounded-card border border-brown-muted bg-brown-card p-5">
            <p className="text-[15px] leading-relaxed text-assessMuted">
              A polished page does not automatically turn interest into yes. A
              clear path — built around how you actually work — is what does.
            </p>
          </div>
        )}

        {/* Contact */}
        {step.type === "contact" && (
          <div className="mt-4 flex flex-col gap-4">
            <input
              type="email"
              value={answers.email ?? ""}
              onChange={(e) => setField("email", e.target.value)}
              placeholder="Email (optional)"
              className="w-full rounded-tile border border-brown-muted bg-brown-card px-4 py-3.5 text-cream placeholder:text-assessMuted-dark focus:border-orange focus:outline-none"
            />
            <input
              type="tel"
              value={answers.phone ?? ""}
              onChange={(e) => setField("phone", e.target.value)}
              placeholder="Phone / WhatsApp (optional)"
              className="w-full rounded-tile border border-brown-muted bg-brown-card px-4 py-3.5 text-cream placeholder:text-assessMuted-dark focus:border-orange focus:outline-none"
            />
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={answers.website ?? ""}
              onChange={(e) => setField("website", e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />
            <label className="flex items-start gap-3 text-sm text-assessMuted">
              <input
                type="checkbox"
                checked={!!answers.consent}
                onChange={(e) => setField("consent", e.target.checked)}
                className="mt-1 accent-orange"
              />
              <span>
                I agree that Monoversal Hub may contact me about what we find.
                No spam.
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      {(step.type === "text" ||
        step.type === "reflection" ||
        step.type === "contact" ||
        (step.type === "single" && !step.autoAdvance)) && (
        <div className="mt-8">
          <PrimaryButton onClick={goNext} disabled={!canContinue()}>
            {step.id === "contact" ? "See what we found →" : "Next →"}
          </PrimaryButton>
        </div>
      )}
    </main>
  );
}
