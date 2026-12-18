import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";

import { MdDashboard, MdOutlineRateReview } from "react-icons/md";
import { FaBoxOpen } from "react-icons/fa6";
import { FaShoppingBasket, FaUsers } from "react-icons/fa";
import { IoMdAnalytics, IoMdSettings } from "react-icons/io";
import { CgWebsite } from "react-icons/cg";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <div>
      <nav
        style={{
          backgroundImage: `url(${assets.wallpaper_3})`,
        }}
        className="relative items-center p-4 w-80 h-full rounded-r-4xl my-2"
      >
        <div className="flex items-center gap-3 my-5">
          <div className="size-18 rounded-full overflow-hidden shrink-0">
            <img
              src={assets.logo}
              alt="logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="admin-info">
            <p className="text-[#4A3835] text-lg font-semibold leading-tight">
              Admin Name
            </p>
            <p className="text-[#9F5B69] font-medium">Petal & Purl</p>
          </div>
        </div>

        <div className="nav-links flex flex-col gap-4 my-10 text-lg">
          <NavLink
            to="/admin/dashboard"
            className="hover:text-[#B84F70] flex gap-2 items-center"
          >
            <span>
              <MdDashboard />
            </span>
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/add-product"
            className="hover:text-[#B84F70] flex gap-2 items-center"
          >
            <span>
              <FaBoxOpen />
            </span>
            Products
          </NavLink>

          <NavLink
            to=""
            className="hover:text-[#B84F70] flex gap-2 items-center"
          >
            <span>
              <FaShoppingBasket />
            </span>
            Orders
          </NavLink>

          <NavLink
            to=""
            className="hover:text-[#B84F70] flex gap-2 items-center"
          >
            <span>
              <FaUsers />
            </span>
            Customers
          </NavLink>

          <NavLink
            to=""
            className="hover:text-[#B84F70] flex gap-2 items-center"
          >
            <span>
              <MdOutlineRateReview />
            </span>
            Reviews
          </NavLink>

          <NavLink
            to=""
            className="hover:text-[#B84F70] flex gap-2 items-center"
          >
            <span>
              <IoMdAnalytics />
            </span>
            Analytics
          </NavLink>

          <NavLink
            to=""
            className="hover:text-[#B84F70] flex gap-2 items-center "
          >
            <span>
              <IoMdSettings />
            </span>
            Setting
          </NavLink>
        </div>

        <div className="flex flex-col">
          <NavLink
            to="/"
            className="hover:text-[#B84F70] my-4 mt-10 flex gap-2 items-center text-lg"
          >
            <span>
              <CgWebsite />
            </span>
            View Website
          </NavLink>

          <button
            onClick={handleLogout}
            style={{ backgroundImage: `url(${assets.wallpaper_2})` }}
            className="bg-cover bg-no-repeat bg-center rounded-full px-6 py-1.5 text-[#B84F70] hover:text-[#9F5B69] transition-transform duration-300 ease-out hover:-translate-y-1 border-1 border-[#BFAEA5]"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default AdminNavbar;
