// src/mockDatabase.js

export const healthData = [
  {
    id: "M0401241079",
    nama: "Azka Raditya Hafidz",
    umur: 19,
    golDarah: "O",
    tinggi: 175, // cm
    berat: 68, // kg
    tensi: "120/80",
    status: "Pita Merah",
    catatan:
      "Pasien mengeluh demam tinggi sejak 2 hari lalu. Alergi obat Penicillin.",
  },
  {
    id: "M0401241078", // Sesuai barcode kamu
    nama: "Azka Raditya 2222",
    umur: 19,
    golDarah: "O",
    tinggi: 175, // cm
    berat: 68, // kg
    tensi: "120/80",
    status: "Pita Kuning",
    catatan:
      "Pasien mengeluh demam tinggi sejak 2 hari lalu. Alergi obat Penicillin.",
  },
  {
    id: "G64190022",
    nama: "Siti Aminah",
    umur: 20,
    golDarah: "A-",
    tinggi: 160,
    berat: 55,
    tensi: "110/70",
    status: "Tidak Pita",
    catatan: "Cedera ringan pada pergelangan kaki saat olahraga.",
  },
  {
    id: "H14180055",
    nama: "Ahmad Zaki",
    umur: 22,
    golDarah: "B+",
    tinggi: 180,
    berat: 75,
    tensi: "130/85",
    status: "Pita Merah",
    catatan: "Kontrol rutin pasca operasi usus buntu.",
  },
  // ... Generate sisa data dummy (pola sama) ...
  {
    id: "M0401241001",
    nama: "Rina Kartika",
    umur: 19,
    golDarah: "AB+",
    tinggi: 165,
    berat: 58,
    tensi: "115/75",
    status: "Pita Kuning",
    catatan: "Gejala tifus, perlu istirahat total.",
  },
  {
    id: "M0401241002",
    nama: "Dedi Mahendra",
    umur: 23,
    golDarah: "O-",
    tinggi: 172,
    berat: 70,
    tensi: "125/80",
    status: "Pita Merah",
    catatan: "Medical check-up tahunan.",
  },
  {
    id: "M0401241003",
    nama: "Eka Putri",
    umur: 20,
    golDarah: "A+",
    tinggi: 158,
    berat: 50,
    tensi: "100/60",
    status: "Tidak Pita",
    catatan: "Pingsan saat upacara, indikasi anemia.",
  },
  {
    id: "M0401241004",
    nama: "Fajar Nugraha",
    umur: 21,
    golDarah: "B-",
    tinggi: 178,
    berat: 80,
    tensi: "140/90",
    status: "Pita Merah",
    catatan: "Hipertensi ringan, resep obat penurun darah.",
  },
  {
    id: "M0401241005",
    nama: "Gita Savitri",
    umur: 19,
    golDarah: "O+",
    tinggi: 162,
    berat: 54,
    tensi: "110/70",
    status: "Tidak Pita",
    catatan: "Sudah tidak ada keluhan.",
  },
  {
    id: "M0401241006",
    nama: "Hendra Wijaya",
    umur: 22,
    golDarah: "AB-",
    tinggi: 170,
    berat: 65,
    tensi: "120/80",
    status: "Pita Kuning",
    catatan: "Suspek penyakit menular, menunggu hasil lab.",
  },
  {
    id: "M0401241007",
    nama: "Indah Permata",
    umur: 20,
    golDarah: "A+",
    tinggi: 160,
    berat: 52,
    tensi: "110/70",
    status: "Tidak Pita",
    catatan: "Demam berdarah (DBD), trombosit turun.",
  },
];

// --- TAMBAHAN BARU: DATA RIWAYAT ---
export const historyData = [
  // Riwayat untuk Azka Raditya Hafidz (M0401241079)
  {
    id: "RW-001",
    patientId: "M0401241079",
    keluhan: "Demam Tinggi (39°C)",
    waktuMasuk: "2025-12-16 08:30",
    sudahDitangani: false, // Masih dirawat
    penanganan: "Infus paracetamol, observasi jam pertama.",
  },
  {
    id: "RW-002",
    patientId: "M0401241079",
    keluhan: "Maag Akut",
    waktuMasuk: "2025-11-20 14:00",
    sudahDitangani: true,
    penanganan: "Pemberian obat lambung dan istirahat.",
  },

  // Riwayat untuk Azka Raditya 2222 (M0401241078)
  {
    id: "RW-003",
    patientId: "M0401241078",
    keluhan: "Sesak Nafas Ringan",
    waktuMasuk: "2025-12-16 09:15",
    sudahDitangani: false,
    penanganan: "Pemberian oksigen portable.",
  },

  // Riwayat untuk Siti Aminah (G64190022)
  {
    id: "RW-004",
    patientId: "G64190022",
    keluhan: "Keseleo Pergelangan Kaki",
    waktuMasuk: "2025-12-15 16:20",
    sudahDitangani: true,
    penanganan: "Kompres es dan perban elastis.",
  },

  // Riwayat untuk Ahmad Zaki (H14180055)
  {
    id: "RW-005",
    patientId: "H14180055",
    keluhan: "Nyeri Bekas Operasi",
    waktuMasuk: "2025-12-14 10:00",
    sudahDitangani: true,
    penanganan: "Cek jahitan dan ganti perban.",
  },
  {
    id: "RW-006",
    patientId: "H14180055",
    keluhan: "Kontrol Rutin",
    waktuMasuk: "2025-12-01 09:00",
    sudahDitangani: true,
    penanganan: "Pemberian vitamin.",
  },

  // Riwayat untuk Rina Kartika (M0401241001)
  {
    id: "RW-007",
    patientId: "M0401241001",
    keluhan: "Pusing Berputar (Vertigo)",
    waktuMasuk: "2025-12-16 11:00",
    sudahDitangani: false,
    penanganan: "Istirahat di ruang gelap, obat vertigo.",
  },

  // Riwayat untuk Dedi Mahendra (M0401241002)
  {
    id: "RW-008",
    patientId: "M0401241002",
    keluhan: "Check-up Mata",
    waktuMasuk: "2025-12-16 07:45",
    sudahDitangani: true,
    penanganan: "Tes visus mata.",
  },

  // Riwayat untuk Eka Putri (M0401241003)
  {
    id: "RW-009",
    patientId: "M0401241003",
    keluhan: "Pingsan",
    waktuMasuk: "2025-12-16 11:20",
    sudahDitangani: true,
    penanganan: "Pemberian teh manis hangat dan minyak kayu putih.",
  },

  // Riwayat untuk Fajar Nugraha (M0401241004)
  {
    id: "RW-010",
    patientId: "M0401241004",
    keluhan: "Tensi Tinggi (150/100)",
    waktuMasuk: "2025-12-13 16:30",
    sudahDitangani: false,
    penanganan: "Obat penurun tensi (Amlodipine).",
  },

  // Riwayat untuk Hendra Wijaya (M0401241006)
  {
    id: "RW-011",
    patientId: "M0401241006",
    keluhan: "Ruam Kulit Gatal",
    waktuMasuk: "2025-12-16 05:00",
    sudahDitangani: false,
    penanganan: "Salep hydrocortisone.",
  },

  // Riwayat untuk Indah Permata (M0401241007)
  {
    id: "RW-012",
    patientId: "M0401241007",
    keluhan: "Mimisan",
    waktuMasuk: "2025-12-15 19:00",
    sudahDitangani: true,
    penanganan: "Sumbat hidung dengan kasa steril.",
  },
];
