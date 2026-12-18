import React, { useState } from 'react';
import { LibraryProvider, useLibrary } from './context/LibraryContext';
import ToastContainer from './components/ToastContainer';
import SidebarLayout from './components/SidebarLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import BukuPage from './pages/BukuPage';
import AnggotaPage from './pages/AnggotaPage';
import SirkulasiPage from './pages/SirkulasiPage';
import LaporanPage from './pages/LaporanPage';

function AppShell() {
  const { currentUser } = useLibrary();
  const [activePage, setActivePage] = useState('dashboard');

  if (!currentUser) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  return (
    <>
      <SidebarLayout activePage={activePage} onNavigate={setActivePage}>
        {activePage === 'dashboard' && <DashboardPage onNavigate={setActivePage} />}
        {activePage === 'buku' && <BukuPage />}
        {activePage === 'anggota' && <AnggotaPage />}
        {activePage === 'sirkulasi' && <SirkulasiPage />}
        {activePage === 'laporan' && <LaporanPage />}
      </SidebarLayout>
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <LibraryProvider>
      <AppShell />
    </LibraryProvider>
  );
}
