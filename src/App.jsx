import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Perbandingan from './components/Perbandingan';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Halaman Beranda */}
          <Route index element={<Dashboard />} />
          {/* Halaman Perbandingan */}
          <Route path="perbandingan" element={<Perbandingan />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;