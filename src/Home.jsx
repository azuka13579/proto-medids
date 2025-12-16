import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useZxing } from "react-zxing";
import { healthData } from "./data";

const dummyData = [
  {
    id: 1,
    nim: "M0401241079",
    nama: "Budi Santoso",
    keluhan: "Demam Tinggi",
    masuk: "16 Des 2025",
  },
  {
    id: 2,
    nim: "G64190022",
    nama: "Siti Aminah",
    keluhan: "Pusing & Mual",
    masuk: "15 Des 2025",
  },
  {
    id: 3,
    nim: "H14180055",
    nama: "Ahmad Zaki",
    keluhan: "Cedera Kaki",
    masuk: "16 Des 2025",
  },
];

const Home = () => {
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const navigate = useNavigate();
  const data = healthData;

  const ScannerModal = () => {
    const { ref } = useZxing({
      onDecodeResult: (result) => {
        const code = result.getText();

        setIsScannerOpen(false);

        navigate(`/data/${code}`);
      },
      constraints: { video: { facingMode: "environment" } }, // Pakai kamera belakang
    });

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-75 backdrop-blur-sm p-4">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl w-full max-w-md relative animate-fade-in-up">
          {/* Header Modal */}
          <div className="bg-gray-100 px-4 py-3 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-700">Scan QR Mahasiswa</h3>
            <button
              onClick={() => setIsScannerOpen(false)}
              className="text-gray-500 hover:text-red-500 font-bold text-xl"
            >
              &times;
            </button>
          </div>

          {/* Area Kamera */}
          <div className="relative bg-black h-80 flex items-center justify-center">
            <video ref={ref} className="h-full w-full object-cover" />

            {/* Overlay Garis Kotak Scan (Visual Guide) */}
            <div className="absolute border-2 border-teal-400 w-48 h-48 rounded-lg shadow-[0_0_0_999px_rgba(0,0,0,0.5)]"></div>
            <p className="absolute bottom-4 text-white text-sm bg-black bg-opacity-50 px-3 py-1 rounded-full">
              Arahkan QR Code ke dalam kotak
            </p>
          </div>

          {/* Footer Modal */}
          <div className="p-4 bg-white text-center">
            <button
              onClick={() => setIsScannerOpen(false)}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition"
            >
              Batal
            </button>
          </div>
        </div>
      </div>
    );
  };

  // --- Tampilan Utama ---
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      {/* Header Halaman */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Data Seluruh Mahasiswa
          </h1>
          <p className="text-gray-500">
            Rekapitulasi mahasiswa yang masuk ruang kesehatan
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <button
            onClick={() => navigate("/riwayat")}
            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            Data Riwayat
          </button>

          <button
            onClick={() => setIsScannerOpen(true)}
            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z"
              />
            </svg>
            Scan Peserta Baru
          </button>
        </div>
      </div>

      {/* Tabel Data */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-100 text-gray-700 uppercase font-semibold text-xs tracking-wider border-b">
              <tr>
                <th className="px-6 py-4">No</th>
                <th className="px-6 py-4">NIM</th>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Umur</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {healthData.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium">{index + 1}</td>
                  <td className="px-6 py-4 font-mono text-teal-600 font-bold cursor-default transition duration-300 hover:brightness-125">
                    <span onClick={() => navigate(`/data/${item.id}`)}>
                      {item.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">{item.nama}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`px-4 py-2 w-full text-center rounded-full text-sm font-bold shadow-sm truncate 
                ${
                  item.status === "Tidak Pita"
                    ? "bg-green-400 text-green-900"
                    : item.status === "Pita Merah"
                    ? "bg-red-400 text-red-900"
                    : "bg-yellow-400 text-yellow-900"
                }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center ">{item.umur}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* State Kosong (Jika data tidak ada) */}
        {dummyData.length === 0 && (
          <div className="p-8 text-center text-gray-400">
            Belum ada data peserta sakit.
          </div>
        )}
      </div>

      {isScannerOpen && <ScannerModal />}
    </div>
  );
};

export default Home;
