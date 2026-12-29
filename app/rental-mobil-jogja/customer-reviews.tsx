import StoryCarousel from "./story-carousel";

const reviews = [
  {
    name: "Nadya Rifda Kamila",
    profileId: "110874449431538500478",
    rating: 5,
    summary: "Pelanggan mengapresiasi pelayanan yang ramah dan kenyamanan kendaraan, serta merekomendasikan jasa rental untuk berwisata di Jogja.",
    themes: ["Pelayanan ramah", "Kenyamanan kendaraan", "Wisata Jogja"],
  },
  {
    name: "Muhammad Nasir Hafizh",
    profileId: "110355157699741835907",
    rating: 5,
    summary: "Pelanggan menilai layanan ini sebagai solusi transportasi saat berlibur di Jogja. Admin dinilai ramah dan membantu memberikan berbagai alternatif transportasi.",
    themes: ["Solusi transportasi", "Konsultasi", "Pelayanan admin"],
  },
  {
    name: "Dewi Umi Widayanti",
    profileId: "110215280066365767257",
    rating: 5,
    summary: "Pelanggan memuji keramahan pelayanan dan kebersihan mobil, serta merekomendasikan rental ini di Jogja.",
    themes: ["Kebersihan mobil", "Pelayanan ramah"],
  },
  {
    name: "Kholiq Stiawan",
    profileId: "113701003257399420224",
    rating: 5,
    summary: "Pelanggan merasa terkesan dengan kendaraan yang bersih dan harum, serta pengalaman menyenangkan bersama sopir.",
    themes: ["Kebersihan mobil", "Pengalaman bersama sopir"],
  },
];

export default function CustomerReviews() {
  return (
    <section aria-labelledby="reviews-heading" className="bg-white px-5 py-12 text-ocean-ink sm:px-8 lg:py-18">
      <div className="mx-auto max-w-[1200px]">
        <StoryCarousel reviews header={
          <header className="w-full">
            <p className="text-sm font-bold tracking-wider text-ocean">ULASAN GOOGLE MAPS</p>
            <h2 id="reviews-heading" className="mt-3 text-3xl/tight font-bold lg:text-4xl/tight">
              Ringkasan Ulasan Pelanggan
            </h2>
          </header>
        }>
          {reviews.map(({ name, profileId, rating, summary, themes }) => (
            <article key={profileId} className="flex snap-start flex-col rounded-2xl border border-ocean-line p-4">
              <h3 className="text-base font-bold">{name}</h3>
              {rating !== undefined && <div className="mt-1 flex items-center gap-3">
                <span role="img" aria-label={`${rating} dari 5 bintang`} className="tracking-wider text-amber-500">{"★".repeat(rating)}</span>
              </div>}
              <p className="my-3 flex-1 text-sm leading-snug text-slate-600">{summary}</p>
              <ul className="flex flex-wrap gap-2">
                {themes.map((theme) => (
                  <li key={theme} className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium">{theme}</li>
                ))}
              </ul>
              <a
                href={`https://www.google.com/maps/contrib/${profileId}/reviews?hl=id`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 self-start text-sm font-bold text-ocean underline-offset-4 hover:underline"
              >
                Lihat profil <span className="sr-only">{name} </span>di Google Maps ↗
              </a>
            </article>
          ))}
        </StoryCarousel>
      </div>
    </section>
  );
}
