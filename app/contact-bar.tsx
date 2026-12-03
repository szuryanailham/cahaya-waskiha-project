const socialIcons = [
  {
    label: "Facebook",
    path: "M14 22v-9h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5h2V3.8c-.4-.1-1.5-.3-2.7-.3C12 3.5 10 5.2 10 8.3V10H7v3h3v9h4Z",
  },
  {
    label: "TikTok",
    path: "M14 2h3c.2 2.3 1.5 3.7 4 4v3c-1.5 0-2.8-.4-4-1.2V16a6 6 0 1 1-6-6h1v3h-1a3 3 0 1 0 3 3V2Z",
  },
  {
    label: "YouTube",
    path: "M22 7.2a3 3 0 0 0-2.1-2.1C18 4.6 12 4.6 12 4.6s-6 0-7.9.5A3 3 0 0 0 2 7.2a31 31 0 0 0 0 9.6 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 0-9.6ZM10 15.5v-7l6 3.5-6 3.5Z",
  },
  {
    label: "Instagram",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3.6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z",
  },
];

export default function ContactBar({ whatsapp, whatsappPhone, phone }: { whatsapp: string; whatsappPhone: string; phone: string }) {
  const phoneLink = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <div className="bg-ocean text-white">
      <div className="mx-auto flex min-h-[38px] max-w-[1440px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-1.5 sm:px-8">
        <ul aria-label="Media sosial" className="flex items-center gap-3 sm:gap-4 md:hidden">
          {socialIcons.map(({ label, path }) => (
            <li key={label}>
              <svg role="img" aria-label={label} viewBox="0 0 24 24" className="size-4 fill-current sm:size-5">
                <path d={path} fillRule="evenodd" />
              </svg>
            </li>
          ))}
        </ul>
        <a href={phoneLink} className="ml-auto inline-flex min-h-6 items-center gap-2 text-xs whitespace-nowrap hover:underline sm:text-sm md:hidden">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5l3 .7a2 2 0 0 1 1.7 2Z" />
          </svg>
          {phone}
        </a>
        <span className="hidden text-sm md:block">
          <strong>CW Transport</strong> · Rental Mobil &amp; Wisata Jogja
        </span>
        <a href={whatsapp} className="hidden text-sm whitespace-nowrap hover:underline md:block">
          WhatsApp&nbsp; {whatsappPhone}
        </a>
      </div>
    </div>
  );
}
