import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Appliances = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // AUTH CHECK
  useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (!auth) {
      navigate("/login");
    }
  }, [navigate]);

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("https://dummyjson.com/products?limit=100");

      if (!res.ok) {
        throw new Error("Failed to fetch");
      }

      const data = await res.json();

      const appliances = data.products.filter(
        (item) =>
          item.category === "furniture" ||
          item.category === "home-decoration"
      );

      setProducts(appliances);
    } catch (err) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ADD TO CART
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      alert("Already Added To Cart");
      return;
    }

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added To Cart");
  };

  // BUY NOW
  const buyNow = (product) => {
    localStorage.setItem(
      "buyNowProduct",
      JSON.stringify(product)
    );

    navigate("/form");
  };

  // PRICE CONVERT
  const convertToRupee = (price) => {
    return Math.round(price * 83);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center text-blue-600 py-6">
        Appliances
      </h1>

      {/* LOADING */}
      {loading && (
        <p className="text-center text-gray-500">
          Loading...
        </p>
      )}

      {/* ERROR */}
      {error && (
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>

          <button
            onClick={fetchProducts}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Try Again
          </button>
        </div>
      )}

      {/* PRODUCTS */}
      {!loading && !error && (
        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-4 flex flex-col hover:scale-105 duration-300"
            >

              {/* IMAGE */}
              <div className="h-44 flex justify-center items-center">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full object-contain"
                />
              </div>

              {/* TITLE */}
              <h2 className="mt-4 font-semibold text-lg line-clamp-2">
                {item.title}
              </h2>

              {/* CATEGORY */}
              <p className="text-sm text-gray-500 capitalize">
                {item.category}
              </p>

              {/* PRICE */}
              <p className="text-2xl font-bold text-green-600 mt-2">
                ₹{convertToRupee(item.price)}
              </p>

              {/* BUTTONS */}
              <div className="flex gap-2 mt-4">

                {/* ADD TO CART */}
                <button
                  onClick={() => addToCart(item)}
                  className="w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
                >
                  Add To Cart
                </button>

                {/* BUY NOW */}
                <button
                  onClick={() => buyNow(item)}
                  className="w-1/2 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg"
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

export default Appliances;