import { PROBLEM_CARDS } from "@/lib/content";

interface ProblemStatementStripProps {
  heading?: string;
  subhead?: string;
}

export function ProblemStatementStrip({
  heading = "The problem: why warm buyers leave before booking",
  subhead = "Most creators and coaches don’t have a traffic problem. They send ready buyers into pages built for browsing instead of deciding.",
}: ProblemStatementStripProps) {
  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-end">
        <div className="lg:col-span-7">
          <h2
            data-reveal-01="lines"
            data-scroll=""
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-cream text-balance"
          >
            {heading}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="font-body text-body-md text-muted-text text-pretty">
            {subhead}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        {PROBLEM_CARDS.map((card, idx) => (
          <div
            key={card.id}
            className="pt-gutter-md border-t border-outline flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-burnt-orange tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-headline text-headline-sm text-on-cream text-balance">
                {card.title}
              </h3>
              <p className="font-body text-body-sm text-muted-text leading-relaxed text-pretty">
                {card.description}
              </p>
            </div>
            <p className="font-body text-body-sm text-on-cream pt-3 border-t border-outline-subtle">
              <span className="text-sage-dark font-medium">The fix:</span>{" "}
              {card.changeNote}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
