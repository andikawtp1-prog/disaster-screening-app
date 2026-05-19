"use client";

import React, { useState } from 'react';
// LANGKAH 3: Proses Import komponen 3D yang sudah kita buat bertetangga di folder app
import Scene3D from './Scene3D';

// Struktur Data untuk daftar korban berdasarkan dokumen skenario
const SKENARIO_KORBAN = [
  { id: 1, nama: "Korban 1 (Pria Dewasa)", lokasi: "Rumah Warga Desa Kasimpar", triage: "Kuning (Delayed / Sedang)", klinis: "Kaki tertimpa material longsor, berteriak kesakitan, fraktur dicurigai." },
  { id: 2, nama: "Korban 2 (Balita)", lokasi: "Rumah Warga Desa Kasimpar", triage: "Hitam (Deceased / Meninggal)", klinis: "Tertimpa material bangunan rumah, kondisi tidak bernyawa." },
  { id: 3, nama: "Korban 3 (Anak Laki-laki)", lokasi: "Dekat Lereng Longsor", triage: "Hijau (Minor / Ringan)", klinis: "Tubuh gemetar, luka lecet di tangan & kaki, trauma psikologis (tatap kosong)." },
  { id: 4, nama: "Korban 4 (Perempuan Muda)", lokasi: "Reruntuhan Kafe Allo Coffee", triage: "Merah (Immediate / Berat)", klinis: "Napas cepat & dangkal, bibir kebiruan (sianosis), lemas tak mampu berdiri." },
  { id: 5, nama: "Korban 5 (Pria Muda)", lokasi: "Reruntuhan Kafe Allo Coffee", triage: "Hijau (Minor / Ringan)", klinis: "Berdiri sempoyongan, luka robek/perdarahan wajah & tangan akibat pecahan kaca." },
  { id: 6, nama: "Korban 6 (Pemilik Warung)", lokasi: "Jalur Wisata Petungkriyono", triage: "Kuning (Delayed / Sedang)", klinis: "Duduk menahan sakit di reruntuhan atap, memegangi bahu dan punggung." },
  { id: 7, nama: "Korban 7 (Pria Muda)", lokasi: "Tepi Sungai Petungkriyono", triage: "Kuning (Delayed / Sedang)", klinis: "Terseret arus banjir bandang saat memancing, luka robek di kepala & kaki berdarah." },
  { id: 8, nama: "Korban 8 (Remaja Laki-laki)", lokasi: "Kawasan Dekat Sungai", triage: "Merah (Immediate / Berat)", klinis: "Tidak sadar, tidak merespons panggilan, napas sangat lemah hampir tak terdeteksi." },
  { id: 9, nama: "Korban 9 (Relawan Lokal)", lokasi: "Tepi Area Evakuasi", triage: "Kuning (Delayed / Sedang)", klinis: "Terduduk lemas, napas tersengal-sengal, wajah pucat akibat kelelahan ekstrem." },
  { id: 10, nama: "Korban 10 (Pria Dewasa)", lokasi: "Dalam Mobil Tertimbun", triage: "Merah (Immediate / Berat)", klinis: "Terjebak di dalam mobil yang tertimpa material longsor, asfiksia/kekurangan oksigen." },
];

export default function Home() {
  // State Input Form
  const [selectedSkenarioId, setSelectedSkenarioId] = useState<string>("");
  const [formData, setFormData] = useState({
    namaKorban: '',
    kondisi: 'Hijau (Minor / Ringan)',
    catatan: '',
    lokasiSpesifik: 'Desa Kasimpar'
  });

  // State List Korban yang Berhasil Di-plot ke Peta (Simulasi Log)
  const [plottedKorban, setPlottedKorban] = useState<any[]>([]);

  // Fungsi otomatis mengisi form berdasarkan template skenario korban
  const handleSkenarioSelect = (id: string) => {
    setSelectedSkenarioId(id);
    if (id === "custom") {
      setFormData({ namaKorban: '', kondisi: 'Hijau (Minor / Ringan)', catatan: '', lokasiSpesifik: 'Desa Kasimpar' });
      return;
    }
    const korban = SKENARIO_KORBAN.find(k => k.id === parseInt(id));
    if (korban) {
      setFormData({
        namaKorban: korban.nama,
        kondisi: korban.triage,
        catatan: korban.klinis,
        lokasiSpesifik: korban.lokasi
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newData = {
      ...formData,
      id: Date.now(),
      waktuInput: "19:00 WIB" // Jam longsor susulan masif dalam dokumen skenario
    };
    setPlottedKorban([newData, ...plottedKorban]);
    alert(`Berhasil melakukan plotting Triage untuk: ${formData.namaKorban}`);
    
    // Reset Form setelah submit
    setSelectedSkenarioId("");
    setFormData({ namaKorban: '', kondisi: 'Hijau (Minor / Ringan)', catatan: '', lokasiSpesifik: 'Desa Kasimpar' });
  };

  return (
    <main className="flex h-screen w-screen overflow-hidden bg-gray-100">
      
      {/* KOLOM KIRI: FORM SCREENING & INFORMASI SKENARIO */}
      <section className="w-1/3 h-full bg-white shadow-lg p-6 flex flex-col justify-between overflow-y-auto border-r border-gray-200">
        <div>
          <div className="bg-red-50 p-3 rounded-lg mb-4 border border-red-200">
            <span className="text-xs font-bold text-red-700 uppercase tracking-wider">Status Tanggap Darurat (14 Hari)</span>
            <h1 className="text-xl font-black text-gray-900 mt-1">Sistem Screening Kasus Pekalongan 2025</h1>
            <p className="text-xs text-gray-600 mt-1">Kecamatan Terdampak Utama: <strong className="text-red-600">Petungkriyono (Desa Kasimpar)</strong></p>
          </div>

          {/* PILIH TEMPLATE KORBAN DARI SKENARIO TABLE-TOP */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Pilih Kasus Skenario TTX</label>
            <select 
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border text-sm bg-yellow-50 font-medium"
              value={selectedSkenarioId}
              onChange={(e) => handleSkenarioSelect(e.target.value)}
            >
              <option value="">-- Pilih Korban Skenario --</option>
              {SKENARIO_KORBAN.map((korban) => (
                <option key={korban.id} value={korban.id}>{korban.nama} - {korban.triage.split(" ")[0]}</option>
              ))}
              <option value="custom">Input Korban Baru (Luar Skenario)</option>
            </select>
          </div>

          {/* FORM INPUT UTAMA */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-gray-100">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase">Identitas / Label Korban</label>
              <input 
                type="text" 
                placeholder="Misal: Korban 1 / Nama"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-sm"
                value={formData.namaKorban}
                onChange={(e) => setFormData({...formData, namaKorban: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase">Lokasi Kejadian (Skenario Lapangan)</label>
              <input 
                type="text" 
                placeholder="Misal: Kafe Tepi Sungai / Rumah Warga"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-sm"
                value={formData.lokasiSpesifik}
                onChange={(e) => setFormData({...formData, lokasiSpesifik: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase">Kategori Triage Korban</label>
              <select 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-sm font-semibold"
                value={formData.kondisi}
                onChange={(e) => setFormData({...formData, kondisi: e.target.value})}
              >
                <option>Hijau (Minor / Ringan)</option>
                <option>Kuning (Delayed / Sedang)</option>
                <option>Merah (Immediate / Berat)</option>
                <option>Hitam (Deceased / Meninggal)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase">Catatan Klinis & Tanda Vital</label>
              <textarea 
                rows={3}
                placeholder="Tuliskan status kesadaran, cedera, fraktur, atau hambatan pernapasan sesuai tanda klinis..."
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border text-sm"
                value={formData.catatan}
                onChange={(e) => setFormData({...formData, catatan: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-red-600 text-white py-2.5 px-4 rounded-md hover:bg-red-700 transition font-bold text-sm tracking-wide shadow"
            >
              SIMPAN & PLOT KOORDINAT TRIAGE
            </button>
          </form>
        </div>
        
        {/* FOOTER INFORMASI POS KESEHATAN SESUAI DOKUMEN SKENARIO */}
        <div className="pt-4 border-t border-gray-200 bg-gray-50 -mx-6 -mb-6 p-4">
          <h3 className="text-xs font-bold text-gray-700 uppercase mb-1">Rujukan Pos Lapangan Aktif:</h3>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• <strong>Posko Utama:</strong> Kantor Kecamatan Petungkriyono</li>
            <li>• <strong>Dapur Umum:</strong> SDN Yosorejo 2 & GKJ Kasimpar</li>
            <li>• <strong>Fasilitas Rujukan:</strong> Puskesmas Petungkriyono / RSUD Kajen</li>
          </ul>
        </div>
      </section>

      {/* KOLOM KANAN: MONITOR MONITORING PETA & LOG DATA */}
      <section className="w-2/3 h-full flex flex-col bg-gray-200">
        
        {/* PANEL ATAS: VISUALISASI LINGKUNGAN 3D INTERAKTIF */}
        <div className="flex-1 relative border-b-4 border-slate-900">
          <div className="absolute top-4 left-4 bg-slate-900/90 p-3 rounded shadow-md border border-slate-700 z-10 text-xs space-y-1 text-white pointer-events-none">
            <p className="font-bold text-yellow-400">🌐 MAKET TOPOGRAFI 3D PETUNGKRIYONO</p>
            <p>• Hulu: Zona Curam (&gt;40°) Batuan Lapuk Berisiko Gelincir</p>
            <p>• Skenario Triage: Marker Kotak Merepresentasikan Posisi Korban</p>
          </div>

          {/* LANGKAH 3: Memanggil Dunia Maket 3D Interaktif ala Roblox */}
          <Scene3D />
        </div>

        {/* PANEL BAWAH: LOG MONITORING KORBAN SECARA REAL-TIME */}
        <div className="h-1/3 bg-white p-4 overflow-y-auto flex flex-col">
          <div className="flex justify-between items-center mb-2 pb-2 border-b">
            <h2 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Live Log Data Korban Ter-plot ({plottedKorban.length})</h2>
            <span className="text-xs text-gray-400">Krisis Mulai: 20 Januari 2025, 17:30 WIB</span>
          </div>
          
          {plottedKorban.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-xs text-gray-400 italic">
              Belum ada data korban yang di-plot ke peta. Pilih skenario di kolom kiri untuk simulasi.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 text-xs">
              {plottedKorban.map((korban) => (
                <div key={korban.id} className="p-2.5 rounded border bg-slate-50 border-gray-200 flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-gray-900">{korban.namaKorban}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-black text-white ${
                        korban.kondisi.includes('Merah') ? 'bg-red-600' :
                        korban.kondisi.includes('Kuning') ? 'bg-yellow-500' :
                        korban.kondisi.includes('Hijau') ? 'bg-green-600' : 'bg-black'
                      }`}>
                        {korban.kondisi.split(" ")[0]}
                      </span>
                    </div>
                    <p className="text-gray-500 text-[11px]"><strong className="text-gray-700">Lokasi:</strong> {korban.lokasiSpesifik}</p>
                    <p className="text-gray-600 mt-1 italic text-[11px]">"{korban.catatan}"</p>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-2 text-right border-t pt-1">
                    Dilaporkan pada: {korban.waktuInput}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </section>

    </main>
  );
}