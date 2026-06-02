import { useShipments } from "../hooks/useShipments";
import styles from "./Shipments.module.css";

export default function Shipments() {
  const { shipments, loading, error, page, totalPages, changePage } =
    useShipments();

  if (loading) {
    return <main className={styles.wrap}>Loading Shipments data...</main>;
  }

  if (error) return <p>{error}</p>;

  return (
    <main className={styles.wrap}>
      <div className={styles.header}>
        <h1>Shipments</h1>
        <p>All shipment records</p>
      </div>

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Company</th>
              <th>Category</th>
              <th>Weight</th>
              <th>Route</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map((shipment) => (
              <tr key={shipment.shipping_id}>
                <td>{shipment.shipping_id}</td>

                <td>{shipment.company_name}</td>

                <td>{shipment.product_category}</td>

                <td>
                  {shipment.weight}
                  kg
                </td>

                <td>{shipment.route}</td>

                <td>{shipment.date}</td>

                <td>
                  <span className={styles.badge}>{shipment.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <button disabled={page === 1} onClick={() => changePage(page - 1)}>
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => changePage(page + 1)}
        >
          Next
        </button>
      </div>
    </main>
  );
}
