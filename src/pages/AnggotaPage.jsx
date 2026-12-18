import React, { useMemo, useState } from 'react';
import { History, Pencil, Plus, Search, Trash2, Users, X } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { formatRupiah, formatTanggalID, getTodayISO } from '../utils/dateUtils';
import { getLoanVisualStatus, StatusBadge } from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';

const EMPTY_FORM = {
  nisn: '',
  nama_anggota: '',
  kelas: '',
  no_hp: '',
};

export default function AnggotaPage() {
  const {
    anggotaList,
    bukuList,
    peminjamanList,
    addAnggota,
    updateAnggota,
    deleteAnggota,
  } = useLibrary();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const [historyMember, setHistoryMember] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const today = getTodayISO();

  const bukuMap = useMemo(
    () => Object.fromEntries(bukuList.map((b) => [b.id_buku, b])),
    [bukuList]
  );

  const activeLoanCounts = useMemo(() => {
    const counts = {};
    for (const p of peminjamanList) {
      if (p.status === 'Dipinjam') {
        counts[p.id_anggota] = (counts[p.id_anggota] || 0) + 1;
      }
    }
    return counts;
  }, [peminjamanList]);

  const filteredMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return anggotaList.filter((a) => {
      if (!q) return true;
      return (
        a.nama_anggota.toLowerCase().includes(q) ||
        a.nisn.toLowerCase().includes(q) ||
        a.kelas.toLowerCase().includes(q)
      );
    });
  }, [anggotaList, search]);

  const historyLoans = useMemo(() => {
    if (!historyMember) return [];
    return peminjamanList
      .filter((p) => p.id_anggota === historyMember.id_anggota)
      .sort((a, b) => (b.tgl_pinjam || '').localeCompare(a.tgl_pinjam || ''));
  }, [historyMember, peminjamanList]);

  const openAddModal = () => {
    setEditingMember(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (member) => {
    setEditingMember(member);
    setForm({
      nisn: member.nisn,
      nama_anggota: member.nama_anggota,
      kelas: member.kelas,
      no_hp: member.no_hp,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (
      !form.nisn.trim() ||
      !form.nama_anggota.trim() ||
      !form.kelas.trim() ||
      !form.no_hp.trim()
    ) {
      setFormError('Semua field anggota (NISN, nama, kelas, no HP) wajib diisi.');
      return;
    }

    const res = editingMember
      ? updateAnggota(editingMember.id_anggota, form)
      : addAnggota(form);

    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-[24px] leading-8 font-semibold text-[#F1F5F9]">
            Kelola Data Anggota
          </h2>
          <p className="text-[14px] text-[#94A3B8] mt-1">
            Daftar siswa anggota perpustakaan beserta jumlah pinjaman aktif dan riwayat.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="min-h-[42px] px-4 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[13px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-white transition-colors"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Anggota</span>
        </button>
      </div>

      {/* Search */}
      <div className="rounded-xl bg-[#121821] border border-[#263141] p-4">
        <div className="relative max-w-md">
          <label htmlFor="search-anggota" className="sr-only">
            Cari anggota berdasarkan nama, NISN, atau kelas
          </label>
          <Search
            className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="search-anggota"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama siswa, NISN, atau kelas..."
            className="w-full min-h-[40px] pl-10 pr-3.5 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#64748B]"
          />
        </div>
      </div>

      {/* Members Table */}
      {filteredMembers.length === 0 ? (
        <div className="rounded-xl bg-[#121821] border border-[#263141] py-12 px-4 text-center">
          <Users className="w-10 h-10 text-[#64748B] mx-auto mb-3" aria-hidden="true" />
          <p className="text-[15px] font-semibold text-[#F1F5F9]">
            Tidak ada anggota ditemukan
          </p>
          <p className="text-[13px] text-[#94A3B8] mt-1">
            Periksa kata kunci pencarian atau daftarkan anggota baru.
          </p>
        </div>
      ) : (
        <div className="rounded-xl bg-[#121821] border border-[#263141] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0E141B] border-b border-[#263141] text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  <th className="py-3 px-4">NISN</th>
                  <th className="py-3 px-4">Nama Lengkap</th>
                  <th className="py-3 px-4">Kelas</th>
                  <th className="py-3 px-4">No. HP</th>
                  <th className="py-3 px-4">Sedang Dipinjam</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#263141] text-[13px]">
                {filteredMembers.map((member) => {
                  const activeCount = activeLoanCounts[member.id_anggota] || 0;
                  return (
                    <tr key={member.id_anggota} className="hover:bg-[#161E29]/60">
                      <td className="py-3 px-4 font-mono text-[12px] text-[#CBD5E1] tabular-nums">
                        {member.nisn}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#F1F5F9]">
                        {member.nama_anggota}
                      </td>
                      <td className="py-3 px-4 text-[#CBD5E1]">{member.kelas}</td>
                      <td className="py-3 px-4 font-mono text-[12px] text-[#94A3B8] tabular-nums">
                        {member.no_hp}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-semibold tabular-nums ${
                            activeCount > 0
                              ? 'bg-[#0C4A6E] text-[#7DD3FC]'
                              : 'bg-[#1E293B] text-[#94A3B8]'
                          }`}
                        >
                          {activeCount} buku
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setHistoryMember(member)}
                            className="px-2.5 py-1.5 rounded-lg bg-[#161E29] border border-[#263141] text-[12px] font-medium text-[#CBD5E1] hover:bg-[#1E293B] hover:text-[#F1F5F9] inline-flex items-center gap-1.5"
                          >
                            <History className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Riwayat</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(member)}
                            aria-label={`Ubah ${member.nama_anggota}`}
                            title="Ubah Anggota"
                            className="p-2 rounded-lg bg-[#161E29] border border-[#263141] text-[#CBD5E1] hover:bg-[#1E293B] hover:text-[#F1F5F9]"
                          >
                            <Pencil className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(member)}
                            aria-label={`Hapus ${member.nama_anggota}`}
                            title="Hapus Anggota"
                            className="p-2 rounded-lg bg-[#161E29] border border-[#263141] text-[#FDA4AF] hover:bg-[#881337]/50"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Member Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
        >
          <div className="w-full max-w-md rounded-xl bg-[#121821] border border-[#263141] p-6 shadow-xl">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 id="member-modal-title" className="text-[18px] font-semibold text-[#F1F5F9]">
                {editingMember ? 'Ubah Data Anggota' : 'Tambah Anggota Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup form anggota"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E293B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 rounded-lg bg-[#881337]/70 border border-[#FDA4AF]/35 px-3.5 py-2.5 text-[13px] text-[#FDA4AF]"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="anggota-nisn"
                  className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                >
                  NISN (Unik)
                </label>
                <input
                  id="anggota-nisn"
                  type="text"
                  required
                  value={form.nisn}
                  onChange={(e) => setForm({ ...form, nisn: e.target.value })}
                  placeholder="Contoh: 0081234507"
                  className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] font-mono text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                />
              </div>

              <div>
                <label
                  htmlFor="anggota-nama"
                  className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="anggota-nama"
                  type="text"
                  required
                  value={form.nama_anggota}
                  onChange={(e) => setForm({ ...form, nama_anggota: e.target.value })}
                  placeholder="Nama lengkap siswa"
                  className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="anggota-kelas"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Kelas
                  </label>
                  <input
                    id="anggota-kelas"
                    type="text"
                    required
                    value={form.kelas}
                    onChange={(e) => setForm({ ...form, kelas: e.target.value })}
                    placeholder="Contoh: XI RPL 1"
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="anggota-hp"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    No. HP
                  </label>
                  <input
                    id="anggota-hp"
                    type="text"
                    required
                    value={form.no_hp}
                    onChange={(e) => setForm({ ...form, no_hp: e.target.value })}
                    placeholder="08xxxxxxxxxx"
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] font-mono text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[40px] px-4 rounded-lg bg-[#1E293B] border border-[#263141] text-[13px] font-medium text-[#F1F5F9] hover:bg-[#293548]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-4 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[13px] font-semibold hover:bg-white"
                >
                  {editingMember ? 'Simpan Perubahan' : 'Simpan Anggota'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Transaction History Modal */}
      {historyMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-modal-title"
        >
          <div className="w-full max-w-2xl rounded-xl bg-[#121821] border border-[#263141] p-6 shadow-xl max-h-[85vh] flex flex-col">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 id="history-modal-title" className="text-[18px] font-semibold text-[#F1F5F9]">
                  Riwayat Peminjaman — {historyMember.nama_anggota}
                </h3>
                <p className="text-[13px] text-[#94A3B8] mt-0.5">
                  NISN <span className="font-mono">{historyMember.nisn}</span> • Kelas{' '}
                  {historyMember.kelas}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHistoryMember(null)}
                aria-label="Tutup riwayat anggota"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E293B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto border border-[#263141] rounded-lg">
              {historyLoans.length === 0 ? (
                <div className="py-10 text-center text-[13px] text-[#94A3B8]">
                  Siswa ini belum memiliki riwayat peminjaman.
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0E141B] border-b border-[#263141] text-[12px] font-semibold text-[#94A3B8]">
                      <th className="py-2.5 px-3">Buku</th>
                      <th className="py-2.5 px-3">Pinjam</th>
                      <th className="py-2.5 px-3">Kembali</th>
                      <th className="py-2.5 px-3">Denda</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#263141] text-[12px]">
                    {historyLoans.map((loan) => {
                      const book = bukuMap[loan.id_buku];
                      const badge = getLoanVisualStatus(loan, today);
                      return (
                        <tr key={loan.id_pinjam}>
                          <td className="py-2.5 px-3 text-[#F1F5F9] font-medium">
                            {book?.judul_buku || '-'}
                          </td>
                          <td className="py-2.5 px-3 text-[#CBD5E1] tabular-nums whitespace-nowrap">
                            {formatTanggalID(loan.tgl_pinjam)}
                          </td>
                          <td className="py-2.5 px-3 text-[#CBD5E1] tabular-nums whitespace-nowrap">
                            {loan.tgl_kembali_aktual
                              ? formatTanggalID(loan.tgl_kembali_aktual)
                              : `Tempo ${formatTanggalID(loan.tgl_kembali_rencana)}`}
                          </td>
                          <td className="py-2.5 px-3 text-[#F1F5F9] tabular-nums whitespace-nowrap">
                            {formatRupiah(loan.denda)}
                          </td>
                          <td className="py-2.5 px-3">
                            <StatusBadge
                              tone={badge.tone}
                              label={badge.label}
                              Icon={badge.Icon}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setHistoryMember(null)}
                className="min-h-[40px] px-4 rounded-lg bg-[#1E293B] border border-[#263141] text-[13px] font-medium text-[#F1F5F9] hover:bg-[#293548]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Hapus Data Anggota?"
        message={
          deleteTarget
            ? `Data siswa "${deleteTarget.nama_anggota}" (NISN: ${deleteTarget.nisn}) akan dihapus.`
            : ''
        }
        confirmLabel="Ya, Hapus Anggota"
        variant="danger"
        onConfirm={() => {
          if (deleteTarget) deleteAnggota(deleteTarget.id_anggota);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
