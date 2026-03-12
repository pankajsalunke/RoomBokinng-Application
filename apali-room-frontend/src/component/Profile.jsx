import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/axios";

const Profile = () => {
  const [avatar, setAvatar] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const userRes = await api.get("/user/dash");
        setAvatar(userRes.data?.avatar || "");
      } catch (error) {
        setAvatar("");
      }
    };

    loadProfile();
  }, []);

  return (
    <button
      onClick={() => navigate("/profile")}
      className="grid size-10 place-items-center overflow-hidden rounded-full border border-white/20 bg-slate-700/60 transition hover:border-amber-300/50"
      aria-label="Open profile"
      type="button"
    >
      {avatar ? (
        <img
          src={avatar}
          alt="User Avatar"
          className="size-10 rounded-full object-cover"
        />
      ) : (
        <span className="text-xs font-bold text-slate-100">ME</span>
      )}
    </button>
  );
};

export default Profile;
