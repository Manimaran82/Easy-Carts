import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (auth !== "true") {
      navigate("/login");
    }
  }, [navigate]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        "https://openlibrary.org/search.json?q=programming"
      );

      if (!res.ok) {
        throw new Error("Failed");
      }

      const data = await res.json();

      const updatedBooks = (data.docs || []).slice(0, 20).map((book, index) => ({
        id: index,
        title: book.title,
        author: book.author_name?.[0] || "Unknown Author",
        image: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : "https://via.placeholder.com/150",
        rating: (Math.random() * 1 + 4).toFixed(1),
        price: Math.floor(Math.random() * 500 + 200),
      }));

      setBooks(updatedBooks);
    } catch {
      setError("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addToCart = (book) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find((item) => item.id === book.id);

    if (exist) {
      alert("Already in cart");
      return;
    }

    cart.push(book);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart");
  };

  const buyNow = (book) => {
    localStorage.setItem("buyProduct", JSON.stringify(book));

    navigate("/form");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center text-blue-600 pt-6">
        Books Collection
      </h1>

      {loading && (
        <p className="text-center mt-10 text-gray-500">
          Loading books...
        </p>
      )}

      {error && (
        <div className="text-center mt-10">
          <p className="text-red-500 mb-4">{error}</p>

          <button
            onClick={fetchBooks}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col"
            >
              <div className="h-44 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full object-contain"
                />
              </div>

              <h3 className="mt-3 text-sm font-semibold line-clamp-2">
                {item.title}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                {item.author}
              </p>

              <p className="text-yellow-500 text-sm mt-1">
                ⭐ {item.rating}
              </p>

              <p className="text-lg font-bold text-green-600 mt-2">
                ₹ {item.price}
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

export default Books;