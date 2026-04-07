import Topbar from "./components/Topbar";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import SettingsPage from "./pages/SettingsPage";
import Sidebar from "./components/Sidebar";
import PaymentsPage from "./pages/PaymentsPage";
import HomePage from "./pages/HomePage";
import MockLogin from "./components/MockLogin";
import { useState } from "react";

const ProtectedRoute = ({ children, isAuthenticated }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const getPageTitle = (pathname) => {
  if (pathname === "/") return null;
  const parts = pathname.split("/").filter((p) => p.length > 0);
  if (parts.length === 0) return "";
  return parts[0].charAt(0).toUpperCase() + parts[0].slice(1).replace("-", " ");
};

const AppLayout = ({ title }) => {
  return (
    /* 1. Overall Container: Slate background and full viewport height */
    <div className="h-screen flex bg-[#F8FAFC] overflow-hidden font-sans antialiased text-slate-900">
      {/* 2. Sidebar: Fixed on desktop, can be hidden/toggled on mobile later */}
      <aside className="hidden md:block flex-shrink-0 border-r border-slate-200/60 bg-white shadow-[1px_0_10px_rgba(0,0,0,0.02)]">
        <Sidebar />
      </aside>

      {/* 3. Main Content Area: Fills the remaining width */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Topbar title={title} />

        <main className="flex-1 flex flex-col overflow-hidden relative">
          {/* 4. The Canvas: 
            - 'px-6 py-6 md:px-10' provides edge-to-edge breathing room.
            - 'max-w-[1600px]' keeps it from becoming unreadably wide on ultrawide monitors, 
              but it will fill standard laptops comfortably.
          */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
            <div className="w-full max-w-[1600px] mx-auto px-4 py-6 md:px-8 lg:px-10">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/transactions" element={<TransactionsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/payments" element={<PaymentsPage />} />
              </Routes>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const AppContent = ({ isAuthenticated, setIsAuthenticated }) => {
  const location = useLocation();
  const title = getPageTitle(location.pathname);

  return (
    <Routes>
      <Route
        path="/login"
        element={<MockLogin setIsAuthenticated={setIsAuthenticated} />}
      />

      <Route
        path="/*"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <AppLayout title={title} />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    return storedAuth === "true";
  });

  return (
    <Router>
      <AppContent
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
      />
    </Router>
  );
}

export default App;
