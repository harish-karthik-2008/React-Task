import React from "react";
import { useNavigate } from "react-router-dom";
function Success() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Purchase Successful</h1>
      <p>Thank you</p>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}
export default Success;
