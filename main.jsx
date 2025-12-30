import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
 
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />  {/* Only one BrowserRouter will be inside App */}
  </React.StrictMode>
);