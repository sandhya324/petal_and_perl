import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";

import { MdDashboard, MdOutlineRateReview } from "react-icons/md";
import { FaBoxOpen, FaShoppingBasket, FaUsers } from "react-icons/fa";
import { IoMdAnalytics, IoMdSettings } from "react-icons/io";
import { CgWebsite } from "react-icons/cg";
import { FiLogOut } from "react-icons/fi";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (!confirmLogout) return;

    localStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true });
  };

  return (
    <aside
      style={{
        backgroundImage: `url(${assets.wallpaper_3})`,
      }}
      className="fixed left-0 top-3 w-64 h-[calc(100vh-24px)] flex flex-col p-4 rounded-r-3xl border border-[#EBD5D5] shadow-lg bg-cover bg-center z-50"
    >
      {/* Admin Profile */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#DCC4C0] shrink-0">
        <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-[#E8B5C5]">
          <img
            src={assets.logo}
            alt="logo"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-[#4A3835] text-base font-bold">Admin Panel</h2>

          <p className="text-[#9F5B69] text-sm font-medium">Petal & Purl</p>

          <span className="text-xs text-[#705653]">Administrator</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mt-3 flex-1">
        <p className="text-xs font-bold tracking-widest text-[#8D6B68] uppercase mb-2 px-3">
          Main Menu
        </p>

        <nav className="flex flex-col gap-1.5 text-sm">
          <NavLink
            to="/admin/dashboard"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              ${
                isActive
                  ? "bg-[#F8DDE5] text-[#A63D61] font-semibold"
                  : "text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61]"
              }`
            }
          >
            <MdDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/admin-products"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              ${
                isActive
                  ? "bg-[#F8DDE5] text-[#A63D61] font-semibold"
                  : "text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61]"
              }`
            }
          >
            <FaBoxOpen size={19} />
            Products
          </NavLink>

          <NavLink
            to="/admin/admin-orders"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              ${
                isActive
                  ? "bg-[#F8DDE5] text-[#A63D61] font-semibold"
                  : "text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61]"
              }`
            }
          >
            <FaShoppingBasket size={19} />
            Orders
          </NavLink>

          <NavLink
            to="/admin/customers"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              ${
                isActive
                  ? "bg-[#F8DDE5] text-[#A63D61] font-semibold"
                  : "text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61]"
              }`
            }
          >
            <FaUsers size={19} />
            Customers
          </NavLink>

          <NavLink
            to="/admin/reviews"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              ${
                isActive
                  ? "bg-[#F8DDE5] text-[#A63D61] font-semibold"
                  : "text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61]"
              }`
            }
          >
            <MdOutlineRateReview size={19} />
            Reviews
          </NavLink>

          <NavLink
            to="/admin/analytics"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              ${
                isActive
                  ? "bg-[#F8DDE5] text-[#A63D61] font-semibold"
                  : "text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61]"
              }`
            }
          >
            <IoMdAnalytics size={19} />
            Analytics
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              ${
                isActive
                  ? "bg-[#F8DDE5] text-[#A63D61] font-semibold"
                  : "text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61]"
              }`
            }
          >
            <IoMdSettings size={19} />
            Settings
          </NavLink>
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="border-t border-[#DCC4C0] pt-2 mt-1 flex flex-col gap-2 shrink-0">
        <p className="text-xs font-bold tracking-widest text-[#8D6B68] uppercase px-3 ">
          Other
        </p>

        <NavLink
          to="/"
          className="flex items-center gap-3 px-4 py-2 rounded-xl text-[#5D4542] hover:bg-[#FCEBF0] hover:text-[#A63D61] transition-all text-sm"
        >
          <CgWebsite size={19} />
          View Website
        </NavLink>

        <button
          onClick={handleLogout}
          style={{
            backgroundImage: `url(${assets.wallpaper_2})`,
          }}
          className="flex items-center justify-center gap-3 w-full py-2 rounded-xl bg-[#F8DDE5] text-[#A63D61] text-sm font-semibold hover:bg-[#EFC3D0] transition-all duration-200"
        >
          <FiLogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminNavbar;