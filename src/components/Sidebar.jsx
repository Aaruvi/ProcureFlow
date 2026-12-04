
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  ClipboardList,
  ShoppingCart,
  Package,
  BarChart3,
  Settings,
  LogOut,
  Building2,
  Headphones,
  ChevronRight,
} from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  // Sidebar menu items
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Suppliers",
      path: "/suppliers",
      icon: Users,
    },
    {
      name: "Purchase Requests",
      path: "/requests",
      icon: ClipboardList,
    },
    {
      name: "Purchase Orders",
      path: "/orders",
      icon: ShoppingCart,
    },
    {
      name: "Inventory",
      path: "/inventory",
      icon: Package,
    },
    {
      name: "Reports & Analytics",
      path: "/reports",
      icon: BarChart3,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  // Logout function
  const handleLogout = () => {
    sessionStorage.removeItem("procureflow_logged_in");
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">

      {/* Logo Section */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Building2 size={27} />
        </div>

        <div className="logo-text">
          <h2>ProcureFlow</h2>
          <span>Procurement System</span>
        </div>
      </div>

      {/* Navigation Section */}
      <div className="sidebar-navigation">

        <p className="sidebar-section-title">
          MAIN MENU
        </p>

        <nav className="sidebar-menu">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "sidebar-link active"
                    : "sidebar-link"
                }
              >
                <Icon size={20} />

                <span>{item.name}</span>

                <ChevronRight
                  size={15}
                  className="sidebar-arrow"
                />
              </NavLink>
            );
          })}

        </nav>
      </div>

      {/* Bottom Section */}
      <div className="sidebar-bottom">

        {/* Help Section */}
        <div className="sidebar-help">
          <div className="help-icon">
            <Headphones size={21} />
          </div>

          <div className="help-content">
            <h4>Need Help?</h4>
            <p>Contact our support team</p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          type="button"
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;


