import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Grocery = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (!auth) {
      navigate("/login");
      return;
    }

    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        "https://dummyjson.com/products/category/groceries"
      );

      if (!res.ok) throw new Error();

      const data = await res.json();

      setProducts(data.products);
    } catch {
      setError("Failed to load groceries");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      alert("Already in cart");
      return;
    }

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart");
  };

  const buyNow = (product) => {
    localStorage.setItem("buyProduct", JSON.stringify(product));

    navigate("/form");
  };

  const convertToINR = (price) => Math.round(price * 83);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6">
      <h1 className="text-4xl font-extrabold text-center text-green-800 mb-8">
        🛒 Grocery Products
      </h1>

      {loading && (
        <div className="text-center text-gray-600">
          Loading groceries...
        </div>
      )}

      {error && (
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>

          <button
            onClick={fetchProducts}
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            🔄 Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col"
            >
              <div className="h-40 flex items-center justify-center bg-gray-50 rounded-xl">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full object-contain"
                />
              </div>

              <h3 className="mt-3 font-semibold text-gray-800 line-clamp-2">
                {item.title}
              </h3>

              <p className="text-xs text-gray-400 mt-1 uppercase">
                {item.category}
              </p>

              <p className="text-yellow-500 text-sm mt-1">
                ⭐ {item.rating}
              </p>

              <p className="text-xl font-bold text-green-600 mt-2">
                ₹{convertToINR(item.price)}
              </p>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => addToCart(item)}
                  className="w-1/2 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                >
                 Add To Cart
                </button>

                <button
                  onClick={() => buyNow(item)}
                  className="w-1/2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Grocery;