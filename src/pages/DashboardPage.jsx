import React, { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  BookCopy,
  BookOpenCheck,
  Clock,
  Layers,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLibrary } from '../context/LibraryContext';
import { getLoanVisualStatus, StatusBadge } from '../components/StatusBadge';
import {
  addMonthsISO,
  diffDaysISO,
  formatBulanSingkatID,
  formatRupiah,
  formatTanggalID,
  getCurrentMonthISO,
  getTodayISO,
} from '../utils/dateUtils';

export default function DashboardPage({ onNavigate }) {
  const { bukuList, anggotaList, peminjamanList } = useLibrary();
  const today = getTodayISO();

  const kpi = useMemo(() => {
    const totalJudul = bukuList.length;
    const totalStok = bukuList.reduce((acc, b) => acc + (Number(b.stok) || 0), 0);
    const sedangDipinjam = peminjamanList.filter((p) => p.status === 'Dipinjam').length;
    const totalDenda = peminjamanList.reduce((acc, p) => acc + (Number(p.denda) || 0), 0);
    return { totalJudul, totalStok, sedangDipinjam, totalDenda };
  }, [bukuList, peminjamanList]);

  const anggotaMap = useMemo(
    () => Object.fromEntries(anggotaList.map((a) => [a.id_anggota, a])),
    [anggotaList]
  );
  const bukuMap = useMemo(
    () => Object.fromEntries(bukuList.map((b) => [b.id_buku, b])),
    [bukuList]
  );

  // Grafik perbandingan peminjaman vs pengembalian 6 bulan terakhir
  const chartData = useMemo(() => {
    const currentMonth = getCurrentMonthISO();
    const months = [];
    for (let i = -5; i <= 0; i += 1) {
      months.push(addMonthsISO(currentMonth, i));
    }

    return months.map((ym) => {
      const pinjamCount = peminjamanList.filter(
        (p) => p.tgl_pinjam && p.tgl_pinjam.startsWith(ym)
      ).length;
      const kembaliCount = peminjamanList.filter(
        (p) =>
          p.status === 'Dikembalikan' &&
          p.tgl_kembali_aktual &&
          p.tgl_kembali_aktual.startsWith(ym)
      ).length;
      return {
        bulan: formatBulanSingkatID(ym),
        Peminjaman: pinjamCount,
        Pengembalian: kembaliCount,
      };
    });
  }, [peminjamanList]);

  // Transaksi terlambat (status Dipinjam & lewat tgl_kembali_rencana)
  const overdueLoans = useMemo(() => {
    return peminjamanList
      .filter(
        (p) =>
          p.status === 'Dipinjam' && diffDaysISO(p.tgl_kembali_rencana, today) > 0
      )
      .map((p) => ({
        ...p,
        hariTerlambat: diffDaysISO(p.tgl_kembali_rencana, today),
      }))
      .sort((a, b) => b.hariTerlambat - a.hariTerlambat);
  }, [peminjamanList, today]);

  // 5 aktivitas transaksi terbaru
  const recentActivities = useMemo(() => {
    return [...peminjamanList]
      .sort((a, b) => (b.tgl_pinjam || '').localeCompare(a.tgl_pinjam || ''))
      .slice(0, 5);
  }, [peminjamanList]);

  const kpiCards = [
    {
      label: 'Total Judul Buku',
      value: kpi.totalJudul,
      sub: 'Koleksi katalog aktif',
      Icon: BookCopy,
    },
    {
      label: 'Total Stok Tersedia',
      value: kpi.totalStok,
      sub: 'Eksemplar siap dipinjam',
      Icon: Layers,
    },
    {
      label: 'Sedang Dipinjam',
      value: kpi.sedangDipinjam,
      sub: `${overdueLoans.length} transaksi terlambat`,
      Icon: BookOpenCheck,
    },
    {
      label: 'Total Denda Terkumpul',
      value: formatRupiah(kpi.totalDenda),
      sub: 'Akumulasi keterlambatan & hilang',
      Icon: Banknote,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-[24px] leading-8 font-semibold text-[#F1F5F9]">
            Dashboard Perpustakaan
          </h2>
          <p className="text-[14px] text-[#94A3B8] mt-1">
            Ringkasan koleksi, sirkulasi peminjaman, dan keterlambatan pengembalian.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('sirkulasi')}
            className="min-h-[40px] px-4 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[13px] font-semibold inline-flex items-center gap-2 hover:bg-white transition-colors"
          >
            <span>Catat Sirkulasi</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('laporan')}
            className="min-h-[40px] px-4 rounded-lg bg-[#1E293B] border border-[#263141] text-[#F1F5F9] text-[13px] font-medium hover:bg-[#293548] transition-colors"
          >
            Lihat Laporan
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <section aria-label="Ringkasan statistik utama" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map(({ label, value, sub, Icon }) => (
          <div
            key={label}
            className="rounded-xl bg-[#121821] border border-[#263141] p-5 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-[13px] font-medium text-[#94A3B8]">{label}</p>
              <div className="w-9 h-9 rounded-lg bg-[#161E29] border border-[#263141] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#CBD5E1]" aria-hidden="true" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[26px] leading-8 font-bold text-[#F1F5F9] tabular-nums">
                {value}
              </p>
              <p className="text-[12px] text-[#94A3B8] mt-1">{sub}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Chart + Overdue Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <section className="lg:col-span-2 rounded-xl bg-[#121821] border border-[#263141] p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#F1F5F9]">
                Statistik Peminjaman vs. Pengembalian
              </h3>
              <p className="text-[12px] text-[#94A3B8] mt-0.5">
                Perbandingan transaksi bulanan 6 bulan terakhir
              </p>
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#263141" vertical={false} />
                <XAxis
                  dataKey="bulan"
                  stroke="#94A3B8"
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  axisLine={{ stroke: '#263141' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  stroke="#94A3B8"
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  axisLine={{ stroke: '#263141' }}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(30, 41, 59, 0.4)' }}
                  contentStyle={{
                    backgroundColor: '#121821',
                    border: '1px solid #263141',
                    borderRadius: '8px',
                    color: '#F1F5F9',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#CBD5E1' }} />
                <Bar
                  dataKey="Peminjaman"
                  fill="#7DD3FC"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={36}
                />
                <Bar
                  dataKey="Pengembalian"
                  fill="#6EE7B7"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={36}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Overdue Alert Widget */}
        <section className="rounded-xl bg-[#121821] border border-[#263141] p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#FDA4AF]" aria-hidden="true" />
              <h3 className="text-[16px] font-semibold text-[#F1F5F9]">
                Peringatan Terlambat
              </h3>
            </div>
            <span className="text-[12px] font-mono px-2 py-0.5 rounded-full bg-[#881337] text-[#FDA4AF] tabular-nums">
              {overdueLoans.length}
            </span>
          </div>

          {overdueLoans.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-3 rounded-lg bg-[#161E29] border border-[#263141]">
              <Clock className="w-8 h-8 text-[#6EE7B7] mb-2" aria-hidden="true" />
              <p className="text-[14px] font-medium text-[#F1F5F9]">
                Tidak ada keterlambatan
              </p>
              <p className="text-[12px] text-[#94A3B8] mt-1">
                Semua peminjaman aktif masih dalam batas waktu pengembalian.
              </p>
            </div>
          ) : (
            <div className="space-y-3 flex-1 overflow-y-auto max-h-[280px] pr-1">
              {overdueLoans.map((loan) => {
                const member = anggotaMap[loan.id_anggota];
                const book = bukuMap[loan.id_buku];
                return (
                  <div
                    key={loan.id_pinjam}
                    className="rounded-lg bg-[#161E29] border border-[#263141] p-3.5 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#F1F5F9] truncate">
                          {member?.nama_anggota || 'Anggota Tidak Dikenal'}
                        </p>
                        <p className="text-[12px] text-[#94A3B8] truncate">
                          {book?.judul_buku || 'Judul Tidak Dikenal'}
                        </p>
                      </div>
                      <StatusBadge
                        tone="danger"
                        label={`+${loan.hariTerlambat} Hari`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[12px] text-[#94A3B8] pt-1 border-t border-[#263141]">
                      <span className="tabular-nums">
                        Tempo: {formatTanggalID(loan.tgl_kembali_rencana)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('sirkulasi')}
                        className="text-[#7DD3FC] hover:underline font-medium"
                      >
                        Proses Kembali
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Recent 5 Activities Table */}
      <section className="rounded-xl bg-[#121821] border border-[#263141] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#263141] flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[16px] font-semibold text-[#F1F5F9]">
              Aktivitas Terbaru
            </h3>
            <p className="text-[12px] text-[#94A3B8] mt-0.5">
              5 transaksi peminjaman dan pengembalian terakhir
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('sirkulasi')}
            className="text-[13px] font-medium text-[#CBD5E1] hover:text-[#F1F5F9]"
          >
            Lihat Semua
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0E141B] border-b border-[#263141] text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Anggota</th>
                <th className="py-3 px-4">Judul Buku</th>
                <th className="py-3 px-4">Tgl Pinjam</th>
                <th className="py-3 px-4">Jatuh Tempo</th>
                <th className="py-3 px-4">Denda</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#263141] text-[13px]">
              {recentActivities.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#94A3B8]">
                    Belum ada aktivitas transaksi tercatat.
                  </td>
                </tr>
              ) : (
                recentActivities.map((loan) => {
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
                      <td className="py-3 px-4 text-[#F1F5F9] max-w-[260px] truncate">
                        {book?.judul_buku || '-'}
                      </td>
                      <td className="py-3 px-4 text-[#CBD5E1] tabular-nums whitespace-nowrap">
                        {formatTanggalID(loan.tgl_pinjam)}
                      </td>
                      <td className="py-3 px-4 text-[#CBD5E1] tabular-nums whitespace-nowrap">
                        {formatTanggalID(loan.tgl_kembali_rencana)}
                      </td>
                      <td className="py-3 px-4 text-[#F1F5F9] tabular-nums whitespace-nowrap">
                        {formatRupiah(loan.denda)}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge
                          tone={badge.tone}
                          label={badge.label}
                          Icon={badge.Icon}
                        />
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
