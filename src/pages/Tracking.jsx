import Icon from "../components/ui/Icon";
import { useShipments } from "../hooks/useShipments";
import styles from "./Tracking.module.css";

export default function Tracking() {
  const { shipments, stats, loading, error } = useShipments();

  if (loading) {
    return <main className={styles.wrap}>Loading tracking data...</main>;
  }

  if (error) {
    return <main className={styles.wrap}>Error: {error}</main>;
  }

  return (
    <main className={styles.wrap}>
      <div className={styles.header}>
        <h1>Tracking Center</h1>
        <p>Monitor shipment movement</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Shipments</h3>
          <span>{stats?.total_shipments?.toLocaleString()}</span>
        </div>

        <div className={styles.statCard}>
          <h3>Pending</h3>
          <span>{stats?.pending?.toLocaleString()}</span>
        </div>

        <div className={styles.statCard}>
          <h3>Delivered</h3>
          <span>{stats?.delivered?.toLocaleString()}</span>
        </div>

        <div className={styles.statCard}>
          <h3>Completed</h3>
          <span>{stats?.completed?.toLocaleString()}</span>
        </div>
      </div>

      <div className={styles.grid}>
        {shipments.slice(0, 8).map((shipment) => (
          <div key={shipment.shipping_id} className={styles.card}>
            <div className={styles.cardTop}>
              <Icon
                id="truck"
                size={24}
                style={{
                  color: "var(--color-primary)",
                }}
              />

              <span className={styles.shipmentId}>{shipment.shipping_id}</span>
            </div>

            <p className={styles.route}>{shipment.route}</p>

            <p className={styles.company}>{shipment.company_name}</p>

            <p className={styles.weight}>{shipment.weight} kg</p>

            <div className={styles.status}>
              {shipment.status.replaceAll("_", " ")}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
