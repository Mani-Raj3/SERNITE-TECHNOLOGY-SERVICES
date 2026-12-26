
import React from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/public/Home";
import ComingSoon from "./pages/public/ComingSoon";

function App() {
  return (
    <Routes>

      {/* Public Website Layout */}
      <Route element={<MainLayout />}>

        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Temporary routes for pages we haven't built yet */}
        <Route path="*" element={<ComingSoon />} />

      </Route>

    </Routes>
  );
}

export default App;
// phase 22 done 