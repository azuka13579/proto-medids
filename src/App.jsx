// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BarcodeScanner from "./snanner.jsx";
import DataDetail from "./DataDetail"; // Kita buat ini nanti
import Home from "./Home.jsx";
import Riwayat from "./riwayat.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Utama: Scanner */}
        <Route path="/" element={<Home />} />
        <Route path="/riwayat" element={<Riwayat />} />
        {/* <Route path="/home" element={<BarcodeScanner />} /> */}

        {/* Halaman Tujuan: Menangkap ID yang discan */}
        {/* :id adalah parameter dinamis */}
        <Route path="/data/:id" element={<DataDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
