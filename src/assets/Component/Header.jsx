import React from "react";

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>ShopEase</div>

      <nav style={styles.nav}>
        <a href="/" style={styles.link}>Home</a>
        <a href="/shop" style={styles.link}>Shop</a>
        <a href="/about" style={styles.link}>About</a>
        <a href="/contact" style={styles.link}>Contact</a>
      </nav>

      <div style={styles.actions}>
        <button style={styles.btn}>Login</button>
        <button style={styles.cart}>🛒</button>
      </div>
    </header>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#111",
    color: "#fff",
  },
  logo: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  nav: {
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
  },
  actions: {
    display: "flex",
    gap: "10px",
  },
  btn: {
    padding: "8px 15px",
    border: "none",
    background: "#ff6f61",
    color: "#fff",
    cursor: "pointer",
    borderRadius: "5px",
  },
  cart: {
    fontSize: "18px",
    background: "transparent",
    border: "none",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Header;