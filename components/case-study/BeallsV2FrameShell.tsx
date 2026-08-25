"use client";

import type { ReactNode } from "react";
import { beallsV2FrameShellVars } from "@/lib/bealls/v2/layout";
import styles from "./BeallsV2FrameShell.module.css";

/** Shared 1440×784 artboard — all frame content mounts into grid slots. */
export function BeallsV2FrameShell({
  children,
  variant = "default",
  viewportBleed = false,
}: {
  children: ReactNode;
  variant?: "default" | "hero" | "intro" | "social" | "posters" | "email";
  /** Span full viewport — carousels (peek slides) and edge-to-edge mockups. */
  viewportBleed?: boolean;
}) {
  return (
    <div
      className={[
        styles.shell,
        viewportBleed ? styles.shellViewportBleed : "",
        variant === "hero" ? styles.shellHero : "",
        variant === "intro" ? styles.shellIntro : "",
        variant === "social" ? styles.shellSocial : "",
        variant === "posters" ? styles.shellPosters : "",
        variant === "email" ? styles.shellEmail : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={beallsV2FrameShellVars()}
    >
      {children}
    </div>
  );
}
