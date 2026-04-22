import React from "react";

const Hero = () => {
  return (
    <section style={styles.hero}>
      <div style={styles.overlay} />

      <div style={styles.content}>
        <span style={styles.badge}>🔥 Big Sale 50% OFF</span>

        <h1 style={styles.title}>
          Upgrade Your <span style={styles.highlight}>Lifestyle</span>
        </h1>

        <p style={styles.subtitle}>
          Discover premium gadgets, accessories, and more at unbeatable prices.
        </p>

        <div style={styles.buttons}>
          <button style={styles.primaryBtn}>Shop Now</button>
          <button style={styles.secondaryBtn}>Explore</button>
        </div>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    position: "relative",
    height: "90vh",
    background:
    
      "url('../public/image.png') center/cover no-repeat",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)",
  },
  content: {
    position: "relative",
    textAlign: "center",
    maxWidth: "700px",
    padding: "20px",
  },
  badge: {
    background: "#ff6f61",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    marginBottom: "15px",
    display: "inline-block",
  },
  title: {
    fontSize: "48px",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  highlight: {
    color: "#ff6f61",
  },
  subtitle: {
    fontSize: "18px",
    color: "#ddd",
    marginBottom: "25px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  primaryBtn: {
    padding: "12px 25px",
    background: "#ff6f61",
    border: "none",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
  secondaryBtn: {
    padding: "12px 25px",
    background: "transparent",
    border: "1px solid #fff",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Hero;