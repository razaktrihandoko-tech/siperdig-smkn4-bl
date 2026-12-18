import React, { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Search,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import {
  addDaysISO,
  diffDaysISO,
  formatRupiah,
  formatTanggalID,
  getTodayISO,
} from '../utils/dateUtils';
import { hitungDenda } from '../utils/hitungDenda';
import { getLoanVisualStatus, StatusBadge } from '../components/StatusBadge';

export default function SirkulasiPage() {
  const {
    anggotaList,
    bukuList,
    peminjamanList,
    createPeminjaman,
    processPengembalian,
  } = useLibrary();

  const today = getTodayISO();

  const [activeTab, setActiveTab] = useState('pinjam'); // 'pinjam' | 'kembali'
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');

  // Form Peminjaman
  const [pinjamForm, setPinjamForm] = useState({
    id_anggota: '',
    id_buku: '',
    tgl_pinjam: today,
    tgl_kembali_rencana: addDaysISO(today, 7),
  });
  const [pinjamError, setPinjamError] = useState('');

  // Form Pengembalian
  const [kembaliForm, setKembaliForm] = useState({
    id_pinjam: '',
    tgl_kembali_aktual: today,
    kondisiBuku: 'Baik',
  });
  const [kembaliError, setKembaliError] = useState('');

  const anggotaMap = useMemo(
    () => Object.fromEntries(anggotaList.map((a) => [a.id_anggota, a])),
    [anggotaList]
  );
  const bukuMap = useMemo(
    () => Object.fromEntries(bukuList.map((b) => [b.id_buku, b])),
    [bukuList]
  );

  const activeLoans = useMemo(
    () => peminjamanList.filter((p) => p.status === 'Dipinjam'),
    [peminjamanList]
  );

  const selectedLoanForReturn = useMemo(
    () => activeLoans.find((p) => p.id_pinjam === kembaliForm.id_pinjam) || null,
    [activeLoans, kembaliForm.id_pinjam]
  );

  // Preview kalkulasi denda live dengan hitungDenda()
  const returnPreview = useMemo(() => {
    if (!selectedLoanForReturn || !kembaliForm.tgl_kembali_aktual) {
      return null;
    }
    const book = bukuMap[selectedLoanForReturn.id_buku];
    const hargaBuku = book ? book.harga_buku : 0;
    const selisihHari = diffDaysISO(
      selectedLoanForReturn.tgl_kembali_rencana,
      kembaliForm.tgl_kembali_aktual
    );
    const invalidDate =
      diffDaysISO(selectedLoanForReturn.tgl_pinjam, kembaliForm.tgl_kembali_aktual) < 0;
    const denda = invalidDate
      ? 0
      : hitungDenda(selisihHari, kembaliForm.kondisiBuku, hargaBuku);
    return {
      selisihHari: Math.max(0, selisihHari),
      hargaBuku,
      denda,
      invalidDate,
    };
  }, [selectedLoanForReturn, kembaliForm, bukuMap]);

  const handleCreatePinjam = (e) => {
    e.preventDefault();
    setPinjamError('');
    const res = createPeminjaman(pinjamForm);
    if (!res.ok) {
      setPinjamError(res.error);
      return;
    }
    setPinjamForm({
      id_anggota: '',
      id_buku: '',
      tgl_pinjam: today,
      tgl_kembali_rencana: addDaysISO(today, 7),
    });
  };

  const handleProcessKembali = (e) => {
    e.preventDefault();
    setKembaliError('');
    const res = processPengembalian(kembaliForm);
    if (!res.ok) {
      setKembaliError(res.error);
      return;
    }
    setKembaliForm({
      id_pinjam: '',
      tgl_kembali_aktual: today,
      kondisiBuku: 'Baik',
    });
  };

  const handleQuickReturnSelect = (id_pinjam) => {
    setActiveTab('kembali');
    setKembaliError('');
    setKembaliForm({
      id_pinjam,
      tgl_kembali_aktual: today,
      kondisiBuku: 'Baik',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...peminjamanList]
      .sort((a, b) => (b.tgl_pinjam || '').localeCompare(a.tgl_pinjam || ''))
      .filter((p) => {
        const matchStatus = statusFilter === 'Semua' || p.status === statusFilter;
        if (!matchStatus) return false;
        if (!q) return true;
        const member = anggotaMap[p.id_anggota];
        const book = bukuMap[p.id_buku];
        return (
          p.id_pinjam.toLowerCase().includes(q) ||
          (member?.nama_anggota || '').toLowerCase().includes(q) ||
          (member?.nisn || '').toLowerCase().includes(q) ||
          (book?.judul_buku || '').toLowerCase().includes(q) ||
          (book?.kode_buku || '').toLowerCase().includes(q)
        );
      });
  }, [peminjamanList, statusFilter, search, anggotaMap, bukuMap]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-[24px] leading-8 font-semibold text-[#F1F5F9]">
          Sirkulasi Perpustakaan
        </h2>
        <p className="text-[14px] text-[#94A3B8] mt-1">
          Catat peminjaman baru dan proses pengembalian dengan perhitungan denda otomatis.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="rounded-xl bg-[#121821] border border-[#263141] overflow-hidden">
        <div className="flex border-b border-[#263141] bg-[#0E141B]">
          <button
            type="button"
            onClick={() => setActiveTab('pinjam')}
            className={`flex-1 min-h-[48px] px-4 py-3 text-[13px] font-semibold inline-flex items-center justify-center gap-2 border-b-2 transition-colors ${
              activeTab === 'pinjam'
                ? 'border-[#F1F5F9] text-[#F1F5F9] bg-[#121821]'
                : 'border-transparent text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span>Peminjaman Baru</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('kembali')}
            className={`flex-1 min-h-[48px] px-4 py-3 text-[13px] font-semibold inline-flex items-center justify-center gap-2 border-b-2 transition-colors ${
              activeTab === 'kembali'
                ? 'border-[#F1F5F9] text-[#F1F5F9] bg-[#121821]'
                : 'border-transparent text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
            <span>Pengembalian Buku ({activeLoans.length} Aktif)</span>
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {activeTab === 'pinjam' ? (
            <form onSubmit={handleCreatePinjam} className="space-y-4">
              {pinjamError && (
                <div
                  role="alert"
                  className="rounded-lg bg-[#881337]/70 border border-[#FDA4AF]/35 px-3.5 py-2.5 text-[13px] text-[#FDA4AF]"
                >
                  {pinjamError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pinjam-anggota"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Anggota Peminjam
                  </label>
                  <select
                    id="pinjam-anggota"
                    value={pinjamForm.id_anggota}
                    onChange={(e) =>
                      setPinjamForm({ ...pinjamForm, id_anggota: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  >
                    <option value="">-- Pilih Anggota --</option>
                    {anggotaList.map((a) => (
                      <option key={a.id_anggota} value={a.id_anggota}>
                        {a.nisn} — {a.nama_anggota} ({a.kelas})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pinjam-buku"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Buku yang Dipinjam
                  </label>
                  <select
                    id="pinjam-buku"
                    value={pinjamForm.id_buku}
                    onChange={(e) =>
                      setPinjamForm({ ...pinjamForm, id_buku: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  >
                    <option value="">-- Pilih Buku --</option>
                    {bukuList.map((b) => (
                      <option key={b.id_buku} value={b.id_buku}>
                        [{b.kode_buku}] {b.judul_buku} (Stok: {b.stok})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pinjam-tgl"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Tanggal Pinjam
                  </label>
                  <input
                    id="pinjam-tgl"
                    type="date"
                    value={pinjamForm.tgl_pinjam}
                    onChange={(e) =>
                      setPinjamForm({ ...pinjamForm, tgl_pinjam: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] tabular-nums focus:outline-none focus:border-[#64748B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pinjam-rencana"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Tanggal Rencana Kembali
                  </label>
                  <input
                    id="pinjam-rencana"
                    type="date"
                    value={pinjamForm.tgl_kembali_rencana}
                    onChange={(e) =>
                      setPinjamForm({
                        ...pinjamForm,
                        tgl_kembali_rencana: e.target.value,
                      })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] tabular-nums focus:outline-none focus:border-[#64748B]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="min-h-[42px] px-5 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[13px] font-semibold hover:bg-white transition-colors"
                >
                  Simpan Peminjaman
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleProcessKembali} className="space-y-4">
              {kembaliError && (
                <div
                  role="alert"
                  className="rounded-lg bg-[#881337]/70 border border-[#FDA4AF]/35 px-3.5 py-2.5 text-[13px] text-[#FDA4AF]"
                >
                  {kembaliError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <label
                    htmlFor="kembali-transaksi"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Transaksi Peminjaman Aktif
                  </label>
                  <select
                    id="kembali-transaksi"
                    value={kembaliForm.id_pinjam}
                    onChange={(e) =>
                      setKembaliForm({ ...kembaliForm, id_pinjam: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  >
                    <option value="">-- Pilih Transaksi --</option>
                    {activeLoans.map((loan) => {
                      const member = anggotaMap[loan.id_anggota];
                      const book = bukuMap[loan.id_buku];
                      return (
                        <option key={loan.id_pinjam} value={loan.id_pinjam}>
                          {loan.id_pinjam} — {member?.nama_anggota || '?'} (
                          {book?.judul_buku || '?'})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="kembali-tgl"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Tanggal Kembali Aktual
                  </label>
                  <input
                    id="kembali-tgl"
                    type="date"
                    value={kembaliForm.tgl_kembali_aktual}
                    onChange={(e) =>
                      setKembaliForm({
                        ...kembaliForm,
                        tgl_kembali_aktual: e.target.value,
                      })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] tabular-nums focus:outline-none focus:border-[#64748B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="kembali-kondisi"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Kondisi Buku
                  </label>
                  <select
                    id="kembali-kondisi"
                    value={kembaliForm.kondisiBuku}
                    onChange={(e) =>
                      setKembaliForm({ ...kembaliForm, kondisiBuku: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  >
                    <option value="Baik">Baik (Stok Bertambah +1)</option>
                    <option value="Hilang">Hilang (Denda Harga Buku)</option>
                  </select>
                </div>
              </div>

              {/* Live Calculation Box */}
              {selectedLoanForReturn && returnPreview && (
                <div className="rounded-lg bg-[#161E29] border border-[#263141] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-[13px]">
                    <div className="flex items-center gap-2 text-[#CBD5E1] font-medium">
                      <Calculator className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                      <span>Pratinjau Perhitungan Denda (Tarif Rp 1.000/hari)</span>
                    </div>
                    <p className="text-[12px] text-[#94A3B8] tabular-nums">
                      Pinjam: {formatTanggalID(selectedLoanForReturn.tgl_pinjam)} •
                      Rencana Kembali:{' '}
                      {formatTanggalID(selectedLoanForReturn.tgl_kembali_rencana)} •
                      Keterlambatan: {returnPreview.selisihHari} hari
                    </p>
                    {returnPreview.invalidDate && (
                      <p className="text-[12px] text-[#FDA4AF]">
                        Tanggal kembali aktual tidak boleh lebih awal dari tanggal pinjam.
                      </p>
                    )}
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Estimasi Denda
                    </p>
                    <p className="text-[20px] font-bold text-[#F1F5F9] tabular-nums">
                      {formatRupiah(returnPreview.denda)}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="min-h-[42px] px-5 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[13px] font-semibold inline-flex items-center gap-2 hover:bg-white transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Proses Pengembalian</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Transaction History Table */}
      <section className="rounded-xl bg-[#121821] border border-[#263141] overflow-hidden">
        <div className="p-4 border-b border-[#263141] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-[16px] font-semibold text-[#F1F5F9]">
              Daftar Transaksi Sirkulasi
            </h3>
            <p className="text-[12px] text-[#94A3B8]">
              Pantau status peminjaman, jatuh tempo, keterlambatan, dan pengembalian.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative">
              <label htmlFor="search-sirkulasi" className="sr-only">
                Cari transaksi sirkulasi
              </label>
              <Search
                className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="search-sirkulasi"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari ID, siswa, atau buku..."
                className="w-full sm:w-56 min-h-[38px] pl-9 pr-3 rounded-lg bg-[#161E29] border border-[#263141] text-[12px] text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#64748B]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['Semua', 'Dipinjam', 'Dikembalikan', 'Hilang'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`min-h-[38px] px-3 rounded-lg text-[12px] font-medium border transition-colors ${
                    statusFilter === st
                      ? 'bg-[#F1F5F9] text-[#0B0F14] border-[#F1F5F9]'
                      : 'bg-[#161E29] text-[#94A3B8] border-[#263141] hover:text-[#F1F5F9]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0E141B] border-b border-[#263141] text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Anggota</th>
                <th className="py-3 px-4">Buku</th>
                <th className="py-3 px-4">Pinjam</th>
                <th className="py-3 px-4">Jatuh Tempo</th>
                <th className="py-3 px-4">Kembali Aktual</th>
                <th className="py-3 px-4">Denda</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#263141] text-[13px]">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-[#94A3B8]">
                    Tidak ada transaksi yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((loan) => {
                  const member = anggotaMap[loan.id_anggota];
                  const book = bukuMap[loan.id_buku];
                  const badge = getLoanVisualStatus(loan, today);
                  return (
                    <tr key={loan.id_pinjam} className="hover:bg-[#161E29]/60">
                      <td className="py-3 px-4 font-mono text-[12px] text-[#CBD5E1]">
                        {loan.id_pinjam}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#F1F5F9]">
                          {member?.nama_anggota || '-'}
                        </p>
                        <p className="text-[12px] text-[#94A3B8]">{member?.kelas || ''}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-[#F1F5F9] max-w-[240px] truncate">
                          {book?.judul_buku || '-'}
                        </p>
                        <p className="text-[12px] font-mono text-[#94A3B8]">
                          {book?.kode_buku || ''}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-[#CBD5E1] tabular-nums whitespace-nowrap">
                        {formatTanggalID(loan.tgl_pinjam)}
                      </td>
                      <td className="py-3 px-4 text-[#CBD5E1] tabular-nums whitespace-nowrap">
                        {formatTanggalID(loan.tgl_kembali_rencana)}
                      </td>
                      <td className="py-3 px-4 text-[#CBD5E1] tabular-nums whitespace-nowrap">
                        {loan.tgl_kembali_aktual
                          ? formatTanggalID(loan.tgl_kembali_aktual)
                          : '-'}
                      </td>
                      <td className="py-3 px-4 text-[#F1F5F9] font-medium tabular-nums whitespace-nowrap">
                        {formatRupiah(loan.denda)}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge
                          tone={badge.tone}
                          label={badge.label}
                          Icon={badge.Icon}
                        />
                      </td>
                      <td className="py-3 px-4 text-right">
                        {loan.status === 'Dipinjam' ? (
                          <button
                            type="button"
                            onClick={() => handleQuickReturnSelect(loan.id_pinjam)}
                            className="px-3 py-1.5 rounded-lg bg-[#1E293B] border border-[#263141] text-[12px] font-medium text-[#F1F5F9] hover:bg-[#293548] whitespace-nowrap"
                          >
                            Kembalikan
                          </button>
                        ) : (
                          <span className="text-[12px] text-[#64748B]">Selesai</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
