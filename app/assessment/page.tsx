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
  Compass,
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
      return;
    }
    try {
      await navigator.clipboard.writeText(briefSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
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
    view === 'diagnostic'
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
    <div className="bg-cream text-on-cream font-body min-h-screen flex flex-col">
      {/* Focused Distraction-Free Task Flow Header */}
      <header className="border-b border-outline bg-cream">
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-xl h-16 sm:h-20 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-gutter-sm min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange rounded cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={18} className="text-muted-text" aria-hidden="true" />
            <span className="font-label text-label-md text-on-cream hidden sm:inline">
              Exit to Home
            </span>
            <span className="font-label text-label-sm text-on-cream sm:hidden">Exit</span>
          </button>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <Image
              src={BRAND_LOGO_PATH}
              alt=""
              aria-hidden="true"
              className="hidden sm:block w-7 h-7 rounded object-cover shrink-0"
              width={28}
              height={28}
            />
            <span className="font-headline text-headline-sm text-on-cream">
              <span className="hidden sm:inline">Monoversal Diagnostic</span>
              <span className="sm:hidden">Diagnostic</span>
            </span>
          </div>

          <span className="font-mono text-mono-sm text-muted-text tabular-nums whitespace-nowrap shrink-0">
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
            <div className="rounded-md bg-dark-brown border border-outline-dark p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-dark pb-gutter-md">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-mono-sm text-sage">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Strong Fit</span>
                  <span aria-hidden="true">·</span>
                  <span>14-Day Sprint</span>
                  <span aria-hidden="true">·</span>
                  <span>{SPRINT_PRICING.price} fixed</span>
                </div>
                <span className="font-mono text-mono-md text-burnt-orange tabular-nums">
                  <ViewportNumber
                    startValue={Math.max(40, readiness - 24)}
                    value={readiness}
                    format={{ maximumFractionDigits: 0 }}
                    prefix="Readiness: "
                    suffix=" / 100"
                    trend={1}
                    className="nf-number"
                  />
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h1 className="font-display text-headline-lg-mobile sm:text-display-lg text-on-dark-brown text-balance">
                  {resultHeadline}
                </h1>
                <p className="font-body text-body-lg text-outline max-w-prose">
                  Recommended build:{' '}
                  <strong className="text-on-dark-brown font-medium">
                    Single-Offer Authority Page
                  </strong>{' '}
                  for your {offerLabel}, turning {trafficLabel} into booked Calendly calls.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-sm">
                <div className="rounded bg-warm-brown border border-outline-dark p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-burnt-orange">First fix</span>
                  <p className="font-body text-body-sm text-on-warm-brown">
                    Focus on {leakLabel} so buyers stay on one path.
                  </p>
                </div>
                <div className="rounded bg-warm-brown border border-outline-dark p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-burnt-orange">Timeline</span>
                  <p className="font-body text-body-sm text-on-warm-brown">
                    14 days from Discovery to your live custom domain.
                  </p>
                </div>
                <div className="rounded bg-warm-brown border border-outline-dark p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-burnt-orange">Warranty</span>
                  <p className="font-body text-body-sm text-on-warm-brown">
                    30-day material defect warranty included at launch.
                  </p>
                </div>
              </div>

              {/* Calendly Brief Preview */}
              <div className="rounded bg-warm-brown border border-outline-dark p-gutter-md flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-label text-label-md text-on-warm-brown">
                    Your diagnostic summary (included with Calendly booking)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="px-3 py-1 rounded border border-outline-dark text-outline hover:text-on-dark-brown font-label text-label-sm cursor-pointer transition-colors"
                  >
                    {copied ? 'Copied' : copyError ? "Couldn't copy" : 'Copy summary'}
                  </button>
                </div>
                <p className="font-mono text-mono-sm text-outline break-words">{briefSummary}</p>
              </div>

              <div className="pt-gutter-md border-t border-outline-dark flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <a
                  href={CALENDLY_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-3.5 rounded bg-burnt-orange text-on-burnt-orange font-label text-label-lg hover:bg-burnt-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                >
                  <span>Book via Calendly</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={restartDiagnostic}
                  className="font-label text-label-md text-outline hover:text-on-dark-brown underline underline-offset-4 min-h-[44px] cursor-pointer"
                >
                  Retake Assessment
                </button>
              </div>
            </div>

            {/* Inline Calendly Booking Widget */}
            <div
              id="calendly-booking"
              className="rounded-md bg-surface-card border border-outline p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md scroll-mt-20"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-sm">
                <div>
                  <h2 className="font-headline text-headline-sm text-on-surface-card">
                    Pick a time for your Discovery call
                  </h2>
                  <p className="font-body text-body-sm text-muted-text">
                    {name.trim()
                      ? `We pre-filled your details for ${name.trim()}. Paste your copied summary into the notes before confirming.`
                      : 'Paste your copied diagnostic summary into the booking notes before confirming.'}
                  </p>
                </div>
                <a
                  href={CALENDLY_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-card underline underline-offset-4 hover:text-burnt-orange-hover whitespace-nowrap shrink-0"
                >
                  <span>Open in new tab</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <CalendlyEmbed
                url={CALENDLY_BOOKING_URL}
                prefill={{ name: name.trim(), email: email.trim() }}
              />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
