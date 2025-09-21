import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import CustomerDashboard from "./CustomerDashboard";
import CartPage from "./CartPage";
import WishlistPage from "./WishlistPage";
import NavbarComponent from "./NavbarComponent";

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [saveForLater, setSaveForLater] = useState([]);

  // 🛒 Cart functions
  const addToCart = (product) => {
    if (!cart.find((p) => p.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((p) => p.id !== id));
  };

  // ❤️ Wishlist functions
  const addToWishlist = (product) => {
    if (!wishlist.find((p) => p.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((p) => p.id !== id));
  };

  // 💾 Save for later
  const addToSaveForLater = (product) => {
    if (!saveForLater.find((p) => p.id === product.id)) {
      setSaveForLater([...saveForLater, product]);
    }
    removeFromCart(product.id); // remove from cart when saving
  };

  // ✅ NEW — Remove from Save for Later
  const removeFromSaveForLater = (id) => {
    setSaveForLater(saveForLater.filter((p) => p.id !== id));
  };

  return (
    <Router>
      {/* ✅ Navbar visible on all pages */}
      <NavbarComponent cartCount={cart.length} wishlistCount={wishlist.length} />

      <Routes>
        <Route
          path="/"
          element={
            <CustomerDashboard
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              removeFromCart={removeFromCart}
              addToSaveForLater={addToSaveForLater}
              saveForLater={saveForLater}
              addToCart={addToCart}
              removeFromSaveForLater={removeFromSaveForLater} // ✅ pass down
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              wishlist={wishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;



