import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
 
const Login = () => {
  const navigate = useNavigate();
 
  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("buyer"); // default role
 
  const handleLogin = (e) => {
    e.preventDefault();
 
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
 
    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
 
    // Find user with matching credentials and role
    const user = users.find(
      (u) => u.email === email && u.password === password && u.userType === userType
    );
 
    if (!user) {
      alert("Invalid credentials or user type");
      return;
    }
    //save session
    localStorage.setItem("currentUser",JSON.stringify(user));
 
    // Redirect based on user type
    if (userType === "buyer") navigate("/buyer-dashboard");
    else if (userType === "seller") navigate("/seller-dashboard");
    else if (userType === "manager") navigate("/manager-dashboard");
  };
 
  return (
    <div style={{ minHeight: "100vh", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{textAlign: "center"}}>Login</h1>
      <form onSubmit={handleLogin} style={{ maxWidth: "400px", margin: "0 auto" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
 
        <label>User Type:</label>
        <select
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
        >
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
          <option value="manager">Manager</option>
        </select>
 
        <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#FF4C29", color: "#fff", border: "none", cursor: "pointer" }}>
          Login
        </button>
      </form>
    </div>
  );
};
 
export default Login;
 