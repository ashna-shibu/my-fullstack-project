import { useState } from "react";
import useLogin from "../../auth/useLogin";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin("admin");

  return (
    <div>
      <h2>Admin Login</h2>

      <input
        placeholder="Admin Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => login(email, password)}>
        Login
      </button>
    </div>
  );
}
