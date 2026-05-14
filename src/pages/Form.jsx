import React, { useState } from "react";

const Form = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Stop typing after 10 digits
    if (name === "mobile" && value.length > 10) {
      return;
    }

    setData({
      ...data,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Order Placed Successfully!");

    setData({
      name: "",
      email: "",
      mobile: "",
      address: "",
    });
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1505740420928-5e560c06d30e')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="relative bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-[400px] border border-white/30"
      >
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Order Form
        </h1>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          value={data.name}
          onChange={handleChange}
          className="w-full p-3 rounded-xl mb-4 bg-white/80 outline-none"
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter Your Email"
          value={data.email}
          onChange={handleChange}
          className="w-full p-3 rounded-xl mb-4 bg-white/80 outline-none"
          required
        />

        {/* Mobile */}
        <input
          type="number"
          name="mobile"
          placeholder="Enter Mobile Number"
          value={data.mobile}
          onChange={handleChange}
          className="w-full p-3 rounded-xl mb-4 bg-white/80 outline-none"
          required
        />

        {/* Address */}
        <textarea
          name="address"
          placeholder="Enter Your Address"
          value={data.address}
          onChange={handleChange}
          rows="4"
          className="w-full p-3 rounded-xl mb-6 bg-white/80 outline-none"
          required
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl text-lg font-semibold hover:scale-105 transition duration-300"
        >
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Form;