import { useState } from "react";
import useLogin from "../../auth/useLogin";

export default function CustomerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin("customer");

  return (
    <div>
      <h2>Customer Login</h2>

      <input
        placeholder="Email"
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
