import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { IoIosArrowDown } from "react-icons/io";
import { TbMoneybagHeart } from "react-icons/tb";

import {
  Package,
  ShoppingBag,
  User,
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const token = localStorage.getItem("adminToken");

        if (!token) {
          navigate("/admin/login");
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("adminToken");
          navigate("/admin/login");
          return;
        }

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load dashboard"
          );
        }

        setStats(data);

      } catch (error) {
        console.error("Dashboard error:", error);
        setError(error.message);

      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, [navigate]);

  const sections = [
    {
      icon: TbMoneybagHeart,
      title: "Total Sales",
      value: "₹45,000",
      color: "bg-[#f8e5ef]",
    },
    {
      icon: ShoppingBag,
      title: "Orders",
      value: "128",
      color: "bg-[#fceedc]",
    },
    {
      icon: Package,
      title: "Products",
      value: "13",
      color: "bg-[#e9e8fa]",
    },
    {
      icon: User,
      title: "Customers",
      value: "96",
      color: "bg-[#e3f1e8]",
    },
  ];

  return (
    <div className="admin-dashboard min-h-screen py-12 px-5 md:px-10 ml-64">

      {/* Header */}
      <div className="flex justify-start items-center mb-10 pb-4 border-b-1 border-[#fffcfd]">

        <div>
          <h1 className="text-3xl font-semibold text-[#4A3835]">
            Have a good day!
          </h1>

          {loading ? (
            <p className="text-[#9F5B69]">
              Loading dashboard...
            </p>
          ) : (
            <p className="text-lg text-[#9F5B69]">
              {error ? "Dashboard unavailable" : stats?.message}
            </p>
          )}
        </div>

        {/* Admin Profile */}
        <div className="ml-auto">

          <button
            onClick={() => navigate("/admin/admin-profile")}
            className="bg-[#FFF8F4] p-2 rounded-xl flex items-center gap-2"
          >
            <div className="w-12 h-12 rounded-full bg-[#F5E3E6] flex items-center justify-center">
              <User size={22} className="text-[#9F5B69]" />
            </div>

            <div className="text-left">
              <div className="flex items-center">
                <p className="text-sm">My Profile</p>
                <IoIosArrowDown className="text-[#9F5B69] ml-auto"/>
              </div>

              <p className="text-xs text-gray-500">
                Manage your personal information
              </p>
            </div>
          </button>

        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-600 mb-5">
          {error}
        </p>
      )}

      {/* Dashboard Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-2">

        {sections.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`${item.color} rounded-2xl p-7 border border-[#F1E1DB] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
            >

              <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Icon size={26} className="text-[#9F5B69]" />
              </div>

              <h3 className="text-lg font-semibold text-[#4A3835] mb-2">
                {item.title}
              </h3>

              <p className="text-2xl font-bold text-[#4A3835]">
                {item.value}
              </p>

            </div>
          );
        })}

      </div>






      {/* Recent Orders */}
      <div className="recent-orders bg-[]">
      </div>





    </div>
  );
}

export default AdminDashboard;