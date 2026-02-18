import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const userRes = await api.get("/user/dash");

        setUser(userRes.data.avatar);
      } catch (error) {
        console.error(error);
      }
    };

    loadProfile();
  }, []);
  const navigate = useNavigate();
  const handleClik = () => {
    navigate("/profile");
  };
  return (
    <div
      onClick={handleClik}
      className="relative  overflow-hidden bg-blue-300 rounded-full"
    >
      <img
        src={user}
        alt="User Avatar"
        className=" rounded-full size-10 object-cover border-2 border-blue-500"
      />
     
    </div>
  );
};

export default Profile;
