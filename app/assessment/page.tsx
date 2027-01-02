"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Compass,
  Video,
} from "lucide-react";
import {
  BRAND_LOGO_PATH,
  CALENDLY_BOOKING_URL,
  DIAGNOSTIC_STEPS,
  LEAK_MAP,
  OFFER_MAP,
  SPRINT_PRICING,
  TIME_MAP,
  TRAFFIC_MAP,
  type DiagnosticOption,
} from "@/lib/content";
import { CalendlyEmbed } from "@/components/CalendlyEmbed";
import NumberFlow from "@number-flow/react";
import { ViewportNumber } from "@/components/ViewportNumber";
import { track } from "@/lib/assessment/analytics";

type ViewState = 'diagnostic' | 'contact' | 'not-fit' | 'loading' | 'success' | 'error';

const STORAGE_KEY = 'monoversal_diagnostic_answers_v1';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface StoredState {
  answers: string[];
  name: string;
  email: string;
  consent: boolean;
}

const DEFAULT_ANSWERS = ['youtube', 'coaching', 'linktree', 'now'];

function normalizeAnswers(raw: unknown): string[] {
  if (!Array.isArray(raw) || raw.length !== 4) return DEFAULT_ANSWERS;
  return raw.map((val, idx) => {
    const str = typeof val === 'string' ? val : DEFAULT_ANSWERS[idx];
    if (idx === 2 && str === 'tally') return 'calendar';
    return str;
  });
}

function loadStoredState(): StoredState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Backward compatibility with legacy array-only storage format.
      if (Array.isArray(parsed)) {
        return { answers: normalizeAnswers(parsed), name: '', email: '', consent: false };
      }
      if (parsed && typeof parsed === 'object') {
        const obj = parsed as Partial<StoredState>;
        return {
          answers: normalizeAnswers(obj.answers),
          name: typeof obj.name === 'string' ? obj.name : '',
          email: typeof obj.email === 'string' ? obj.email : '',
          consent: obj.consent === true,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return { answers: DEFAULT_ANSWERS, name: '', email: '', consent: false };
}

function computeReadinessScore(answers: string[]): number {
  let score = 70;
  if (answers[0] === 'youtube') score += 8;
  else if (answers[0] === 'newsletter') score += 6;
  else score += 5;

  if (answers[2] === 'linktree') score += 6;
  else if (answers[2] === 'website') score += 5;
  else score += 3;

  if (answers[3] === 'now') score += 4;
  else if (answers[3] === 'month') score += 2;
  return Math.min(96, score);
}

export default function AssessmentPage() {
  const router = useRouter();
  const [view, setView] = useState<ViewState>('diagnostic');
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(DEFAULT_ANSWERS);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string }>({});
  const [notFitContext, setNotFitContext] = useState<{
    stepIndex: number;
    option: DiagnosticOption;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    const stored = loadStoredState();
    setAnswers(stored.answers);
    setName(stored.name);
    setEmail(stored.email);
    setConsent(stored.consent);
    setHydrated(true);
    track("assessment_start");
  }, []);

  // Read browser storage after hydration to avoid server/client markup mismatches.
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredState = { answers, name, email, consent };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [answers, name, email, consent, hydrated]);

  const step = DIAGNOSTIC_STEPS[currentStep];
  const selectedOptionId = answers[currentStep];
  const selectedOption = step.options.find((opt) => opt.id === selectedOptionId);
  const readiness = computeReadinessScore(answers);

  const trafficLabel = TRAFFIC_MAP[answers[0]] || 'warm traffic';
  const offerLabel = OFFER_MAP[answers[1]] || 'core offer';
  const leakLabel = LEAK_MAP[answers[2]] || 'one clear destination';
  const timeLabel = TIME_MAP[answers[3]] || '14-day sprint';
  const briefSummary = `Traffic: ${trafficLabel} · Offer: ${offerLabel} · Fix: ${leakLabel} · Target: ${timeLabel}`;
  const resultSummary = [
    "Monoversal Diagnostic — Results Summary",
    `Fit: Strong Fit | Readiness: ${readiness}/100`,
    `Recommended Build: Single-Offer Authority Page (${SPRINT_PRICING.price} fixed · 14-Day Sprint)`,
    `Traffic: ${trafficLabel}`,
    `Offer: ${offerLabel}`,
    `Fix: ${leakLabel}`,
    `Target: ${timeLabel}`,
  ].join("\n");

  const goNext = () => {
    if (selectedOption?.notFit) {
      setNotFitContext({ stepIndex: currentStep, option: selectedOption });
      setView('not-fit');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    track("step_complete", {
      step_number: currentStep + 1,
      step_name: step.label,
    });

    if (currentStep < DIAGNOSTIC_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setView('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goPrev = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const selectOption = (id: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentStep] = id;
      return next;
    });
  };

  const restartDiagnostic = () => {
    setCurrentStep(0);
    setNotFitContext(null);
    setFormErrors({});
    setView('diagnostic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeNotFitAnswer = () => {
    if (notFitContext) {
      setCurrentStep(notFitContext.stepIndex);
    }
    setNotFitContext(null);
    setView('diagnostic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitDiagnosis = async () => {
    setView('loading');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submitted_at: new Date().toISOString(),
          name: name.trim(),
          email: email.trim(),
          consent,
          fitStatus: "strong_fit",
          readinessScore: readiness,
          traffic: trafficLabel,
          offer: offerLabel,
          destination: leakLabel,
          timeline: timeLabel,
          summary: briefSummary,
          sourceUrl: window.location.href,
          website: "",
        }),
      });
      const result = (await response.json()) as { ok?: boolean };
      if (!response.ok || result.ok === false) {
        setView('error');
        return;
      }

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ answers, name: '', email: '', consent: false })
        );
      } catch {
        // ignore storage errors
      }
      track("assessment_complete");
      track("result_view", { readiness_score: readiness });
      setView('success');
    } catch {
      setView('error');
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }

    setFormErrors({});
    void submitDiagnosis();
  };

  // Keyboard shortcuts (1–4 to pick, Enter to continue)
  useEffect(() => {
    if (view !== 'diagnostic') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = DIAGNOSTIC_STEPS[currentStep].options[idx];
        if (opt) {
          selectOption(opt.id);
        }
      } else if (
        e.key === 'Enter' &&
        (document.activeElement?.tagName ?? '') !== 'BUTTON' &&
        (document.activeElement?.tagName ?? '') !== 'A'
      ) {
        goNext();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  });

  const resultHeadline =
    answers[2] === 'linktree'
      ? 'Your audience is warm—your bio link is the bottleneck.'
      : answers[2] === 'website'
      ? 'Your audience is warm—extra site tabs are slowing them down.'
      : 'Your audience is warm—give them context before the booking form.';

  const handleCopyBrief = async () => {
    setCopyError(false);
    if (!navigator.clipboard) {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2500);
      return;
    }
    try {
      await navigator.clipboard.writeText(resultSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2500);
    }
  };

  const totalSteps = DIAGNOSTIC_STEPS.length + 1;
  const headerStepLabel =
    view === 'diagnostic'
      ? `Step ${currentStep + 1} of ${totalSteps}`
      : view === 'contact'
      ? `Step ${totalSteps} of ${totalSteps}`
      : view === 'not-fit'
      ? 'Fit Check'
      : 'Results';
  const headerStepShort =
    view === 'success'
      ? 'Results'
      : view === 'diagnostic'
      ? `${currentStep + 1} / ${totalSteps}`
      : view === 'contact'
      ? `${totalSteps} / ${totalSteps}`
      : view === 'not-fit'
      ? 'Guidance'
      : 'Done';

  const progressPct = Math.round(((currentStep + 1) / totalSteps) * 100);

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream">
        <div className="font-body text-body-md text-muted-text">Loading your assessment…</div>
      </main>
    );
  }

  return (
    <div
      className={`font-body min-h-screen flex flex-col ${
        view === 'success'
          ? 'bg-[#FAF8F4] text-[#1F1916]'
          : 'bg-cream text-on-cream'
      }`}
    >
      {/* Focused Distraction-Free Task Flow Header */}
      <header
        className={`border-b ${
          view === 'success'
            ? 'sticky top-0 z-20 border-[#D0C4BF]/70 bg-[#FAF8F4]'
            : 'border-outline bg-cream'
        }`}
      >
        <div className="max-w-4xl mx-auto grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 px-gutter-md lg:px-gutter-xl h-16 sm:h-20 sm:gap-gutter-md">
          <button
            type="button"
            onClick={() => router.push("/")}
            className={`inline-flex items-center gap-gutter-sm min-h-[44px] justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded cursor-pointer whitespace-nowrap shrink-0 ${
              view === 'success' ? 'text-[#655D59]' : 'text-muted-text'
            }`}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span className={`font-label text-label-md hidden sm:inline ${view === 'success' ? 'text-[#1F1916]' : 'text-on-cream'}`}>
              Exit to Home
            </span>
            <span className={`font-label text-label-sm sm:hidden ${view === 'success' ? 'text-[#1F1916]' : 'text-on-cream'}`}>Exit</span>
          </button>

          <div className="flex items-center gap-1 justify-self-center shrink-0 sm:gap-gutter-sm">
            {view === 'success' ? (
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 select-none items-center justify-center rounded-sm bg-[#1F1916] font-display text-body-md font-bold text-[#FAF8F4]"
              >
                M
              </span>
            ) : (
              <Image
                src={BRAND_LOGO_PATH}
                alt=""
                aria-hidden="true"
                className="hidden sm:block w-7 h-7 rounded object-cover shrink-0"
                width={28}
                height={28}
              />
            )}
            <span className={`font-headline text-label-md sm:text-headline-sm ${view === 'success' ? 'text-[#1F1916]' : 'text-on-cream'}`}>
              {view === 'success' ? (
                "Monoversal Diagnostic"
              ) : (
                <>
                  <span className="hidden sm:inline">Monoversal Diagnostic</span>
                  <span className="sm:hidden">Diagnostic</span>
                </>
              )}
            </span>
          </div>

          <span className={`font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0 justify-self-end ${view === 'success' ? 'text-[#655D59]' : 'text-muted-text'}`}>
            <span className="hidden sm:inline">{headerStepLabel}</span>
            <span className="sm:hidden">{headerStepShort}</span>
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-lg sm:py-section-sm flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        {/* DIAGNOSTIC FLOW */}
        {view === 'diagnostic' && (
          <section className="flex flex-col gap-gutter-lg sm:gap-gutter-xl">
            {/* Animated Progress Bar */}
            <div className="w-full flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-muted-text tabular-nums">
                  {step.label}
                </span>
                <span className="font-mono text-mono-sm text-on-cream tabular-nums shrink-0">
                  <NumberFlow
                    value={progressPct / 100}
                    format={{ style: 'percent', maximumFractionDigits: 0 }}
                    trend={0}
                    willChange
                    className="nf-number"
                  />
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-cream-warm overflow-hidden border border-outline-subtle">
                <div
                  className="h-full bg-burnt-orange rounded-full transition-all duration-300 ease-progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Question Heading */}
            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-xl-mobile sm:text-display-lg text-on-cream text-balance">
                {step.title}
              </h1>
              <p className="font-body text-body-md text-muted-text max-w-prose">{step.sub}</p>
            </div>

            {/* Tactile Option Tiles */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm sm:gap-gutter-md"
              role="radiogroup"
              aria-label={step.title}
            >
              {step.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => selectOption(opt.id)}
                    className={`tile-tactile text-left rounded-md p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-xs cursor-pointer ${
                      isSelected
                        ? 'bg-burnt-orange-tint border border-burnt-orange ring-2 ring-burnt-orange'
                        : 'bg-surface-card border border-outline hover:bg-cream-warm hover:border-dark-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-headline text-headline-sm ${
                          isSelected ? 'text-on-burnt-orange-tint' : 'text-on-surface-card'
                        }`}
                      >
                        {opt.title}
                      </span>
                      {isSelected ? (
                        <CheckCircle2
                          size={20}
                          className="text-burnt-orange shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <span className="hidden sm:inline font-mono text-mono-sm text-muted-text shrink-0">
                          {opt.key}
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-body text-body-sm ${
                        isSelected ? 'text-on-burnt-orange-tint' : 'text-muted-text'
                      }`}
                    >
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Step Actions */}
            <div className="flex items-center justify-between gap-gutter-sm pt-gutter-lg border-t border-outline">
              <div className="flex items-center gap-gutter-md">
                <button
                  type="button"
                  disabled={currentStep === 0}
                  onClick={goPrev}
                  className={`btn-tactile inline-flex items-center justify-center min-h-[48px] sm:min-h-[44px] px-4 sm:px-gutter-lg py-2.5 rounded border border-outline bg-surface-card font-label text-label-md sm:text-label-lg ${
                    currentStep === 0
                      ? 'text-muted-text opacity-50 cursor-not-allowed'
                      : 'text-on-surface-card hover:bg-cream-warm cursor-pointer'
                  }`}
                >
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Back</span>
                </button>
                <span className="hidden md:inline font-mono text-mono-sm text-muted-text">
                  Keys 1–4 to pick · Enter to continue
                </span>
              </div>

              <button
                type="button"
                onClick={goNext}
                className="btn-tactile flex-1 sm:flex-initial whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg sm:px-gutter-xl py-3 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-lg hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-brown cursor-pointer"
              >
                <span>
                  {selectedOption?.notFit
                    ? 'See Recommendation'
                    : currentStep === DIAGNOSTIC_STEPS.length - 1
                    ? 'Final Step: Your Details'
                    : `Continue to Step ${currentStep + 2}`}
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* CONTACT DETAILS STEP */}
        {view === 'contact' && (
          <section className="flex flex-col gap-gutter-lg sm:gap-gutter-xl">
            <div className="w-full flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-muted-text tabular-nums">
                  Final step · Where should we send your plan?
                </span>
                <span className="font-mono text-mono-sm text-on-cream tabular-nums shrink-0">
                  100%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-cream-warm overflow-hidden border border-outline-subtle">
                <div className="h-full w-full bg-burnt-orange rounded-full transition-all duration-300 ease-progress-fill" />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-xl-mobile sm:text-display-lg text-on-cream text-balance">
                Your single-offer plan is ready.
              </h1>
              <p className="font-body text-body-md text-muted-text max-w-prose">
                Enter your name and email to unlock your full diagnosis and pre-fill your Discovery
                call booking.
              </p>
            </div>

            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="rounded-md bg-surface-card border border-outline p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-2">
                  <label htmlFor="assessment-name" className="font-label text-label-md text-on-surface-card">
                    First name or full name
                  </label>
                  <input
                    id="assessment-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Maya Lin"
                    aria-invalid={Boolean(formErrors.name)}
                    className={`min-h-[48px] px-4 rounded bg-cream border font-body text-body-md text-on-cream placeholder:text-muted-warm-grey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange ${
                      formErrors.name ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {formErrors.name && (
                    <span className="font-body text-body-sm text-error">{formErrors.name}</span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="assessment-email" className="font-label text-label-md text-on-surface-card">
                    Email address
                  </label>
                  <input
                    id="assessment-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="maya@example.com"
                    aria-invalid={Boolean(formErrors.email)}
                    className={`min-h-[48px] px-4 rounded bg-cream border font-body text-body-md text-on-cream placeholder:text-muted-warm-grey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange ${
                      formErrors.email ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {formErrors.email && (
                    <span className="font-body text-body-sm text-error">{formErrors.email}</span>
                  )}
                </div>
              </div>

              <label className="flex items-start gap-3 font-body text-body-sm text-muted-text">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 accent-burnt-orange"
                />
                <span>
                  I agree that Monoversal Hub may contact me about what we find. No spam.
                </span>
              </label>

              <div className="rounded bg-cream-warm border border-outline-subtle p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm text-muted-text">
                  Summary we’ll prepare for you
                </span>
                <p className="font-mono text-mono-sm text-on-cream-warm break-words">
                  {briefSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline">
                <button
                  type="button"
                  onClick={() => setView('diagnostic')}
                  className="btn-tactile inline-flex items-center justify-center min-h-[48px] sm:min-h-[44px] px-gutter-lg py-2.5 rounded border border-outline bg-cream font-label text-label-md text-on-cream hover:bg-cream-warm cursor-pointer"
                >
                  Back to Questions
                </button>

                <button
                  type="submit"
                  className="btn-tactile flex-1 sm:flex-initial whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-lg hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-brown cursor-pointer"
                >
                  <span>See My Diagnosis</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
              <p className="font-body text-body-sm text-muted-text text-center sm:text-left">
                No spam or automated sequences. We only use your details to share your diagnostic
                notes and prepare for your call.
              </p>
            </form>
          </section>
        )}

        {/* GENTLE NOT-A-FIT GUIDANCE STATE */}
        {view === 'not-fit' && notFitContext && (
          <section className="rounded-md bg-surface-card border border-outline p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-md">
              <div className="inline-flex items-center gap-2 font-mono text-mono-sm text-muted-text">
                <Compass size={18} className="text-burnt-orange" aria-hidden="true" />
                <span>Honest fit check</span>
              </div>
              <span className="font-mono text-mono-sm text-muted-text">
                Based on: {notFitContext.option.title}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-headline-lg-mobile sm:text-display-lg text-on-surface-card text-balance">
                {notFitContext.option.notFitHeadline ||
                  'A 14-day sprint probably isn’t the right investment yet.'}
              </h1>
              <p className="font-body text-body-lg text-muted-text max-w-prose text-pretty">
                {notFitContext.option.notFitBody}
              </p>
            </div>

            {notFitContext.option.notFitSteps && notFitContext.option.notFitSteps.length > 0 && (
              <div className="rounded bg-cream-warm border border-outline p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-on-cream-warm">
                  What we’d recommend doing next
                </span>
                <ol className="flex flex-col gap-gutter-sm list-decimal list-inside font-body text-body-md text-on-cream-warm">
                  {notFitContext.option.notFitSteps.map((tip) => (
                    <li key={tip} className="leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="pt-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
              <button
                type="button"
                onClick={handleChangeNotFitAnswer}
                className="btn-tactile inline-flex items-center justify-center min-h-[48px] px-gutter-lg py-2.5 rounded border border-outline bg-cream font-label text-label-lg text-on-cream hover:bg-cream-warm cursor-pointer"
              >
                Change my answer
              </button>

              <button
                type="button"
                onClick={() => router.push("/how-it-works")}
                className="btn-tactile inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3 rounded bg-dark-brown text-on-dark-brown font-label text-label-lg hover:bg-warm-brown cursor-pointer"
              >
                <span>Explore How It Works</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* RESULT: LOADING STATE */}
        {view === 'loading' && (
          <section className="rounded-md bg-surface-card border border-outline p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md min-h-[340px] sm:min-h-[380px]">
            <div
              role="progressbar"
              aria-label="Preparing your page recommendation"
              className="w-10 h-10 rounded-full border-2 border-outline border-t-burnt-orange animate-spin"
            />
            <h2 className="font-headline text-headline-md text-on-surface-card">
              Putting your page plan together…
            </h2>
            <p className="font-body text-body-md text-muted-text max-w-md">
              Saving your answers and preparing your tailored single-offer sprint recommendation.
            </p>
          </section>
        )}

        {/* RESULT: ERROR STATE */}
        {view === 'error' && (
          <section className="rounded-md bg-error-container border border-error/40 p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md min-h-[340px] sm:min-h-[380px]">
            <AlertCircle size={36} className="text-on-error-container" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-on-error-container">
              Could not save your diagnosis
            </h2>
            <p className="font-body text-body-md text-on-error-container max-w-md">
              Something interrupted the connection before saving your answers. Retry below or book
              directly via Calendly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <button
                type="button"
                onClick={() => void submitDiagnosis()}
                className="btn-tactile inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-2.5 rounded bg-dark-brown text-on-dark-brown font-label text-label-lg cursor-pointer"
              >
                Retry Saving
              </button>
              <a
                href={CALENDLY_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-2.5 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-lg"
              >
                Book via Calendly
              </a>
            </div>
          </section>
        )}

        {/* RESULT: SUCCESS STATE */}
        {view === 'success' && (
          <section className="flex flex-col gap-gutter-lg">
            <section
              aria-labelledby="diagnostic-headline"
              className="flex flex-col gap-gutter-xl rounded-lg border border-[#3A302B] bg-[#1F1916] p-gutter-xl text-[#FAF8F4] shadow-sm sm:p-section-sm"
            >
              <div className="flex flex-col gap-gutter-sm border-b border-[#3A302B] pb-gutter-md sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-mono text-mono-sm text-[#D0C4BF]">
                  Strong Fit · 14-Day Sprint · {SPRINT_PRICING.price} fixed
                </p>
                <p className="font-mono text-mono-sm text-[#FF8B66] tabular-nums">
                  <ViewportNumber
                    startValue={Math.max(40, readiness - 24)}
                    value={readiness}
                    format={{ maximumFractionDigits: 0 }}
                    prefix="Readiness: "
                    suffix=" / 100"
                    trend={1}
                    className="nf-number"
                  />
                </p>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <h1
                  id="diagnostic-headline"
                  className="font-display text-display-lg-mobile text-[#FAF8F4] text-balance md:text-display-lg"
                >
                  {resultHeadline}
                </h1>
                <p className="font-body text-body-lg text-[#D0C4BF] max-w-prose text-pretty">
                  Recommended build:{' '}
                  <strong className="text-[#FAF8F4] font-semibold">
                    Single-Offer Authority Page
                  </strong>{' '}
                  for your {offerLabel}, turning {trafficLabel} into booked Calendly calls.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-gutter-xl border-t border-[#3A302B] pt-gutter-xl md:grid-cols-3">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-label text-label-md text-[#FF8B66]">First fix</h2>
                  <p className="font-body text-body-md text-[#FAF8F4] text-pretty">
                    Focus on {leakLabel} so buyers stay on one path.
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-label text-label-md text-[#FF8B66]">Timeline</h2>
                  <p className="font-body text-body-md text-[#FAF8F4] text-pretty">
                    14 days from Discovery to your live custom domain.
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-label text-label-md text-[#FF8B66]">Warranty</h2>
                  <p className="font-body text-body-md text-[#FAF8F4] text-pretty">
                    30-day material defect warranty included at launch.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-md border-t border-[#3A302B] pt-gutter-xl sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-gutter-md">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    aria-live="polite"
                    className={`inline-flex min-h-[44px] shrink-0 items-center justify-center rounded border px-gutter-lg py-gutter-sm font-label text-label-md transition-colors hover:border-[#D0C4BF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange ${
                      copied
                        ? 'border-[#2E7D32] bg-[#1B3320] text-[#81C784]'
                        : 'border-[#3A302B] bg-[#2A221E] text-[#FAF8F4]'
                    }`}
                  >
                    {copied ? 'Copied' : copyError ? "Couldn't copy" : 'Copy Summary'}
                  </button>
                  <span className={`font-body text-body-sm ${
                    copied ? 'text-[#81C784]' : copyError ? 'text-[#FF8B66]' : 'text-[#D0C4BF]'
                  }`}>
                    {copied
                      ? 'Summary copied—paste it into the Calendly notes below before confirming.'
                      : copyError
                      ? 'Could not copy the summary. You can still use the result details above.'
                      : 'Paste into the Calendly notes below before confirming.'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={restartDiagnostic}
                  className="min-h-[44px] self-start rounded py-gutter-xs font-label text-label-md text-[#D0C4BF] underline underline-offset-4 decoration-[#3A302B] transition-colors hover:text-[#FAF8F4] hover:decoration-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange sm:self-center"
                >
                  Retake Assessment
                </button>
              </div>
            </section>

            <section
              id="discovery-booking"
              aria-labelledby="booking-heading"
              className="scroll-mt-20 overflow-hidden rounded-lg border border-[#D0C4BF] bg-white shadow-sm"
            >
              <header className="flex flex-col gap-gutter-md border-b border-[#D0C4BF] p-gutter-xl sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 id="booking-heading" className="font-display text-headline-md text-[#1F1916] text-balance">
                    Pick a time for your Discovery call
                  </h2>
                  <p className="font-body text-body-md text-[#655D59] text-pretty">
                    Details pre-filled for <strong className="font-semibold text-[#1F1916]">{name.trim() || 'you'}</strong>. Paste your copied summary into the notes before confirming.
                  </p>
                </div>
                <a
                  href={CALENDLY_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("cta_click", { label: "book_discovery_call", location: "result" })}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-gutter-xs self-start rounded font-label text-label-md text-[#1F1916] underline underline-offset-4 decoration-[#D0C4BF] transition-colors hover:text-burnt-orange-hover hover:decoration-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange sm:self-end"
                >
                  <span>Open in new tab</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]">
                <aside
                  aria-label="Discovery call details"
                  className="flex flex-col justify-between gap-gutter-lg border-b border-[#D0C4BF] bg-[#FAF8F4]/50 p-gutter-xl md:border-b-0 md:border-r"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-mono-sm uppercase tracking-wider text-[#655D59]">
                        Monoversal Hub
                      </span>
                      <h3 className="font-headline text-headline-sm text-[#1F1916]">
                        Discovery Call
                      </h3>
                    </div>
                    <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-[#655D59]">
                      <div className="flex items-center gap-gutter-sm">
                        <Clock3 size={18} aria-hidden="true" />
                        <span>30 min</span>
                      </div>
                      <div className="flex items-start gap-gutter-sm">
                        <Video size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span>Web conferencing details provided upon confirmation.</span>
                      </div>
                    </div>
                    <p className="border-t border-[#D0C4BF] pt-gutter-sm font-body text-body-sm text-[#655D59] text-pretty">
                      A focused conversation to review your assessment result and decide the next step.
                    </p>
                  </div>
                  <div className="border-t border-[#D0C4BF]/70 pt-gutter-md font-label text-label-sm text-[#655D59]">
                    Powered by Calendly
                  </div>
                </aside>

                <div className="min-w-0 p-gutter-md sm:p-gutter-lg">
                  <CalendlyEmbed
                    url={CALENDLY_BOOKING_URL}
                    prefill={{ name: name.trim(), email: email.trim() }}
                  />
                </div>
              </div>
            </section>
          </section>
        )}
      </main>
    </div>
  );
}
