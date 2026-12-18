import React, { useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  FileBarChart2,
  LayoutDashboard,
  LogOut,
  Menu,
  RotateCcw,
  Users,
  X,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import ConfirmModal from './ConfirmModal';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'buku', label: 'Data Buku', Icon: BookOpen },
  { id: 'anggota', label: 'Data Anggota', Icon: Users },
  { id: 'sirkulasi', label: 'Sirkulasi', Icon: ArrowLeftRight },
  { id: 'laporan', label: 'Laporan Bulanan', Icon: FileBarChart2 },
];

export default function SidebarLayout({ activePage, onNavigate, children }) {
  const { currentUser, logout, resetDemoData } = useLibrary();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  const handleSelectPage = (pageId) => {
    onNavigate(pageId);
    setDrawerOpen(false);
  };

  const activeNav = NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#F1F5F9] flex flex-col md:flex-row">
      {/* Mobile Header Bar */}
      <header className="no-print md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#0E141B] border-b border-[#263141]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
            <img
              src="/logo-smkn4.png"
              alt="Logo SMKN 4 Bandar Lampung"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold leading-5 text-[#F1F5F9] truncate">
              SIPERDIG
            </p>
            <p className="text-[11px] leading-4 text-[#94A3B8] truncate">
              {activeNav.label}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-label={drawerOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={drawerOpen}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#161E29] border border-[#263141] text-[#F1F5F9] hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#64748B]"
        >
          {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {drawerOpen && (
        <div
          className="no-print fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        aria-label="Navigasi utama"
        className={`no-print fixed md:sticky top-0 left-0 z-50 md:z-auto h-screen w-64 shrink-0 bg-[#0E141B] border-r border-[#263141] flex flex-col justify-between transition-transform duration-200 ease-out ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="px-5 py-5 border-b border-[#263141] flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
              <img
                src="/logo-smkn4.png"
                alt="Logo SMKN 4 Bandar Lampung"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-[15px] font-bold tracking-tight text-[#F1F5F9] leading-5">
                SIPERDIG
              </h1>
              <p className="text-[11px] text-[#94A3B8] leading-4 truncate">
                SMKN 4 Bandar Lampung
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectPage(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] font-medium transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#64748B] ${
                    isActive
                      ? 'bg-[#1E293B] text-[#F1F5F9] border border-[#263141]'
                      : 'text-[#94A3B8] border border-transparent hover:bg-[#161E29] hover:text-[#F1F5F9]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[#F1F5F9]' : 'text-[#94A3B8]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Controls: User Info, Reset Demo, Logout */}
        <div className="p-3 border-t border-[#263141] space-y-2">
          <div className="px-3 py-2.5 rounded-lg bg-[#121821] border border-[#263141]">
            <p className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-semibold">
              Petugas Aktif
            </p>
            <p className="text-[13px] font-medium text-[#F1F5F9] truncate mt-0.5">
              {currentUser?.nama_petugas || 'Petugas'}
            </p>
            <p className="text-[12px] font-mono text-[#94A3B8] truncate">
              @{currentUser?.username || 'petugas'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-medium text-[#CBD5E1] bg-[#161E29] border border-[#263141] hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#64748B] transition-colors"
          >
            <RotateCcw className="w-4 h-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
            <span>Reset Data Demo</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmLogoutOpen(true)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-medium text-[#FDA4AF] bg-[#121821] border border-[#263141] hover:bg-[#881337]/40 hover:border-[#FDA4AF]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDA4AF] transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 print-container">{children}</div>
      </main>

      <ConfirmModal
        open={confirmResetOpen}
        title="Reset Data Demo?"
        message="Seluruh perubahan buku, anggota, dan transaksi akan dikembalikan ke data awal (8 buku, 6 anggota, 6 transaksi, dan akun demo Andy / Admin123)."
        confirmLabel="Ya, Reset Data"
        variant="primary"
        onConfirm={() => {
          resetDemoData();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />

      <ConfirmModal
        open={confirmLogoutOpen}
        title="Keluar dari SIPERDIG?"
        message="Sesi petugas akan diakhiri dan Anda akan kembali ke halaman login."
        confirmLabel="Ya, Keluar"
        variant="danger"
        onConfirm={() => {
          setConfirmLogoutOpen(false);
          logout();
        }}
        onCancel={() => setConfirmLogoutOpen(false)}
      />
    </div>
  );
}
