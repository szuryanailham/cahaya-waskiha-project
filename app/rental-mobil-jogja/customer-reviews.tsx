import StoryCarousel from "./story-carousel";

const reviews = [
  {
    name: "Nur Hayati",
    profileId: "115291466161069096468",
    rating: 5,
    text: "Respons cepat, paket all-in sepadan dengan harga, perjalanan nyaman, dan dibantu merencanakan perjalanan.",
  },
  {
    name: "Nadya Rifda Kamila",
    profileId: "110874449431538500478",
    rating: 5,
    text: "Pelayanan ramah, kendaraan nyaman, dan direkomendasikan untuk wisata di Jogja.",
  },
  {
    name: "Muhammad Nasir Hafizh",
    profileId: "110355157699741835907",
    rating: 5,
    text: "Admin ramah dan membantu memberikan alternatif transportasi untuk liburan.",
  },
  {
    name: "Dewi Umi Widayanti",
    profileId: "110215280066365767257",
    rating: 5,
    text: "Pelayanan ramah, mobil bersih, dan rental yang direkomendasikan.",
  },
  {
    name: "Kholiq Stiawan",
    profileId: "113701003257399420224",
    rating: 5,
    text: "Kendaraan bersih dan harum, serta pengalaman menyenangkan bersama sopir.",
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
              Testimoni Pelanggan
            </h2>
          </header>
        }>
          {reviews.map(({ name, profileId, rating, text }) => (
            <article key={profileId} className="flex snap-start flex-col rounded-2xl border border-ocean-line p-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-ocean font-bold text-white">
                  {name[0]}
                </span>
                <div>
                  <h3 className="text-base font-bold">{name}</h3>
                  <span role="img" aria-label={`${rating} dari 5 bintang`} className="tracking-wider text-amber-500">
                    {"★".repeat(rating)}
                  </span>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{text}</p>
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
