import styles from "./MetaRow.module.css";

export type CaseStudyMeta = {
  client: string;
  agency: string;
  date: string;
  role: string;
};

export function MetaRow({
  client,
  agency,
  date,
  role,
  bare = false,
  horizontal = false,
}: CaseStudyMeta & { bare?: boolean; horizontal?: boolean }) {
  const entries = [
    ["Client", client],
    ["Agency", agency],
    ["Date", date],
    ["Role", role],
  ] as const;

  const rowClass = [
    styles.row,
    bare ? styles.bare : "",
    horizontal ? styles.horizontal : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <dl className={rowClass}>
      {entries.map(([label, value]) => (
        <div className={styles.pair} key={label}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.value}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
