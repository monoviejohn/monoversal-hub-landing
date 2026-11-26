"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PrimaryButton } from "@/components/assessment/PrimaryButton";
import { loadState } from "@/lib/assessment/storage";
import {
  calculateScores,
  DIAGNOSIS,
  WEAKEST_ACTIONS,
  AREA_LABELS,
} from "@/lib/assessment/scoring";
import { track } from "@/lib/assessment/analytics";
import type { AssessmentAnswers, Scores } from "@/types/assessment";

const BOOKING_URL = "https://calendly.com/monoversalhub/discovery-call";

export default function ResultPage() {
  const router = useRouter();
  const [scores, setScores] = useState<Scores | null>(null);
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const stored = loadState();
    if (!stored?.answers?.name || !stored.answers.business_type) {
      router.replace("/assessment");
      return;
    }
    const a = stored.answers as AssessmentAnswers;
    setName(a.name);
    const s = calculateScores(a);
    setScores(s);
    track("result_view", {
      verdict: s.verdict,
      need_type: s.need_type,
      total_score: s.total,
    });

    if (!sent) {
      setSent(true);
      fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...a,
          scores: s,
          submitted_at: new Date().toISOString(),
        }),
      }).catch(() => {});
    }
  }, [router, sent]);

  if (!scores) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-brown">
        <div className="text-assessMuted">Preparing what we found…</div>
      </main>
    );
  }

  const block = DIAGNOSIS[scores.need_type];
  const action = WEAKEST_ACTIONS[scores.weakest];

  const statusLabel =
    scores.verdict === "Ready"
      ? "Ready to move"
      : scores.verdict === "Almost"
        ? "Almost there"
        : "Not yet";

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 pb-28 pt-8">
      {/* Header — mirror voice */}
      <div className="mb-6">
        <p className="mb-1 text-sm text-assessMuted">The gap between interest and yes</p>
        <h1 className="text-2xl font-bold leading-tight text-cream sm:text-[28px]">
          {name}, here&apos;s the pattern.
        </h1>
      </div>

      {/* Pattern summary card */}
      <div className="mb-6 rounded-card border border-brown-muted bg-brown-card p-6">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <div className="text-5xl font-extrabold text-orange">{scores.total}</div>
            <div className="mt-1 text-sm text-assessMuted">Where things stand</div>
          </div>
          <div className="text-right">
            <div className="rounded-full bg-orange/20 px-3 py-1 text-sm font-medium text-orange">
              {statusLabel}
            </div>
          </div>
        </div>

        <p className="mb-5 text-[15px] leading-relaxed text-cream">
          Interest shows up. Then the path gets messy. People ask the same
          questions. Some go quiet.
        </p>

        {/* Four areas — human labels */}
        <div className="space-y-3">
          {(
            [
              ["Offer", scores.offer, 35],
              ["Traffic", scores.traffic, 25],
              ["Path", scores.path, 25],
              ["Assets", scores.assets, 15],
            ] as const
          ).map(([key, val, max]) => (
            <div key={key}>
              <div className="mb-1 flex justify-between text-xs text-assessMuted">
                <span>{AREA_LABELS[key]}</span>
                <span>
                  {val}/{max}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-brown-muted">
                <div
                  className="h-full rounded-full bg-orange"
                  style={{ width: `${(val / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Diagnosis blocks — mirror voice */}
      <div className="mb-6 space-y-4">
        <MirrorBlock title="What this is costing you" body={block.costing} />
        <MirrorBlock title="Why it keeps happening" body={block.why} />
        <MirrorBlock title="What would clear it" body={block.fix} />
        <MirrorBlock title="What this will not fix" body={block.wont} />
      </div>

      {/* Next step when not fully ready */}
      {scores.verdict !== "Ready" && (
        <div className="mb-6 rounded-card border border-orange/30 bg-orange/10 p-5">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-orange">
            Your next step
          </p>
          <p className="text-[15px] leading-relaxed text-cream">{action}</p>
        </div>
      )}

      {/* Visibility note — natural, no promise */}
      <div className="mb-8 rounded-card border border-brown-muted bg-brown-card p-4">
        <p className="text-[14px] leading-relaxed text-assessMuted">
          When the path from interest to yes is clear, it also becomes easier
          for people — and for search and recommendation tools — to understand
          and point others to you. Clarity travels further than noise.
        </p>
      </div>

      {/* Single CTA */}
      <div className="mb-4">
        <PrimaryButton
          href={BOOKING_URL}
          onClick={() =>
            track("cta_click", {
              label: "talk_through_result",
              location: "result",
            })
          }
        >
          Talk through what this means →
        </PrimaryButton>
        <p className="mt-3 text-center text-sm text-assessMuted">
          No pitch. A straight conversation about the pattern above.
        </p>
      </div>

      {/* Sticky bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-brown-muted bg-brown/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto max-w-lg">
          <PrimaryButton
            href={BOOKING_URL}
            onClick={() =>
              track("cta_click", {
                label: "talk_through_result",
                location: "sticky",
              })
            }
          >
            Talk through what this means →
          </PrimaryButton>
        </div>
      </div>
    </main>
  );
}

function MirrorBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-card border border-brown-muted bg-brown-card p-4">
      <h3 className="mb-1.5 text-sm font-semibold text-orange">{title}</h3>
      <p className="text-[14px] leading-relaxed text-assessMuted">{body}</p>
    </div>
  );
}
