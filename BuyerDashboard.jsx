import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import productImage from "../assets/product_placeholder.jpg";
 
const BuyerDashboard = () => {
  const { searchTerm } = useOutletContext();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  
 
  useEffect(() => {
    fetch("/data/amazon.json")
      .then((res) => res.json())
      .then((data) => {
        const normalized = data.map((p) => ({
          ...p,
          imgLink: productImage, // same placeholder image
        }));
        setProducts(normalized);
      })
      .catch((err) => console.error("Error loading products:", err));
  }, []);
  const filteredProducts = products.filter((p) =>
    p.product_name.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  return (
    <div style={{ minHeight: "100vh", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          padding: "8px 16px",
          backgroundColor: "#333",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Go to Home
      </button>
      <h1>Buyer Dashboard</h1>
      <h2>All Products</h2>
 
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <Link
            key={p.product_id}
            to={`/product-details/${p.product_id}`}
            state={{ product: p }} // pass the product object here
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: "8px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              <img
                src={p.imgLink}
                alt={p.product_name}
                style={{ width: "100%", height: "200px", objectFit: "contain" }}
              />
              <h3>{p.product_name}</h3>
              <p style={{ color: "#FF4C29", fontWeight: "bold" }}>{p.discounted_price}</p>
              <p style={{ textDecoration: "line-through", color: "#888" }}>{p.actual_price}</p>
              <p>Rating: {p.rating || "N/A"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
 
export default BuyerDashboard;