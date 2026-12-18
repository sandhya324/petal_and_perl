import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      if (data.user.role !== "admin") {
        throw new Error("Admin access denied");
      }

      localStorage.setItem("adminToken", data.token);
      window.location.href = "/admin/dashboard";
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#4A3835]/50 flex item-center justify-center z-50">
      <div className="bg-[#F8F5F0] w-fit h-fit rounded-lg shadow-md p-10 my-10 mx-auto left-0 right-0 absolute z-50 max-[824px]:w-80 max-[824px]:p-5">
        <h2 className="text-[#4A3835] font-semibold cursive text-4xl font-[Allura] text-center">
          Admin Login
        </h2>

        <form onSubmit={handleLogin}>
          <div className="user-input flex flex-col mb-4">
            <label htmlFor="name" className="text-[#4A3835]">
              Email:
            </label>
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-[#F1E8DF] p-1 rounded-sm"
            />
          </div>

          <div className="user-input flex flex-col mb-4">
            <label htmlFor="email" className="text-[#4A3835]">
              Password:
            </label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-[#F1E8DF] p-1 rounded-sm"
            />
          </div>

          <button
            type="submit"
            // onClick={()=> navigate("/admin/dashboard")}
            className="bg-[#B0886A] text-white mx-2 rounded-full px-6 py-1.5 hover:bg-[#9F5B69] transition-transform duration-300 ease-out hover:-translate-y-1 border border-[#BFAEA5] disabled:opacity-60"
          >
            Admin Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
