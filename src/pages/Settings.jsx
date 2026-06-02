import { useState } from "react";
import Icon from "../components/ui/Icon";
import styles from "./Settings.module.css";

export default function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);

  const [darkMode, setDarkMode] = useState(false);

  const [autoRefresh, setAutoRefresh] = useState(true);

  return (
    <main className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.iconBg}>
          <Icon
            id="settings"
            size={36}
            style={{
              color: "var(--color-primary)",
            }}
          />
        </div>

        <h2>Settings</h2>

        <div className={styles.option}>
          <div>
            <strong>Email Notifications</strong>
            <p>Receive shipment updates by email</p>
          </div>

          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={() => setEmailNotifications(!emailNotifications)}
          />
        </div>

        <div className={styles.option}>
          <div>
            <strong>Dark Mode</strong>
            <p>Enable dark theme appearance</p>
          </div>

          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
        </div>

        <div className={styles.option}>
          <div>
            <strong>Auto Refresh Tracking</strong>
            <p>Automatically refresh shipment data</p>
          </div>

          <input
            type="checkbox"
            checked={autoRefresh}
            onChange={() => setAutoRefresh(!autoRefresh)}
          />
        </div>

        <div className={styles.summary}>
          <h4>Current Preferences</h4>

          <p>
            Email Notifications:
            <strong> {emailNotifications ? "Enabled" : "Disabled"}</strong>
          </p>

          <p>
            Dark Mode:
            <strong> {darkMode ? "Enabled" : "Disabled"}</strong>
          </p>

          <p>
            Auto Refresh:
            <strong> {autoRefresh ? "Enabled" : "Disabled"}</strong>
          </p>
        </div>
      </div>
    </main>
  );
}
