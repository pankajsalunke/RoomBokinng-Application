import {useNavigate} from "react-router-dom";

const AdminLogout = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");

    navigate("/admin/login");
  };
  return (
    <button
      className="bg-red-500 px-4 py-2 rounded-xl hover:bg-red-600 transition"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
};

export default AdminLogout;
