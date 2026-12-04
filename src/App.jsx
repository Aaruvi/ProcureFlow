
import { Routes, Route, Outlet } from "react-router-dom";

// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Suppliers from "./pages/Suppliers";
import PurchaseRequests from "./pages/PurchaseRequests";
import PurchaseOrders from "./pages/PurchaseOrders";
import Inventory from "./pages/Inventory";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

// Main application layout
function MainLayout() {
  return (
    <div className="app-container">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="main-content">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="page-content">
          <Outlet />
        </div>

      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>

      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>

        <Route element={<MainLayout />}>

          <Route path="/" element={<Dashboard />} />

          <Route
            path="/suppliers"
            element={<Suppliers />}
          />

          <Route
            path="/requests"
            element={<PurchaseRequests />}
          />

          <Route
            path="/orders"
            element={<PurchaseOrders />}
          />

          <Route
            path="/inventory"
            element={<Inventory />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

      </Route>

    </Routes>
  );
}

export default App;


