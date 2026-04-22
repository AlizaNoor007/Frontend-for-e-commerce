import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Index from './assets/Component/Index';
import Sucess from './assets/Component/Sucess';
import Cancel from './assets/Component/Cancel';
import Header from './assets/Component/Header';
import Footer from './assets/Component/Footer';
import Hero from './assets/Component/Hero';

function App() {
  const products = [
    { name: "Wireless Headphones", image: "https://picsum.photos/300?random=1", price: 9 },
    { name: "Smart Watch", image: "https://picsum.photos/300?random=2", price: 2 },
    { name: "Bluetooth Speaker", image: "https://picsum.photos/300?random=3", price: 4 },
    { name: "Gaming Mouse", image: "https://picsum.photos/300?random=4", price: 5 },
    { name: "Keyboard", image: "https://picsum.photos/300?random=5", price: 6 }
  ];

  return (
    <>
      <Header />
<Hero />
      <Routes>
        <Route
          path='/'
          element={
            <div style={{ padding: "20px" }}>
              <h1 style={{ textAlign: "center" }}>Stripe Store</h1>

              {/* FIXED GRID */}
              <div style={styles.grid}>
                {products.map((product, index) => (
                  <Index key={index} product={product} />
                ))}
              </div>
            </div>
          }
        />

        <Route path='/success' element={<Sucess />} />
        <Route path='/cancel' element={<Cancel />} />
      </Routes>

      <Footer />
    </>
  )
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  }
};

export default App;