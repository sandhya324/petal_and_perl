import { useEffect, useState } from "react";

function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const token = localStorage.getItem("adminToken");

        const response = await fetch(
          "http://localhost:5000/api/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Unable to load dashboard");
        }

        const data = await response.json();

        setStats(data);
      } catch (error) {
        console.log(error.message);
      }
    }

    fetchDashboard();
  }, []);

  return (
    <div className="admin-dashboard min-h-screen py-12 px-5 md:px-10">

        <h1 className="text-3xl md:text-5xl font-semibold text-[#4A3835] mb-4">
          Petal & Purl Admin Dashboard
        </h1>

        {!stats ? (
          <p className="text-xl md:text-2xl text-[#9F5B69] mb-3">Loading dashboard...</p>
        ) : (
          <p className="text-xl md:text-2xl text-[#9F5B69] mb-3">
            {stats.message}
          </p>
        )}



        <div>
          
        </div>
      
    </div>
  );
}

export default AdminDashboard;
