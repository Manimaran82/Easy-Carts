import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Fashion = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (!auth) {
      navigate("/login");
    }
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("https://dummyjson.com/products?limit=100");

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();

      const fashionItems = data.products.filter(
        (item) =>
          item.category === "mens-shirts" ||
          item.category === "mens-shoes" ||
          item.category === "womens-dresses" ||
          item.category === "womens-shoes" ||
          item.category === "womens-bags" ||
          item.category === "womens-jewellery"
      );

      setProducts(fashionItems);
    } catch {
      setError("Error loading products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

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

  const convertToINR = (usd) => {
    return (usd * 83).toFixed(0);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center text-pink-600 pt-6">
        Fashion Products
      </h1>

      {loading && (
        <p className="text-center mt-10 text-gray-500">
          Loading products...
        </p>
      )}

      {error && (
        <div className="text-center mt-10">
          <p className="text-red-500 mb-4">{error}</p>

          <button
            onClick={fetchProducts}
            className="bg-pink-500 text-white px-4 py-2 rounded"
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

              <h3 className="mt-3 text-sm font-semibold line-clamp-2">
                {item.title}
              </h3>

              <p className="text-xs text-gray-500 mt-1 capitalize">
                {item.category}
              </p>

              <p className="text-yellow-500 text-sm mt-1">
                ⭐ {item.rating}
              </p>

              <p className="text-lg font-bold text-green-600 mt-2">
                ₹ {convertToINR(item.price)}
              </p>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => addToCart(item)}
                  className="w-1/2 bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600"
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

export default Fashion;