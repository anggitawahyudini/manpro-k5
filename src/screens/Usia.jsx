// src/screens/Usia.jsx
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const milestoneData = {
  "0-1": [
    { name: "Bulan 1", tinggi: 50, berat: 3.5 },
    { name: "Bulan 3", tinggi: 58, berat: 5 },
    { name: "Bulan 6", tinggi: 65, berat: 7 },
  ],
  "1-3": [
    { name: "1 Tahun", tinggi: 75, berat: 10 },
    { name: "2 Tahun", tinggi: 85, berat: 12 },
    { name: "3 Tahun", tinggi: 95, berat: 14 },
  ],
  "4-5": [
    { name: "4 Tahun", tinggi: 102, berat: 16 },
    { name: "5 Tahun", tinggi: 110, berat: 18 },
  ],
};

const tipsData = {
  "0-1": [
    "ASI eksklusif hingga 6 bulan.",
    "Stimulasi motorik sederhana.",
    "Rutin imunisasi sesuai jadwal.",
  ],
  "1-3": [
    "Perkenalkan makanan pendamping ASI.",
    "Ajarkan bahasa sederhana.",
    "Aktivitas fisik ringan tiap hari.",
  ],
  "4-5": [
    "Kembangkan keterampilan sosial.",
    "Perkenalkan angka & huruf.",
    "Jaga pola makan seimbang.",
  ],
};

function Usia({ activeTab }) {
  return (
    <div>
      {/* Informasi Pertumbuhan Anak */}
      <h3>Informasi Pertumbuhan Anak ({activeTab} tahun)</h3>
      <LineChart
        width={500}
        height={250}
        data={milestoneData[activeTab]}
        margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
      >
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="tinggi"
          stroke="#8884d8"
          name="Tinggi (cm)"
        />
        <Line
          type="monotone"
          dataKey="berat"
          stroke="#82ca9d"
          name="Berat (kg)"
        />
      </LineChart>

      {/* Tips & Trik */}
      <h3>Tips & Trik Usia {activeTab} Tahun</h3>
      <ul>
        {tipsData[activeTab].map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}

export default Usia;
