export const phone = "+62 856-2711-149";
export const whatsappPhone = "+62 822-3037-2696";
export const whatsapp = `https://wa.me/${whatsappPhone.replace(/\D/g, "")}`;
export const mapsUrl = "https://maps.app.goo.gl/3SKjiXKRJy5N5zKa8";

export function whatsappAvailabilityLink(whatsappUrl: string, selection: string) {
  const message = [
    `Halo Cahaya Waskitha Jogja, saya mau cek ketersediaan ${selection}.`,
    "Tanggal perjalanan: …",
    "Jumlah penumpang: …",
    "Lokasi jemput dan tujuan: …",
  ].join("\n");

  const link = new URL(whatsappUrl);
  link.searchParams.set("text", message);
  return link.href;
}
