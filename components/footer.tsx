import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--brand-dark))]/20 bg-[hsl(var(--brand-dark))] text-[hsl(var(--brand-muted))]">
      <div className="container py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="font-display text-lg font-medium text-[hsl(var(--brand-cream))]">
              Monoversal Hub
            </div>
            <p className="mt-2 text-sm leading-relaxed">
              Conversion landing pages for coaches, course creators, educators
              and local service providers. Education first. Then we help you see
              the gap.
            </p>
          </div>

            <div className="grid grid-cols-2 gap-8 lg:grid-cols-3">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--brand-cream))]/60">
                Explore
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/how-it-works" className="hover:text-[hsl(var(--brand-cream))]">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-[hsl(var(--brand-cream))]">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[hsl(var(--brand-cream))]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[hsl(var(--brand-cream))]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--brand-cream))]/60">
                Legal
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/privacy" className="hover:text-[hsl(var(--brand-cream))]">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[hsl(var(--brand-cream))]">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--brand-cream))]/60">
                Contact
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:monoversalhub@gmail.com"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="https://share.google/6c1WkqwBnE8dfnbSD"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    Google Business Profile
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/monovie-john-609849250"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/monoviejohn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/monoviepj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/MonoviePJ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    X
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com/@monoviepj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    TikTok
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/share/19MMkNfVQm/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[hsl(var(--brand-cream))]"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[hsl(var(--brand-cream))]/10 pt-6 text-xs">
          <p>
            One page. One offer. One clear action. · © {new Date().getFullYear()}{" "}
            Monoversal Hub (BN 9319562)
          </p>
        </div>
      </div>
    </footer>
  );
}
