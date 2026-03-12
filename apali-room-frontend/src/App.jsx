import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./component/Navbar";
import Footer from "./component/Footer.jsx";

import AdminRoutes from "./routes/AdminRoutes.jsx";
import UserRoutes from "./routes/UserRoutes.jsx";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="site-shell min-h-screen flex flex-col">
      {!isAdminRoute && <Navbar />}

      <div className="grow">
        <UserRoutes />
        <AdminRoutes />
      </div>

      {!isAdminRoute && <Footer />}
    </div>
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
