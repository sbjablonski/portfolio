import styles from "./ReadingColumn.module.css";

export function ReadingColumn({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={className ? `${styles.column} ${className}` : styles.column}
    >
      {children}
    </div>
  );
}
