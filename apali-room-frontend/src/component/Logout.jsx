import {useNavigate} from "react-router-dom";

const Logout = ({onLogout}) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    localStorage.removeItem("token");

    if (onLogout) onLogout();
    navigate("/login", {replace: true});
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

export default Logout;
