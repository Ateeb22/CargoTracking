import { useState } from "react";
import StatsGrid from "../components/dashboard/StatsGrid";
import ShipmentsTable from "../components/shipments/ShipmentsTable";
import { useShipments } from "../hooks/useShipments";
import styles from "./Dashboard.module.css";

const DEFAULT_PAGE_SIZE = 12;

export default function Dashboard() {
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const {
    shipments,
    stats,
    total,
    totalPages,
    page,
    query,
    loading,
    error,
    debouncedSearch,
    filterByStatus,
    changePage,
  } = useShipments({ pageSize });

  const statsLoading = loading && stats === null;

  return (
    <main className={styles.main}>
      <StatsGrid stats={stats} loading={statsLoading} />

      <ShipmentsTable
        shipments={shipments}
        total={total}
        page={page}
        totalPages={totalPages}
        pageSize={pageSize}
        loading={loading}
        error={error}
        query={query}
        onSearch={debouncedSearch}
        onStatusFilter={filterByStatus}
        onPageChange={changePage}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          changePage(1);
        }}
      />
    </main>
  );
}
