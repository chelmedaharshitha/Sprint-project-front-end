import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import { useNavigate } from "react-router-dom";
 
import productImage from "../assets/product_placeholder.jpg";

 
const SellerDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [activeProductId, setActiveProductId] = useState(null);
 
  useEffect(() => {
    fetch("/data/amazon.json")
      .then((res) => res.json())
      .then((data) => {
        const normalized = data.map((p) => ({
          product_id: p.product_id,
          product_name: p.product_name,
          imgLink: productImage,
          avgRating: p.rating || 4,
          reviewCount: p.review_content ? p.review_content.length : 0,
          review_content: p.review_content || ""
        }));
        setProducts(normalized);
      })
      .catch((err) => console.error("Failed to load JSON:", err));
  }, []);
 
  // 🔍 Feedback extraction logic
  const extractFeedback = (review = "") => {
    const text = review.toLowerCase();
    const pros = [];
    const cons = [];
 
    if (text.includes("good") || text.includes("excellent")) {
      pros.push("Good overall quality");
    }
    if (text.includes("fast")) {
      pros.push("Fast performance");
    }
    if (text.includes("quality")) {
      pros.push("Strong build quality");
    }
 
    if (text.includes("bad") || text.includes("poor")) {
      cons.push("Quality issues reported");
    }
    if (text.includes("slow")) {
      cons.push("Performance could be improved");
    }
    if (text.includes("delay")) {
      cons.push("Delivery delays noticed");
    }
 
    return {
      pros: pros.length ? pros : ["Customers are generally satisfied"],
      cons: cons.length ? cons : ["No major complaints reported"],
      suggestions: [
        "Improve packaging",
        "Add more product features",
        "Maintain consistent quality"
      ]
    };
  };
 
  return (
    <div style={{ minHeight: "100vh", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Go to Home Button */}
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
 
      <h1>Seller Dashboard</h1>
      <h2>Your Products</h2>
 
      {/* 🧾 Products Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "40px"
        }}
      >
        {products.map((p) => {
          const feedback = extractFeedback(p.review_content);
 
          return (
            <div
              key={p.product_id}
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                borderRadius: "8px",
                textAlign: "center",
                background: "#fff"
              }}
            >
              <img
                src={p.imgLink}
                alt={p.product_name}
                style={{ width: "100%", height: "200px", objectFit: "contain" }}
              />
 
              <h3>{p.product_name}</h3>
              <p>⭐ Average Rating: {p.avgRating.toFixed(1)}</p>
              <p>📝 Reviews: {p.reviewCount}</p>
 
              <button
                onClick={() =>
                  setActiveProductId(
                    activeProductId === p.product_id ? null : p.product_id
                  )
                }
                style={{
                  marginTop: "10px",
                  padding: "6px 12px",
                  cursor: "pointer",
                  background: "#0062f5",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px"
                }}
              >
                {activeProductId === p.product_id
                  ? "Hide Feedback"
                  : "View Feedback"}
              </button>
 
              {/* 📢 Feedback Section */}
              {activeProductId === p.product_id && (
                <div
                  style={{
                    marginTop: "12px",
                    background: "#f9f9f9",
                    padding: "10px",
                    borderRadius: "6px",
                    textAlign: "left",
                    fontSize: "14px"
                  }}
                >
                  <p><strong>✅ Pros:</strong></p>
                  <ul>
                    {feedback.pros.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
 
                  <p><strong>⚠️ Cons:</strong></p>
                  <ul>
                    {feedback.cons.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
 
                  <p><strong>💡 Suggestions:</strong></p>
                  <ul>
                    {feedback.suggestions.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
 
      {/* 📊 Ratings Overview Chart */}
      <h2>Ratings Overview</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={products}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="product_name" hide />
          <YAxis />
          <Tooltip />
          <Bar dataKey="avgRating" fill="#FF4C29" name="Avg Rating" />
          <Bar dataKey="reviewCount" fill="#8884d8" name="No. of Reviews" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
 
export default SellerDashboard;
 