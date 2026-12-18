/**
 * Menghitung denda pengembalian buku perpustakaan (White-Box Basis Path).
 *
 * @param {number} selisihHari - Selisih hari keterlambatan (tgl_kembali_aktual - tgl_kembali_rencana).
 * @param {"Baik" | "Hilang"} statusBuku - Kondisi buku saat dikembalikan.
 * @param {number} hargaBuku - Harga buku (Rupiah) untuk penggantian buku hilang.
 * @param {number} [tarifPerHari=1000] - Tarif denda keterlambatan per hari.
 * @returns {number} Total denda dalam Rupiah.
 */
export function hitungDenda(selisihHari, statusBuku, hargaBuku, tarifPerHari = 1000) {
  let denda = 0;
  if (statusBuku === "Hilang") {
    denda = hargaBuku;
  } else if (selisihHari > 0) {
    denda = selisihHari * tarifPerHari;
  } else {
    denda = 0;
  }
  return denda;
}
