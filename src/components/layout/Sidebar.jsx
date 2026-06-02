import { useState } from "react";
import { NavLink } from "react-router-dom";
import Icon from "../ui/Icon";
import { NAV_ITEMS, OTHER_ITEMS } from "../../constants";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      <div className={styles.logoRow}>
        <div className={styles.logoMark}>
          <svg viewBox="0 0 36 36" fill="none" width="32" height="32">
            <rect width="36" height="36" rx="10" fill="url(#grad)" />
            <path
              d="M10 22 L18 10 L26 22"
              stroke="#fff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M14 22 L18 16 L22 22"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <defs>
              <linearGradient
                id="grad"
                x1="0"
                y1="0"
                x2="36"
                y2="36"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#F472B6" />
                <stop offset="1" stopColor="#C084FC" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        {!collapsed && <span className={styles.logoText}>ShipNest</span>}
        <button
          className={styles.toggleBtn}
          onClick={() => setCollapsed((c) => !c)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Icon id={collapsed ? "sidebarOpen" : "sidebarClose"} size={18} />
        </button>
      </div>

      <nav className={styles.nav}>
        {!collapsed && <span className={styles.sectionLabel}>GENERAL</span>}
        <ul className={styles.navList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ""}`
                }
                title={collapsed ? item.label : undefined}
              >
                <span className={styles.navIcon}>
                  <Icon id={item.iconId} size={18} />
                </span>
                {!collapsed && (
                  <span className={styles.navLabel}>{item.label}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.otherSection}>
          {!collapsed && <span className={styles.sectionLabel}>OTHERS</span>}
          <ul className={styles.navList}>
            {OTHER_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.active : ""} ${
                      item.iconId === "logout" ? styles.logout : ""
                    }`
                  }
                  title={collapsed ? item.label : undefined}
                >
                  <span className={styles.navIcon}>
                    <Icon id={item.iconId} size={18} />
                  </span>
                  {!collapsed && (
                    <span className={styles.navLabel}>{item.label}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
}
