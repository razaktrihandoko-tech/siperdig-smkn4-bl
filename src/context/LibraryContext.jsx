import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createSeedData } from '../data/seedData';
import { diffDaysISO } from '../utils/dateUtils';
import { hitungDenda } from '../utils/hitungDenda';

const STORAGE_KEYS = {
  petugas: 'siperdig_petugas',
  anggota: 'siperdig_anggota',
  buku: 'siperdig_buku',
  peminjaman: 'siperdig_peminjaman',
  session: 'siperdig_session',
};

function loadOrSeed(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to seed on malformed storage
  }
  localStorage.setItem(key, JSON.stringify(fallback));
  return fallback;
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.session);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const initialSeed = createSeedData();

  const [petugasList, setPetugasList] = useState(() =>
    loadOrSeed(STORAGE_KEYS.petugas, initialSeed.petugas)
  );
  const [bukuList, setBukuList] = useState(() =>
    loadOrSeed(STORAGE_KEYS.buku, initialSeed.buku)
  );
  const [anggotaList, setAnggotaList] = useState(() =>
    loadOrSeed(STORAGE_KEYS.anggota, initialSeed.anggota)
  );
  const [peminjamanList, setPeminjamanList] = useState(() =>
    loadOrSeed(STORAGE_KEYS.peminjaman, initialSeed.peminjaman)
  );
  const [currentUser, setCurrentUser] = useState(() => loadSession());
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.petugas, JSON.stringify(petugasList));
  }, [petugasList]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.buku, JSON.stringify(bukuList));
  }, [bukuList]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.anggota, JSON.stringify(anggotaList));
  }, [anggotaList]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.peminjaman, JSON.stringify(peminjamanList));
  }, [peminjamanList]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.session);
    }
  }, [currentUser]);

  const addToast = useCallback((type, title, message = '') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Auth
  const login = useCallback(
    (username, password) => {
      const uname = (username || '').trim();
      const pass = password || '';
      if (!uname || !pass) {
        return { ok: false, error: 'Username dan password wajib diisi.' };
      }
      const matched = petugasList.find(
        (p) => p.username === uname && p.password === pass
      );
      if (!matched) {
        return { ok: false, error: 'Username atau password salah' };
      }
      const sessionUser = {
        id_petugas: matched.id_petugas,
        username: matched.username,
        nama_petugas: matched.nama_petugas,
      };
      setCurrentUser(sessionUser);
      addToast('success', 'Berhasil Masuk', `Selamat datang, ${matched.nama_petugas}.`);
      return { ok: true, user: sessionUser };
    },
    [petugasList, addToast]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    addToast('info', 'Keluar Sistem', 'Sesi petugas telah diakhiri.');
  }, [addToast]);

  // CRUD Buku
  const addBuku = useCallback(
    (payload) => {
      const kode = payload.kode_buku.trim().toUpperCase();
      if (bukuList.some((b) => b.kode_buku.toUpperCase() === kode)) {
        return { ok: false, error: `Kode buku "${kode}" sudah terdaftar.` };
      }
      const tahun = Number(payload.tahun_terbit);
      if (Number.isNaN(tahun) || tahun < 1900 || tahun > 2026) {
        return { ok: false, error: 'Tahun terbit harus berada pada rentang 1900–2026.' };
      }
      const harga = Number(payload.harga_buku);
      const stok = Number(payload.stok);
      if (Number.isNaN(harga) || harga < 0) {
        return { ok: false, error: 'Harga buku tidak boleh kurang dari 0.' };
      }
      if (Number.isNaN(stok) || stok < 0) {
        return { ok: false, error: 'Stok buku tidak boleh kurang dari 0.' };
      }

      const newBook = {
        id_buku: `BK-${Date.now().toString().slice(-6)}`,
        kode_buku: kode,
        judul_buku: payload.judul_buku.trim(),
        pengarang: payload.pengarang.trim(),
        penerbit: payload.penerbit.trim(),
        tahun_terbit: tahun,
        harga_buku: harga,
        stok,
        kategori: payload.kategori,
      };
      setBukuList((prev) => [newBook, ...prev]);
      addToast('success', 'Buku Ditambahkan', `"${newBook.judul_buku}" berhasil disimpan.`);
      return { ok: true, data: newBook };
    },
    [bukuList, addToast]
  );

  const updateBuku = useCallback(
    (id_buku, payload) => {
      const kode = payload.kode_buku.trim().toUpperCase();
      if (
        bukuList.some(
          (b) => b.id_buku !== id_buku && b.kode_buku.toUpperCase() === kode
        )
      ) {
        return { ok: false, error: `Kode buku "${kode}" sudah digunakan buku lain.` };
      }
      const tahun = Number(payload.tahun_terbit);
      if (Number.isNaN(tahun) || tahun < 1900 || tahun > 2026) {
        return { ok: false, error: 'Tahun terbit harus berada pada rentang 1900–2026.' };
      }
      const harga = Number(payload.harga_buku);
      const stok = Number(payload.stok);
      if (Number.isNaN(harga) || harga < 0) {
        return { ok: false, error: 'Harga buku tidak boleh kurang dari 0.' };
      }
      if (Number.isNaN(stok) || stok < 0) {
        return { ok: false, error: 'Stok buku tidak boleh kurang dari 0.' };
      }

      setBukuList((prev) =>
        prev.map((b) =>
          b.id_buku === id_buku
            ? {
                ...b,
                kode_buku: kode,
                judul_buku: payload.judul_buku.trim(),
                pengarang: payload.pengarang.trim(),
                penerbit: payload.penerbit.trim(),
                tahun_terbit: tahun,
                harga_buku: harga,
                stok,
                kategori: payload.kategori,
              }
            : b
        )
      );
      addToast('success', 'Buku Diperbarui', `Data buku "${payload.judul_buku.trim()}" diperbarui.`);
      return { ok: true };
    },
    [bukuList, addToast]
  );

  const deleteBuku = useCallback(
    (id_buku) => {
      const sedangDipinjam = peminjamanList.some(
        (p) => p.id_buku === id_buku && p.status === 'Dipinjam'
      );
      if (sedangDipinjam) {
        addToast(
          'danger',
          'Gagal Menghapus Buku',
          'Buku tidak dapat dihapus karena masih berstatus Dipinjam.'
        );
        return {
          ok: false,
          error: 'Buku tidak dapat dihapus karena masih berstatus Dipinjam.',
        };
      }
      const target = bukuList.find((b) => b.id_buku === id_buku);
      setBukuList((prev) => prev.filter((b) => b.id_buku !== id_buku));
      addToast(
        'success',
        'Buku Dihapus',
        target ? `"${target.judul_buku}" telah dihapus.` : 'Data buku dihapus.'
      );
      return { ok: true };
    },
    [peminjamanList, bukuList, addToast]
  );

  // CRUD Anggota
  const addAnggota = useCallback(
    (payload) => {
      const nisn = payload.nisn.trim();
      if (anggotaList.some((a) => a.nisn === nisn)) {
        return { ok: false, error: `NISN "${nisn}" sudah terdaftar.` };
      }
      const newMember = {
        id_anggota: `AGT-${Date.now().toString().slice(-6)}`,
        nisn,
        nama_anggota: payload.nama_anggota.trim(),
        kelas: payload.kelas.trim(),
        no_hp: payload.no_hp.trim(),
      };
      setAnggotaList((prev) => [newMember, ...prev]);
      addToast('success', 'Anggota Ditambahkan', `${newMember.nama_anggota} terdaftar.`);
      return { ok: true, data: newMember };
    },
    [anggotaList, addToast]
  );

  const updateAnggota = useCallback(
    (id_anggota, payload) => {
      const nisn = payload.nisn.trim();
      if (anggotaList.some((a) => a.id_anggota !== id_anggota && a.nisn === nisn)) {
        return { ok: false, error: `NISN "${nisn}" sudah digunakan anggota lain.` };
      }
      setAnggotaList((prev) =>
        prev.map((a) =>
          a.id_anggota === id_anggota
            ? {
                ...a,
                nisn,
                nama_anggota: payload.nama_anggota.trim(),
                kelas: payload.kelas.trim(),
                no_hp: payload.no_hp.trim(),
              }
            : a
        )
      );
      addToast('success', 'Anggota Diperbarui', `Data ${payload.nama_anggota.trim()} diperbarui.`);
      return { ok: true };
    },
    [anggotaList, addToast]
  );

  const deleteAnggota = useCallback(
    (id_anggota) => {
      const punyaPinjamanAktif = peminjamanList.some(
        (p) => p.id_anggota === id_anggota && p.status === 'Dipinjam'
      );
      if (punyaPinjamanAktif) {
        addToast(
          'danger',
          'Gagal Menghapus Anggota',
          'Anggota masih memiliki buku berstatus Dipinjam.'
        );
        return {
          ok: false,
          error: 'Anggota masih memiliki peminjaman aktif.',
        };
      }
      const target = anggotaList.find((a) => a.id_anggota === id_anggota);
      setAnggotaList((prev) => prev.filter((a) => a.id_anggota !== id_anggota));
      addToast(
        'success',
        'Anggota Dihapus',
        target ? `Data ${target.nama_anggota} telah dihapus.` : 'Anggota dihapus.'
      );
      return { ok: true };
    },
    [peminjamanList, anggotaList, addToast]
  );

  // Sirkulasi: Peminjaman & Pengembalian
  const createPeminjaman = useCallback(
    ({ id_anggota, id_buku, tgl_pinjam, tgl_kembali_rencana }) => {
      const book = bukuList.find((b) => b.id_buku === id_buku);
      const member = anggotaList.find((a) => a.id_anggota === id_anggota);
      if (!member) {
        return { ok: false, error: 'Pilih anggota peminjam terlebih dahulu.' };
      }
      if (!book) {
        return { ok: false, error: 'Pilih buku yang akan dipinjam terlebih dahulu.' };
      }
      if (!tgl_pinjam || !tgl_kembali_rencana) {
        return { ok: false, error: 'Tanggal pinjam dan rencana kembali wajib diisi.' };
      }
      if (diffDaysISO(tgl_pinjam, tgl_kembali_rencana) < 0) {
        return {
          ok: false,
          error: 'Tanggal rencana kembali tidak boleh lebih awal dari tanggal pinjam.',
        };
      }
      if (book.stok <= 0) {
        addToast('danger', 'Stok buku habis', `"${book.judul_buku}" tidak memiliki stok tersedia.`);
        return { ok: false, error: 'Stok buku habis' };
      }

      const newLoan = {
        id_pinjam: `PJM-${Date.now().toString().slice(-5)}`,
        id_anggota,
        id_buku,
        tgl_pinjam,
        tgl_kembali_rencana,
        tgl_kembali_aktual: null,
        denda: 0,
        status: 'Dipinjam',
      };

      setPeminjamanList((prev) => [newLoan, ...prev]);
      setBukuList((prev) =>
        prev.map((b) => (b.id_buku === id_buku ? { ...b, stok: Math.max(0, b.stok - 1) } : b))
      );
      addToast(
        'success',
        'Peminjaman Dicatat',
        `${member.nama_anggota} meminjam "${book.judul_buku}".`
      );
      return { ok: true, data: newLoan };
    },
    [bukuList, anggotaList, addToast]
  );

  const processPengembalian = useCallback(
    ({ id_pinjam, tgl_kembali_aktual, kondisiBuku }) => {
      const loan = peminjamanList.find((p) => p.id_pinjam === id_pinjam);
      if (!loan || loan.status !== 'Dipinjam') {
        return { ok: false, error: 'Transaksi peminjaman aktif tidak ditemukan.' };
      }
      if (!tgl_kembali_aktual) {
        return { ok: false, error: 'Tanggal kembali aktual wajib diisi.' };
      }
      if (diffDaysISO(loan.tgl_pinjam, tgl_kembali_aktual) < 0) {
        return {
          ok: false,
          error: 'Tanggal kembali aktual tidak boleh lebih awal dari tanggal pinjam.',
        };
      }

      const book = bukuList.find((b) => b.id_buku === loan.id_buku);
      const hargaBuku = book ? book.harga_buku : 0;
      const selisihHari = diffDaysISO(loan.tgl_kembali_rencana, tgl_kembali_aktual);
      const denda = hitungDenda(selisihHari, kondisiBuku, hargaBuku);
      const newStatus = kondisiBuku === 'Hilang' ? 'Hilang' : 'Dikembalikan';

      setPeminjamanList((prev) =>
        prev.map((p) =>
          p.id_pinjam === id_pinjam
            ? {
                ...p,
                tgl_kembali_aktual,
                denda,
                status: newStatus,
              }
            : p
        )
      );

      if (kondisiBuku === 'Baik' && book) {
        setBukuList((prev) =>
          prev.map((b) => (b.id_buku === book.id_buku ? { ...b, stok: b.stok + 1 } : b))
        );
      }

      addToast(
        kondisiBuku === 'Hilang' ? 'warning' : 'success',
        kondisiBuku === 'Hilang' ? 'Buku Dilaporkan Hilang' : 'Pengembalian Berhasil',
        `Transaksi ${id_pinjam} selesai dengan status ${newStatus}.`
      );
      return { ok: true, denda, status: newStatus };
    },
    [peminjamanList, bukuList, addToast]
  );

  // Reset Data Demo
  const resetDemoData = useCallback(() => {
    const fresh = createSeedData();
    setPetugasList(fresh.petugas);
    setBukuList(fresh.buku);
    setAnggotaList(fresh.anggota);
    setPeminjamanList(fresh.peminjaman);
    addToast(
      'info',
      'Data Demo Dipulihkan',
      'Memulihkan 8 buku, 6 anggota, 6 transaksi, dan akun demo Andy.'
    );
  }, [addToast]);

  return (
    <LibraryContext.Provider
      value={{
        petugasList,
        bukuList,
        anggotaList,
        peminjamanList,
        currentUser,
        toasts,
        dismissToast,
        addToast,
        login,
        logout,
        addBuku,
        updateBuku,
        deleteBuku,
        addAnggota,
        updateAnggota,
        deleteAnggota,
        createPeminjaman,
        processPengembalian,
        resetDemoData,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibrary must be used inside LibraryProvider');
  }
  return ctx;
}
