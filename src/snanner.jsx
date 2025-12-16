// src/BarcodeScanner.jsx
import React, { useState } from "react";
import { useZxing } from "react-zxing";
import {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType,
} from "@zxing/library";
import { useNavigate } from "react-router-dom";

const BarcodeScanner = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState("Belum ada hasil scan");

  const { ref } = useZxing({
    onDecodeResult: (result) => {
      const data = result.getText();
      if (data) {
        navigate(`/data/${data}`);
      }
    },
    // Tambahkan hints untuk meningkatkan sensitivitas
    hints: new Map([
      [DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.QR_CODE]], // Fokus hanya ke QR Code
    ]),
    constraints: {
      video: {
        facingMode: "environment",
        // Minta resolusi lebih tinggi agar detail terlihat jelas
        width: { min: 640, ideal: 1280 },
        height: { min: 480, ideal: 720 },
      },
    },
  });

  return (
    <div style={styles.container}>
      <h2>Barcode Scanner</h2>

      <div style={styles.videoWrapper}>
        {/* Elemen video ini akan menampilkan feed kamera */}
        <video ref={ref} style={styles.video} />
      </div>
    </div>
  );
};

// Styling sederhana (CSS-in-JS untuk kemudahan copy-paste)
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  videoWrapper: {
    border: "4px solid #333",
    borderRadius: "10px",
    overflow: "hidden",
    width: "100%",
    maxWidth: "400px",
    marginBottom: "20px",
  },
  video: {
    width: "100%",
    display: "block",
  },
  resultBox: {
    backgroundColor: "#f4f4f4",
    padding: "15px",
    borderRadius: "8px",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  resultText: {
    fontSize: "1.2rem",
    color: "#007bff",
    fontWeight: "bold",
    wordBreak: "break-all",
  },
};

export default BarcodeScanner;
