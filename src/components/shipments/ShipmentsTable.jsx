import { useState, useRef, useEffect } from "react";
import Icon from "../ui/Icon";
import StatusBadge from "./StatusBadge";
import Pagination from "./Pagination";
import {
  formatWeight,
  formatDate,
  formatCategory,
} from "../../utils/formatters";
import { TABLE_COLUMNS, MONTHS, STATUS_FILTER_OPTIONS } from "../../constants";
import styles from "./ShipmentsTable.module.css";

export default function ShipmentsTable({
  shipments,
  total,
  page,
  totalPages,
  pageSize,
  loading,
  error,
  onSearch,
  onStatusFilter,
  onPageChange,
  onPageSizeChange,
}) {
  const [monthOpen, setMonthOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeMonth, setActiveMonth] = useState("");
  const [activeStatus, setActiveStatus] = useState("");

  const monthRef = useRef(null);
  const filterRef = useRef(null);

  useEffect(() => {
    function handler(e) {
      if (monthRef.current && !monthRef.current.contains(e.target))
        setMonthOpen(false);
      if (filterRef.current && !filterRef.current.contains(e.target))
        setFilterOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedMonthLabel =
    MONTHS.find((m) => m.value === activeMonth)?.label ?? "All Months";

  function handleStatusSelect(value) {
    setActiveStatus(value);
    onStatusFilter(value);
    setFilterOpen(false);
  }

  function handleMonthSelect(value) {
    setActiveMonth(value);

    onStatusFilter(value ? `month:${value}` : "");
    setMonthOpen(false);
  }

  const activeStatusLabel =
    STATUS_FILTER_OPTIONS.find((s) => s.value === activeStatus)?.label ??
    "Filter";

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <h2 className={styles.tableTitle}>Shipments Data</h2>
          <div className={styles.searchWrap}>
            <Icon
              id="search"
              size={15}
              style={{ color: "var(--color-text-muted)", flexShrink: 0 }}
            />
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Search id, company, etc"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.toolbarRight}>
          <div className={styles.dropdownWrap} ref={filterRef}>
            <button
              className={`${styles.toolBtn} ${filterOpen || activeStatus ? styles.active : ""}`}
              onClick={() => setFilterOpen((v) => !v)}
            >
              <Icon id="filter" size={15} />
              <span>{activeStatus ? activeStatusLabel : "Filter"}</span>
              <Icon id="chevronDown" size={13} />
            </button>

            {filterOpen && (
              <div className={styles.dropdown}>
                <p className={styles.dropdownLabel}>Filter by Status</p>
                {STATUS_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    className={`${styles.dropdownItem} ${activeStatus === opt.value ? styles.selected : ""}`}
                    onClick={() => handleStatusSelect(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.dropdownWrap} ref={monthRef}>
            <button
              className={`${styles.toolBtn} ${monthOpen || activeMonth ? styles.active : ""}`}
              onClick={() => setMonthOpen((v) => !v)}
            >
              <Icon id="calendar" size={15} />
              <span>{selectedMonthLabel}</span>
              <Icon id="chevronDown" size={13} />
            </button>

            {monthOpen && (
              <div className={styles.dropdown}>
                <p className={styles.dropdownLabel}>Filter by Month</p>
                <button
                  className={`${styles.dropdownItem} ${!activeMonth ? styles.selected : ""}`}
                  onClick={() => handleMonthSelect("")}
                >
                  All Months
                </button>
                {MONTHS.map((m) => (
                  <button
                    key={m.value}
                    className={`${styles.dropdownItem} ${activeMonth === m.value ? styles.selected : ""}`}
                    onClick={() => handleMonthSelect(m.value)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {TABLE_COLUMNS.map((col) => (
                <th key={col.key} className={styles.th}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: pageSize > 12 ? 12 : pageSize }).map(
                (_, i) => (
                  <tr key={`sk-${i}`} className={styles.skeletonRow}>
                    {TABLE_COLUMNS.map((col) => (
                      <td key={col.key} className={styles.td}>
                        <span
                          className={styles.skeletonCell}
                          style={{
                            width:
                              col.key === "route"
                                ? 140
                                : col.key === "date"
                                  ? 110
                                  : col.key === "status"
                                    ? 90
                                    : 80,
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                ),
              )}

            {!loading && error && (
              <tr>
                <td colSpan={TABLE_COLUMNS.length} className={styles.emptyCell}>
                  <div className={styles.emptyState}>
                    <Icon
                      id="truck"
                      size={40}
                      style={{ color: "var(--color-border)" }}
                    />
                    <p className={styles.emptyTitle}>Failed to load data</p>
                    <p className={styles.emptyMsg}>{error}</p>
                  </div>
                </td>
              </tr>
            )}

            {!loading && !error && shipments.length === 0 && (
              <tr>
                <td colSpan={TABLE_COLUMNS.length} className={styles.emptyCell}>
                  <div className={styles.emptyState}>
                    <Icon
                      id="shipments"
                      size={40}
                      style={{ color: "var(--color-border)" }}
                    />
                    <p className={styles.emptyTitle}>No shipments found</p>
                    <p className={styles.emptyMsg}>
                      Try adjusting your search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            )}

            {!loading &&
              !error &&
              shipments.map((row, i) => (
                <tr key={row.shipping_id ?? i} className={styles.row}>
                  <td className={styles.td}>
                    <span className={styles.shippingId}>
                      {row.shipping_id ?? "—"}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.company}>
                      {row.company_name ?? "—"}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.category}>
                      {formatCategory(row.product_category ?? "")}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.weight}>
                      {formatWeight(row.weight ?? 0)}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <RouteCell route={row.route} />
                  </td>
                  <td className={styles.td}>
                    <span className={styles.date}>{formatDate(row.date)}</span>
                  </td>
                  <td className={styles.td}>
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {!error && (
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          pageSize={pageSize}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </div>
  );
}
function RouteCell({ route }) {
  if (!route)
    return <span style={{ color: "var(--color-text-muted)" }}>—</span>;

  const sep = route.includes("→") ? "→" : "->";
  const parts = route.split(sep).map((s) => s.trim());
  const [from, to] = parts;

  return (
    <div className={styles.routeCell}>
      <span className={styles.routeFrom}>{from}</span>
      {to && <span className={styles.routeTo}>{to}</span>}
    </div>
  );
}
