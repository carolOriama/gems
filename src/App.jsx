import React, { useEffect, useState } from "react";
import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { ProductProvider } from "./context/ProductContext";
import Cart from "./components/Cart";
import DarkModeToggle from "./components/DarkModeToggle";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import AddProduct from "./pages/AddProduct";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    setToastMessage("Item added to bag");
    window.setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <ProductProvider>
      <BrowserRouter>
        <div
          className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-neutral-900 text-champagne" : "bg-champagne text-dried-thyme"}`}
        >
          <nav
            className={`sticky top-0 z-40 border-b ${darkMode ? "border-neutral-800 bg-neutral-900/90" : "border-bisque bg-champagne/90"} backdrop-blur-md px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4`}
          >
            <div className="flex items-center gap-12 w-full md:w-auto justify-between">
              <h1 className="text-3xl font-serif font-bold tracking-tight">
                april<span className="text-antique-rose">.</span>
              </h1>
              <div className="flex items-center gap-6">
                <DarkModeToggle
                  darkMode={darkMode}
                  toggleDarkMode={() => setDarkMode((prev) => !prev)}
                />
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {cart.length > 0 && (
                    <span className="absolute top-0 right-0 bg-dried-thyme text-champagne text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 text-sm font-medium tracking-widest uppercase">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `pb-1 transition-colors ${isActive ? "border-b-2 border-dried-thyme text-dried-thyme" : "hover:text-antique-rose"}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `pb-1 transition-colors ${isActive ? "border-b-2 border-dried-thyme text-dried-thyme" : "hover:text-antique-rose"}`
                }
              >
                Shop
              </NavLink>
              <NavLink
                to="/add-product"
                className={({ isActive }) =>
                  `pb-1 transition-colors ${isActive ? "border-b-2 border-dried-thyme text-dried-thyme" : "hover:text-antique-rose"}`
                }
              >
                Add Product
              </NavLink>
            </div>
          </nav>

          <main className="max-w-7xl mx-auto px-6 py-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop addToCart={addToCart} />} />
              <Route path="/add-product" element={<AddProduct />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          <Cart
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cart}
          />

          {toastMessage && (
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-dried-thyme text-champagne px-6 py-3 rounded shadow-lg transition-opacity duration-300 z-50 flex items-center space-x-2">
              <svg
                className="w-5 h-5 text-champagne"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
              <span className="font-medium text-sm tracking-wide">
                {toastMessage}
              </span>
            </div>
          )}
        </div>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;
