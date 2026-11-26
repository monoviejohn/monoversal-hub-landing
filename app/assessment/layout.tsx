import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assessment | Monoversal Hub",
  description:
    "A short set of questions that shows where interest stalls — and what would clear it. No pitch. Just clarity.",
};

/**
 * Assessment uses its own dark full-screen layout.
 * It does not share the main site header/footer so the flow stays focused.
 */
export default function AssessmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen bg-brown text-cream antialiased assessment-root"
      style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}
    >
      {children}
    </div>
  );
}
