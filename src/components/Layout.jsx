import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Navbar dengan fungsi navigasi */}
      <nav className="bg-slate-900 text-white p-4 flex justify-between items-center px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition">
          <BookOpen className="text-blue-400" />
          <span>EduInsight</span>
        </Link>
        <div className="text-sm font-medium flex gap-6">
          <Link 
            to="/" 
            className={`transition ${location.pathname === '/' ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-slate-300 hover:text-white'}`}
          >
            Beranda
          </Link>
          <Link 
            to="/perbandingan" 
            className={`transition ${location.pathname === '/perbandingan' ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-slate-300 hover:text-white'}`}
          >
            Perbandingan
          </Link>
        </div>
      </nav>

      {/* Area konten dinamis yang akan berubah-ubah */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <Outlet /> 
      </main>

      <footer className="bg-slate-900 text-white text-center py-4 text-sm mt-12">
        © 2026 EduInsight Indonesia. Berdasarkan Data BPS.
      </footer>
    </div>
  );
}