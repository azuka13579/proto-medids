import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useZxing } from "react-zxing";
import { healthData, historyData } from "./data";

const Riwayat = () => {
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const navigate = useNavigate();
  const data = historyData;

  // --- Tampilan Utama ---
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      {/* Header Halaman */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Data Seluruh Riwayat
          </h1>
          <p className="text-gray-500">
            Rekapitulasi mahasiswa yang masuk posko medis
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          Data Mahasiswa
        </button>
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
                <th className="px-6 py-4 text-center">Keluhan</th>
                <th className="px-6 py-4 text-center">Penganganan</th>
                <th className="px-6 py-4">Waktu Masuk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.map((item, index) => {
                const mahasiswa = healthData.find(
                  (h) => h.id === item.patientId
                );
                // const namaMahasiswa = mhs ? mhs.nama : "Tidak Dikenal";

                return (
                  <tr key={item.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium truncate">
                      {item.id}
                    </td>
                    <td className="px-6 py-4 font-mono text-teal-600 font-bold cursor-default transition duration-300 hover:brightness-125">
                      <span onClick={() => navigate(`/data/${mahasiswa.id}`)}>
                        {mahasiswa.id}
                      </span>
                    </td>
                    <td className="px-6 py-4">{mahasiswa.nama}</td>

                    <td className="px-6 py-4 {{  }} ">{item.keluhan}</td>
                    <td className="px-6 py-4 {{  }} ">{item.penanganan}</td>
                    <td className="px-6 py-4 {{  }} ">{item.waktuMasuk}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* State Kosong (Jika data tidak ada) */}
        {historyData.length === 0 && (
          <div className="p-8 text-center text-gray-400">
            Belum ada data peserta sakit.
          </div>
        )}
      </div>
    </div>
  );
};

export default Riwayat;
