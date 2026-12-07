import Faq from "./faq";

const questions = [
  {
    question: "Wilayah mana saja yang tercakup dalam tarif paket 12 jam di DIY?",
    answer:
      "Tarif paket 12 jam berlaku di seluruh Daerah Istimewa Yogyakarta (DIY), meliputi Kota Yogyakarta, Sleman, Bantul, Kulon Progo, dan Gunungkidul. Perjalanan ke pantai di Gunungkidul dikenakan tambahan Rp 50.000.",
  },
  {
    question: "Bagaimana tarif sewa untuk perjalanan di luar DIY?",
    answer: "Tarif perjalanan di luar DIY disesuaikan dengan kota tujuan dan jenis armada yang digunakan.",
  },
  {
    question: "Kapan durasi sewa dimulai dan berapa biaya tambahannya?",
    answer:
      "Durasi 12 jam dihitung sejak kendaraan siap di lokasi penjemputan. Jika melebihi 12 jam, biaya tambahan sebesar 10% dari harga sewa per jam berlaku untuk semua armada.",
  },
  {
    question: "Apa saja yang termasuk dalam harga sewa?",
    answer:
      "Tarif paket 12 jam di DIY mencakup kendaraan, sopir, dan BBM. Adapun biaya parkir, tol, retribusi, konsumsi sopir, dan tip sopir ditanggung penyewa di luar tarif sewa.",
  },
  {
    question: "Di mana saja saya bisa dijemput?",
    answer:
      "Penjemputan tersedia sesuai permintaan tanpa biaya tambahan, termasuk di Bandara YIA, Stasiun Tugu, Stasiun Lempuyangan, hotel, atau homestay.",
  },
];

export default function RentalFaq() {
  return <Faq id="ketentuan-sewa" heading="Tanya Jawab Sewa Mobil" questions={questions} />;
}
