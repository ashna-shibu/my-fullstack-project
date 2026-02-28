// import { useState } from "react";
// import api from "../../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       setLoading(true);

//       const formData = new URLSearchParams();
//       formData.append("username", email);
//       formData.append("password", password);

//       const loginRes = await api.post("/auth/login", formData, {
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//       });

//       const { access_token } = loginRes.data;
//       localStorage.setItem("token", access_token);

//       const meRes = await api.get("/auth/me");
//       const role = meRes.data.role;
//       localStorage.setItem("role", role);

//       if (role === "admin") navigate("/admin");
//       else if (role === "agent") navigate("/agent");
//       else navigate("/customer");
//     } catch (err) {
//       alert("Invalid credentials");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         <h2 style={{ marginBottom: "20px" }}>Login</h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           style={styles.input}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           style={styles.input}
//         />

//         <button
//           onClick={handleLogin}
//           style={styles.button}
//           disabled={loading}
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     position: "fixed",
//     inset: 0,                  // ⬅ FULL SCREEN
//     display: "flex",
//     justifyContent: "center",  // ⬅ CENTER HORIZONTAL
//     alignItems: "center",      // ⬅ CENTER VERTICAL
//     backgroundColor: "#f4f6f8",
//   },
//   card: {
//     width: "360px",
//     padding: "30px",
//     borderRadius: "12px",
//     backgroundColor: "#ffffff",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
//   },
//   input: {
//     width: "100%",
//     padding: "12px",
//     marginBottom: "15px",
//     borderRadius: "6px",
//     border: "1px solid #ccc",
//     fontSize: "14px",
//   },
//   button: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "6px",
//     border: "none",
//     backgroundColor: "#1976d2",
//     color: "#fff",
//     fontSize: "15px",
//     cursor: "pointer",
//   },
// };



// import { useState } from "react";
// import api from "../../api/axios";
// import { useNavigate } from "react-router-dom";
// import "../../styles/login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       setLoading(true);

//       const formData = new URLSearchParams();
//       formData.append("username", email);
//       formData.append("password", password);

//       const loginRes = await api.post("/auth/login", formData, {
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//       });

//       const { access_token } = loginRes.data;
//       localStorage.setItem("token", access_token);

//       const meRes = await api.get("/auth/me");
//       const role = meRes.data.role;
//       localStorage.setItem("role", role);

//       if (role === "admin") navigate("/admin");
//       else if (role === "agent") navigate("/agent");
//       else navigate("/customer");
//     } catch {
//       alert("Invalid credentials");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="login-page">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="login-input"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="login-input"
//         />

//         <button
//           onClick={handleLogin}
//           className="login-btn"
//           disabled={loading}
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </div>
//     </div>
//   );
// }





import { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "../../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // NEW
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);

      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const loginRes = await api.post("/auth/login", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      const { access_token } = loginRes.data;
      localStorage.setItem("token", access_token);

      const meRes = await api.get("/auth/me");
      const role = meRes.data.role;
      localStorage.setItem("role", role);

      if (role === "admin") navigate("/admin");
      else if (role === "agent") navigate("/agent");
      else navigate("/customer");
    } catch {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
        />

        {/* PASSWORD FIELD WITH TOGGLE */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
          />

          <span
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>

        <button
          onClick={handleLogin}
          className="login-btn"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}
