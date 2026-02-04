import "../styles.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/home");
    } else {
      setMessage(data.message);
    }
    
  };

 return (
  <div className="login-page">
    <div className="login-card">
      <h2>Library Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
<p style={{ marginTop: "15px" }}>
  New user? <span style={{ color: "#4f46e5", cursor: "pointer" }} onClick={() => navigate("/register")}>
    Create account
  </span>
</p>
      <p>{message}</p>
    </div>
  </div>
);

}

export default Login;
