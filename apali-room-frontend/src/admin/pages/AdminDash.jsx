import {useEffect, useState} from "react";
import api from "../../api/axios";

import StatCard from "../component/StatCard";

const AdminDash = () => {
  const [stats, setStats] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const adminRes = await api.get("/admin/stats");
        setStats(adminRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return <p className="text-center mt-20 text-lg">Loading dashboard...</p>;
  }

  if (!stats) {
    return <p className="text-center mt-20 text-lg">No data available</p>;
  }

 return (
  <div className="min-h-screen bg-gray-100 p-6 space-y-12">

   
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-blue-600 pl-3">
        Users Overview
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Users" value={stats.users.totalUsers} color="blue" />
        <StatCard title="Active Users" value={stats.users.activeUsers} color="green" />
        <StatCard title="Deactive Users" value={stats.users.deactiveUsers} color="red" />
      </div>
    </div>

    
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-purple-600 pl-3">
        Rooms Overview
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Rooms" value={stats.rooms.totalRooms} color="purple" />
        <StatCard title="Active Rooms" value={stats.rooms.activeRooms} color="green" />
        <StatCard title="Deactive Rooms" value={stats.rooms.deactiveRooms} color="red" />
      </div>
    </div>

   
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-orange-500 pl-3">
        Requests Overview
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard title="Total Requests" value={stats.requests.totalRequests} color="blue" />
        <StatCard title="Pending" value={stats.requests.pendingRequests} color="yellow" />
        <StatCard title="Accepted" value={stats.requests.acceptedRequests} color="green" />
        <StatCard title="Rejected" value={stats.requests.rejectedRequests} color="red" />
        <StatCard title="Cancelled" value={stats.requests.cancelledRequests} color="gray" />
      </div>
    </div>

  </div>
);

};

export default AdminDash;
