import Icon from "../ui/Icon";
import { buildPageRange } from "../../utils/formatters";
import { PAGE_SIZES } from "../../constants";
import styles from "./Pagination.module.css";

export default function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) {
  const pages = buildPageRange(page, totalPages);
  const endItem = Math.min(page * pageSize, total);

  return (
    <div className={styles.wrapper}>
      <div className={styles.left}>
        <span className={styles.info}>Show</span>
        <select
          className={styles.select}
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
        >
          {PAGE_SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span className={styles.info}>
          of <strong>{total.toLocaleString()}</strong> results
        </span>
      </div>

      <div className={styles.pages}>
        <button
          className={`${styles.pageBtn} ${styles.navBtn}`}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          title="Previous page"
        >
          <Icon id="chevronLeft" size={15} />
        </button>

        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`el-${i}`} className={styles.ellipsis}>
              …
            </span>
          ) : (
            <button
              key={p}
              className={`${styles.pageBtn} ${p === page ? styles.active : ""}`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ),
        )}

        <button
          className={`${styles.pageBtn} ${styles.navBtn}`}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          title="Next page"
        >
          <Icon id="chevronRight" size={15} />
        </button>
      </div>
    </div>
  );
}
