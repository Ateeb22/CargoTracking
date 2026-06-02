import { useState, useEffect, useCallback, useRef } from "react";
import { fetchRows } from "../services/api";

const DEBOUNCE_MS = 350;

export function useShipments({ pageSize = 12 } = {}) {
  const [shipments, setShipments] = useState([]);
  const [stats, setStats] = useState(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const debounceTimer = useRef(null);

  const debouncedSearch = useCallback((value) => {
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setQuery(value.trim());
      setPage(1);
    }, DEBOUNCE_MS);
  }, []);

  const filterByStatus = useCallback((status) => {
    setQuery(status);
    setPage(1);
  }, []);

  const changePage = useCallback((p) => setPage(p), []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchRows({ page, pageSize, q: query });
        if (cancelled) return;

        if (data?.stats) setStats(data.stats);

        const sd = data?.shipping_data ?? {};
        setShipments(sd.data ?? []);
        setTotal(sd.total ?? 0);
        setTotalPages(
          sd.totalPages ?? Math.ceil((sd.total ?? 0) / pageSize) ?? 1,
        );
      } catch (err) {
        if (cancelled) return;
        setError(err.message || "Failed to load data");
        setShipments([]);
        setTotal(0);
        setTotalPages(1);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, pageSize, query]);

  return {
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
  };
}
