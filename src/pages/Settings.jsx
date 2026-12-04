
import { useEffect, useState } from "react";
import {
  Building2,
  User,
  Bell,
  Palette,
  Save,
  Settings as SettingsIcon,
} from "lucide-react";

import { getData, saveData } from "../Services/storageService";
import "../styles/settings.css";

const defaultSettings = {
  companyName: "ProcureFlow Technologies",
  companyEmail: "admin@procureflow.com",
  companyPhone: "+91 9876543210",
  companyAddress: "Chennai, Tamil Nadu, India",

  userName: "Admin User",
  userEmail: "admin@procureflow.com",
  userRole: "Administrator",

  emailNotifications: true,
  orderNotifications: true,
  stockNotifications: true,

  currency: "INR",
  theme: "Light",
};

function Settings() {
  const [settings, setSettings] = useState(() =>
    getData("settings", defaultSettings)
  );

  const [saved, setSaved] = useState(false); 

  // Apply selected theme throughout the application
useEffect(() => {
  document.documentElement.setAttribute(
    "data-theme",
    settings.theme.toLowerCase()
  );
}, [settings.theme]);

  // Update form values
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSaved(false);
  };

  // Save settings to LocalStorage
  const handleSave = (event) => {
    event.preventDefault();

    saveData("settings", settings);
    setSaved(true);
  };

  return (
    <div className="settings-page">

      {/* Page Header */}
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your company, profile and application preferences</p>
        </div>
      </div>

      <form onSubmit={handleSave}>

        {/* Company Information */}
        <section className="settings-card">
          <div className="settings-section-header">
            <div className="settings-section-icon blue">
              <Building2 size={21} />
            </div>

            <div>
              <h2>Company Information</h2>
              <p>Manage your organization details</p>
            </div>
          </div>

          <div className="settings-form-grid">

            <div className="settings-field">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                value={settings.companyName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Company Email</label>
              <input
                type="email"
                name="companyEmail"
                value={settings.companyEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Company Phone</label>
              <input
                type="text"
                name="companyPhone"
                value={settings.companyPhone}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Company Address</label>
              <input
                type="text"
                name="companyAddress"
                value={settings.companyAddress}
                onChange={handleChange}
              />
            </div>

          </div>
        </section>

        {/* User Profile */}
        <section className="settings-card">
          <div className="settings-section-header">
            <div className="settings-section-icon purple">
              <User size={21} />
            </div>

            <div>
              <h2>User Profile</h2>
              <p>Manage administrator account information</p>
            </div>
          </div>

          <div className="settings-form-grid">

            <div className="settings-field">
              <label>Full Name</label>
              <input
                type="text"
                name="userName"
                value={settings.userName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                name="userEmail"
                value={settings.userEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="settings-field">
              <label>Role</label>
              <input
                type="text"
                name="userRole"
                value={settings.userRole}
                onChange={handleChange}
                readOnly
              />
            </div>

          </div>
        </section>

        {/* Notification Preferences */}
        <section className="settings-card">
          <div className="settings-section-header">
            <div className="settings-section-icon orange">
              <Bell size={21} />
            </div>

            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to enable</p>
            </div>
          </div>

          <div className="settings-toggle-list">

            <label className="settings-toggle-row">
              <div>
                <strong>Email Notifications</strong>
                <p>Receive general updates through email</p>
              </div>

              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Purchase Order Notifications</strong>
                <p>Get updates when order status changes</p>
              </div>

              <input
                type="checkbox"
                name="orderNotifications"
                checked={settings.orderNotifications}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Low Stock Notifications</strong>
                <p>Get alerts when inventory reaches reorder level</p>
              </div>

              <input
                type="checkbox"
                name="stockNotifications"
                checked={settings.stockNotifications}
                onChange={handleChange}
              />
            </label>

          </div>
        </section>

        {/* Application Preferences */}
        <section className="settings-card">
          <div className="settings-section-header">
            <div className="settings-section-icon green">
              <Palette size={21} />
            </div>

            <div>
              <h2>Application Preferences</h2>
              <p>Customize your application settings</p>
            </div>
          </div>

          <div className="settings-form-grid">

            <div className="settings-field">
              <label>Currency</label>

              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
              >
                <option value="INR">INR - Indian Rupee (₹)</option>
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Theme</label>

              <select
                name="theme"
                value={settings.theme}
                onChange={handleChange}
              >
                <option value="Light">Light</option>
                <option value="Dark">Dark</option>
              </select>
            </div>

          </div>
        </section>

        {/* Save Button */}
        <div className="settings-save-area">

          {saved && (
            <span className="settings-success">
              Settings saved successfully!
            </span>
          )}

          <button type="submit" className="settings-save-btn">
            <Save size={18} />
            Save Changes
          </button>

        </div>

      </form>
    </div>
  );
}

export default Settings;
