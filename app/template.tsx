"use client";

import { animate } from "motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Motion-driven page transition (not React ViewTransition).
 * Phase is stored on <html> because app/template remounts on navigation
 * and would lose component ref state.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const shellRef = useRef<HTMLDivElement>(null);
  const lockedRef = useRef(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (lockedRef.current) return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (href === pathname) return;

      event.preventDefault();
      event.stopPropagation();
      lockedRef.current = true;

      const shell = shellRef.current;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const duration =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--duration-page-transition",
          ),
        ) || 0.75;
      const scale =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--scale-page-exit",
          ),
        ) || 0.9;

      document.documentElement.dataset.pageTransition = "out";

      const go = () => {
        document.documentElement.dataset.pageTransition = "pending-in";
        router.push(href);
      };

      if (reduced || !shell) {
        go();
        return;
      }

      animate(
        shell,
        { scale, opacity: 0 },
        { duration, ease: [0.16, 1, 0.3, 1] },
      ).then(go);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, router]);

  useEffect(() => {
    const shell = shellRef.current;
    lockedRef.current = false;

    const phase = document.documentElement.dataset.pageTransition;
    if (phase !== "pending-in" || !shell) {
      if (shell && phase !== "out") {
        shell.style.opacity = "1";
        shell.style.transform = "none";
      }
      if (phase !== "out" && phase !== "pending-in" && phase !== "in") {
        delete document.documentElement.dataset.pageTransition;
      }
      return;
    }

    document.documentElement.dataset.pageTransition = "in";

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration =
      (Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--duration-page-transition",
        ),
      ) || 0.75) * 0.7;

    if (reduced) {
      shell.style.opacity = "1";
      shell.style.transform = "none";
      delete document.documentElement.dataset.pageTransition;
      return;
    }

    shell.style.opacity = "0";
    shell.style.transform = "translateY(30%) scale(1)";

    animate(
      shell,
      { opacity: 1, y: 0, scale: 1 },
      { duration, ease: [0.16, 1, 0.3, 1] },
    ).then(() => {
      shell.style.transform = "none";
      delete document.documentElement.dataset.pageTransition;
    });
  }, [pathname]);

  return (
    <div ref={shellRef} data-page-shell="" className="pageShell">
      {children}
    </div>
  );
}
