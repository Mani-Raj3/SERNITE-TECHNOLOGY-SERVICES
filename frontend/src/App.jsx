import React from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import ComingSoon from "./pages/public/ComingSoon";

function App() {
  return (
    <Routes>

      {/* Public Website Layout */}
      <Route element={<MainLayout />}>

        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* About Us */}
        <Route path="/about" element={<About />} />

        {/* Services Overview */}
        <Route path="/services" element={<Services />} />

        {/* Temporary routes for pages we haven't built yet */}
        <Route path="*" element={<ComingSoon />} />

      </Route>

    </Routes>
  );
}

export default App;
