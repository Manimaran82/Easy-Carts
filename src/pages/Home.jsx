import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DashBoard = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const banners = [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    "https://images.unsplash.com/photo-1472851294608-062f824d29cc",
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (!auth) navigate("/login");
  }, [navigate]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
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
    return (usd * 83).toLocaleString("en-IN");
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">

      <div className="relative w-full h-80 md:h-[500px] overflow-hidden group">
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === current
                ? "opacity-100 translate-x-0"
                : index < current
                ? "opacity-0 -translate-x-full"
                : "opacity-0 translate-x-full"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent z-10" />

            <img
              src={banner}
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 text-center z-20 text-white">
              <h2 className="text-4xl md:text-6xl font-bold drop-shadow-lg tracking-wide">
                Big Sale!
              </h2>

              <p className="text-lg md:text-xl mt-2 drop-shadow">
                Up to 70% off on selected items
              </p>
            </div>
          </div>
        ))}

        <button
          onClick={() =>
            setCurrent(
              (prev) => (prev - 1 + banners.length) % banners.length
            )
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full p-2"
        >
          ◀
        </button>

        <button
          onClick={() =>
            setCurrent((prev) => (prev + 1) % banners.length)
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full p-2"
        >
          ▶
        </button>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-10 h-3 bg-white"
                  : "w-3 h-3 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Featured Products
          </h2>

          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
          {products.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-2"
            >
              <div className="relative h-52 bg-gray-50 flex items-center justify-center p-4 overflow-hidden">

                <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md z-10">
                  Bestseller
                </div>

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-4 flex flex-col flex-grow">
                <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                  {item.category}
                </span>

                <h3 className="mt-2 text-sm font-semibold text-gray-800 line-clamp-2 min-h-[40px]">
                  {item.title}
                </h3>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-amber-400">
                    {"★".repeat(Math.floor(item.rating?.rate || 4))}
                    {"☆".repeat(
                      5 - Math.floor(item.rating?.rate || 4)
                    )}
                  </div>

                  <span className="text-xs text-gray-500">
                    ({item.rating?.count || 0})
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <p className="text-xl font-bold text-gray-900">
                    ₹ {convertToINR(item.price)}
                  </p>

                  <p className="text-sm text-gray-400 line-through">
                    ₹ {convertToINR(item.price * 1.3)}
                  </p>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => addToCart(item)}
                    className="w-1/2 bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600"
                  >
                    Add To Cart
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
      </div>

      <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white mt-14 py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold">
              EasyCart
            </h2>

            <p className="text-gray-300 text-sm">
              Your one stop shopping destination.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-4">
              Quick Links
            </h2>

            <div className="space-y-2 text-gray-300">
              <p>Home</p>
              <p>Products</p>
              <p>Cart</p>
              <p>Offers</p>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-4">
              Contact
            </h2>

            <div className="space-y-2 text-gray-300">
              <p>📧 support@easycart.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Shopping Street</p>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          <p>© 2026 EasyCart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default DashBoard;