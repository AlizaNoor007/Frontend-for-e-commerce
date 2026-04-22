import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* Brand */}
        <div style={styles.section}>
          <h2 style={styles.logo}>ShopEase</h2>
          <p style={styles.text}>
            Your one-stop shop for the latest trends and best deals.
          </p>
        </div>

        {/* Links */}
        <div style={styles.section}>
          <h3>Quick Links</h3>
          <a href="/" style={styles.link}>Home</a>
          <a href="/shop" style={styles.link}>Shop</a>
          <a href="/about" style={styles.link}>About</a>
          <a href="/contact" style={styles.link}>Contact</a>
        </div>

        {/* Support */}
        <div style={styles.section}>
          <h3>Support</h3>
          <a href="/faq" style={styles.link}>FAQ</a>
          <a href="/privacy" style={styles.link}>Privacy Policy</a>
          <a href="/terms" style={styles.link}>Terms & Conditions</a>
        </div>

        {/* Newsletter */}
        <div style={styles.section}>
          <h3>Subscribe</h3>
          <input
            type="email"
            placeholder="Enter your email"
            style={styles.input}
          />
          <button style={styles.btn}>Subscribe</button>
        </div>

      </div>

      {/* Bottom */}
      <div style={styles.bottom}>
        © {new Date().getFullYear()} ShopEase. All rights reserved.
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: "#111",
    color: "#fff",
    paddingTop: "40px",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "30px",
    padding: "0 40px 30px",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  text: {
    fontSize: "14px",
    color: "#ccc",
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    fontSize: "14px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "none",
    marginBottom: "10px",
  },
  btn: {
    padding: "8px",
    background: "#ff6f61",
    border: "none",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer",
  },
  bottom: {
    textAlign: "center",
    padding: "15px",
    borderTop: "1px solid #333",
    fontSize: "13px",
    color: "#aaa",
  },
};

export default Footer;