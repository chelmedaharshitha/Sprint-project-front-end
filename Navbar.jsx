import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
 
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
 
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("currentUser");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    } catch {
      setUser(null);
    }
  }, [location.pathname]);
 
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/");
  };
 
  return (
    <nav style={styles.navbar}>
      {/* LEFT */}
      <div style={styles.left} onClick={() => navigate("/")}>
        SVMHD Store
      </div>
 
      {/* RIGHT */}
      <div style={styles.right}>
        {user ? (
          <>
            <span style={styles.userEmail}>{user.email}</span>
            <button style={styles.btn} onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button style={styles.btn} onClick={() => navigate("/login")}>
              Login
            </button>
            <button style={styles.btn} onClick={() => navigate("/register")}>
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
};
 
const styles = {
  navbar: {
    height: "60px",
    backgroundColor: "#0062f5",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 24px",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  left: {
    fontSize: "22px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  userEmail: {
    fontSize: "14px",
    fontWeight: "500",
  },
  btn: {
    padding: "6px 14px",
    borderRadius: "6px",
    border: "none",
    background: "#fff",
    color: "#333",
    cursor: "pointer",
    fontWeight: "600",
  },
};
 
export default Navbar;
 