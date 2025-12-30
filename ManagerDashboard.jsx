import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import productImage from "../assets/product_placeholder.jpg"; // placeholder image
 
const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [ratingDistribution, setRatingDistribution] = useState([]);
 
  useEffect(() => {
    fetch("/data/amazon.json")
      .then(res => res.json())
      .then(data => {
        // Normalize products
        const normalized = data.map(p => ({
          ...p,
          imgLink: productImage,
          avgRating: p.rating || 0,
          reviewCount: p.review_content ? p.review_content.length : 0
        }));
        setProducts(normalized);
 
        // Calculate rating distribution for pie chart
        const distribution = [1, 2, 3, 4, 5].map(star => ({
          name: `${star} Star`,
          value: normalized.filter(p => Math.round(p.avgRating) === star).length
        }));
        setRatingDistribution(distribution);
      })
      .catch(err => console.error("Failed to load JSON:", err));
  }, []);
 
  const COLORS = ["#FF8042", "#00C49F", "#0088FE", "#FFBB28", "#FF4C29"];
 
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
      <h1>Manager Dashboard</h1>
 
      {/* Products Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "50px" }}>
        {products.map((p) => (
          <div key={p.product_id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "8px", textAlign: "center" }}>
            <img src={p.imgLink} alt={p.product_name} style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <h3>{p.product_name}</h3>
            <p>Average Rating: {p.avgRating.toFixed(1)}</p>
            <p>Total Reviews: {p.reviewCount}</p>
          </div>
        ))}
      </div>
 
      {/* Ratings Overview Bar Chart */}
      <h2>Ratings Overview</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={products} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="product_name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="avgRating" fill="#FF4C29" name="Avg Rating" />
          <Bar dataKey="reviewCount" fill="#8884d8" name="No. of Reviews" />
        </BarChart>
      </ResponsiveContainer>
 
      {/* Rating Distribution Pie Chart */}
      <h2>Rating Distribution</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={ratingDistribution}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {ratingDistribution.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
 
export default ManagerDashboard;
 