"use client";

import Image from "next/image";
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { whatsapp } from "../contact";
import { tours } from "../tours";
import { units } from "../units";

const gallery = tours.filter((tour) => tour.destinations);
const destinationOptions = Array.from(new Map(
  gallery.flatMap((tour) => tour.destinations ?? []).map((destination) => {
    const label = destination === "On The Rock" ? "On The Rock Cafe Drini" : destination;
    return [label.toLocaleLowerCase("id-ID"), label === "Pictniq Land" ? "PICTNIQ Land" : label] as const;
  }),
).values()).sort((first, second) => first.localeCompare(second, "id-ID"));

const dateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });
const fieldClass = "min-h-11 w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean aria-invalid:border-red-700";
const slideButtonClass = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-ocean-line text-xl font-bold text-ocean-ink hover:bg-ocean-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean";

const iconPaths = {
  person: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  vehicle: "m3 11 2-6h14l2 6M3 11h18v7H3zm2 7v2m14-2v2M7 14.5h.01m9.99 0h.01",
  pin: "M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  calendar: "M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  notes: "M6 3h9l4 4v14H5V3zm9 0v5h4M9 12h6m-6 4h6",
  check: "m5 12 4 4L19 6",
};

type FormIconName = keyof typeof iconPaths;

function FormIcon({ name }: { name: FormIconName }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
      <path d={iconPaths[name]} />
    </svg>
  );
}

function DestinationSlider({ active }: { active: boolean }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const slide = gallery[activeSlide];

  useEffect(() => {
    if (!active || !playing || hovered || focused) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!reducedMotion.matches) {
        setActiveSlide((current) => (current + 1) % gallery.length);
      }
    }, 6000);

    return () => window.clearInterval(timer);
  }, [active, playing, hovered, focused]);

  function moveSlide(direction: number) {
    setPlaying(false);
    setActiveSlide((current) => (current + direction + gallery.length) % gallery.length);
  }

  return (
    <section
      aria-label="Galeri destinasi wisata"
      className="overflow-hidden rounded-2xl border border-ocean-line bg-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="relative isolate flex min-h-64 items-end overflow-hidden bg-ocean-ink sm:aspect-[5/2] md:min-h-80">
        <Image
          src={`/wisata/${encodeURIComponent(slide.image)}`}
          alt={slide.imageAlt ?? `Destinasi paket ${slide.name}`}
          fill
          sizes="(min-width: 1264px) 1200px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
          className="-z-10 object-cover"
        />
        <div aria-live={playing ? "off" : "polite"} className="w-full bg-linear-to-t from-slate-950 via-slate-950/80 to-transparent px-5 pt-12 pb-5 text-white sm:px-8 sm:pb-8">
          <h2 className="text-2xl/tight font-bold sm:text-4xl/tight">{slide.name}</h2>
          <p className="mt-2 max-w-2xl text-sm/relaxed text-slate-100 sm:text-base/relaxed">
            Destinasi dalam rute ini meliputi {slide.destinations?.slice(0, 3).join(", ")}.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <button type="button" aria-label="Foto sebelumnya" onClick={() => moveSlide(-1)} className={slideButtonClass}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="flex items-center gap-2">
          <p className="text-sm tabular-nums text-ocean-ink">{activeSlide + 1} / {gallery.length}</p>
          <button
            type="button"
            onClick={() => setPlaying((current) => !current)}
            className="min-h-11 cursor-pointer rounded-lg px-2 text-sm font-semibold text-ocean hover:bg-ocean-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean motion-reduce:hidden"
          >
            {playing ? "Jeda" : "Putar otomatis"}
          </button>
        </div>
        <button type="button" aria-label="Foto berikutnya" onClick={() => moveSlide(1)} className={slideButtonClass}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

function FormField({ id, label, icon, error, children }: { id: string; label: string; icon: FormIconName; error?: string; children: ReactNode }) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-ocean-ink">
        <FormIcon name={icon} />
        {label}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}

type FieldName = "name" | "unit" | "destinations" | "start" | "end";
type FormErrors = Partial<Record<FieldName, string>>;

export default function CustomTour({ active }: { active: boolean }) {
  const [destinations, setDestinations] = useState<string[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const destinationSelect = useRef<HTMLSelectElement>(null);
  const availableDestinations = destinationOptions.filter((destination) => !destinations.includes(destination));

  function fieldProps(field: FieldName) {
    const id = `custom-tour-${field}`;
    return {
      id,
      name: field,
      className: fieldClass,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `${id}-error` : undefined,
    };
  }

  function submitTour(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const unit = units.find((item) => item.name === data.get("unit"));
    const start = (form.elements.namedItem("start") as HTMLInputElement).valueAsNumber;
    const end = (form.elements.namedItem("end") as HTMLInputElement).valueAsNumber;
    const notes = String(data.get("notes")).trim();
    const nextErrors: FormErrors = {};

    if (!name) nextErrors.name = "Masukkan nama Anda.";
    if (!unit) nextErrors.unit = "Pilih satu unit armada.";
    if (!destinations.length) nextErrors.destinations = "Pilih minimal satu destinasi.";
    if (!Number.isFinite(start)) nextErrors.start = "Masukkan tanggal mulai yang valid.";
    if (!Number.isFinite(end)) {
      nextErrors.end = "Masukkan tanggal berakhir yang valid.";
    } else if (end < start) {
      nextErrors.end = "Tanggal berakhir harus sama dengan atau setelah tanggal mulai.";
    }

    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError || !unit) {
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }

    const itinerary = destinations.map((destination, index) => `${index + 1}. ${destination}`).join("\n");
    const message = [
      `Halo Cahaya Waskitha Jogja, saya ${name}. Saya ingin menyusun perjalanan Custom Tour dengan destinasi berikut:`,
      itinerary,
      `Saya ingin menggunakan ${unit.name} (kapasitas ${unit.passengers} penumpang) untuk perjalanan pada ${dateFormatter.format(start)} sampai ${dateFormatter.format(end)}.`,
      ...(notes ? [`Keterangan tambahan:\n${notes}`] : []),
      "Apakah bisa dibantu cek ketersediaan armada dan estimasi biaya perjalanannya? Terima kasih.",
    ].join("\n\n");

    const draft = new URL(whatsapp);
    draft.searchParams.set("text", message);
    window.location.assign(draft.href);
  }

  return (
    <div className="mx-auto grid max-w-[1264px] gap-6 px-5 pt-8 pb-12 sm:px-8 lg:gap-8">
      <DestinationSlider active={active} />

      <form
        method="post"
        noValidate
        onSubmit={submitTour}
        aria-labelledby="custom-tour-heading"
        className="mx-auto w-full max-w-3xl min-w-0 space-y-4 rounded-2xl border border-ocean-line bg-white p-4 sm:p-6"
      >
        <h2 id="custom-tour-heading" className="text-2xl font-bold text-ocean-ink">Susun Rencana Perjalanan</h2>

        <FormField id="custom-tour-name" label="Nama" icon="person" error={errors.name}>
          <input {...fieldProps("name")} type="text" autoComplete="name" required />
        </FormField>

        <FormField id="custom-tour-unit" label="Pilih armada" icon="vehicle" error={errors.unit}>
          <select {...fieldProps("unit")} defaultValue="" required>
            <option value="" disabled>Pilih satu unit</option>
            {units.map(({ name, passengers }) => (
              <option key={name} value={name}>{name} ({passengers} penumpang)</option>
            ))}
          </select>
        </FormField>

        <FormField id="custom-tour-destinations" label="Pilih destinasi" icon="pin" error={errors.destinations}>
          <select
            {...fieldProps("destinations")}
            ref={destinationSelect}
            value=""
            aria-required="true"
            onChange={(event) => {
              const destination = event.currentTarget.value;
              setDestinations((selected) => [...selected, destination]);
              setErrors((current) => ({ ...current, destinations: undefined }));
            }}
          >
            <option value="" disabled>
              {availableDestinations.length ? "Tambahkan destinasi" : "Semua destinasi sudah dipilih"}
            </option>
            {availableDestinations.map((destination) => (
              <option key={destination} value={destination}>{destination}</option>
            ))}
          </select>
          {destinations.length > 0 && (
            <div className="space-y-2 pt-2">
              <p id="custom-tour-selected-label" className="text-sm font-semibold text-emerald-900">
                Destinasi terpilih ({destinations.length})
              </p>
              <ul aria-labelledby="custom-tour-selected-label" className="flex flex-wrap gap-2">
                {destinations.map((destination) => (
                  <li key={destination} className="flex min-w-0 max-w-full items-center gap-2 rounded-lg border border-emerald-400 bg-emerald-50 pl-3 text-sm font-medium text-emerald-950">
                    <FormIcon name="check" />
                    <span className="min-w-0 wrap-break-word">{destination}</span>
                    <button
                      type="button"
                      aria-label={`Hapus ${destination}`}
                      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg text-lg hover:bg-emerald-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-800"
                      onClick={() => {
                        setDestinations((selected) => selected.filter((item) => item !== destination));
                        destinationSelect.current?.focus();
                      }}
                    >
                      <span aria-hidden="true">×</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </FormField>

        <div className="grid gap-4 min-[460px]:grid-cols-2">
          <FormField id="custom-tour-start" label="Tanggal mulai" icon="calendar" error={errors.start}>
            <input {...fieldProps("start")} type="date" required />
          </FormField>
          <FormField id="custom-tour-end" label="Tanggal berakhir" icon="calendar" error={errors.end}>
            <input {...fieldProps("end")} type="date" required />
          </FormField>
        </div>

        <FormField id="custom-tour-notes" label="Keterangan tambahan (opsional)" icon="notes">
          <textarea
            id="custom-tour-notes"
            name="notes"
            rows={3}
            placeholder="Misalnya titik jemput, jumlah peserta, atau permintaan khusus"
            className={fieldClass}
          />
        </FormField>

        <button
          type="submit"
          className="min-h-11 w-full cursor-pointer rounded-xl bg-ocean px-4 py-2 text-sm font-semibold text-white hover:bg-ocean-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
        >
          Lanjut ke WhatsApp
        </button>
      </form>
    </div>
  );
}
