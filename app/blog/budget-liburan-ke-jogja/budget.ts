import { sumExpenses, type Expense } from "../article-tables";

export const tickets: Expense[] = [
  { name: "Taman Sari", detail: "Hari 1 · 2 dewasa dan 2 anak", amount: 50000 },
  { name: "Keraton Yogyakarta", detail: "Hari 1 · 2 dewasa dan 2 anak", amount: 50000 },
  { name: "Taman Pintar", detail: "Hari 1 · Gedung Oval & Kotak", amount: 76000 },
  { name: "Pantai Drini dan Pantai Sadranan", detail: "Hari 2 · Asumsi satu kali retribusi", amount: 60000 },
  { name: "Wahana wisata air", detail: "Hari 2 · Alokasi keluarga", amount: 100000 },
  { name: "Museum Ullen Sentalu", detail: "Hari 3 · Tur Adiluhung Mataram", amount: 200000 },
  { name: "Tlogo Putri", detail: "Hari 3 · Termasuk retribusi Kaliurang", amount: 44000 },
  { name: "Malioboro", detail: "Hari 3 · Akses kawasan", amount: 0 },
];

export const expenses: Expense[] = [
  { name: "Rental mobil", detail: "Avanza/Xenia, sopir, dan BBM · Rp550.000 × 3 hari", amount: 1650000 },
  { name: "Biaya tambahan", detail: "Kawasan pantai Gunungkidul", amount: 50000 },
  { name: "Penginapan", detail: "Rp400.000 × 2 malam", amount: 800000 },
  { name: "Konsumsi keluarga", detail: "Rp300.000 × 3 hari", amount: 900000 },
  { name: "Tiket dan wahana wisata", detail: "Seluruh destinasi selama 3 hari", amount: sumExpenses(tickets) },
  { name: "Parkir kendaraan", detail: "Selama 3 hari", amount: 60000 },
  { name: "Oleh-oleh", detail: "Belanja di Malioboro", amount: 200000 },
  { name: "Dana cadangan", detail: "Kebutuhan tambahan", amount: 300000 },
];
