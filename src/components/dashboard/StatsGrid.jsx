import StatsCard from './StatsCard';
import { STATS_CONFIG } from '../../constants';
import styles from './StatsGrid.module.css';

export default function StatsGrid({ stats, loading }) {
  return (
    <div className={styles.grid}>
      {STATS_CONFIG.map((cfg) => {
        const raw = stats?.[cfg.key] ?? {};
        const value  = typeof raw === 'object' ? raw.value  : raw;
        const change = typeof raw === 'object' ? raw.change : undefined;

        return (
          <StatsCard
            key={cfg.key}
            label={cfg.label}
            value={value}
            change={change}
            iconId={cfg.iconId}
            iconColor={cfg.iconColor}
            iconBg={cfg.iconBg}
            isLoading={loading}
          />
        );
      })}
    </div>
  );
}
