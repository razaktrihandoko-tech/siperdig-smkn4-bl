import React, { useMemo, useState } from 'react';
import { Banknote, BookDown, BookUp, Download, Printer } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import {
  formatBulanID,
  formatRupiah,
  formatTanggalID,
  getCurrentMonthISO,
  getTodayISO,
} from '../utils/dateUtils';
import { getLoanVisualStatus, StatusBadge } from '../components/StatusBadge';

function csvEscape(val) {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function LaporanPage() {
  const { anggotaList, bukuList, peminjamanList, currentUser, addToast } = useLibrary();
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthISO());
  const today = getTodayISO();

  const anggotaMap = useMemo(
    () => Object.fromEntries(anggotaList.map((a) => [a.id_anggota, a])),
    [anggotaList]
  );
  const bukuMap = useMemo(
    () => Object.fromEntries(bukuList.map((b) => [b.id_buku, b])),
    [bukuList]
  );

  // Filter transaksi berdasarkan bulan pinjam atau bulan kembali aktual pada YYYY-MM
  const filteredLoans = useMemo(() => {
    if (!selectedMonth) return peminjamanList;
    return peminjamanList.filter(
      (p) =>
        (p.tgl_pinjam && p.tgl_pinjam.startsWith(selectedMonth)) ||
        (p.tgl_kembali_aktual && p.tgl_kembali_aktual.startsWith(selectedMonth))
    );
  }, [peminjamanList, selectedMonth]);

  const summary = useMemo(() => {
    const totalPinjam = filteredLoans.filter(
      (p) => !selectedMonth || (p.tgl_pinjam && p.tgl_pinjam.startsWith(selectedMonth))
    ).length;
    const totalKembali = filteredLoans.filter(
      (p) =>
        p.status === 'Dikembalikan' &&
        (!selectedMonth ||
          (p.tgl_kembali_aktual && p.tgl_kembali_aktual.startsWith(selectedMonth)))
    ).length;
    const totalDenda = filteredLoans.reduce(
      (acc, p) => acc + (Number(p.denda) || 0),
      0
    );
    return { totalPinjam, totalKembali, totalDenda };
  }, [filteredLoans, selectedMonth]);

  const handleExportCSV = () => {
    const headers = [
      'ID Transaksi',
      'NISN',
      'Nama Anggota',
      'Kelas',
      'Kode Buku',
      'Judul Buku',
      'Tanggal Pinjam',
      'Rencana Kembali',
      'Tanggal Kembali Aktual',
      'Denda (Rp)',
      'Status',
    ];

    const rows = filteredLoans.map((loan) => {
      const member = anggotaMap[loan.id_anggota];
      const book = bukuMap[loan.id_buku];
      return [
        loan.id_pinjam,
        member?.nisn || '-',
        member?.nama_anggota || '-',
        member?.kelas || '-',
        book?.kode_buku || '-',
        book?.judul_buku || '-',
        loan.tgl_pinjam || '-',
        loan.tgl_kembali_rencana || '-',
        loan.tgl_kembali_aktual || '-',
        loan.denda || 0,
        loan.status,
      ].map(csvEscape);
    });

    const csvContent = '\uFEFF' + [headers.map(csvEscape).join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-siperdig-${selectedMonth || 'semua'}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    addToast(
      'success',
      'CSV Berhasil Diunduh',
      `Rekap laporan periode ${formatBulanID(selectedMonth)} telah diekspor.`
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Screen Header */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-[24px] leading-8 font-semibold text-[#F1F5F9]">
            Laporan Bulanan
          </h2>
          <p className="text-[14px] text-[#94A3B8] mt-1">
            Rekapitulasi peminjaman, pengembalian, denda, ekspor CSV, dan cetak laporan resmi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCSV}
            className="min-h-[40px] px-4 rounded-lg bg-[#1E293B] border border-[#263141] text-[#F1F5F9] text-[13px] font-medium inline-flex items-center gap-2 hover:bg-[#293548] transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[40px] px-4 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[13px] font-semibold inline-flex items-center gap-2 hover:bg-white transition-colors"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Cetak Laporan</span>
          </button>
        </div>
      </div>

      {/* Month Filter */}
      <div className="no-print rounded-xl bg-[#121821] border border-[#263141] p-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <label
            htmlFor="filter-bulan"
            className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
          >
            Periode Bulan Laporan
          </label>
          <input
            id="filter-bulan"
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] tabular-nums focus:outline-none focus:border-[#64748B]"
          />
        </div>
        <p className="text-[12px] text-[#94A3B8]">
          Menampilkan <span className="font-semibold text-[#F1F5F9] tabular-nums">{filteredLoans.length}</span> transaksi untuk periode{' '}
          <span className="font-semibold text-[#F1F5F9]">
            {selectedMonth ? formatBulanID(selectedMonth) : 'Semua Periode'}
          </span>
        </p>
      </div>

      {/* Official Print Letterhead (Visible only on print) */}
      <div className="hidden print-only border-b-2 border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white border border-slate-200 rounded p-1 flex items-center justify-center shrink-0">
            <img
              src="/logo-smkn4.png"
              alt="Logo SMKN 4 Bandar Lampung"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Pemerintah Provinsi Lampung • Dinas Pendidikan dan Kebudayaan
            </p>
            <h1 className="text-lg font-bold uppercase text-slate-900">
              SMK Negeri 4 Bandar Lampung
            </h1>
            <p className="text-xs text-slate-600">
              Jl. HOS Cokroaminoto No. 102, Enggal, Kota Bandar Lampung • Perpustakaan SIPERDIG
            </p>
          </div>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-base font-bold uppercase underline">
            Laporan Bulanan Sirkulasi Perpustakaan
          </h2>
          <p className="text-xs text-slate-700 mt-1">
            Periode: {selectedMonth ? formatBulanID(selectedMonth) : 'Semua Periode'} • Dicetak pada {formatTanggalID(today)}
          </p>
        </div>
      </div>

      {/* 3 Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#121821] border border-[#263141] p-5 print:border print:border-slate-300 print:bg-white">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#94A3B8] print:text-slate-600">
              Total Pinjam
            </p>
            <BookUp className="no-print w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
          </div>
          <p className="text-[26px] font-bold text-[#F1F5F9] print:text-slate-900 tabular-nums mt-2">
            {summary.totalPinjam}
          </p>
          <p className="text-[12px] text-[#94A3B8] print:text-slate-600 mt-0.5">
            Transaksi peminjaman tercatat
          </p>
        </div>

        <div className="rounded-xl bg-[#121821] border border-[#263141] p-5 print:border print:border-slate-300 print:bg-white">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#94A3B8] print:text-slate-600">
              Total Kembali
            </p>
            <BookDown className="no-print w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
          </div>
          <p className="text-[26px] font-bold text-[#F1F5F9] print:text-slate-900 tabular-nums mt-2">
            {summary.totalKembali}
          </p>
          <p className="text-[12px] text-[#94A3B8] print:text-slate-600 mt-0.5">
            Buku dikembalikan baik
          </p>
        </div>

        <div className="rounded-xl bg-[#121821] border border-[#263141] p-5 print:border print:border-slate-300 print:bg-white">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#94A3B8] print:text-slate-600">
              Total Denda
            </p>
            <Banknote className="no-print w-4 h-4 text-[#FCD34D]" aria-hidden="true" />
          </div>
          <p className="text-[26px] font-bold text-[#F1F5F9] print:text-slate-900 tabular-nums mt-2">
            {formatRupiah(summary.totalDenda)}
          </p>
          <p className="text-[12px] text-[#94A3B8] print:text-slate-600 mt-0.5">
            Total denda pada periode ini
          </p>
        </div>
      </section>

      {/* Report Table */}
      <section className="rounded-xl bg-[#121821] border border-[#263141] overflow-hidden print:border-none print:bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse print-table">
            <thead>
              <tr className="bg-[#0E141B] border-b border-[#263141] text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Anggota</th>
                <th className="py-3 px-4">Judul Buku</th>
                <th className="py-3 px-4">Tgl Pinjam</th>
                <th className="py-3 px-4">Rencana Kembali</th>
                <th className="py-3 px-4">Kembali Aktual</th>
                <th className="py-3 px-4">Denda</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#263141] text-[13px]">
              {filteredLoans.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-[#94A3B8]">
                    Tidak ada transaksi pada periode bulan yang dipilih.
                  </td>
                </tr>
              ) : (
                filteredLoans.map((loan) => {
                  const member = anggotaMap[loan.id_anggota];
                  const book = bukuMap[loan.id_buku];
                  const badge = getLoanVisualStatus(loan, today);
                  return (
                    <tr key={loan.id_pinjam} className="hover:bg-[#161E29]/60">
                      <td className="py-3 px-4 font-mono text-[12px] text-[#CBD5E1]">
                        {loan.id_pinjam}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#F1F5F9] print:text-slate-900">
                          {member?.nama_anggota || '-'}
                        </p>
                        <p className="text-[12px] text-[#94A3B8] print:text-slate-600">
                          {member?.nisn || ''} • {member?.kelas || ''}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-[#F1F5F9] print:text-slate-900">
                        {book?.judul_buku || '-'}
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
                      <td className="py-3 px-4 text-[#F1F5F9] tabular-nums whitespace-nowrap">
                        {formatRupiah(loan.denda)}
                      </td>
                      <td className="py-3 px-4">
                        <span className="no-print">
                          <StatusBadge
                            tone={badge.tone}
                            label={badge.label}
                            Icon={badge.Icon}
                          />
                        </span>
                        <span className="hidden print-only font-medium">
                          {badge.label}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Print Signature Block */}
      <div className="hidden print-only mt-10 pt-4">
        <div className="flex justify-end">
          <div className="text-center text-xs text-slate-800 w-64">
            <p>Bandar Lampung, {formatTanggalID(today)}</p>
            <p className="mt-1">Petugas Perpustakaan,</p>
            <div className="h-16" />
            <p className="font-bold underline">
              {currentUser?.nama_petugas || 'Andy (Petugas Perpustakaan)'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
