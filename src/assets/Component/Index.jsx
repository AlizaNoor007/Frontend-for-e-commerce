import React from 'react' 
import axios from 'axios' 
function Index({product}) {
     const handleCheckout = async()=>{
         try{ 
            const response = await axios.post('https://backend-of-e-commerce-production.up.railway.app/create-checkout-session',{
                 product, })
                  window.location.href = response.data.url;
                 }catch(error){ 
                    console.error("Check out: ", error); 
                } } 
                return ( 
                <div className="product-page"> 
                <div className="product-grid"> 
                    <div className="product-card"> 
                        <img src={product.image} alt={product.name} className="product-img" />
                         <h3 className="product-name">{product.name}</h3> 
                         <p className="product-price">₹{product.price}</p> 
                         <button className="buy-btn" onClick={handleCheckout}>Buy Now</button>
                          </div> </div> </div> ) } 
export default Index 