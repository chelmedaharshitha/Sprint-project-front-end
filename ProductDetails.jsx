import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";
import productImage from "../assets/product_placeholder.jpg";
 
const StarRating = ({ value }) => (
  <span className="star-rating">
    {[1, 2, 3, 4, 5].map((i) => (
      <span key={i} style={{ color: i <= value ? "#FFA41C" : "#ccc", fontSize: "18px" }}>★</span>
    ))}
  </span>
);
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const role = currentUser?.userType;
 
const goBack = () => {
  if (role === "buyer") navigate("/buyer-dashboard");
  else if (role === "seller") navigate("/seller-dashboard");
  else if (role === "manager") navigate("/manager-dashboard");
  else navigate("/");
};
 
const Section = ({ title, items }) => (
  <div className="section">
    <h3>{title}</h3>
    <ul className="list">
      {items.map((i, idx) => (
        <li key={idx}>{i}</li>
      ))}
    </ul>
  </div>
);
 
const Platform = ({ logo, name, rating }) => (
  <div className="platform">
    <img src={logo} alt={name} className="platform-logo" />
    <span className="platform-name">{name}</span>
    <StarRating value={Math.round(rating)} />
    <span>({rating})</span>
  </div>
);
 
const ProductDetails = () => {
  const { id } = useParams(); // get product_id from URL
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
 
  useEffect(() => {
    fetch("/data/amazon.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.product_id === id);
        if (found) {
          setProduct({ ...found, imgLink: productImage });
        }
      })
      .catch((err) => console.error("Error loading products:", err));
  }, [id]);
 
  if (!product) return <p>Loading...</p>;
 
  return (
    <div className="product-details">
      <div className="product-container"></div>
      <button className="back-btn" onClick={() => navigate(-1)}>Go Back</button>
 
      <div className="product-header">
        <img className="product-image" src={product.imgLink} alt={product.product_name} />
 
        <div className="product-info">
          <h2 className="product-title">{product.product_name}</h2>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>About:</strong> {product.about_product}</p>
          <p className="rating"><StarRating value={Math.round(product.rating)} /> ({product.rating})</p>
 
          <button className="show-reviews-btn" onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? "Hide Reviews" : "Show Reviews"}
          </button>
 
          {showDetails && (
            <>
              <Section title="Pros" items={product.pros} />
              <Section title="Cons" items={product.cons} />
              <div className="section">
                <h3>Summary</h3>
                <p>{product.summary}</p>
              </div>
              <div className="section">
                <h3>Verdict</h3>
                <p>{product.verdict}</p>
              </div>
 
<div className="section platform-section">
  <h3>From</h3>
 
  <div className="platform-list">
    <Platform
      logo="/logos/amazon.png"
      name="Amazon"
      rating={product.platform_ratings.amazon}
    />
    <Platform
      logo="/logos/flipkart.png"
      name="Flipkart"
      rating={product.platform_ratings.flipkart}
    />
    <Platform
      logo="/logos/walmart.png"
      name="Walmart"
      rating={product.platform_ratings.walmart}
    />
  </div>
</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
 
export default ProductDetails;
 
