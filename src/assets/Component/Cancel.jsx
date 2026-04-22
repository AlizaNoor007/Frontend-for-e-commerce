import React from "react";

const Cancel = () => {
  return (
    <div className="cancel-container">
      <div className="cancel-card">
        <div className="crossmark">✖</div>
        <h2>Payment Failed!</h2>
        <p>Something went wrong. Please try again.</p>
        <button className="retry-btn">Try Again</button>
      </div>
    </div>
  );
};

export default Cancel;
