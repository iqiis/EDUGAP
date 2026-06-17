// ni kayanya gausah sih hmzzzzzz
import React from 'react';
import { Briefcase, Building, GraduationCap, Monitor } from 'lucide-react';

export default function Recommendations() {
  const recs = [
    { title: "Penyelarasan Pendidikan & Upah", desc: "Peningkatan RLS di wilayah Timur harus diimbangi investasi padat karya berupah layak.", icon: <Briefcase /> },
    { title: "Pemerataan Akses SMA", desc: "Membangun infrastruktur sekolah asrama di Papua Raya untuk menaikkan APM.", icon: <Building /> },
    { title: "Beasiswa & Lapangan Kerja", desc: "Bantuan pendidikan vokasi yang tersalurkan langsung pada industri lokal.", icon: <GraduationCap /> },
    { title: "Monitoring Berbasis AI", desc: "Algoritma Machine Learning untuk deteksi dini risiko putus sekolah secara real-time.", icon: <Monitor /> }
  ];

  return (
    <div className="pt-4">
      <h2 className="text-xl font-bold text-slate-800 mb-4 text-center">Rekomendasi Kebijakan Berbasis Data</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recs.map((item, index) => (
          <div key={index} className="bg-white p-5 rounded-xl border border-slate-200 hover:border-indigo-400 transition-colors shadow-sm">
            <div className="bg-indigo-50 w-10 h-10 flex items-center justify-center rounded-lg text-indigo-600 mb-4">
              {item.icon}
            </div>
            <h3 className="font-bold text-slate-800 text-sm mb-2">{item.title}</h3>
            <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}