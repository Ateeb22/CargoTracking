import Icon from "../ui/Icon";
import { formatNumber } from "../../utils/formatters";
import styles from "./StatsCard.module.css";

export default function StatsCard({
  label,
  value,
  iconId,
  iconColor,
  iconBg,
  change,
  isLoading,
}) {
  const isPositive = change >= 0;

  return (
    <div className={`${styles.card} ${isLoading ? styles.loading : ""}`}>
      <div className={styles.cardHeader}>
        <div
          className={styles.iconWrap}
          style={{ background: iconBg, color: iconColor }}
        >
          <Icon id={iconId} size={20} />
        </div>
        <span className={styles.label}>{label}</span>
      </div>

      <div className={styles.valueRow}>
        <span className={styles.value}>
          {isLoading ? (
            <span className={styles.skeleton} />
          ) : (
            formatNumber(value ?? 0)
          )}
        </span>
        {!isLoading && typeof change === "number" && (
          <div
            className={`${styles.badge} ${isPositive ? styles.up : styles.down}`}
          >
            <Icon id={isPositive ? "arrowUp" : "arrowDown"} size={12} />
            <span>{Math.abs(change).toFixed(1)}%</span>
          </div>
        )}
      </div>

      {!isLoading && typeof change === "number" && (
        <p className={styles.sub}>
          <span className={isPositive ? styles.textUp : styles.textDown}>
            {isPositive ? "Up" : "Down"} by {Math.abs(change).toFixed(1)}%
          </span>{" "}
          this week
        </p>
      )}
    </div>
  );
}
