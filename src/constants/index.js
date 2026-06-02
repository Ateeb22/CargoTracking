export const NAV_ITEMS = [
  { label: "Dashboard", path: "/", iconId: "dashboard" },
  { label: "Tracking", path: "/tracking", iconId: "tracking" },
  { label: "Shipments", path: "/shipments", iconId: "shipments" },
];

export const OTHER_ITEMS = [
  { label: "Settings", path: "/settings", iconId: "settings" },
  { label: "Log out", path: "/logout", iconId: "logout" },
];

export const STATUS_CONFIG = {
  in_transit: {
    label: "In Transit",
    color: "#3B82F6",
    bg: "#EFF6FF",
  },
  pending: {
    label: "Pending",
    color: "#D97706",
    bg: "#FFFBEB",
  },
  completed: {
    label: "Completed",
    color: "#059669",
    bg: "#ECFDF5",
  },
  delivered: {
    label: "Delivered",
    color: "#059669",
    bg: "#ECFDF5",
  },
  cancelled: {
    label: "Cancelled",
    color: "#DC2626",
    bg: "#FEF2F2",
  },
};

export const STATUS_FILTER_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "in_transit", label: "In Transit" },
  { value: "pending", label: "Pending" },
  { value: "delivered", label: "Delivered" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export const STATS_CONFIG = [
  {
    key: "total_shipments",
    label: "Total Shipments",
    iconId: "truck",
    iconColor: "#E8578A",
    iconBg: "#FCE7F0",
  },
  {
    key: "pending",
    label: "Pending",
    iconId: "clock",
    iconColor: "#F59E0B",
    iconBg: "#FEF3C7",
  },
  {
    key: "delivered",
    label: "Delivered",
    iconId: "delivery",
    iconColor: "#3B82F6",
    iconBg: "#DBEAFE",
  },
  {
    key: "completed",
    label: "Completed",
    iconId: "check",
    iconColor: "#10B981",
    iconBg: "#D1FAE5",
  },
];

export const TABLE_COLUMNS = [
  { key: "shipping_id", label: "Shipping ID" },
  { key: "company_name", label: "Company" },
  { key: "product_category", label: "Product Category" },
  { key: "weight", label: "Weight" },
  { key: "route", label: "Route" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status" },
];

export const MONTHS = [
  { value: "2026-01", label: "January 2026" },
  { value: "2026-02", label: "February 2026" },
  { value: "2026-03", label: "March 2026" },
  { value: "2026-04", label: "April 2026" },
  { value: "2026-05", label: "May 2026" },
  { value: "2026-06", label: "June 2026" },
  { value: "2025-10", label: "October 2025" },
  { value: "2025-11", label: "November 2025" },
  { value: "2025-12", label: "December 2025" },
];

export const PAGE_SIZES = [10, 12, 25, 50];
