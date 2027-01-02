"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RevealDrawerLayout } from "@/components/RevealDrawerLayout";

const NEW_SHELL_ROUTES = new Set(["/", "/how-it-works"]);
const BARE_ROUTES = new Set(["/assessment", "/assessment/result"]);

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";

  if (NEW_SHELL_ROUTES.has(pathname)) {
    return (
      <RevealDrawerLayout isHome={pathname === "/"}>
        {children}
      </RevealDrawerLayout>
    );
  }

  if (BARE_ROUTES.has(pathname)) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
