import React from 'react';
import { GraduationCap, TrendingUp, TrendingDown, Map } from 'lucide-react';

export default function KPICards() {
  const kpiData = [
    { title: "RLS Nasional", value: "9,22", unit: "Tahun", icon: <GraduationCap size={24} className="text-indigo-600"/>, bg: "bg-indigo-100" },
    { title: "RLS Tertinggi (DKI Jakarta)", value: "11,49", unit: "Tahun", icon: <TrendingUp size={24} className="text-emerald-600"/>, bg: "bg-emerald-100" },
    { title: "RLS Terendah (Papua Peg.)", value: "5,10", unit: "Tahun", icon: <TrendingDown size={24} className="text-rose-600"/>, bg: "bg-rose-100" },
    { title: "Kesenjangan RLS", value: "6,39", unit: "Tahun", icon: <Map size={24} className="text-amber-600"/>, bg: "bg-amber-100" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpiData.map((item, index) => (
        <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className={`p-4 rounded-lg ${item.bg}`}>
            {item.icon}
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">{item.title}</p>
            <p className="text-2xl font-bold text-slate-800">
              {item.value} <span className="text-sm font-normal text-slate-500">{item.unit}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}