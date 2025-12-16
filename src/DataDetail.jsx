import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { healthData, historyData } from "./data"; // Import data dummy tadi

const DataDetail = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [riwayat, setRiwayat] = useState([]);

  useEffect(() => {
    // Cari data di array berdasarkan ID
    const foundData = healthData.find((item) => item.id === id);
    const foundRiwayat = historyData.filter((item) => item.patientId === id);

    setTimeout(() => {
      setPatient(foundData);
      setRiwayat(foundRiwayat);
      setLoading(false);
    }, 500);
  }, [id]);

  // --- Tampilan Loading ---
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
        <span className="ml-3 text-gray-500 font-medium">
          Mengambil data maba...
        </span>
      </div>
    );
  }

  // --- Tampilan Jika Data Tidak Ditemukan (404) ---
  if (!patient) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Data Tidak Ditemukan
          </h2>
          <p className="text-gray-500 mb-6">
            ID <strong>{id}</strong> tidak terdaftar dalam database sistem.
          </p>
          <Link
            to="/"
            className="inline-block bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition"
          >
            Scan Ulang
          </Link>
        </div>
      </div>
    );
  }

  // --- Tampilan Data Pasien (Sukses) ---
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      {/* Header Navigasi */}
      <div className="max-w-3xl mx-auto mb-6">
        <Link
          to="/"
          className="text-teal-600 hover:text-teal-800 flex items-center gap-2 font-medium mb-4"
        >
          kembali
        </Link>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          {/* Bagian Atas: Identitas Utama */}
          <div className="bg-teal-600 p-6 md:p-8 text-white relative overflow-hidden">
            {/* Hiasan background bulat */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full"></div>

            <div className="relative z-10 flex flex-col justify-between items-start md:items-right md:w-1/2 gap-4">
              <div>
                <h1 className="text-3xl font-bold">{patient.nama}</h1>
                <p className="opacity-90 font-mono text-sm tracking-wide mt-1">
                  ID: {patient.id}
                </p>
              </div>
              <span
                className={`px-4 py-2 w-full text-center rounded-full text-sm font-bold shadow-sm 
                ${
                  patient.status === "Tidak Pita"
                    ? "bg-green-400 text-green-900"
                    : patient.status === "Pita Merah"
                    ? "bg-red-400 text-red-900"
                    : "bg-yellow-400 text-yellow-900"
                }`}
              >
                {patient.status}
              </span>
            </div>
          </div>

          {/* Grid Statistik Kesehatan */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-b border-gray-100 bg-teal-50/30">
            <InfoCard label="Gol. Darah" value={patient.golDarah} icon="" />
            <InfoCard label="Umur" value={`${patient.umur} Thn`} icon="" />
            <InfoCard label="Tinggi" value={`${patient.tinggi} cm`} icon="" />
            <InfoCard label="Berat" value={`${patient.berat} kg`} icon="" />
          </div>

          {/* Detail Lengkap */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Baris Informasi */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1 font-semibold uppercase tracking-wider">
                  Tekanan Darah
                </p>
                <p className="text-xl font-medium text-gray-800">
                  {patient.tensi} mmHg
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1 font-semibold uppercase tracking-wider">
                  Waktu Masuk
                </p>
                <p className="text-xl font-medium text-gray-800">
                  {patient.masuk}
                </p>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Catatan Medis */}
            <div>
              <p className="text-sm text-gray-500 mb-2 font-semibold uppercase tracking-wider">
                Catatan Medis / Keluhan
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                <p className="text-gray-700 italic leading-relaxed">
                  "{patient.catatan}"
                </p>
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              Riwayat Penanganan
            </h2>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {riwayat.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-100 text-gray-700 uppercase font-bold text-xs">
                      <tr>
                        <th className="px-6 py-3">Waktu Masuk</th>
                        <th className="px-6 py-3">Keluhan</th>
                        <th className="px-6 py-3">Penanganan</th>
                        <th className="px-6 py-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {riwayat.map((history) => (
                        <tr key={history.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium">
                            {history.waktuMasuk}
                          </td>
                          <td className="px-6 py-4 text-gray-800 font-semibold">
                            {history.keluhan}
                          </td>
                          <td className="px-6 py-4 italic text-gray-500">
                            {history.penanganan}
                          </td>
                          <td className="px-6 py-4 text-center truncate">
                            {history.sudahDitangani ? (
                              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200">
                                Selesai
                              </span>
                            ) : (
                              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold border border-red-200 animate-pulse">
                                Belum Ditangani
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center text-gray-400">
                  Belum ada data riwayat kunjungan untuk pasien ini.
                </div>
              )}
            </div>

            {/* Tombol Aksi (Mockup) */}
            <div className="pt-4 flex gap-3">
              <button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold shadow-md transition">
                Update Data
              </button>
              <button className="flex-1 bg-white border-2 border-gray-200 hover:border-gray-400 text-gray-700 py-3 rounded-lg font-semibold transition">
                Lihat Riwayat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Komponen Kecil untuk Card Info
const InfoCard = ({ label, value, icon }) => (
  <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm text-center">
    <div className="text-2xl mb-1">{icon}</div>
    <div className="text-xs text-gray-500 uppercase font-bold">{label}</div>
    <div className="text-lg font-bold text-gray-800">{value}</div>
  </div>
);

export default DataDetail;
