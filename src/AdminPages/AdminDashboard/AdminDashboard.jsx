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
                            Authorization: `Bearer ${token}`
                        }
                    }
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
        <div className="admin-dashboard">

            <h1>Petal & Purl Admin Dashboard</h1>

            {!stats ? (
                <p>Loading dashboard...</p>
            ) : (
                <p>{stats.message}</p>
            )}

        </div>
    );
}

export default AdminDashboard;