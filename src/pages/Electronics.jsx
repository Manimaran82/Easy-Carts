import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Electronics = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (!auth) {
      navigate("/login");
    } else {
      fetchProducts();
    }
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const controller = new AbortController();

      const timeout = setTimeout(() => controller.abort(), 8000);

      const res = await fetch(
        "https://dummyjson.com/products?limit=100",
        { signal: controller.signal }
      );

      clearTimeout(timeout);

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();

      const electronics = data.products.filter(
        (item) =>
          item.category === "smartphones" ||
          item.category === "laptops"
      );

      setProducts(electronics);
    } catch (err) {
      if (err.name === "AbortError") {
        setError("Request timeout. Try again.");
      } else {
        setError("Failed to fetch products.");
      }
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
    localStorage.setItem(
      "buyProduct",
      JSON.stringify(product)
    );

    navigate("/form");
  };

  const formatINR = (usd) => {
    const inr = usd * 83;

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(inr);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center text-blue-600 mt-6">
        Electronics Products
      </h1>

      {loading && (
        <p className="text-center mt-10 text-gray-500 text-lg">
          Loading products...
        </p>
      )}

      {error && (
        <div className="text-center mt-10">
          <p className="text-red-500 mb-4 text-lg">
            {error}
          </p>

          <button
            onClick={fetchProducts}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col"
            >
              <div className="h-44 flex items-center justify-center">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full object-contain"
                />
              </div>

              <h3 className="mt-3 text-sm font-semibold text-gray-800 line-clamp-2">
                {item.title}
              </h3>

              <p className="text-xs text-gray-500 mt-1 capitalize">
                {item.category}
              </p>

              <p className="text-yellow-500 text-sm mt-1">
                ⭐ {item.rating}
              </p>

              <p className="text-lg font-bold text-green-600 mt-2">
                {formatINR(item.price)}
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
                  className="w-1/2 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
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

export default Electronics;