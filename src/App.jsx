import React from "react";
import NavBar from "./component/NavBar";
import { Route, Routes, useLocation } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Electronics from "./pages/Electronics";
import Fashion from "./pages/Fashion";
import Mobiles from "./pages/Mobiles";
import Appliances from "./pages/Appliances";
import Books from "./pages/Books";
import Grocery from "./pages/Grocery";
import Form from "./pages/Form";

const App = () => {
  const location = useLocation();

  // Hide navbar in these pages
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/form";

  return (
    <>
      {/* Navbar */}
      {!hideNavbar && <NavBar />}

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />

        <Route path="/products/grocery" element={<Grocery />} />
        <Route path="/products/electronics" element={<Electronics />} />
        <Route path="/products/fashion" element={<Fashion />} />
        <Route path="/products/mobiles" element={<Mobiles />} />
        <Route path="/products/appliances" element={<Appliances />} />
        <Route path="/products/books" element={<Books />} />

        <Route path="/form" element={<Form />} />
      </Routes>
    </>
  );
};

export default App;