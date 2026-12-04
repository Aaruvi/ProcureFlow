
import { useState } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  CheckCircle
} from "lucide-react";

function Navbar() {

  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "Purchase request PR-1001 is waiting for approval.",
    "New supplier ABC Electronics registered.",
    "Purchase order PO-1003 has been delivered."
  ];

  return (
    <header className="navbar">

      <div className="navbar-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="navbar-right">

        <div className="notification-wrapper">

          <button
            className="notification-btn"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
          >
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>

          {showNotifications && (

            <div className="notification-dropdown">

              <h3>Notifications</h3>

              {notifications.map((item, index) => (

                <div className="notification-item" key={index}>
                  <CheckCircle size={17} />
                  <span>{item}</span>
                </div>

              ))}

            </div>

          )}

        </div>

        <div className="navbar-user">

          <div className="profile-avatar">AS</div>

          <div className="user-details">
            <h4>Admin User</h4>
            <span>Administrator</span>
          </div>

          <ChevronDown size={16} />

        </div>

      </div>

    </header>
  );
}

export default Navbar;
