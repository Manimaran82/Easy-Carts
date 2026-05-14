import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const NavBar = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    setIsAuth(auth === "true");
    
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(cart.length);
    };
    
    updateCartCount();
    
    window.addEventListener("storage", updateCartCount);
    
    const interval = setInterval(updateCartCount, 100);
    
    return () => {
      window.removeEventListener("storage", updateCartCount);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    setIsAuth(false);
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const value = search.toLowerCase();

    if (value.includes("mobile")) {
      navigate("/products/mobiles");
    } else if (value.includes("electronic")) {
      navigate("/products/electronics");
    } else if (value.includes("fashion")) {
      navigate("/products/fashion");
    } else if (value.includes("book")) {
      navigate("/products/books");
    } else if (value.includes("grocery")) {
      navigate("/products/grocery");
    } else if (value.includes("appliance")) {
      navigate("/products/appliances");
    } else {
      alert("Product not found");
    }

    setSearch("");
  };

  return (
    <div className="shadow-lg sticky top-0 z-50 bg-white">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-8">
          
          <h1
            className="text-2xl font-bold cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={() => navigate("/")}
          >
            EasyCart 🛍️
          </h1>

          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-xl"
          >
            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-2.5 rounded-full text-gray-800 outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-200 shadow-sm"
            />
          </form>

          <div className="flex items-center gap-6">
            {!isAuth ? (
              <button
                onClick={() => navigate("/login")}
                className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 hover:shadow-md transition-all duration-200"
              >
                Login
              </button>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600 hover:shadow-md transition-all duration-200"
              >
                Logout
              </button>
            )}

            <div
              className="cursor-pointer font-medium flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200 relative"
              onClick={() => navigate("/cart")}
            >
              <span className="text-xl">🛒</span>
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <div className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
                  {cartCount > 9 ? "9+" : cartCount}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="flex justify-around items-center py-3 text-sm font-medium">

            <NavLink
              to="/products/grocery"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              🛒 Grocery
            </NavLink>

            <NavLink
              to="/products/electronics"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              📱 Electronics
            </NavLink>

            <NavLink
              to="/products/fashion"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              👕 Fashion
            </NavLink>

            <NavLink
              to="/products/mobiles"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              📱 Mobiles
            </NavLink>

            <NavLink
              to="/products/appliances"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              🔌 Appliances
            </NavLink>

            <NavLink
              to="/products/books"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              📚 Books
            </NavLink>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;