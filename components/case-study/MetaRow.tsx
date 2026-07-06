import styles from "./MetaRow.module.css";

export type CaseStudyMeta = {
  client: string;
  agency: string;
  date: string;
  role: string;
};

export function MetaRow({ client, agency, date, role }: CaseStudyMeta) {
  const entries = [
    ["Client", client],
    ["Agency", agency],
    ["Date", date],
    ["Role", role],
  ] as const;

  return (
    <dl className={styles.row}>
      {entries.map(([label, value]) => (
        <div className={styles.pair} key={label}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.value}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
