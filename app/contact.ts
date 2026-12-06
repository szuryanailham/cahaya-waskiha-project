export const phone = "+62 856-2711-149";
export const whatsappPhone = "+62 822-3037-2696";
export const whatsapp = `https://wa.me/${whatsappPhone.replace(/\D/g, "")}`;
export const mapsUrl = "https://maps.app.goo.gl/3SKjiXKRJy5N5zKa8";

const whatsappMessages = {
  rental: "Halo Cahaya Waskitha Jogja, saya tertarik dengan layanan rental mobil. Saya ingin bertanya mengenai ketersediaan armada dan harga sewanya.",
  tours: "Halo Cahaya Waskitha Jogja, saya tertarik dengan paket wisata Jogja. Saya ingin mengetahui pilihan paket wisata dan harga yang tersedia.",
  general: "Halo Cahaya Waskitha Jogja, saya ingin menanyakan tentang rental mobil dan paket wisata. Apakah bisa dibantu?",
};

export function whatsappInquiry(page: string = "general") {
  const service = page === "rental" || page === "tours" ? page : "general";
  return `${whatsapp}?text=${encodeURIComponent(whatsappMessages[service])}`;
}
