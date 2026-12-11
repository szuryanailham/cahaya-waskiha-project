export const oneDayTours = [
  {
    name: "Paket Wisata 1",
    image: "1-borobudor.png",
    destinations: ["Borobudur", "Lava Tour Merapi", "Ledok Sambi", "Malioboro"],
    pricing: [[2, "Rp 856.000"], [4, "Rp 556.000"], [6, "Rp 576.000"], [10, "Rp 546.000"]],
  },
  {
    name: "Paket Wisata 2",
    image: "2-merapi-adventure.png",
    destinations: ["Lava Tour Merapi", "Prambanan", "Tebing Breksi", "Obelix Hills / HeHa Sky View"],
    pricing: [[2, "Rp 850.000"], [4, "Rp 483.000"], [6, "Rp 466.000"], [10, "Rp 478.000"]],
  },
  {
    name: "Paket Wisata 3",
    image: "6-goa-pindul.png",
    destinations: ["Goa Pindul", "Air Terjun Sri Gethuk", "HeHa Sky View"],
    pricing: [[2, "Rp 720.000"], [4, "Rp 480.000"], [8, "Rp 420.000"], [10, "Rp 396.000"]],
  },
  {
    name: "Paket Wisata 4",
    image: "7-pantai-timpang.png",
    imageAlt: "Gondola kuning di tebing Pantai Timang, Gunungkidul",
    destinations: ["Pantai Timang", "Pantai Sadranan", "On The Rock", "Pantai Drini"],
    pricing: [[2, "Rp 858.000"], [4, "Rp 483.000"], [6, "Rp 468.000"], [10, "Rp 426.000"]],
  },
  {
    name: "Paket Wisata 5",
    image: "1-borobudor.png",
    destinations: ["Ibarbo", "Candi Borobudur", "VW Safari", "Gereja Ayam"],
    pricing: [[2, "Rp 1.338.000"], [4, "Rp 813.000"], [6, "Rp 648.000"], [10, "Rp 606.000"]],
  },
  {
    name: "Paket Wisata 6",
    image: "4-pantain-selatan- 1.png",
    destinations: ["Hutan Pinus", "Pantai Sili", "Obelix Sea View", "Parangtritis"],
    pricing: [[2, "Rp 594.000"], [4, "Rp 494.000"], [6, "Rp 294.000"], [10, "Rp 270.000"]],
  },
  {
    name: "Paket Wisata 7",
    image: "11-hutan-pinus.png",
    imageAlt: "Hutan Pinus",
    destinations: ["Gembira Loka Zoo", "Hutan Pinus", "HeHa Sky View", "Pictnic Jogja"],
    pricing: [[2, "Rp 762.000"], [4, "Rp 498.000"], [6, "Rp 438.000"], [10, "Rp 404.000"]],
  },
  {
    name: "Paket Wisata 8",
    image: "8-jeep-gumuk-pasir.png",
    destinations: ["Keraton", "Tamansari", "Jeep Gumuk Pasir", "Obelix Sea View"],
    pricing: [[2, "Rp 1.062.000"], [4, "Rp 822.000"], [6, "Rp 762.000"], [10, "Rp 738.000"]],
  },
  {
    name: "Paket Wisata 9",
    image: "1-borobudor.png",
    destinations: ["Studio Gamplong", "Candi Borobudur", "VW Safari"],
    pricing: [[2, "Rp 930.000"], [4, "Rp 570.000"], [6, "Rp 550.000"], [10, "Rp 510.000"]],
  },
  {
    name: "Paket Wisata 10",
    image: "12-heha-sky.png",
    imageAlt: "Balon udara di HeHa Sky View",
    imageCaption: "Foto ilustrasi HeHa Sky View",
    destinations: ["Gesing Wonderland", "HeHa Ocean View", "Puncak Segara", "Obelix Sea View"],
    pricing: [[2, "Rp 729.000"], [2, "Rp 480.000"], [4, "Rp 420.000"], [10, "Rp 396.000"]],
    pricingNote: "Konfirmasikan tarif untuk 2 peserta via WhatsApp.",
  },
  {
    name: "Paket Wisata 11",
    image: "9-sungai-mudal.png",
    destinations: ["Tumpeng Menoreh", "Sungai Mudal", "Studio Alam Gamplong"],
    pricing: [[2, "Rp 636.000"], [4, "Rp 396.000"], [6, "Rp 336.000"], [10, "Rp 312.000"]],
  },
  {
    name: "Paket Wisata 12",
    image: "2-merapi-adventure.png",
    destinations: ["Suraloka Zoo", "Lava Tour Merapi", "Ledok Sambi", "Malioboro"],
    pricing: [[2, "Rp 888.000"], [4, "Rp 504.000"], [6, "Rp 484.000"], [10, "Rp 444.000"]],
  },
] satisfies {
  name: string;
  image: string;
  imageAlt?: string;
  imageCaption?: string;
  destinations: string[];
  pricing: [participants: number, pricePerPerson: string][];
  pricingNote?: string;
}[];
