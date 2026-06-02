import { STATUS_CONFIG } from "../../constants";
import { normaliseStatus } from "../../utils/formatters";
import styles from "./StatusBadge.module.css";

export default function StatusBadge({ status }) {
  const key = normaliseStatus(status);
  const cfg = STATUS_CONFIG[key] ?? {
    label: status ?? "—",
    color: "#6B7280",
    bg: "#F3F4F6",
  };

  return (
    <span
      className={styles.badge}
      style={{ color: cfg.color, background: cfg.bg }}
    >
      <span className={styles.dot} style={{ background: cfg.color }} />
      {cfg.label}
    </span>
  );
}
