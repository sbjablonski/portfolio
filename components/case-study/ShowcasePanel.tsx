import styles from "./ShowcasePanel.module.css";
import { WideColumn } from "@/components/layout/WideColumn";

/**
 * A wide, colored system-showcase panel (the 1268x700 Figma frames). The
 * client's panel color arrives via `background` — brand colors are content,
 * never tokens. Children are centered inside and clipped at the edges.
 */
export function ShowcasePanel({
  background,
  children,
  className,
}: {
  background: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <WideColumn>
      <div
        className={`${styles.panel}${className ? ` ${className}` : ""}`}
        style={{ background }}
      >
        {children}
      </div>
    </WideColumn>
  );
}
