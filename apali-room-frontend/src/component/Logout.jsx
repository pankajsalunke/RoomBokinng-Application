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
      className="rounded-xl border border-rose-300/30 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/40"
      onClick={handleLogout}
    >
      <span className="text-white font-bold ">Logout</span>
    </button>
  );
};

export default Logout;
