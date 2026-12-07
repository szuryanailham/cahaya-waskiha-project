import Faq from "../faq";

const questions = [
  {
    id: "titik-jemput",
    question: "Di mana saja titik penjemputan dan apakah ada biaya tambahan?",
    answer: "Penjemputan di wilayah DIY tersedia tanpa biaya tambahan. Titik jemput mencakup Bandara YIA, Stasiun Tugu, Stasiun Lempuyangan, Terminal Giwangan, Terminal Jombor, dan hotel di sekitar Jogja.",
  },
  {
    id: "tarif-akhir-pekan-dan-libur",
    question: "Apakah tarif berbeda pada akhir pekan atau hari libur?",
    answer: "Tarif naik 20% pada akhir pekan, libur sekolah, periode Natal dan Tahun Baru, serta hari raya.",
  },
  {
    id: "kelebihan-durasi",
    question: "Berapa biaya jika perjalanan melebihi durasi yang disepakati?",
    answer: "Perjalanan yang melebihi durasi sewa dikenakan biaya tambahan sebesar 10% per jam.",
  },
  {
    id: "perubahan-destinasi",
    question: "Apakah saya boleh mengubah destinasi wisata?",
    answer: "Ya, destinasi bisa diubah. Harga paket akan disesuaikan dengan destinasi baru yang dipilih.",
  },
  {
    id: "pemesanan-dan-pembayaran",
    question: "Bagaimana cara memesan paket wisata dan kapan batas pelunasannya?",
    answer: "Hubungi admin untuk memesan. Uang muka (DP) minimal 30% dan pelunasan dilakukan paling lambat dua hari sebelum keberangkatan (H-2).",
  },
  {
    id: "perubahan-tanggal",
    question: "Bagaimana cara mengubah tanggal perjalanan?",
    answer: "Segera hubungi admin dan sampaikan tanggal perjalanan yang baru. Konfirmasi perubahan paling lambat tiga hari sebelum keberangkatan (H-3).",
  },
  {
    id: "pembatalan",
    question: "Bagaimana jika saya ingin membatalkan perjalanan?",
    answer: "Segera hubungi admin untuk mengajukan pembatalan dan meminta konfirmasi mengenai ketentuan yang berlaku, termasuk status uang muka.",
  },
  {
    id: "fasilitas-paket",
    question: "Apa saja yang termasuk dalam Paket Mobil All-in dan Paket Wisata?",
    answer: "Paket Mobil All-in mencakup mobil, BBM, dan sopir. Paket Wisata mencakup mobil, BBM, sopir, parkir, tiket masuk destinasi wisata, dan tip sopir.",
  },
  {
    id: "biaya-terpisah",
    question: "Biaya apa saja yang dibayar terpisah?",
    answer: "Konsumsi peserta dan penginapan dibayar terpisah. Untuk Paket Mobil All-in, biaya parkir atau retribusi parkir, konsumsi sopir, tip sopir, dan tiket masuk destinasi juga dibayar terpisah.",
  },
];

export default function TourFaq() {
  return <Faq id="tanya-jawab-paket-wisata" heading="Tanya Jawab Paket Wisata" questions={questions} />;
}
