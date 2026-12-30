import Faq from "./faq";

const questions = [
  {
    question: "Wilayah mana saja yang tercakup dalam tarif paket rental 12 jam?",
    answer:
      "Paket rental mobil 12 jam Cahaya Waskitha Jogja berlaku di seluruh wilayah DIY, meliputi Kota Yogyakarta, Sleman, Bantul, Kulon Progo, dan Gunungkidul. Khusus perjalanan menuju kawasan pantai Gunungkidul, dikenakan tambahan Rp50.000 untuk kebutuhan operasional armada dan sopir.",
  },
  {
    question: "Apakah Cahaya Waskitha Jogja melayani rental mobil ke luar kota?",
    answer:
      "Tentu! Kami siap menemani perjalanan Anda, baik untuk liburan keluarga maupun perjalanan dinas ke luar kota Jogja. Tarif sewa disesuaikan dengan daerah tujuan dan pilihan armada. Silakan hubungi admin untuk mendapatkan estimasi biaya sesuai kebutuhan perjalanan Anda.",
  },
  {
    question: "Kapan durasi rental dimulai dan berapa biaya overtime?",
    answer:
      "Durasi rental 12 jam dimulai sejak armada tiba di lokasi penjemputan yang telah disepakati. Apabila perjalanan melebihi durasi tersebut, akan dikenakan biaya overtime sebesar 10% dari harga sewa armada.",
  },
  {
    question: "Apa saja yang termasuk dalam harga sewa mobil?",
    answer:
      "Paket rental mobil Jogja selama 12 jam sudah mencakup kendaraan, layanan sopir, dan BBM sesuai cakupan wilayah. Anda dapat menikmati perjalanan tanpa repot menyetir sendiri.\n\nBiaya parkir, tol, retribusi, konsumsi sopir, dan tip sopir belum termasuk dalam harga paket.",
  },
  {
    question: "Di mana saja saya bisa dijemput?",
    answer:
      "Kami menyediakan layanan penjemputan yang fleksibel sesuai kebutuhan perjalanan Anda, mulai dari Bandara YIA, Stasiun Tugu, Stasiun Lempuyangan, hotel, homestay, hingga lokasi lain yang telah disepakati bersama admin.\n\nSetibanya di Jogja, Anda dapat langsung memulai perjalanan bersama Cahaya Waskitha Jogja tanpa repot mencari transportasi.",
  },
];

export default function RentalFaq() {
  return <Faq id="ketentuan-sewa" heading="Tanya Jawab Sewa Mobil" questions={questions} />;
}
