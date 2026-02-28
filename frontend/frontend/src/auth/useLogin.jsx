import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const roleMap = {
  user: "customer",
  customer: "customer",
  agent: "agent",
  admin: "admin",
};

const useLogin = (expectedRole) => {
  const navigate = useNavigate();

  const login = async (email, password) => {
    try {
      // 1️⃣ OAuth2 form login
      const formData = new URLSearchParams();
      formData.append("username", email); // backend uses email as username
      formData.append("password", password);

      const loginRes = await api.post("/auth/login", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      const { access_token } = loginRes.data;

      // 2️⃣ Store token temporarily (needed for /me)
      localStorage.setItem("token", access_token);

      // 3️⃣ Fetch user profile to get role
      const meRes = await api.get("/auth/me");

      const backendRole = meRes.data.role;
      const normalizedRole = roleMap[backendRole?.toLowerCase()];

      if (!normalizedRole) {
        alert(`Unknown role: ${backendRole}`);
        return;
      }

      if (normalizedRole !== expectedRole) {
        alert("Unauthorized role");
        return;
      }

      // 4️⃣ Store final role
      localStorage.setItem("role", normalizedRole);

      // 5️⃣ Navigate
      navigate(`/${normalizedRole}`);
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      alert("Invalid credentials");
    }
  };

  return login;
};

export default useLogin;
