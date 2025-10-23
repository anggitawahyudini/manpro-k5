import React, { useState } from "react";
import { auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("0-1");
  const [chatOpen, setChatOpen] = useState(false);

  // Data pertumbuhan anak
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

  // Tips & trik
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

  // Berita / update
  const newsData = [
    { title: "Vaksinasi Anak 0-5 Tahun", date: "23 Oktober 2025" },
    { title: "Tips Nutrisi Seimbang", date: "20 Oktober 2025" },
    { title: "Aktivitas Edukatif di Rumah", date: "18 Oktober 2025" },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout gagal:", error);
    }
  };

  return (
    <div className="dashboard">
      {/* Header / Tabs */}
      <header className="header">
        {["0-1", "1-3", "4-5"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            Usia {tab} Tahun
          </button>
        ))}
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      {/* Banner */}
      <div className="banner">
        <h2>Selamat Datang di Dashboard!</h2>
        <p>Temukan informasi pertumbuhan & tips tumbuh kembang anak sesuai usia.</p>
      </div>

      {/* Konten */}
      <div className="tab-content">
        {/* Grafik Pertumbuhan */}
        <h3>Grafik Pertumbuhan Anak ({activeTab} tahun)</h3>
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

        {/* Berita / Update */}
        <h3>Berita Terbaru</h3>
        <ul>
          {newsData.map((news, i) => (
            <li key={i}>
              <strong>{news.title}</strong> - {news.date}
            </li>
          ))}
        </ul>
      </div>

      {/* Chatbox */}
      <div className={`chatbox ${chatOpen ? "open" : ""}`}>
        <button className="chat-toggle" onClick={() => setChatOpen(!chatOpen)}>
          {chatOpen ? "Tutup Chat" : "Chat"}
        </button>
        {chatOpen && (
          <div className="chat-content">
            <p>Halo! Ada yang bisa kami bantu?</p>
            <input type="text" placeholder="Ketik pesan..." />
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
