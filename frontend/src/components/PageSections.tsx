import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageCircle,
  Plus,
  X,
} from "lucide-react";
import {
  FAQS,
  FOUNDER,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  type ProjectItem,
} from "@/data/content";
import { BRAND_CONTACTS, cn, consultLink, waLink } from "@/lib/utils";
import PhoneScene from "@/components/PhoneScene";
import { revealWords } from "@/lib/scroll";

interface PageSectionsProps {
  isDay: boolean;
  onSyncMonitorProject: (idx: number, screenIdx?: number) => void;
}



// Data dummy cuma tampil di dev supaya testimoni palsu tidak ikut tayang.
const testimonials = TESTIMONIALS.filter((t) => import.meta.env.DEV || !t.dummy);
const showFounder = import.meta.env.DEV || !FOUNDER.dummy;

// Tiap section = satu layar di desktop (1 fitur 1 frame); di HP tinggi ikut isi.
const FRAME = "screen-frame flex flex-col py-14 lg:min-h-[calc(100svh-64px)] lg:py-12";
const WRAP = "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12";

const STEP_PANEL_LABEL = ["Contoh percakapan di WhatsApp", "Rancangan dan penawaran", "Link pratinjau", "Yang Anda terima"];

const FOOTER_LINKS = [
  {
    title: "Halaman",
    links: [
      { label: "Karya", href: "#karya" },
      { label: "Layanan", href: "#layanan" },
      { label: "Cara kerja", href: "#proses" },
      { label: "Pertanyaan", href: "#faq" },
    ],
  },
  {
    title: "Produk",
    links: [
      { label: "Katalog template", href: "/template" },
      { label: "Ruangan 3D", href: "#studio" },
    ],
  },
  {
    title: "Kontak",
    links: [
      { label: "WhatsApp", href: waLink("Halo VORDEV, saya mau tanya soal website.") },
      { label: "Email", href: `mailto:${BRAND_CONTACTS.email}` },
    ],
  },
  { title: "Sosial", links: BRAND_CONTACTS.socials.map((x) => ({ label: x.name, href: x.href })) },
];

const SERVICE_FIT: Record<string, { idealFor: string; sampleId?: string }> = {
  "company-profile": {
    idealFor: "Perusahaan, organisasi, konsultan, dan bisnis jasa yang butuh tampilan kredibel serta mudah dihubungi.",
    sampleId: "tara-rekayasa",
  },
  portofolio: {
    idealFor: "Freelancer, desainer, fotografer, dan kreator yang ingin karya serta CV-nya rapi di domain sendiri.",
    sampleId: "gk-yogyakarta",
  },
  "toko-online": {
    idealFor: "Brand retail, kuliner, dan UMKM yang ingin jalur pemesanan mandiri tanpa potongan komisi marketplace.",
    sampleId: "kedai-bungadi",
  },
  "erp-custom": {
    idealFor: "Tim operasional yang kewalahan dengan spreadsheet terpisah dan butuh kasir, stok, atau alur approval terpusat.",
    sampleId: "nikky-pos",
  },
};

export default function PageSections({ onSyncMonitorProject }: PageSectionsProps) {
  const [workIdx, setWorkIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [faqIdx, setFaqIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [waMessage, setWaMessage] = useState("Halo VORDEV, saya mau buat website ");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalScreen, setModalScreen] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const jasaFaqs = FAQS.filter((item) => (item.category ?? "jasa") === "jasa");

  const quote = testimonials[quoteIdx];

  const selectWork = (idx: number) => {
    if (idx === workIdx) return;
    setWorkIdx(idx);
    onSyncMonitorProject(idx, 0);
  };

  const openModal = (project: ProjectItem, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelected(project);
    setModalScreen(0);
    const idx = PROJECTS.findIndex((p) => p.id === project.id);
    if (idx >= 0) onSyncMonitorProject(idx, 0);
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setSelected(null);
    triggerRef.current?.focus();
  };

  useEffect(
    () => revealWords(Array.from(document.querySelectorAll<HTMLElement>("section[id] h2"))),
    []
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  return (
    <div>
      {/* 1. TENTANG — pola Bold Stats (21st #18908): pernyataan + angka nyata + blok oranye 100% */}
      <section
        id="tentang"
        aria-labelledby="sec-tentang"
        className={cn(FRAME, "bg-[#F5F5F2] text-[#141516]")}
      >
        <div className={cn(WRAP, "grid flex-1 gap-6 lg:grid-cols-12 lg:gap-8")}>
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <h2
              id="sec-tentang"
              className="font-display text-[clamp(2.3rem,4.6vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            >
              Website company profile dan portofolio, dikerjakan langsung dan diserahkan penuh ke pemiliknya.
            </h2>

            <dl className="grid grid-cols-3 border-t-2 border-[#141516]">
              {[
                { value: String(PROJECTS.length), label: "proyek sudah tayang" },
                { value: String(SERVICES.length), label: "jenis layanan" },
                { value: "Rp0", label: "untuk konsultasi awal" },
              ].map((stat, i) => (
                <div key={stat.label} className={cn("pt-5", i > 0 && "border-l border-[#141516]/15 pl-4 sm:pl-6")}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="tabular block font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs text-[#5B5C60] sm:text-sm">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-md bg-brand p-6 text-[#141516] sm:p-8 lg:col-span-5">
            <div>
              <p className="font-display text-[clamp(4.5rem,9vw,8.5rem)] font-bold leading-[0.85] tracking-[-0.06em]">
                100%
              </p>
              <p className="mt-3 max-w-[30ch] text-base font-medium leading-snug">
                Source code, domain, dan semua akses atas nama Anda. Tidak ada yang dikunci.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold">Pernah dikerjakan untuk</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {PROJECTS.map((p, idx) => (
                  <li key={p.id}>
                    <a
                      href="#karya"
                      onClick={() => selectWork(idx)}
                      className="inline-flex min-h-[36px] items-center text-sm underline decoration-[#141516]/30 underline-offset-4 hover:decoration-[#141516]"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
              {showFounder && (
                <p className="mt-4 border-t border-[#141516]/20 pt-4 text-sm">
                  Dikerjakan langsung oleh <span className="font-semibold">{FOUNDER.name}</span>, {FOUNDER.role}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. KARYA — panel melebar: proyek aktif terbuka lebar, ikut mengganti monitor 3D */}
      <section
        id="karya"
        aria-labelledby="sec-karya"
        className={cn(FRAME, "bg-[#232527] text-[#F1EFEA]")}
      >
        <div className={cn(WRAP, "flex flex-1 flex-col gap-7")}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="sec-karya" className="font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
              Karya
            </h2>
            <p className="text-sm text-[#A9A8A4]">
              Arahkan kursor atau ketuk proyek untuk membukanya. Monitor di ruangan 3D ikut berganti.
            </p>
          </div>

          <ul className="flex flex-col gap-2.5 lg:h-[min(560px,calc(100svh-250px))] lg:flex-row lg:gap-3">
            {PROJECTS.map((project, idx) => {
              const active = idx === workIdx;
              return (
                <li
                  key={project.id}
                  onMouseEnter={() => selectWork(idx)}
                  className={cn(
                    "relative overflow-hidden rounded-md bg-[#1A1B1D] transition-[flex-grow,height] duration-500 ease-out motion-reduce:transition-none",
                    active ? "h-[400px] lg:h-auto lg:flex-[5]" : "h-[68px] lg:h-auto lg:flex-[1]"
                  )}
                >
                  <img
                    src={project.screens[0].src}
                    alt={project.screens[0].alt}
                    loading="lazy"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500",
                      active ? "opacity-100" : "opacity-35"
                    )}
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#111214] from-15% via-[#111214]/85 via-45% to-transparent to-80%" />

                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => selectWork(idx)}
                    onFocus={() => selectWork(idx)}
                    className={cn("absolute inset-0 text-left", active && "pointer-events-none")}
                  >
                    <span className="sr-only">Buka {project.title}</span>
                    {!active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-5 left-5 font-display text-lg font-semibold text-[#E6E4DF] lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2 lg:[writing-mode:vertical-rl] lg:rotate-180 lg:whitespace-nowrap"
                      >
                        {project.title}
                      </span>
                    )}
                  </button>

                  {active && (
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                      <p className="text-xs text-[#C9C7C2]">
                        {project.tag}, {project.region} {project.year}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.03em] sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 max-w-[60ch] text-sm leading-relaxed text-[#D9D7D2]">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={(e) => openModal(project, e.currentTarget)}
                          className="inline-flex min-h-[44px] items-center rounded-md bg-brand px-5 text-sm font-semibold text-[#1B1C1E] transition-colors hover:bg-brand-hover"
                        >
                          Lihat detail proyek
                        </button>
                        <a
                          href={consultLink(project.topic)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center rounded-md border border-white/25 bg-[#111214]/40 px-4 text-sm font-semibold transition-colors hover:border-white/70"
                        >
                          Tanya yang serupa
                        </a>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
            <li className="h-[68px] lg:h-auto lg:flex-[0.8]">
              <a
                href="#kontak"
                className="group flex h-full items-center justify-between gap-3 rounded-md bg-brand px-5 text-[#1B1C1E] transition-colors hover:bg-brand-hover lg:flex-col lg:justify-end lg:px-0 lg:py-6"
              >
                <span className="font-display text-lg font-bold lg:[writing-mode:vertical-rl] lg:rotate-180 lg:whitespace-nowrap">
                  Proyek berikutnya: punya Anda
                </span>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:order-first lg:mb-auto"
                />
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* 3. LAYANAN — pola Services List (21st #33903): baris besar, jadi oranye saat disorot */}
      <section
        id="layanan"
        aria-labelledby="sec-layanan"
        className={cn(FRAME, "bg-[#F5F5F2] text-[#141516]")}
      >
        <div className={cn(WRAP, "flex flex-1 flex-col justify-center")}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="sec-layanan" className="font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
              Layanan
            </h2>
            <p className="max-w-[44ch] text-sm leading-relaxed text-[#5B5C60]">
              Biaya menyesuaikan kebutuhan dan dibahas terbuka saat konsultasi. Klik layanan untuk langsung
              bertanya lewat WhatsApp.
            </p>
          </div>

          <ul className="mt-6 border-y-2 border-[#141516]">
            {SERVICES.map((service) => (
              <li key={service.id} className="border-b border-[#141516]/15 last:border-b-0">
                <a
                  href={consultLink(service.topic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -mx-3 grid items-center gap-3 rounded-md px-3 py-5 transition-colors hover:bg-brand focus-visible:bg-brand lg:grid-cols-[1fr_1.35fr_auto] lg:gap-10 lg:py-3"
                >
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[2.1rem]">{service.title}</h3>
                    <p className="mt-1 text-sm text-[#5B5C60] group-hover:text-[#141516]">
                      Cocok untuk: {SERVICE_FIT[service.id]?.idealFor.split(" yang ")[0]}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-[#3A3B3E] group-hover:text-[#141516] lg:line-clamp-2">{service.detail}</p>
                    <ul aria-label="Yang Anda dapat" className="mt-2.5 flex flex-wrap gap-1.5">
                      {service.scope.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-[#141516]/20 px-2.5 py-0.5 text-xs group-hover:border-[#141516]/40"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden h-12 w-12 items-center justify-center rounded-full border-2 border-[#141516] transition-all group-hover:rotate-45 group-hover:bg-[#141516] group-hover:text-[#F5F5F2] lg:flex"
                  >
                    <ArrowUpRight size={22} strokeWidth={1.75} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. CARA KERJA — pola Sticky Scroll Reveal (21st #952) dalam satu frame: tab tahap + mock UI per tahap */}
      <section
        id="proses"
        aria-labelledby="sec-proses"
        className={cn(FRAME, "bg-[#141516] text-[#F5F5F2]")}
      >
        <div className={cn(WRAP, "grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-14")}>
          <div className="lg:col-span-5">
            <h2
              id="sec-proses"
              className="font-display text-[clamp(2.2rem,4vw,4rem)] font-bold leading-[1] tracking-[-0.04em]"
            >
              Dari chat pertama sampai website online.
            </h2>

            <ol className="mt-8 space-y-1" aria-label="Tahap kerja">
              {PROCESS_STEPS.map((step, idx) => {
                const active = idx === stepIdx;
                return (
                  <li key={step.step}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStepIdx(idx)}
                      className={cn(
                        "flex w-full gap-4 rounded-md px-4 py-3 text-left transition-colors",
                        active ? "bg-[#232527]" : "hover:bg-[#1C1D1F]"
                      )}
                    >
                      <span className={cn("tabular font-display text-sm font-bold", active ? "text-brand" : "text-[#6E6F73]")}>
                        {step.step}
                      </span>
                      <span className="flex-1">
                        <span className={cn("block font-display text-lg font-semibold", !active && "text-[#A9A8A4]")}>
                          {step.title}
                        </span>
                        {active && (
                          <>
                            <span className="mt-1 block text-sm leading-relaxed text-[#C9C7C2]">{step.detail}</span>
                            <span className="mt-2 block text-xs font-semibold text-brand">{step.output}</span>
                          </>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-md bg-[#232527] ring-1 ring-white/10">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-3 text-xs text-[#8C8B87]">{STEP_PANEL_LABEL[stepIdx]}</span>
              </div>

              <div className="h-[340px] p-5 sm:h-[400px] sm:p-7 lg:h-[min(440px,calc(100svh-300px))]">
                {stepIdx === 0 && (
                  <div className="flex h-full flex-col justify-end gap-3 rounded-md bg-[#EDEAE4] p-5 text-sm text-[#141516]">
                    <p className="max-w-[80%] self-end rounded-lg rounded-br-none bg-[#FFE2CC] px-4 py-2.5">
                      Halo, saya mau buat website company profile untuk kantor konsultan.
                    </p>
                    <p className="max-w-[80%] rounded-lg rounded-bl-none bg-white px-4 py-2.5">
                      Siap. Boleh ceritakan siapa yang biasanya membuka website ini, dan halaman apa saja yang
                      dibutuhkan?
                    </p>
                    <p className="max-w-[80%] self-end rounded-lg rounded-br-none bg-[#FFE2CC] px-4 py-2.5">
                      Calon klien perusahaan. Butuh profil, layanan, tim, dan kontak.
                    </p>
                  </div>
                )}
                {stepIdx === 1 && (
                  <div className="grid h-full grid-cols-[1fr_1.2fr] gap-4">
                    <div className="flex flex-col gap-2 rounded-md bg-[#2D2F32] p-4" aria-hidden="true">
                      <span className="h-6 w-2/3 rounded bg-white/15" />
                      <span className="h-20 rounded bg-white/10" />
                      <span className="grid flex-1 grid-cols-3 gap-2">
                        <span className="rounded bg-white/10" />
                        <span className="rounded bg-white/10" />
                        <span className="rounded bg-white/10" />
                      </span>
                      <span className="h-8 w-1/2 rounded bg-brand/70" />
                    </div>
                    <div className="flex flex-col rounded-md bg-[#F5F5F2] p-5 text-[#141516]">
                      <p className="font-display text-lg font-bold">Penawaran</p>
                      <ul className="mt-3 space-y-2 text-sm">
                        {["Struktur halaman", "Arah tampilan", "Timeline pengerjaan", "Rincian biaya"].map((x) => (
                          <li key={x} className="flex items-center gap-2 border-b border-[#141516]/10 pb-2">
                            <Check size={15} strokeWidth={2} className="text-[#C24E00]" aria-hidden="true" />
                            {x}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-auto text-xs text-[#5B5C60]">Disepakati tertulis sebelum coding dimulai.</p>
                    </div>
                  </div>
                )}
                {stepIdx === 2 && (
                  <div className="flex h-full flex-col gap-3">
                    <img
                      src={PROJECTS[2]?.screens[0].src ?? PROJECTS[0].screens[0].src}
                      alt="Contoh tampilan pratinjau website saat pengerjaan"
                      className="min-h-0 flex-1 rounded-md object-cover object-top"
                    />
                    <p className="text-sm text-[#C9C7C2]">
                      Link pratinjau bisa Anda buka kapan saja untuk mengecek progres dan memberi revisi.
                    </p>
                  </div>
                )}
                {stepIdx === 3 && (
                  <ul className="grid h-full content-center gap-3 sm:grid-cols-2">
                    {["Source code lengkap", "Akses domain", "Akses hosting", "Akun admin website"].map((x) => (
                      <li key={x} className="flex items-center gap-3 rounded-md bg-[#2D2F32] px-5 py-6">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-[#141516]">
                          <Check size={18} strokeWidth={2.25} aria-hidden="true" />
                        </span>
                        <span className="font-display font-semibold">{x}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PERTANYAAN — pola FAQ Two Column (21st #26656): ajakan tanya + testimoni kiri, jawaban kanan */}
      <section
        id="faq"
        aria-labelledby="sec-faq"
        className={cn(FRAME, "bg-[#F5F5F2] text-[#141516]")}
      >
        <div className={cn(WRAP, "grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-16")}>
          <div className="lg:col-span-4">
            <h2 id="sec-faq" className="font-display text-4xl font-bold leading-[1] tracking-[-0.04em] sm:text-6xl">
              Pertanyaan umum
            </h2>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#5B5C60]">
              Belum terjawab di sini? Tanyakan langsung, dibalas lewat WhatsApp.
            </p>
            <a
              href={consultLink("pertanyaan seputar pembuatan website")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#141516] px-5 text-sm font-semibold text-[#F5F5F2] transition-colors hover:bg-[#232527]"
            >
              <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
              Tanya lewat WhatsApp
            </a>

            {quote && (
              <figure className="mt-10 rounded-md bg-[#232527] p-6 text-[#F5F5F2]">
                <blockquote className="text-base leading-relaxed">“{quote.quote}”</blockquote>
                <figcaption className="mt-4 flex items-center justify-between gap-3 text-xs text-[#A9A8A4]">
                  <span>
                    <span className="font-semibold text-[#F5F5F2]">{quote.name}</span>, {quote.role}
                  </span>
                  {testimonials.length > 1 && (
                    <span className="flex gap-1">
                      <button
                        type="button"
                        aria-label="Testimoni sebelumnya"
                        onClick={() => setQuoteIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-white/20 hover:border-white/60"
                      >
                        <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Testimoni berikutnya"
                        onClick={() => setQuoteIdx((i) => (i + 1) % testimonials.length)}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-white/20 hover:border-white/60"
                      >
                        <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </span>
                  )}
                </figcaption>
              </figure>
            )}
          </div>

          <ul className="border-t-2 border-[#141516] lg:col-span-8">
            {jasaFaqs.map((item, idx) => {
              const open = idx === faqIdx;
              return (
                <li key={item.question} className="border-b border-[#141516]/15">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-${idx}`}
                    onClick={() => setFaqIdx(open ? -1 : idx)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-6 py-4 text-left font-display text-lg font-semibold sm:text-xl"
                  >
                    {item.question}
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#141516] transition-all",
                        open && "rotate-45 border-brand bg-brand"
                      )}
                    >
                      <Plus size={16} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                  {open && (
                    <p id={`faq-${idx}`} className="max-w-[68ch] pb-5 text-sm leading-relaxed text-[#3A3B3E] sm:text-base">
                      {item.answer}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6. KONTAK — ponsel di karpet: tulis pesan, kirim lewat WhatsApp */}
      <div id="kontak" className="flex flex-col">
        <section aria-labelledby="sec-kontak" className={cn(FRAME, "bg-brand text-[#141516]")}>
          <div className={cn(WRAP, "grid flex-1 items-center gap-12 lg:grid-cols-12")}>
            <div className="lg:col-span-6">
              <h2
                id="sec-kontak"
                className="max-w-[14ch] font-display text-[clamp(2.6rem,5.4vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.045em]"
              >
                Ceritakan website yang Anda butuhkan.
              </h2>
              <p className="mt-5 max-w-[46ch] text-base font-medium leading-relaxed text-[#141516]">
                Tulisan Anda langsung muncul di layar HP itu. Tekan kirim, lalu obrolan berlanjut di
                WhatsApp. Konsultasi awal gratis.
              </p>
              <label htmlFor="pesan-wa" className="mt-8 block text-sm font-semibold">
                Pesan untuk VORDEV
              </label>
              <textarea
                id="pesan-wa"
                rows={3}
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                className="mt-2 w-full max-w-[560px] resize-none rounded-md border-2 border-[#141516] bg-[#FFF4EC] px-4 py-3 text-base text-[#141516] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141516] focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
              />
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={waLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-md bg-[#141516] px-6 text-sm font-semibold text-[#F5F5F2] transition-colors hover:bg-[#232527]"
                >
                  <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" />
                  Kirim lewat WhatsApp
                </a>
                <a
                  href={`mailto:${BRAND_CONTACTS.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold underline decoration-[#141516]/40 underline-offset-4 hover:decoration-[#141516]"
                >
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  {BRAND_CONTACTS.email}
                </a>
              </div>
            </div>

            <div className="h-[420px] sm:h-[520px] lg:col-span-6 lg:h-[min(640px,calc(100svh-160px))]">
              <PhoneScene
                message={waMessage}
                fallback={
                  <div className="mx-auto h-full max-w-[280px] rounded-[40px] bg-[#1B1C1E] p-3">
                    <div className="flex h-full flex-col gap-3 rounded-[30px] bg-[#EDEAE4] p-4 pt-8">
                      <p className="max-w-[85%] rounded-lg bg-white px-3 py-2 text-sm">Halo, ceritakan website yang Anda butuhkan.</p>
                      <p className="ml-auto max-w-[85%] rounded-lg bg-[#FFE2CC] px-3 py-2 text-sm">{waMessage}</p>
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </section>

        <footer className="overflow-hidden bg-[#141516] text-[#C9C7C2]">
          <div className={cn(WRAP, "pt-16 lg:pt-20")}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="max-w-[24ch] font-display text-2xl font-semibold leading-snug text-[#F1EFEA] sm:text-3xl">
                  Website yang dikerjakan langsung, dari brief sampai serah terima.
                </p>
                <a
                  href={consultLink("pembuatan website")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-[#1B1C1E] transition-colors hover:bg-brand-hover"
                >
                  <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" />
                  Chat di WhatsApp
                </a>
              </div>

              <nav aria-label="Tautan footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
                {FOOTER_LINKS.map((col) => (
                  <div key={col.title}>
                    <p className="text-sm font-semibold text-[#F1EFEA]">{col.title}</p>
                    <ul className="mt-3 space-y-1">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <a
                            href={l.href}
                            {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                            className="inline-flex min-h-[36px] items-center text-sm transition-colors hover:text-brand"
                          >
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>

            <a
              href="#studio"
              aria-label="VORDEV, kembali ke ruangan 3D"
              className="mt-16 block select-none font-display text-[clamp(4.5rem,23vw,24rem)] font-bold leading-[0.78] tracking-[-0.06em] text-[#F1EFEA] transition-colors hover:text-brand"
            >
              VORDEV
            </a>

            <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-[#8C8B87] sm:flex-row sm:justify-between">
              <span className="tabular">© {new Date().getFullYear()} VORDEV. Source code milik klien.</span>
              <a href="#studio" className="inline-flex min-h-[36px] items-center gap-1.5 hover:text-[#F1EFEA]">
                Kembali ke ruangan 3D
                <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Project Detail Modal */}
      <dialog
        data-lenis-prevent
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          closeModal();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        aria-labelledby="modal-project-title"
        className="project-dialog m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-lg border border-white/15 bg-[#141518] p-0 text-[#F5F5F4] shadow-2xl"
      >
        {selected && (
          <div>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#141518]/95 px-5 py-4 backdrop-blur-md">
              <div>
                <h3 id="modal-project-title" className="font-display text-lg font-bold">
                  {selected.title}
                </h3>
                <p className="text-xs text-[#A3A3A3]">
                  <span className="font-semibold text-brand">{selected.tag}</span> ·{" "}
                  {selected.region} · <span className="tabular">{selected.year}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup detail proyek"
                className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-md border border-white/15 text-[#A3A3A3] hover:text-white"
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {selected.screens.length > 1 && (
              <div className="flex gap-2 border-b border-white/10 bg-[#0E0F11] px-5 py-3">
                {selected.screens.map((sc, i) => (
                  <button
                    key={sc.label}
                    type="button"
                    onClick={() => setModalScreen(i)}
                    className={cn(
                      "min-h-[38px] rounded px-3.5 text-xs font-medium",
                      modalScreen === i
                        ? "bg-brand font-semibold text-[#0B0B0B]"
                        : "border border-white/15 text-[#A3A3A3] hover:text-white"
                    )}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            )}

            <div className="aspect-[16/10] w-full border-b border-white/10 bg-[#09090B]">
              <img
                src={selected.screens[modalScreen]?.src ?? selected.screens[0].src}
                alt={selected.screens[modalScreen]?.alt ?? selected.screens[0].alt}
                width={1440}
                height={900}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
              <div className="max-w-[54ch]">
                <p className="text-sm leading-relaxed text-[#A3A3A3]">{selected.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded border border-white/15 bg-white/[0.03] px-2.5 py-1 text-xs"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={consultLink(selected.topic)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-brand px-5 text-sm font-semibold text-[#0B0B0B] hover:bg-brand-hover"
              >
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
