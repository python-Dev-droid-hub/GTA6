"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { BootLoader } from "@/components/animations/providers/boot-loader";
import { LenisProvider } from "@/providers/lenis-provider";
import { AmbientEffects } from "@/components/animations/ui-motion/ambient-effects";

const CustomCursor = dynamic(
  () =>
    import("@/components/animations/ui-motion/custom-cursor").then(
      (m) => m.CustomCursor,
    ),
  { ssr: false },
);

/** Routes that need Lenis + GSAP + cinematic chrome. Content pages stay light. */
function needsCinematicStack(pathname: string | null): boolean {
  if (!pathname) return true;
  if (pathname === "/") return true;
  if (pathname.startsWith("/characters")) return true;
  if (pathname.startsWith("/missions")) return true;
  if (pathname.startsWith("/media")) return true;
  if (pathname.startsWith("/ultimate")) return true;
  if (pathname.startsWith("/vintage")) return true;
  return false;
}

/**
 * Marketing experience stack — boot, smooth scroll, cursor, ambience.
 * Skips Lenis/GSAP/cursor on news, legal, contact, FAQ, search for faster TTI.
 */
export function ExperienceProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const cinematic = needsCinematicStack(pathname);

  if (!cinematic) {
    return <>{children}</>;
  }

  return (
    <LenisProvider>
      <BootLoader />
      <AmbientEffects />
      <CustomCursor />
      {children}
    </LenisProvider>
  );
}
