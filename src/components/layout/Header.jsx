import { useState, useRef, useEffect } from "react";
import Icon from "../ui/Icon";
import styles from "./Header.module.css";

const USER = {
  name: "Ateeb Sheikh",
  role: "Admin",
  avatar: null,
};

export default function Header({ title = "Dashboard" }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const menuRef = useRef(null);

  const initials = USER.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowNotifications(false);
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    alert("Logout Successful");
  };

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>

      <div className={styles.actions} ref={menuRef}>
        <div className={styles.dropdownWrapper}>
          <button
            className={styles.notifBtn}
            title="Notifications"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Icon id="bell" size={20} />
            <span className={styles.notifDot} />
          </button>

          {showNotifications && (
            <div className={styles.dropdown}>
              <p>🚚 Shipment SHP-001 delivered</p>

              <p>📦 5 new shipments created</p>

              <p>⚡ System updated</p>
            </div>
          )}
        </div>

        <div className={styles.divider} />

        <div
          className={styles.userChip}
          onClick={() => setShowProfileMenu(!showProfileMenu)}
        >
          <div className={styles.avatar}>
            {USER.avatar ? (
              <img src={USER.avatar} alt={USER.name} />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <div className={styles.userInfo}>
            <span className={styles.userName}>{USER.name}</span>

            <span className={styles.userRole}>{USER.role}</span>
          </div>

          <Icon
            id="chevronDown"
            size={16}
            style={{
              color: "var(--color-text-muted)",
            }}
          />
        </div>

        {showProfileMenu && (
          <div className={styles.profileDropdown}>
            <button>My Profile</button>

            <button>Settings</button>

            <button className={styles.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
