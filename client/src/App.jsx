
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import States from "./pages/States";
import StateDetails from "./pages/StateDetails";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import SearchResults from "./pages/SearchResults";
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";

function AppContent() {
  const location = useLocation();

  // Hide main navbar only on Admin Dashboard
  const isAdminDashboard =
    location.pathname === "/admin/dashboard";

  return (
    <>
      {!isAdminDashboard && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/states" element={<States />} />
        <Route path="/states/:id" element={<StateDetails />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route
          path="/destinations/:id"
          element={<DestinationDetails />}
        />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
