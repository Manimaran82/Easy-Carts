import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState(""); // notification state

  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);

    // get notification from form page
    const orderMsg = localStorage.getItem("orderMessage");

    if (orderMsg) {
      setMessage(orderMsg);

      setTimeout(() => {
        setMessage("");
        localStorage.removeItem("orderMessage");
      }, 3000);
    }
  }, []);

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);

    setCart(updated);

    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const clearCart = () => {
    setCart([]);

    localStorage.removeItem("cart");
  };

  const buyNow = (item) => {
    localStorage.setItem("buyProduct", JSON.stringify(item));

    navigate("/form");
  };

  const proceedToCheckout = () => {
    localStorage.setItem("checkoutItems", JSON.stringify(cart));

    navigate("/form");
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const inrTotal = Math.round(total * 83);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* Notification Message */}
        {message && (
          <div className="mb-5 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg text-center font-semibold">
            {message}
          </div>
        )}

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              My Cart
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              {cart.length} {cart.length === 1 ? "item" : "items"}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate(-1)}
              className="bg-white text-gray-700 px-5 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              ← Back
            </button>

            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="bg-red-500 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:bg-red-600"
              >
                🗑️ Clear Cart
              </button>
            )}
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">🛒</div>

            <p className="text-gray-500 text-lg mb-4">
              Your cart is empty
            </p>

            <button
              onClick={() => navigate("/")}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-2 rounded-lg font-medium"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="relative h-48 bg-gray-50 flex justify-center items-center p-4">
                    <img
                      src={item.image || item.thumbnail}
                      alt={item.title}
                      className="h-full object-contain"
                    />
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
                      {item.title}
                    </h2>

                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-xs text-gray-500">₹</span>

                      <p className="text-xl font-bold text-green-600">
                        {Math.round(item.price * 83).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex gap-2 mt-auto">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-1/2 bg-red-500 text-white py-2 rounded-xl hover:bg-red-600"
                      >
                        Remove
                      </button>

                      <button
                        onClick={() => buyNow(item)}
                        className="w-1/2 bg-green-500 text-white py-2 rounded-xl hover:bg-green-600"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 sticky bottom-4">
              <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4">

                <div className="flex items-baseline gap-2">
                  <span className="text-gray-600 text-lg">
                    Total Amount:
                  </span>

                  <span className="text-3xl font-bold text-green-600">
                    ₹{inrTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(-1)}
                    className="px-6 py-2 border-2 border-blue-500 text-blue-600 rounded-xl font-medium hover:bg-blue-50"
                  >
                    Add More Items
                  </button>

                  <button
                    onClick={proceedToCheckout}
                    className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-medium hover:shadow-lg"
                  >
                    Proceed to Checkout →
                  </button>
                </div>

              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;