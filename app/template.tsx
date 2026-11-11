"use client";

import { animate } from "motion";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  navSelectionKey,
  setNavPendingPath,
} from "@/components/chrome/navPending";
import { isLandingSoftNav } from "@/lib/home/landingAltBridge";

/** Survives template remount so enter motion still runs after router.push. */
let expectEnterTransition = false;

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

function readTransitionDuration(token: string, fallback: number) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    token,
  );
  return Number.parseFloat(raw) || fallback;
}

/**
 * Motion-driven page transition (not React ViewTransition).
 * Phase is stored on <html> because app/template remounts on navigation
 * and would lose component ref state.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [shellEl, setShellEl] = useState<HTMLDivElement | null>(null);
  const lockedRef = useRef(false);
  const enterRunRef = useRef(0);

  const bindShell = useCallback((node: HTMLDivElement | null) => {
    shellRef.current = node;
    setShellEl(node);
  }, []);

  useEffect(() => {
    let underlineTimer: number | undefined;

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

      const pendingPath = new URL(href, window.location.origin).pathname;
      // Landing `/` ↔ `/about` is in-grid soft nav — don't run page exit/enter.
      if (isLandingSoftNav(pathname, pendingPath)) return;
      if (anchor.hasAttribute("data-landing-soft")) return;

      event.preventDefault();
      event.stopPropagation();
      lockedRef.current = true;

      const shell = shellRef.current;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const duration = readTransitionDuration(
        "--duration-page-transition",
        0.75,
      );
      const scale = readTransitionDuration("--scale-page-exit", 0.9);

      const inNav = Boolean(anchor.closest("[data-chrome=nav]"));
      const selectionChanges =
        inNav && navSelectionKey(pendingPath) !== navSelectionKey(pathname);

      if (selectionChanges && !reduced) {
        setNavPendingPath(pendingPath);
      }

      const go = () => {
        expectEnterTransition = true;
        document.documentElement.dataset.pageTransition = "pending-in";
        router.push(href);
      };

      const startExit = () => {
        document.documentElement.dataset.pageTransition = "out";

        if (reduced || !shell) {
          go();
          return;
        }

        const exiting = [
          shell,
          ...document.querySelectorAll<HTMLElement>("[data-page-exit]"),
        ];

        animate(
          exiting,
          { scale, opacity: 0 },
          { duration, ease: EASE_OUT_EXPO },
        ).then(go);
      };

      if (selectionChanges && !reduced) {
        const underlineS = readTransitionDuration(
          "--duration-nav-underline",
          0.4,
        );
        underlineTimer = window.setTimeout(startExit, underlineS * 1000);
        return;
      }

      startExit();
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (underlineTimer !== undefined) window.clearTimeout(underlineTimer);
    };
  }, [pathname, router]);

  useLayoutEffect(() => {
    const shell = shellEl;
    if (!shell) return;

    lockedRef.current = false;
    setNavPendingPath(null);

    const phase = document.documentElement.dataset.pageTransition;
    const shouldEnter = phase === "pending-in" || expectEnterTransition;

    if (shouldEnter) {
      expectEnterTransition = false;
      document.documentElement.dataset.pageTransition = "in";
      const runId = ++enterRunRef.current;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const duration =
        readTransitionDuration("--duration-page-transition", 0.75) * 0.7;
      const enterScale = readTransitionDuration("--scale-page-exit", 0.9);

      if (reduced) {
        shell.style.opacity = "1";
        shell.style.transform = "none";
        delete document.documentElement.dataset.pageTransition;
        return;
      }

      animate(
        shell,
        { opacity: [0, 1], scale: [enterScale, 1] },
        { duration, ease: EASE_OUT_EXPO },
      ).then(() => {
        if (runId !== enterRunRef.current) return;
        shell.style.transform = "none";
        delete document.documentElement.dataset.pageTransition;
      });
      return;
    }

    if (phase !== "out") {
      shell.style.opacity = "1";
      shell.style.transform = "none";
    }

    if (phase !== "out" && phase !== "pending-in" && phase !== "in") {
      delete document.documentElement.dataset.pageTransition;
    }
  }, [pathname, shellEl]);

  return (
    <div ref={bindShell} data-page-shell="" className="pageShell">
      {children}
    </div>
  );
}
