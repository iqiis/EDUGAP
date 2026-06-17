import React, { useState, useEffect } from 'react';
import { Calculator, AlertTriangle } from 'lucide-react';

export default function RegressionAnalysis() {
  // 1. Inisialisasi State untuk Slider Simulasi (Nilai Awal / Default)
  const [rls, setRls] = useState(9.22);      // Menggunakan RLS Nasional
  const [apm, setApm] = useState(60.0);      // Asumsi APM menengah
  const [salary, setSalary] = useState(3000000); // Asumsi UMR Rp 3 Juta
  const [predictedGini, setPredictedGini] = useState(0);

  // 2. Koefisien Model OLS dari Laporan Final
  const koefisien = {
    konstanta: 0.3900,
    rls: -0.0018,
    apm: 0.0014,
    salary: -0.00000003829 // -3,829 x 10^-8
  };

  // 3. Mesin Prediksi (Akan menghitung ulang setiap kali slider digeser)
  useEffect(() => {
    // Rumus: Y = B0 + B1(X1) + B2(X2) + B3(X3)
    const hasilPrediksi = 
      koefisien.konstanta + 
      (koefisien.rls * rls) + 
      (koefisien.apm * apm) + 
      (koefisien.salary * salary);
    
    // Memastikan Gini Ratio tidak di bawah 0 (meskipun secara teori mungkin dalam model regresi kasar)
    setPredictedGini(Math.max(0.1, hasilPrediksi).toFixed(4));
  }, [rls, apm, salary]);

  return (
    <div className="bg-indigo-50/50 rounded-xl p-6 border border-indigo-100 mt-8 animate-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-indigo-600 rounded-lg text-white shadow-md">
          <Calculator size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-indigo-950">Simulasi Model Prediksi Regresi (ML)</h2>
          <p className="text-slate-600 text-sm">Uji skenario kebijakan untuk memprediksi perubahan Indeks Gini.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Kiri: Panel Input (Slider) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="font-bold text-slate-700 text-sm">Rata-rata Lama Sekolah (RLS)</label>
              <span className="font-mono text-indigo-600 font-bold">{rls} Tahun</span>
            </div>
            <input 
              type="range" min="4" max="15" step="0.1" 
              value={rls} onChange={(e) => setRls(parseFloat(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <p className="text-xs text-slate-400 mt-1">Koefisien: -0,0018</p>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="font-bold text-slate-700 text-sm">Angka Partisipasi Murni (APM SMA)</label>
              <span className="font-mono text-indigo-600 font-bold">{apm}%</span>
            </div>
            <input 
              type="range" min="20" max="100" step="0.5" 
              value={apm} onChange={(e) => setApm(parseFloat(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <p className="text-xs text-slate-400 mt-1">Koefisien: 0,0014</p>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="font-bold text-slate-700 text-sm">Standar Gaji/Upah (Salary)</label>
              <span className="font-mono text-emerald-600 font-bold">Rp {(salary/1000000).toFixed(1)} Juta</span>
            </div>
            <input 
              type="range" min="1500000" max="8000000" step="100000" 
              value={salary} onChange={(e) => setSalary(parseFloat(e.target.value))}
              className="w-full accent-emerald-500"
            />
            <p className="text-xs text-slate-400 mt-1">Koefisien: -3,829 x 10⁻⁸</p>
          </div>
        </div>

        {/* Kanan: Panel Hasil Prediksi */}
        <div className="flex flex-col gap-4">
          <div className="bg-slate-900 text-white p-8 rounded-xl shadow-md flex flex-col justify-center items-center text-center flex-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl font-serif">"</div>
            <h3 className="text-slate-300 font-medium mb-2 z-10">Prediksi Gini Ratio (Ketimpangan)</h3>
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 z-10 mb-4">
              {predictedGini}
            </div>
            
            {/* Logika Indikator Status Gini */}
            <div className={`px-4 py-1.5 rounded-full text-sm font-bold z-10 ${
              predictedGini > 0.4 ? 'bg-rose-500/20 text-rose-300' : 
              predictedGini > 0.35 ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
            }`}>
              {predictedGini > 0.4 ? 'Ketimpangan Tinggi' : predictedGini > 0.35 ? 'Ketimpangan Sedang' : 'Ketimpangan Rendah (Ideal)'}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl text-sm flex gap-3 items-start">
            <AlertTriangle className="shrink-0 text-amber-600" size={20} />
            <p>
              <strong>Insight Model:</strong> Cobalah geser slider <strong>Standar Gaji</strong>. Anda akan melihat bahwa ini adalah variabel paling signifikan dalam menekan angka Gini Ratio dibandingkan sekadar menaikkan APM SMA.
            </p>
          </div>
        </div>
        
      </div>
    </div>
  );
}