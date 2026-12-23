import { useState } from "react";
import {
  MdEdit,
  MdPerson,
  MdEmail,
  MdAdminPanelSettings,
} from "react-icons/md";

const AdminProfile = () => {
  const [isEdit, setIsEdit] = useState();

  const [admin, setAdmin] = useState({
    name: "Admin",
    email: "admin@petalandPurl.com",
    role: "Administrator",
  });

  const handleChange = (e) => {
    setAdmin({
      ...admin, //It copies all existing properties of the admin object.
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-12 px-5 md:px-10 ml-64">
      <div className="header pb-6">
        <h1 className="text-3xl font-semibold text-[#4A3835]">Admin Profile</h1>

        <p className="text-lg text-[#9F5B69]">
          Manage your account information.
        </p>
      </div>

      <div className="card bg-white p-6 rounded-2xl">
        <div>
          <div className="flex items-center">
            <div className="bg-[#F5E3E6] h-18 w-18 rounded-full justify-center flex items-center">
              <MdPerson size={35} className="text-[#9F5B69]" />
            </div>

            <div className="pl-4">
              <h2>{admin.name}</h2>

              <p className="text-gray-500">{admin.role}</p>
            </div>

            <button
              onClick={() => setIsEdit(true)}
              className="flex gap-2 bg-[#FFF8F4] items-center p-2 rounded-lg ml-auto text-[#9F5B69] border border-[#9F5B69] shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <MdEdit className="text-[#9F5B69]" />
              Edit Profile
            </button>
          </div>

          <hr className="mb-6 mt-5 text-[#F5E3E6]" />

          {/* Profile Details */}
          <div className="py-2">
            <div>
              <label className="text-gray-600 mb-2">Full Name</label>
              <input
                name="name"
                value={admin.name}
                onChange={handleChange}
                disabled={!isEdit}
                className="w-full border border-[#F5E3E6] rounded-lg p-2 disabled:bg-gray-50"
              />
            </div>

            <div className="pt-5">
              <label className="block text-gray-600 mb-2">Email Address</label>
              <input
                name="email"
                type="email"
                value={admin.email}
                onChange={handleChange}
                disabled={!isEdit}
                className="w-full border border-[#F6E3E6] rounded-lg p-2 disabled:bg-gray-50"
              />
            </div>

            <div className="pt-5">
              <label className="block text-gray-600 mb-2">Account Role</label>

              <input
                value={admin.role}
                disabled
                className="w-full border border-[#F6E3E6] rounded-lg p-2 disabled:bg-gray-50"
              />
            </div>
          </div>


          {isEdit && (
            <div className="pt-5 flex gap-3 justify-end">
              <button
                onClick={() => setIsEdit(false)}
                className="bg-[#FFF8F4] p-1 rounded-lg text-[#9F5B69] border border-[#9F5B69] shadow-sm hover:shadow-lg transition-all duration-300"
              >
                Cancel
              </button>

              <button
                onClick={() => setIsEdit(false)}
                className="bg-[#9F5B69] p-1 rounded-lg text-white shadow-sm hover:shadow-lg transition-all duration-300"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
