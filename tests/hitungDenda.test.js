import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { hitungDenda } from '../src/utils/hitungDenda.js';

describe('White-Box Basis Path Testing: hitungDenda (V(G) = 3)', () => {
  it('BP-1: Jalur buku Hilang mengembalikan denda sebesar hargaBuku', () => {
    const hasil = hitungDenda(0, 'Hilang', 50000);
    assert.equal(hasil, 50000);
  });

  it('BP-2: Jalur buku Baik & terlambat > 0 hari mengembalikan selisihHari * tarifPerHari', () => {
    const hasil = hitungDenda(4, 'Baik', 50000);
    assert.equal(hasil, 4000);
  });

  it('BP-3: Jalur buku Baik & tepat waktu (selisihHari <= 0) mengembalikan 0', () => {
    const hasil = hitungDenda(0, 'Baik', 50000);
    assert.equal(hasil, 0);
  });
});
