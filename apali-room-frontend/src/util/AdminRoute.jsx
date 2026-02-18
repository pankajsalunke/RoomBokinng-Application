import {Navigate} from "react-router-dom";

function AdminRoute({children}) {
  const adminToken = localStorage.getItem("token");

  if (!adminToken) {
    return <Navigate to="/admin/login" />;
  }

  return children;  
}

export default AdminRoute;
