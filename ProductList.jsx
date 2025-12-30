import React from "react";
import { useNavigate } from "react-router-dom";
 
const ProductList = ({ products }) => {
  const navigate = useNavigate();
 
  const handleProductClick = (product) => {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login to view product details!");
      navigate("/login");
      return;
    }
    // Check if role is buyer
    if (user.role !== "buyer") {
      alert("Only buyers can view product details!");
      return;
    }
    navigate(`/product/${product.product_id}`);
  };
 
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {products.map((product) => (
        <div
          key={product.product_id}
          onClick={() => handleProductClick(product)}
          style={{
            cursor: "pointer",
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px",
            width: "200px",
          }}
        >
          <img
            src={product.image}
            alt={product.product_name}
            style={{ width: "100%" }}
          />
          <h3>{product.product_name}</h3>
          <p>₹{product.price}</p>
          <p>Rating: {product.rating}</p>
        </div>
      ))}
    </div>
  );
};
 
export default ProductList;
 