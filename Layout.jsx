
import React, { useState } from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
 
const Layout = () => {
  const [searchTerm, setSearchTerm] = useState("");
 
  return (
    <>
      <Navbar />
 
      {/* Global Search Bar */}
      <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "480px",
            maxWidth: "90%",
            padding: "12px 14px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
      </div>
 
      {/* Pass searchTerm to all child routes */}
      <Outlet context={{ searchTerm }} />
    </>
  );
};
 
export default Layout;
 