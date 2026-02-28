import { useState } from "react";
import useLogin from "../../auth/useLogin";

export default function AgentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin("agent");

  return (
    <div>
      <h2>Agent Login</h2>

      <input
        placeholder="Agent Email"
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
