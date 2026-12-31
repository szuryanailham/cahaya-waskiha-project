import { ArrowRight, CarFront, Clock3, Fuel, UserRound } from "lucide-react";
import WhatsAppIcon from "../../whatsapp-icon";
import Image from "next/image";
import Link from "next/link";
import { whatsappInquiry } from "../../contact";
import { articleMetadata, BrandLink, TravelArticle } from "../travel-article";
import { ArticleTable, BudgetTable, rupiah, sumExpenses } from "../article-tables";
import { budgetArticle } from "./article";
import { expenses, tickets } from "./budget";

const driniTraveloka = "https://www.traveloka.com/id-id/explore/destination/pantai-drini-acc/386252";
const driniRri = "https://rri.co.id/yogyakarta/wisata/2109970/pantai-drini-jadi-favorit-wisatawan-kala-libur-isra-mikraj";

export const metadata = articleMetadata(budgetArticle);

function DestinationPhoto({ file, alt }: { file: string; alt: string }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ocean-line">
      <Image src={`/images/blog/budget-liburan-ke-jogja/${file}`} alt={alt} fill
        sizes="(min-width: 1024px) 768px, 100vw" loading="lazy" className="object-cover" />
    </div>
  );
}

function BudgetSummary() {
  const total = sumExpenses(expenses);
  return (
    <div className="rounded-2xl bg-ocean-ink p-6 text-white sm:p-8">
      <p className="text-sm font-medium text-sky-100">Total untuk 4 orang</p>
      <p className="mt-1 text-3xl font-bold text-amber-300 sm:text-4xl">{rupiah(total)}</p>
      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-5 text-base sm:grid-cols-[1fr_1fr_2fr]">
        <div><dt className="text-sm text-sky-200">Per orang</dt><dd>{rupiah(total / 4)}</dd></div>
        <div><dt className="text-sm text-sky-200">Durasi</dt><dd>3 hari 2 malam</dd></div>
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-sm text-sky-200">Transportasi</dt>
          <dd>Avanza/Xenia dengan sopir dan BBM selama 3 hari, 12 jam per hari</dd>
        </div>
      </dl>
    </div>
  );
}

function Overview() {
  return (
    <>
      <p>Liburan Natal dan Tahun Baru menjadi momen yang tepat untuk menghabiskan waktu bersama keluarga. Salah satu destinasi yang layak dipertimbangkan untuk menikmati liburan akhir tahun adalah Yogyakarta.</p>
      <p>Selain memiliki kekayaan budaya, bangunan bersejarah, dan kuliner yang khas, kota istimewa ini juga menawarkan pesona alam yang memanjakan mata. Mulai dari deretan pantai berpasir putih di Gunungkidul hingga sejuknya suasana kaki Gunung Merapi, Yogyakarta seakan selalu siap menyambut setiap wisatawan yang datang berkunjung.</p>
      <p>Namun, di balik antusiasme merencanakan liburan, sering kali muncul berbagai pertanyaan. Berapa budget liburan ke Jogja untuk satu keluarga? Bagaimana menentukan destinasi dan rute perjalanan yang nyaman? Serta bagaimana mengatur biaya transportasi, penginapan, kuliner, dan tiket wisata agar tidak melebihi anggaran?</p>
      <p>Oleh karena itu, <BrandLink /> telah menyiapkan panduan budget liburan ke Jogja 3 hari 2 malam untuk keluarga, lengkap dengan rekomendasi itinerary, estimasi biaya perjalanan, dan tips mengatur anggaran. Dengan perencanaan yang matang, Anda dapat menikmati setiap momen kebersamaan bersama keluarga tanpa perlu terlalu khawatir memikirkan pengeluaran.</p>
    </>
  );
}

function FirstDay() {
  return (
    <>
      <h3 id="taman-sari">Taman Sari</h3>
      <DestinationPhoto file="taman-sari.webp" alt="Kolam pemandian dan gapura kompleks Taman Sari Yogyakarta" />
      <p>Rasakan sensasi mengunjungi kompleks pemandian keluarga kerajaan yang menyimpan kekayaan sejarah dan budaya Jawa. Taman Sari bukan sekadar kolam pemandian biasa, melainkan sebuah warisan arsitektur dengan ornamen dinding, gapura, dan bangunan bersejarah yang seakan membawa pengunjung kembali ke masa Kesultanan Yogyakarta.</p>
      <p>Wisata Taman Sari menjadi salah satu destinasi yang cocok bagi keluarga yang ingin mengenal sejarah sekaligus mengabadikan momen kebersamaan. Pada masa kejayaannya, kompleks yang dibangun sejak tahun 1758 ini memiliki luas lebih dari 10 hektare dengan 57 bangunan.</p>
      <p>Selain keindahan arsitekturnya, Taman Sari juga menyimpan nilai spiritual yang erat kaitannya dengan kehidupan Keraton Yogyakarta. Salah satunya tercermin melalui Sumur Gumuling yang dahulu berfungsi sebagai masjid, serta Pulo Panembung yang digunakan Sultan sebagai tempat bermeditasi.</p>
      <p>Berkunjung ke Taman Sari bukan hanya tentang menikmati keindahan bangunan, tetapi juga kesempatan untuk memperkenalkan kekayaan sejarah dan budaya Yogyakarta kepada keluarga.</p>
      <ArticleTable
        caption="Taman Sari · Keterangan"
        columns={["Informasi", "Keterangan"]}
        rows={[
          ["Lokasi", "Kelurahan Patehan, Kecamatan Kraton, Kota Yogyakarta"],
          ["Hari operasional", "Senin–Minggu"],
          ["Jam buka", "09.00–15.00 WIB"],
          ["Tiket domestik dewasa", "Rp15.000/orang"],
          ["Tiket domestik anak-anak", "Rp10.000/orang"],
          ["Tiket mancanegara dewasa", "Rp25.000/orang"],
          ["Tiket mancanegara anak-anak", "Rp20.000/orang"],
          ["Aktivitas", "Wisata sejarah, edukasi budaya, dan fotografi"],
        ]}
      />
      <aside className="space-y-2 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-5 text-base/relaxed">
        <strong>Tips berkunjung</strong>
        <ul>
          <li>Datang pada pagi hari untuk menghindari terik matahari.</li>
          <li>Kenakan pakaian yang sopan dan nyaman.</li>
          <li>Gunakan jasa pemandu jika ingin memahami sejarah Taman Sari lebih mendalam.</li>
          <li>Siapkan anggaran tambahan untuk parkir, pemandu, dan oleh-oleh.</li>
        </ul>
      </aside>
      <h3 id="keraton-yogyakarta">Keraton Yogyakarta</h3>
      <DestinationPhoto file="keraton-yogyakarta.webp" alt="Rombongan pengunjung di depan gerbang Keraton Yogyakarta" />
      <p>Keraton Ngayogyakarta Hadiningrat merupakan simbol Kesultanan Yogyakarta yang masih berdiri hingga saat ini. Selain menjadi kediaman resmi Sultan, Keraton Yogyakarta juga menjadi pusat pelestarian tradisi Islam dan budaya Jawa yang diwariskan dari generasi ke generasi.</p>
      <p>Di balik keagungan arsitekturnya, setiap sudut Keraton menyimpan nilai sejarah dan filosofi kehidupan yang menarik untuk dipelajari. Mulai dari bangunan tradisional, koleksi bersejarah, hingga kesenian dan adat istiadat yang terus dilestarikan.</p>
      <p>Memiliki hubungan sejarah yang erat dengan Taman Sari, Keraton menjadi salah satu simbol kebanggaan masyarakat Yogyakarta. Berkunjung ke destinasi ini bukan hanya tentang menikmati keindahan bangunan kerajaan, tetapi juga kesempatan untuk memperkenalkan kekayaan budaya, sejarah, dan nilai-nilai kehidupan Jawa kepada keluarga.</p>
      <ArticleTable
        caption="Keraton Yogyakarta · Keterangan"
        columns={["Informasi", "Keterangan"]}
        rows={[
          ["Nama destinasi", "Kagungan Dalem Kedhaton"],
          ["Lokasi", "Jalan Rotowijayan Blok No. 1, Panembahan, Kecamatan Kraton, Kota Yogyakarta"],
          ["Hari operasional", "Selasa–Minggu, tutup pada hari Senin"],
          ["Jam buka", "08.30–14.30 WIB"],
          ["Tiket domestik dewasa", "Rp15.000/orang"],
          ["Tiket domestik anak-anak", "Rp10.000/orang"],
          ["Tiket mancanegara dewasa", "Rp25.000/orang"],
          ["Tiket mancanegara anak-anak", "Rp20.000/orang"],
          ["Aktivitas", "Wisata sejarah, edukasi budaya, koleksi kerajaan, dan kesenian tradisional"],
        ]}
      />
      <aside className="space-y-2 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-5 text-base/relaxed">
        <strong>Tips berkunjung</strong>
        <ul>
          <li>Kenakan pakaian yang sopan dan berlengan.</li>
          <li>Hindari mengenakan celana atau rok pendek.</li>
          <li>Datang lebih awal agar perjalanan tidak terburu-buru.</li>
          <li>Patuhi arahan petugas mengenai dokumentasi.</li>
          <li>Periksa jadwal pertunjukan budaya sebelum berkunjung.</li>
        </ul>
      </aside>
      <h3 id="taman-pintar">Taman Pintar</h3>
      <DestinationPhoto file="taman-pintar.webp" alt="Ruang wahana edukatif berwarna-warni di Taman Pintar Yogyakarta" />
      <p>“Bermain sambil belajar” merupakan ungkapan yang paling tepat untuk menggambarkan pengalaman berkunjung ke Taman Pintar Yogyakarta.</p>
      <p>Berlokasi di Jalan Panembahan Senopati, destinasi wisata edukasi yang mulai dibangun pada tahun 2004 ini menghadirkan berbagai wahana interaktif yang mengajak pengunjung mengenal dunia ilmu pengetahuan dengan cara yang menyenangkan.</p>
      <p>Tidak hanya diperuntukkan bagi anak-anak, Taman Pintar juga menghadirkan pengalaman edukatif yang dapat dinikmati oleh remaja hingga orang dewasa. Destinasi ini menjadi pilihan menarik bagi keluarga yang ingin menghabiskan waktu bersama sambil menambah wawasan, membangkitkan rasa ingin tahu, dan menciptakan kenangan liburan yang bermakna.</p>
      <ArticleTable
        caption="Taman Pintar · Keterangan"
        columns={["Informasi", "Keterangan"]}
        rows={[
          ["Lokasi", "Jalan Panembahan Senopati No. 1–3, Gondomanan, Kota Yogyakarta"],
          ["Hari operasional", "Senin–Minggu"],
          ["Jam buka", "08.30–16.00 WIB"],
          ["Jenis wisata", "Wisata edukasi dan rekreasi"],
          ["Aktivitas", "Eksperimen sains, eksplorasi tata surya, permainan edukatif, dan kreativitas"],
          ["Cocok untuk", "Anak-anak, remaja, dan keluarga"],
        ]}
      />
      <ArticleTable
        caption="Taman Pintar · Tiket anak-anak"
        prices
        columns={["Wahana", "Tiket anak-anak", "Tiket dewasa"]}
        rows={[
          ["Gedung Oval & Kotak", "Rp14.000", "Rp24.000"],
          ["Planetarium", "Rp25.000", "Rp25.000"],
          ["Dino Adventure", "Rp20.000", "Rp25.000"],
          ["Wahana Bahari", "Rp8.000", "Rp8.000"],
          ["Gedung PAUD", "Rp5.000", "—"],
        ]}
      />
      <aside className="space-y-2 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-5 text-base/relaxed">
        <strong>Tips berkunjung</strong>
        <ul>
          <li>Datang lebih awal untuk mengantisipasi keramaian.</li>
          <li>Pilih wahana sesuai usia dan minat anak.</li>
          <li>Prioritaskan Gedung Oval & Kotak untuk pengalaman belajar sains interaktif.</li>
          <li>Siapkan waktu sekitar 2–3 jam agar tidak terburu-buru.</li>
          <li>Sesuaikan pilihan wahana dengan anggaran liburan keluarga.</li>
        </ul>
      </aside>
    </>
  );
}

function SecondDay() {
  return (
    <>
      <h3 id="pantai-drini">Pantai Drini</h3>
      <DestinationPhoto file="pantai-drini.webp" alt="Pasir putih dan pulau karang di Pantai Drini Gunungkidul" />
      <p>Wisata pantai di Gunungkidul memang memiliki pesona tersendiri. Hamparan pasir putih yang berpadu dengan birunya air laut menciptakan suasana yang cocok untuk melepas penat dari kesibukan sehari-hari dan menikmati waktu bersama keluarga.</p>
      <p>Salah satu destinasi yang layak dikunjungi adalah Pantai Drini. Keindahan pulau karang kecil yang menjadi ciri khas pantai ini menambah daya tarik pemandangannya.</p>
      <p>Di sini, Anda dapat menikmati semilir angin laut, bermain pasir bersama anak-anak, atau sekadar duduk santai sambil menikmati keindahan alam. Sebuah kesempatan untuk sejenak melupakan kesibukan dan menciptakan kenangan indah bersama orang-orang tersayang.</p>
      <p>Selain menawarkan keindahan alam, Pantai Drini juga menghadirkan pengalaman kuliner yang tak kalah menarik. Masyarakat setempat menjajakan hasil tangkapan laut segar dari para nelayan yang dapat dinikmati dalam berbagai hidangan seafood.</p>
      <p>Bayangkan menikmati sajian ikan segar bersama keluarga, ditemani semilir angin laut dan deburan ombak yang menenangkan. Perpaduan antara keindahan alam dan kuliner khas pesisir inilah yang menjadikan Pantai Drini salah satu destinasi wisata pantai di Gunungkidul yang layak dikunjungi.</p>
      <ArticleTable
        caption="Pantai Drini · Keterangan"
        columns={["Informasi", "Keterangan"]}
        rows={[
          ["Lokasi", "Banjarejo, Kecamatan Tanjungsari, Kabupaten Gunungkidul, Yogyakarta"],
          ["Hari operasional", "Senin–Minggu"],
          ["Jam operasional kawasan", "24 jam"],
          ["Jam operasional loket", "Sekitar 07.00–16.00 WIB"],
          ["Jarak dari Kota Jogja", "Sekitar 60 km"],
          ["Estimasi waktu perjalanan", "Sekitar 1,5–2 jam, tergantung lalu lintas"],
          ["Aktivitas", "Bermain pasir, wisata kuliner seafood, kano, dan fotografi"],
          ["Fasilitas", "Area parkir, toilet, musala, dan warung makan"],
        ]}
      />
      <p>Informasi lokasi, fasilitas, dan operasional mengacu pada referensi wisata <a href={driniTraveloka}>Traveloka</a> dan <a href={driniRri}>RRI</a>.</p>
      <ArticleTable
        caption="Pantai Drini · Estimasi harga"
        prices
        columns={["Kebutuhan", "Estimasi harga"]}
        rows={[
          ["Retribusi masuk kawasan pantai", "Rp15.000/orang"],
          ["Parkir motor", "Rp3.000"],
          ["Parkir mobil", "Rp5.000"],
          ["Akses Pulau Drini", "Rp3.000/orang"],
          ["Spot foto Drini Pelangi", "Rp5.000/orang"],
          ["Sewa kano", "Rp50.000/kano"],
          ["Kuliner seafood", "Mulai Rp45.000/kg untuk jenis tertentu"],
        ]}
      />
      <p>Tarif masuk dan parkir mengacu pada informasi <a href={driniTraveloka}>Traveloka</a>. Estimasi biaya spot foto, sewa kano, dan kuliner merujuk pada liputan <a href={driniRri}>RRI</a> pada Januari 2026.</p>
      <p><strong>Simulasi budget khusus Pantai Drini</strong></p>
      <ArticleTable
        caption="Pantai Drini · Keluarga 4 orang"
        prices
        columns={["Kebutuhan", "Keluarga 4 orang", "Keluarga 6 orang"]}
        rows={[
          ["Tiket masuk", "Rp60.000", "Rp90.000"],
          ["Parkir mobil", "Rp5.000", "Rp5.000"],
          ["Akses Pulau Drini", "Rp12.000", "Rp18.000"],
          ["Sewa kano (opsional, 1 unit)", "Rp50.000", "Rp50.000"],
          ["Anggaran makan", "Rp160.000", "Rp240.000"],
        ]}
        total={["Total estimasi", "Rp287.000", "Rp403.000"]}
      />
      <p>Simulasi menggunakan asumsi anggaran makan Rp40.000/orang dan belum termasuk transportasi menuju pantai. Kapasitas kano perlu dikonfirmasi kepada penyedia.</p>
      <aside className="space-y-2 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-5 text-base/relaxed">
        <strong>Tips berkunjung</strong>
        <ul>
          <li>Berangkat lebih awal untuk mengantisipasi lalu lintas musim liburan.</li>
          <li>Bawa pakaian ganti dan perlengkapan bermain pasir.</li>
          <li>Tanyakan harga seafood sebelum memesan.</li>
          <li>Awasi anak-anak selama berada di kawasan pantai.</li>
          <li>Perhatikan kondisi ombak, cuaca, dan arahan petugas sebelum melakukan aktivitas air.</li>
        </ul>
      </aside>
      <h3 id="pantai-sadranan">Pantai Sadranan</h3>
      <DestinationPhoto file="pantai-sadranan.webp" alt="Pengunjung bermain air di Pantai Sadranan Gunungkidul" />
      <p>Berlibur ke pantai rasanya kurang lengkap tanpa bermain air. Namun, karakteristik pantai di Gunungkidul yang memiliki ombak cukup besar terkadang membuat orang tua merasa khawatir, terutama ketika berlibur bersama sang buah hati.</p>
      <p>Pantai Sadranan menawarkan pengalaman wisata bahari yang menarik. Keberadaan gugusan karang alami dan perairan yang relatif lebih tenang pada kondisi tertentu membuat pantai ini menjadi salah satu destinasi yang layak dipertimbangkan untuk menikmati aktivitas air.</p>
      <p>Selain bersantai di tepi pantai, wisatawan juga dapat mencoba snorkeling untuk menyaksikan keindahan biota bawah laut, atau mendayung kano sambil menikmati panorama pesisir Gunungkidul.</p>
      <p>Berlokasi di Dusun Pulegundes II, Kalurahan Sidoharjo, Kecamatan Tepus, Kabupaten Gunungkidul, Pantai Sadranan menawarkan kesempatan bagi keluarga untuk menikmati keindahan alam sekaligus menciptakan pengalaman liburan yang berkesan.</p>
      <p>Untuk kenyamanan dan keselamatan bersama, pastikan aktivitas air dilakukan sesuai kondisi laut, mengikuti arahan petugas, dan selalu mengawasi anak-anak.</p>
      <ArticleTable
        caption="Pantai Sadranan · Estimasi harga"
        prices
        columns={["Kebutuhan", "Estimasi harga"]}
        rows={[
          ["Retribusi masuk kawasan pantai", "Rp15.000/orang"],
          ["Parkir motor", "Rp2.000–Rp3.000"],
          ["Parkir mobil", "Rp5.000"],
          ["Snorkeling", "Rp35.000–Rp50.000/orang"],
          ["Sewa kano", "Sekitar Rp50.000/unit"],
          ["Anggaran konsumsi", "Rp20.000–Rp40.000/orang"],
        ]}
      />
    </>
  );
}

function ThirdDay() {
  return (
    <>
      <h3 id="museum-ullen-sentalu">Museum Ullen Sentalu</h3>
      <DestinationPhoto file="museum-ullen-sentalu.webp" alt="Gerbang batu Museum Ullen Sentalu di antara pepohonan Kaliurang" />
      <p>Setelah seharian menikmati pesona pantai di Gunungkidul, saatnya merasakan sejuknya udara pegunungan di kaki Gunung Merapi sembari mengunjungi salah satu destinasi wisata budaya di Yogyakarta, yaitu Museum Ullen Sentalu.</p>
      <p>Museum ini mengajak pengunjung seolah kembali ke masa lampau melalui berbagai koleksi seni, sejarah, dan warisan kebudayaan Jawa. Tidak hanya menikmati peninggalan bersejarah, pengunjung juga dapat mengenal lebih dalam filosofi kehidupan dan nilai-nilai luhur budaya Jawa.</p>
      <p>Keunikan arsitekturnya menjadi daya tarik tersendiri. Perpaduan nuansa tradisional Jawa, arsitektur klasik bergaya Eropa, lorong-lorong batu, serta pepohonan hijau menciptakan suasana yang seakan membawa pengunjung memasuki dunia Alice in Wonderland di kaki Gunung Merapi.</p>
      <p>Museum Ullen Sentalu menjadi pilihan menarik bagi keluarga yang ingin menikmati suasana pegunungan sekaligus memperkaya wawasan mengenai sejarah, seni, dan kebudayaan Jawa.</p>
      <ArticleTable
        caption="Museum Ullen Sentalu · Keterangan"
        columns={["Informasi", "Keterangan"]}
        rows={[
          ["Lokasi", "Jalan Boyong, Kaliurang, Sleman, Yogyakarta"],
          ["Hari operasional", "Selasa–Minggu, tutup pada hari Senin"],
          ["Jam operasional", "08.30–16.30 WIB"],
          ["Tur terakhir", "15.15 WIB"],
          ["Durasi tur", "Sekitar 45 menit"],
          ["Aktivitas", "Wisata sejarah, edukasi budaya, dan seni Jawa"],
        ]}
      />
      <ArticleTable
        caption="Museum Ullen Sentalu · Harga per orang"
        prices
        columns={["Pilihan tur", "Harga per orang"]}
        rows={[
          ["Tur Adiluhung Mataram", "Rp50.000"],
          ["Tur Skriptorium", "Rp60.000"],
          ["Tur Vorstenlanden", "Rp100.000"],
          ["English Guided Tour", "Rp100.000"],
        ]}
      />
      <h3 id="tlogo-putri-kaliurang">Tlogo Putri Kaliurang</h3>
      <DestinationPhoto file="telogo-putri.webp" alt="Telaga Tlogo Putri yang dikelilingi pepohonan di Kaliurang" />
      <p>Setelah berkunjung ke Museum Ullen Sentalu dan mengenal lebih dalam kekayaan budaya Jawa, tak jauh dari sana terdapat salah satu destinasi wisata alam yang menarik untuk dikunjungi, yaitu Tlogo Putri Kaliurang.</p>
      <p>Terletak di kawasan lereng Gunung Merapi, Tlogo Putri menawarkan suasana pegunungan dengan udara yang sejuk, pepohonan hijau yang rindang, serta panorama alam yang siap memanjakan mata setiap pengunjung. Jauh dari hiruk-pikuk perkotaan, destinasi ini menghadirkan suasana yang cocok untuk bersantai bersama keluarga.</p>
      <p>Selain menikmati keindahan alam, wisatawan dapat mencoba wahana perahu air di telaga apabila tersedia, berjalan santai menyusuri kawasan wisata, atau mengabadikan momen kebersamaan dengan latar belakang alam pegunungan.</p>
      <p>Tak lengkap rasanya berkunjung ke Kaliurang tanpa mencicipi kuliner khas setempat. Anda dapat menikmati jadah tempe yang menjadi salah satu kuliner khas Kaliurang, ditemani secangkir minuman hangat di tengah sejuknya udara pegunungan.</p>
      <p>Dengan biaya kunjungan yang relatif terjangkau, Tlogo Putri menjadi pilihan wisata keluarga yang tidak hanya menawarkan keindahan alam, tetapi juga kesempatan untuk melepas penat dan menikmati waktu berkualitas bersama orang-orang tersayang sebelum melanjutkan perjalanan menuju pusat Kota Yogyakarta.</p>
      <ArticleTable
        caption="Tlogo Putri Kaliurang · Estimasi harga"
        prices
        columns={["Kebutuhan", "Estimasi harga"]}
        rows={[
          ["Retribusi kawasan Kaliurang (domestik)", "Rp5.000/orang"],
          ["Tiket masuk Tlogo Putri (referensi tarif lama)", "Rp6.000/orang"],
          ["Parkir motor", "Rp2.000"],
          ["Parkir mobil", "Rp10.000"],
          ["Parkir bus", "Rp20.000"],
          ["Wahana perahu bebek", "Mulai Rp10.000"],
          ["Anggaran makanan ringan", "Rp10.000–Rp25.000/orang"],
        ]}
      />
      <h3 id="malioboro">Malioboro</h3>
      <DestinationPhoto file="malioboro.webp" alt="Lampu jalan dan bangunan bersejarah di kawasan Malioboro saat senja" />
      <p>Setelah tiga hari menghabiskan waktu berlibur bersama keluarga di Yogyakarta, kini saatnya berburu oleh-oleh untuk dibawa pulang. Salah satu destinasi yang sayang untuk dilewatkan adalah Malioboro, kawasan ikonik yang menjadi bagian dari identitas Kota Yogyakarta.</p>
      <p>Bukan sekadar pusat perbelanjaan oleh-oleh, Malioboro menawarkan suasana yang begitu khas dan syahdu. Deretan pertokoan, bangunan bersejarah, keramahan masyarakat, hingga alunan musik dari para seniman jalanan yang sesekali menghibur pengunjung turut menciptakan suasana yang membuat wisatawan merindukan kota istimewa ini.</p>
      <p>Di sepanjang kawasan Malioboro, Anda dapat menemukan berbagai pilihan oleh-oleh khas Jogja, mulai dari pakaian batik, kaus, kerajinan tangan, aksesori, hingga makanan tradisional seperti bakpia dan yangko. Pilihan harga yang beragam memungkinkan Anda berbelanja sesuai dengan anggaran liburan keluarga.</p>
      <p>Luangkan waktu untuk berjalan santai, menikmati kuliner, dan mengabadikan momen terakhir bersama keluarga sebelum kembali ke kota asal.</p>
      <p>Berkunjung ke Malioboro bukan sekadar tentang membawa pulang oleh-oleh, tetapi juga tentang membawa pulang cerita, kenangan, dan alasan untuk kembali mengunjungi Yogyakarta suatu hari nanti.</p>
    </>
  );
}

function Estimates() {
  return (
    <>
      <p>Setelah mengetahui berbagai destinasi wisata yang dapat dikunjungi, berikut estimasi budget liburan ke Jogja selama 3 hari 2 malam untuk keluarga yang terdiri dari dua orang dewasa dan dua anak.</p>
      <BudgetSummary />
      <p>Simulasi untuk dua orang dewasa dan dua anak ini belum termasuk biaya perjalanan dari kota asal menuju Jogja. Harga dan jam kunjungan dapat berubah, terutama saat musim liburan.</p>
      <h3 id="estimasi-biaya-tiket-wisata">Estimasi Biaya Tiket Wisata</h3>
      <BudgetTable items={tickets} caption="Estimasi Biaya Tiket Wisata" />
      <p>Simulasi ini mengasumsikan retribusi Pantai Drini dan Pantai Sadranan cukup dibayar sekali. Konfirmasikan kepada petugas sebelum berkunjung. Tiket Tlogo Putri menggunakan referensi tarif lama.</p>
      <h3 id="estimasi-total-budget-liburan">Estimasi Total Budget Liburan</h3>
      <p>Untuk menghitung biaya transportasi, kami menggunakan paket <Link href="/rental-mobil-jogja">rental mobil Jogja dengan sopir</Link> selama 12 jam per hari. Periksa <Link href="/rental-mobil-jogja">harga rental mobil Jogja</Link> sesuai tanggal perjalanan Anda.</p>
      <BudgetTable items={expenses} caption="Estimasi Total Budget Liburan" />
    </>
  );
}

function Conclusion() {
  return (
    <>
      <p>Dengan budget sekitar Rp4,5–5 juta, Anda dapat merencanakan liburan keluarga ke Jogja selama 3 hari 2 malam, mulai dari menikmati wisata budaya, menjelajahi keindahan pantai Gunungkidul, hingga menikmati sejuknya suasana pegunungan Kaliurang.</p>
      <p>Sesuaikan <Link href="/rental-mobil-jogja">pilihan armada untuk liburan keluarga</Link> dengan jumlah penumpang dan barang bawaan Anda.</p>
      <aside aria-labelledby="rental-family" className="relative isolate overflow-hidden rounded-3xl bg-ocean-ink p-6 text-white sm:p-9">
        <Image src={budgetArticle.cover} alt="" fill sizes="(min-width: 1024px) 768px, 100vw" className="-z-20 object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ocean-ink via-ocean-ink/90 to-ocean-ink/60 sm:via-ocean-ink/80 sm:to-ocean-ink/30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ocean-ink via-ocean-ink/40 to-transparent" />
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-amber-300 uppercase">
          <Clock3 aria-hidden="true" className="size-4" /> Paket rental 12 jam
        </div>
        <strong id="rental-family" className="mt-4 block max-w-lg text-2xl/tight text-balance sm:text-3xl/tight">
          Liburan Keluarga Lebih Nyaman Bersama Cahaya Waskitha Jogja
        </strong>
        <p className="mt-3 max-w-md text-base/relaxed text-sky-50">
          Nikmati waktu bersama keluarga tanpa repot menyetir. Cahaya Waskitha Jogja siap menemani perjalanan Anda menjelajahi Jogja.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/25 pt-5">
          <p className="text-sm">
            <span className="block text-sky-100">Mulai dari</span>
            <strong className="text-3xl font-bold text-amber-300">Rp550.000</strong> / hari
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <span className="sr-only">Sudah termasuk</span>
            <span className="flex items-center gap-1.5"><CarFront aria-hidden="true" className="size-5 text-amber-300" /> Mobil</span>
            <span className="flex items-center gap-1.5"><UserRound aria-hidden="true" className="size-5 text-amber-300" /> Sopir</span>
            <span className="flex items-center gap-1.5"><Fuel aria-hidden="true" className="size-5 text-amber-300" /> BBM</span>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 text-center text-sm font-bold text-ocean-ink sm:flex-row">
          <Link href="/rental-mobil-jogja" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-300 px-4 py-3 transition-colors hover:bg-amber-200">
            Lihat Armada &amp; Harga <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <a href={whatsappInquiry("rental")} className="AhrefsAnalytics-event-whatsapp_click AhrefsAnalytics-prop-cta_location-blog_article inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 transition-colors hover:bg-sky-100">
            <WhatsAppIcon className="size-5 shrink-0 text-emerald-700" /> Konsultasikan Rencana Liburan
          </a>
        </div>
      </aside>
    </>
  );
}

function Sources() {
  return (
    <>
      <p>Informasi Pantai Drini merujuk pada <a href={driniTraveloka}>Traveloka</a> dan liputan <a href={driniRri}>RRI</a> Januari 2026. Tarif di atas merupakan estimasi. Untuk memeriksa jadwal dan tarif sebelum berangkat, kunjungi laman berikut.</p>
      <ul>
        <li><a href="https://www.kratonjogja.id/">Keraton Yogyakarta</a></li>
        <li><a href="https://visitingjogja.jogjaprov.go.id/">Dinas Pariwisata DIY</a></li>
        <li><a href="https://pariwisata.slemankab.go.id/wisata/">Dinas Pariwisata Kabupaten Sleman</a></li>
        <li><a href="https://www.ullensentalu.com/berkunjung.html">Museum Ullen Sentalu</a></li>
      </ul>
    </>
  );
}

const sections = [
  { id: "pengantar", title: "Merencanakan Liburan Keluarga ke Jogja", content: <Overview /> },
  { id: "hari-pertama", title: "Hari Pertama — Mengenal Budaya dan Suasana Kota Jogja", content: <FirstDay /> },
  { id: "hari-kedua", title: "Hari Kedua — Menikmati Pesona Pantai Gunungkidul", content: <SecondDay /> },
  { id: "hari-ketiga", title: "Hari Ketiga — Menikmati Kesejukan Kaliurang", content: <ThirdDay /> },
  { id: "estimasi-biaya", title: "Ringkasan Estimasi Biaya Liburan", content: <Estimates /> },
  { id: "kesimpulan", title: "Kesimpulan", content: <Conclusion /> },
  { id: "sumber", title: "Sumber Informasi", content: <Sources /> },
];

export default function BudgetPage() {
  return <TravelArticle post={budgetArticle} sections={sections} />;
}
