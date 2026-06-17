import React from 'react';
import KPICards from './KPICards';
import MapSection from './MapSection';
import RegressionAnalysis from './RegressionAnalysis';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="space-y-4">
        <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
          Kesenjangan Pendidikan dan <br />
          <span className="text-blue-600">Ketimpangan Ekonomi di Indonesia</span>
        </h1>
        <p className="text-slate-600 max-w-3xl text-lg">
          EDUGAP: Peta Kesenjangan Pendidikan untuk Agenda Pembangunan Berkeadilan. 
          Analisis hubungan antara Rata-rata Lama Sekolah (RLS), Angka Partisipasi Murni (APM) SMA, Gaji, dan Gini Ratio di 34 provinsi Indonesia.
        </p>
      </header>

      <KPICards />
      <MapSection />
      <RegressionAnalysis />
    </div>
  );
}