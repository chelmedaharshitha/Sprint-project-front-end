import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
 
const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
 
  // Get logged-in user (session)
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const role = currentUser?.userType;
  const userEmail = currentUser?.email;
 
  // Fetch products
  useEffect(() => {
    fetch("/data/amazon.json")
      .then((res) => {
        if (!res.ok) throw new Error("HTTP error");
        return res.json();
      })
      .then((data) => {
        const normalized = data.map((p) => ({
          product_id: p.product_id,
          productName: p.product_name,
          imgLink: p.img_link || "/placeholder.jpg",
          discountedPrice: p.discounted_price,
          actualPrice: p.actual_price,
          rating: p.rating,
          aboutProduct: p.about_product,
          reviewContent: p.review_content,
          productLink: p.product_link,
        }));
        setProducts(normalized);
      })
      .catch((err) => console.log("Error loading JSON:", err));
  }, []);
 
  // Search filter
  const filteredProducts = searchTerm
    ? products.filter((p) =>
        p.productName.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : products;
 
  // Product click handler
  const handleProductClick = (product) => {
    if (!currentUser) {
      navigate("/login", { state: { redirect: "/buyer-dashboard", product } });
    } else {
      navigate(`/product-details/${product.product_id}`, { state: { product } });
    }
  };
 
  return (
    <div style={{ minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
          background: "#0062f5ff",
          color: "#fff",
        }}
      >
        <h1
          style={{ cursor: "pointer", margin: 0 }}
          onClick={() => navigate("/")}
        >
          SVMHD Store
        </h1>
 
        {/* Login / Register / Email */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {!userEmail ? (
            <>
              <button
                onClick={() => navigate("/login")}
                style={{
                  padding: "8px 16px",
                  borderRadius: 6,
                  border: "none",
                  background: "#fff",
                  color: "#333",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                style={{
                  padding: "8px 16px",
                  borderRadius: 6,
                  border: "none",
                  background: "#fff",
                  color: "#333",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Register
              </button>
            </>
          ) : (
            <>
              <span style={{ fontWeight: 600 }}>{userEmail}</span>
              <button
                onClick={() => {
                  localStorage.removeItem("currentUser");
                  navigate("/");
                }}
                style={{
                  padding: "8px 16px",
                  borderRadius: 6,
                  border: "none",
                  background: "#fff",
                  color: "#333",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </header>
 
      {/* Search */}
      <div
        style={{
          marginTop: "20px",
          marginBottom: "30px",
          display: "flex",
          justifyContent: "center",
        }}
      >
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
 
      {/* Back to Dashboard Button */}
      {role && (
        <button
          onClick={() => {
            if (role === "buyer") navigate("/buyer-dashboard");
            if (role === "seller") navigate("/seller-dashboard");
            if (role === "manager") navigate("/manager-dashboard");
          }}
          style={{
            margin: "20px",
            padding: "8px 14px",
            backgroundColor: "#333",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Back to {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
        </button>
      )}
 
      {/* Product Catalogue */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          padding: "0 20px 20px",
        }}
      >
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((p) => (
            <div
              key={p.product_id}
              onClick={() => handleProductClick(p)}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "18px",
                textAlign: "center",
                cursor: "pointer",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={p.imgLink}
                alt={p.productName}
                style={{ width: "100%", height: "200px", objectFit: "contain" }}
              />
              <h3>{p.productName}</h3>
              <p style={{ color: "#ff2929", fontWeight: "bold" }}>
                {p.discountedPrice}
              </p>
              <p style={{ textDecoration: "line-through", color: "#888" }}>
                {p.actualPrice}
              </p>
              <p>Rating: {p.rating || "N/A"}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
 
export default Home;
 