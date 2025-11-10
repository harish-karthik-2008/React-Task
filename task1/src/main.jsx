import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home/Home.jsx";
import Cart from "./pages/Cart/cart.jsx";
import Button from "./Components/Button.jsx";
import Success from "./pages/Success/Success.jsx";
import "./pages/Home/Home.css";
import lays from "./assets/lays.jpeg";
import kurkure from "./assets/kurkure.jpeg";
import coke from "./assets/coke.jpeg";
import pepsi from "./assets/pepsi.jpeg";
import sprite from "./assets/sprite.jpeg";
import frenchfries from "./assets/French Fries.jpg";
function App() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Button />
              <div className="product-container">
                <Home image={lays} name="Lays" price={10} addToCart={addToCart} />
                <Home image={kurkure} name="Kurkure" price={15} addToCart={addToCart} />
                <Home image={coke} name="Coke" price={20} addToCart={addToCart} />
                <Home image={pepsi} name="Pepsi" price={25} addToCart={addToCart} />
                <Home image={sprite} name="Sprite" price={30} addToCart={addToCart} />
                <Home image={frenchfries} name="French Fries" price={35} addToCart={addToCart} />
              </div>
            </>
          }
        />
        <Route path="/cart" element={<Cart cartItems={cartItems} />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
export default App;

