import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
 
const Register = () => {
  const navigate = useNavigate();
 
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("buyer"); // default role
 
  const handleRegister = (e) => {
    e.preventDefault();
 
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }
 
    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
 
    // Check if email already exists
    const exists = users.find((u) => u.email === email);
    if (exists) {
      alert("Email already registered");
      return;
    }
 
    // Add new user
    const newUser = { name, email, password, userType };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
 
    alert("Registered successfully!");
 
    alert("Registered successfully!");
 
// Auto-login after register
if (userType === "buyer") navigate("/buyer-dashboard");
else if (userType === "seller") navigate("/seller-dashboard");
else if (userType === "manager") navigate("/manager-dashboard");
 
  };
 
  return (
    <div style={{ minHeight: "100vh", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Register</h1>
      <form onSubmit={handleRegister} style={{ maxWidth: "400px", margin: "0 auto" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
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
          Register
        </button>
      </form>
    </div>
  );
};
 
export default Register;