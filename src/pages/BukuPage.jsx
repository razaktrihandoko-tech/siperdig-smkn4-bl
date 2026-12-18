import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Eye,
  LayoutGrid,
  List,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { KATEGORI_BUKU, KATEGORI_WARNA } from '../data/seedData';
import { formatRupiah } from '../utils/dateUtils';
import { getStockVisualStatus, StatusBadge } from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';

const EMPTY_FORM = {
  kode_buku: '',
  judul_buku: '',
  pengarang: '',
  penerbit: '',
  tahun_terbit: 2024,
  harga_buku: 50000,
  stok: 1,
  kategori: 'Kejuruan',
};

export default function BukuPage() {
  const { bukuList, addBuku, updateBuku, deleteBuku } = useLibrary();

  const [search, setSearch] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('Semua');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const [detailBook, setDetailBook] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bukuList.filter((b) => {
      const matchKat = kategoriFilter === 'Semua' || b.kategori === kategoriFilter;
      const matchSearch =
        !q ||
        b.judul_buku.toLowerCase().includes(q) ||
        b.kode_buku.toLowerCase().includes(q) ||
        b.pengarang.toLowerCase().includes(q);
      return matchKat && matchSearch;
    });
  }, [bukuList, search, kategoriFilter]);

  const openAddModal = () => {
    setEditingBook(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setForm({
      kode_buku: book.kode_buku,
      judul_buku: book.judul_buku,
      pengarang: book.pengarang,
      penerbit: book.penerbit,
      tahun_terbit: book.tahun_terbit,
      harga_buku: book.harga_buku,
      stok: book.stok,
      kategori: book.kategori,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (
      !form.kode_buku.trim() ||
      !form.judul_buku.trim() ||
      !form.pengarang.trim() ||
      !form.penerbit.trim()
    ) {
      setFormError('Kode buku, judul, pengarang, dan penerbit wajib diisi.');
      return;
    }

    const res = editingBook
      ? updateBuku(editingBook.id_buku, form)
      : addBuku(form);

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
            Kelola Data Buku
          </h2>
          <p className="text-[14px] text-[#94A3B8] mt-1">
            Manajemen katalog buku, kategori, harga penggantian, dan ketersediaan stok.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="min-h-[42px] px-4 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[13px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-white transition-colors"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Buku</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="rounded-xl bg-[#121821] border border-[#263141] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="search-buku" className="sr-only">
              Cari judul atau kode buku
            </label>
            <Search
              className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="search-buku"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul, kode buku, atau pengarang..."
              className="w-full min-h-[40px] pl-10 pr-3.5 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#64748B]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {['Semua', ...KATEGORI_BUKU].map((kat) => {
              const active = kategoriFilter === kat;
              return (
                <button
                  key={kat}
                  type="button"
                  onClick={() => setKategoriFilter(kat)}
                  className={`min-h-[36px] px-3 rounded-lg text-[12px] font-medium border transition-colors ${
                    active
                      ? 'bg-[#F1F5F9] text-[#0B0F14] border-[#F1F5F9]'
                      : 'bg-[#161E29] text-[#94A3B8] border-[#263141] hover:text-[#F1F5F9] hover:bg-[#1E293B]'
                  }`}
                >
                  {kat}
                </button>
              );
            })}
          </div>
        </div>

        {/* View Switcher */}
        <div
          role="group"
          aria-label="Mode tampilan data buku"
          className="inline-flex rounded-lg bg-[#161E29] border border-[#263141] p-1 self-start lg:self-auto"
        >
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`min-h-[34px] px-3 rounded-md inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
              viewMode === 'table'
                ? 'bg-[#293548] text-[#F1F5F9]'
                : 'text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            <List className="w-4 h-4" aria-hidden="true" />
            <span>Tabel</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`min-h-[34px] px-3 rounded-md inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
              viewMode === 'grid'
                ? 'bg-[#293548] text-[#F1F5F9]'
                : 'text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* Table or Grid View */}
      {filteredBooks.length === 0 ? (
        <div className="rounded-xl bg-[#121821] border border-[#263141] py-12 px-4 text-center">
          <BookOpen className="w-10 h-10 text-[#64748B] mx-auto mb-3" aria-hidden="true" />
          <p className="text-[15px] font-semibold text-[#F1F5F9]">
            Tidak ada buku ditemukan
          </p>
          <p className="text-[13px] text-[#94A3B8] mt-1">
            Ubah kata kunci pencarian, kategori, atau tambahkan buku baru.
          </p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="rounded-xl bg-[#121821] border border-[#263141] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0E141B] border-b border-[#263141] text-[12px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  <th className="py-3 px-4">Kode</th>
                  <th className="py-3 px-4">Judul & Pengarang</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Tahun</th>
                  <th className="py-3 px-4">Harga</th>
                  <th className="py-3 px-4">Stok</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#263141] text-[13px]">
                {filteredBooks.map((book) => {
                  const stockBadge = getStockVisualStatus(book.stok);
                  return (
                    <tr key={book.id_buku} className="hover:bg-[#161E29]/60">
                      <td className="py-3 px-4 font-mono text-[12px] text-[#CBD5E1] whitespace-nowrap">
                        {book.kode_buku}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#F1F5F9]">{book.judul_buku}</p>
                        <p className="text-[12px] text-[#94A3B8]">
                          {book.pengarang} • {book.penerbit}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#1E293B] border border-[#263141] text-[12px] text-[#CBD5E1]">
                          {book.kategori}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#CBD5E1] tabular-nums">
                        {book.tahun_terbit}
                      </td>
                      <td className="py-3 px-4 text-[#F1F5F9] tabular-nums whitespace-nowrap">
                        {formatRupiah(book.harga_buku)}
                      </td>
                      <td className="py-3 px-4 text-[#F1F5F9] font-semibold tabular-nums">
                        {book.stok}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge
                          tone={stockBadge.tone}
                          label={stockBadge.label}
                          Icon={stockBadge.Icon}
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setDetailBook(book)}
                            aria-label={`Lihat detail ${book.judul_buku}`}
                            title="Lihat Detail"
                            className="p-2 rounded-lg bg-[#161E29] border border-[#263141] text-[#CBD5E1] hover:bg-[#1E293B] hover:text-[#F1F5F9]"
                          >
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(book)}
                            aria-label={`Ubah ${book.judul_buku}`}
                            title="Ubah Buku"
                            className="p-2 rounded-lg bg-[#161E29] border border-[#263141] text-[#CBD5E1] hover:bg-[#1E293B] hover:text-[#F1F5F9]"
                          >
                            <Pencil className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(book)}
                            aria-label={`Hapus ${book.judul_buku}`}
                            title="Hapus Buku"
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
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredBooks.map((book) => {
            const stockBadge = getStockVisualStatus(book.stok);
            const coverColor = KATEGORI_WARNA[book.kategori] || '#1E293B';
            return (
              <div
                key={book.id_buku}
                className="rounded-xl bg-[#121821] border border-[#263141] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Book Cover Placeholder */}
                  <div
                    className="h-32 p-4 flex flex-col justify-between border-b border-[#263141]"
                    style={{ backgroundColor: coverColor }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-black/35 text-[#F1F5F9]">
                        {book.kode_buku}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-white/10 text-[#F1F5F9]">
                        {book.kategori}
                      </span>
                    </div>
                    <p className="text-[14px] font-semibold text-[#F1F5F9] line-clamp-2 leading-5">
                      {book.judul_buku}
                    </p>
                  </div>

                  {/* Metadata */}
                  <div className="p-4 space-y-2">
                    <p className="text-[12px] text-[#94A3B8] truncate">
                      {book.pengarang} • {book.penerbit} ({book.tahun_terbit})
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[13px] font-semibold text-[#F1F5F9] tabular-nums">
                        {formatRupiah(book.harga_buku)}
                      </span>
                      <StatusBadge
                        tone={stockBadge.tone}
                        label={`${stockBadge.label} (${book.stok})`}
                        Icon={stockBadge.Icon}
                      />
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 bg-[#0E141B] border-t border-[#263141] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDetailBook(book)}
                    className="px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[#CBD5E1] bg-[#161E29] border border-[#263141] hover:bg-[#1E293B]"
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditModal(book)}
                    className="px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[#CBD5E1] bg-[#161E29] border border-[#263141] hover:bg-[#1E293B]"
                  >
                    Ubah
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(book)}
                    className="px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[#FDA4AF] bg-[#161E29] border border-[#263141] hover:bg-[#881337]/40"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Book Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
        >
          <div className="w-full max-w-lg rounded-xl bg-[#121821] border border-[#263141] p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 id="book-modal-title" className="text-[18px] font-semibold text-[#F1F5F9]">
                {editingBook ? 'Ubah Data Buku' : 'Tambah Buku Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup form buku"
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="buku-kode"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Kode Buku
                  </label>
                  <input
                    id="buku-kode"
                    type="text"
                    required
                    value={form.kode_buku}
                    onChange={(e) => setForm({ ...form, kode_buku: e.target.value })}
                    placeholder="Contoh: KJR-004"
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] font-mono text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="buku-kategori"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Kategori
                  </label>
                  <select
                    id="buku-kategori"
                    value={form.kategori}
                    onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  >
                    {KATEGORI_BUKU.map((kat) => (
                      <option key={kat} value={kat}>
                        {kat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="buku-judul"
                  className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                >
                  Judul Buku
                </label>
                <input
                  id="buku-judul"
                  type="text"
                  required
                  value={form.judul_buku}
                  onChange={(e) => setForm({ ...form, judul_buku: e.target.value })}
                  placeholder="Masukkan judul lengkap buku"
                  className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="buku-pengarang"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Pengarang
                  </label>
                  <input
                    id="buku-pengarang"
                    type="text"
                    required
                    value={form.pengarang}
                    onChange={(e) => setForm({ ...form, pengarang: e.target.value })}
                    placeholder="Nama pengarang"
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="buku-penerbit"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Penerbit
                  </label>
                  <input
                    id="buku-penerbit"
                    type="text"
                    required
                    value={form.penerbit}
                    onChange={(e) => setForm({ ...form, penerbit: e.target.value })}
                    placeholder="Nama penerbit"
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] focus:outline-none focus:border-[#64748B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="buku-tahun"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Tahun Terbit (1900–2026)
                  </label>
                  <input
                    id="buku-tahun"
                    type="number"
                    required
                    value={form.tahun_terbit}
                    onChange={(e) => setForm({ ...form, tahun_terbit: e.target.value })}
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] tabular-nums focus:outline-none focus:border-[#64748B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="buku-harga"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Harga Buku (Rp)
                  </label>
                  <input
                    id="buku-harga"
                    type="number"
                    min={0}
                    required
                    value={form.harga_buku}
                    onChange={(e) => setForm({ ...form, harga_buku: e.target.value })}
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] tabular-nums focus:outline-none focus:border-[#64748B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="buku-stok"
                    className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Stok
                  </label>
                  <input
                    id="buku-stok"
                    type="number"
                    min={0}
                    required
                    value={form.stok}
                    onChange={(e) => setForm({ ...form, stok: e.target.value })}
                    className="w-full min-h-[40px] px-3 rounded-lg bg-[#161E29] border border-[#263141] text-[13px] text-[#F1F5F9] tabular-nums focus:outline-none focus:border-[#64748B]"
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
                  {editingBook ? 'Simpan Perubahan' : 'Simpan Buku'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Book Modal */}
      {detailBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-book-title"
        >
          <div className="w-full max-w-md rounded-xl bg-[#121821] border border-[#263141] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="font-mono text-[12px] text-[#94A3B8]">
                  {detailBook.kode_buku}
                </span>
                <h3 id="detail-book-title" className="text-[18px] font-semibold text-[#F1F5F9] mt-0.5">
                  {detailBook.judul_buku}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailBook(null)}
                aria-label="Tutup detail buku"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E293B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <dl className="divide-y divide-[#263141] text-[13px]">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Kategori</dt>
                <dd className="text-[#F1F5F9] font-medium">{detailBook.kategori}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Pengarang</dt>
                <dd className="text-[#F1F5F9] text-right">{detailBook.pengarang}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Penerbit</dt>
                <dd className="text-[#F1F5F9] text-right">{detailBook.penerbit}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Tahun Terbit</dt>
                <dd className="text-[#F1F5F9] tabular-nums">{detailBook.tahun_terbit}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Harga Buku</dt>
                <dd className="text-[#F1F5F9] tabular-nums">
                  {formatRupiah(detailBook.harga_buku)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#94A3B8]">Stok Tersedia</dt>
                <dd className="text-[#F1F5F9] font-semibold tabular-nums">
                  {detailBook.stok} eksemplar
                </dd>
              </div>
            </dl>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setDetailBook(null)}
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
        title="Hapus Data Buku?"
        message={
          deleteTarget
            ? `Buku "${deleteTarget.judul_buku}" (${deleteTarget.kode_buku}) akan dihapus permanen dari katalog.`
            : ''
        }
        confirmLabel="Ya, Hapus Buku"
        variant="danger"
        onConfirm={() => {
          if (deleteTarget) deleteBuku(deleteTarget.id_buku);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
