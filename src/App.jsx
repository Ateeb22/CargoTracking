import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Dashboard from "./pages/Dashboard";
import Tracking from "./pages/Tracking";
import Shipments from "./pages/Shipments";
import Settings from "./pages/Settings";

import styles from "./App.module.css";

const PAGE_TITLES = {
  "/": "Dashboard",
  "/tracking": "Tracking",
  "/shipments": "Shipments",
  "/settings": "Settings",
};

function usePageTitle() {
  const location = useLocation();

  return PAGE_TITLES[location.pathname] || "Dashboard";
}

export default function App() {
  const title = usePageTitle();

  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.content}>
        <Header title={title} />

        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/tracking" element={<Tracking />} />

          <Route path="/shipments" element={<Shipments />} />

          <Route path="/settings" element={<Settings />} />

          <Route path="/logout" element={<Navigate to="/" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
