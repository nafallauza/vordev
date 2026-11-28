import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Code,
  Eye,
  Mail,
  MessageCircle,
  Plus,
  Send,
  Smartphone,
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
import { revealWords } from "@/lib/scroll";

interface PageSectionsProps {
  isDay: boolean;
  onSyncMonitorProject: (idx: number, screenIdx?: number) => void;
}



// Data dummy cuma tampil di dev supaya testimoni palsu tidak ikut tayang.
const testimonials = TESTIMONIALS.filter((t) => import.meta.env.DEV || !t.dummy);
const showFounder = import.meta.env.DEV || !FOUNDER.dummy;

// Tiap section = satu layar di desktop (1 fitur 1 frame); di HP tinggi ikut isi.
const FRAME = "screen-frame relative flex flex-col py-14 lg:min-h-[calc(100svh-64px)] lg:py-12";
// Dua nada latar bergantian per frame; warnanya ikut tombol Siang/Malam (lihat .vd-lower di index.css).
const DARK = "bg-[var(--vd-bg)] text-[var(--vd-ink)]";
const DARK_ALT = "bg-[var(--vd-bg-alt)] text-[var(--vd-ink)]";
const WRAP = "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12";

// Contoh percakapan tahap Brief & Diskusi (kanan = calon klien, kiri = VORDEV).
const CHAT = [
  { me: true, time: "10.02", text: "Halo VORDEV, saya mau buat website company profile untuk kantor konsultan pajak." },
  { me: false, time: "10.04", text: "Halo, siap bantu. Siapa yang biasanya akan membuka website ini?" },
  { me: true, time: "10.05", text: "Calon klien perusahaan. Mereka biasanya cek dulu sebelum menghubungi." },
  { me: false, time: "10.06", text: "Oke. Halaman apa saja yang sudah terbayang? Profil, layanan, tim, kontak?" },
  { me: true, time: "10.07", text: "Itu semua, plus artikel pajak supaya mudah ditemukan di Google." },
  { me: false, time: "10.08", text: "Siap. Sore ini saya kirim daftar kebutuhan dan contoh arah tampilannya." },
];

// Screenshot karya yang mengelilingi ajakan di Kontak (desktop lebar saja, dekoratif).
const COLLAGE = [
  { src: "/assets/projects/kedai-bungadi.webp", pos: "-left-[3%] top-[7%] -rotate-6" },
  { src: "/assets/projects/tara-rekayasa.webp", pos: "left-[2%] top-[42%] rotate-3" },
  { src: "/assets/projects/nikky-pos.webp", pos: "-left-[2%] -bottom-[6%] -rotate-2" },
  { src: "/assets/projects/fsldk-diy.webp", pos: "-right-[3%] top-[6%] rotate-6" },
  { src: "/assets/templates/index-1.webp", pos: "right-[2%] top-[41%] -rotate-3" },
  { src: "/assets/projects/gk-yogyakarta.webp", pos: "-right-[2%] -bottom-[7%] rotate-2" },
];

// Pilihan waktu di pembuat brief Kontak.
const WHEN = [
  { id: "segera", label: "Secepatnya", phrase: "targetnya secepatnya" },
  { id: "bulan-ini", label: "Bulan ini", phrase: "targetnya bulan ini" },
  { id: "rencana", label: "Masih rencana", phrase: "masih tahap rencana" },
];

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

// Kartu "Kenapa VORDEV" selain blok 100%. Semua klaim sesuai cara kerja yang dijelaskan di halaman ini.
const REASONS = [
  { icon: Code, title: "Langsung dengan developer", text: "Yang membalas chat Anda adalah orang yang menulis kodenya. Tanpa perantara.", span: "lg:col-span-4" },
  { icon: Eye, title: "Pratinjau sejak awal", text: "Link pratinjau bisa dibuka kapan saja untuk cek progres dan memberi revisi.", span: "lg:col-span-3" },
  { icon: MessageCircle, title: "Konsultasi gratis", text: "Ceritakan kebutuhan lewat WhatsApp, kami bantu susun halaman dan rincian biaya.", span: "lg:col-span-3" },
  { icon: Smartphone, title: "Ringan di HP", text: "Dibuat cepat dan rapi di layar HP, tempat kebanyakan pelanggan membuka website Anda.", span: "lg:col-span-4" },
];

export default function PageSections({ isDay, onSyncMonitorProject }: PageSectionsProps) {
  const [workIdx, setWorkIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [faqIdx, setFaqIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  // Pembuat brief di Kontak: pilihan pengunjung disusun jadi pesan WhatsApp yang siap kirim.
  const [brief, setBrief] = useState({ service: SERVICES[0].id, when: WHEN[1].id, name: "" });
  const briefService = SERVICES.find((x) => x.id === brief.service);
  const briefMessage = [
    `Halo VORDEV${brief.name.trim() ? `, saya dari ${brief.name.trim()}` : ""}.`,
    `Saya butuh ${briefService ? `website ${briefService.title}` : "website, tapi belum yakin jenisnya"}, ${WHEN.find((w) => w.id === brief.when)?.phrase}.`,
    "Boleh saya konsultasi dulu?",
  ].join(" ");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalScreen, setModalScreen] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const [chatSeen, setChatSeen] = useState(false);

  // Gelembung chat muncul satu per satu saat panel Proses terlihat.
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setChatSeen(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);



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

  // Isi grup ([data-rise-group]) naik bertahap saat masuk layar; angka 100% berjalan dari 0.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-rise-group]").forEach((group) => {
        gsap.from(group.children, { y: 36, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: group, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((n) => {
        const counter = { v: 0 };
        n.textContent = "0";
        gsap.to(counter, {
          v: Number(n.dataset.count),
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: n, start: "top 85%" },
          onUpdate: () => (n.textContent = String(Math.round(counter.v))),
        });
      });
    });
    return () => ctx.revert();
  }, []);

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
    <div className="vd-lower" data-theme={isDay ? "day" : "night"}>
      {/* 1. TENTANG — kalimat berundak + pita screenshot karya yang berjalan (pola Clay: karya sebagai gambar besar) */}
      <section id="tentang" aria-labelledby="sec-tentang" className={cn(FRAME, DARK)}>
        <div className={cn(WRAP, "flex flex-1 flex-col justify-center")}>
          <h2
            id="sec-tentang"
            className="font-display text-[clamp(2.3rem,4.6vw,5rem)] font-bold leading-[0.98] tracking-[-0.045em]"
          >
            <span className="block">Website yang dikerjakan</span>
            <span className="block lg:pl-[14%]">langsung, lalu diserahkan</span>
            <span className="block lg:pl-[34%]">
              penuh ke pemiliknya<span className="text-brand">.</span>
            </span>
          </h2>
          <p className="mt-8 text-sm text-[var(--vd-ink-3)] lg:mt-10">Website yang sudah kami kerjakan</p>
        </div>

        <div className="vd-marquee mt-4" role="region" aria-label="Website yang sudah kami kerjakan">
          <ul className="vd-marquee-track flex w-max gap-5 pl-5 pr-5 sm:pl-8 lg:pl-12">
            {[...PROJECTS, ...PROJECTS].map((p, i) => {
              const copy = i >= PROJECTS.length;
              return (
                <li key={`${p.id}-${i}`} aria-hidden={copy || undefined} className="w-[260px] shrink-0 sm:w-[340px]">
                  <a
                    href="#karya"
                    tabIndex={copy ? -1 : undefined}
                    onClick={() => selectWork(i % PROJECTS.length)}
                    className="group block"
                  >
                    <div className="overflow-hidden rounded-xl bg-[var(--vd-card)] ring-1 ring-[var(--vd-line)] transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="flex items-center gap-1.5 border-b border-[var(--vd-line)] px-3 py-2" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[var(--vd-line-strong)]" />
                        <span className="h-2 w-2 rounded-full bg-[var(--vd-line-strong)]" />
                        <span className="h-2 w-2 rounded-full bg-[var(--vd-line-strong)]" />
                      </div>
                      <img
                        src={p.screens[0].src}
                        alt={copy ? "" : p.screens[0].alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-left-top"
                      />
                    </div>
                    <p className="mt-3 font-display text-lg font-semibold tracking-[-0.02em]">{p.title}</p>
                    <p className="text-sm text-[var(--vd-ink-3)]">{p.tag}</p>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 2. KARYA — panel melebar: proyek aktif terbuka lebar, ikut mengganti monitor 3D */}
      <section
        id="karya"
        aria-labelledby="sec-karya"
        className={cn(FRAME, DARK_ALT)}
      >
        <div className={cn(WRAP, "flex flex-1 flex-col gap-7")}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="sec-karya" className="font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
              Karya
            </h2>
            <p className="text-sm text-[var(--vd-ink-3)]">
              Arahkan kursor atau ketuk proyek untuk membukanya.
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
                    "relative overflow-hidden rounded-md bg-[#1A1B1D] text-[#F1EFEA] transition-[flex-grow,height] duration-500 ease-out motion-reduce:transition-none",
                    active ? "h-[400px] lg:h-auto lg:flex-[5]" : "h-[68px] lg:h-auto lg:flex-[1]"
                  )}
                >
                  <img
                    src={project.screens[0].src}
                    alt={project.screens[0].alt}
                    loading="lazy"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover object-left-top transition-opacity duration-500",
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
                      <ul aria-label="Yang dikerjakan" className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
                        {project.deliverables.map((d) => (
                          <li key={d} className="rounded-full border border-white/20 px-2.5 py-0.5 text-xs text-[#D9D7D2]">
                            {d}
                          </li>
                        ))}
                      </ul>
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

      {/* 3. LAYANAN — pola Capabilities basement.studio: kalimat besar + 4 kolom dipisah garis */}
      <section id="layanan" aria-labelledby="sec-layanan" className={cn(FRAME, DARK)}>
        <div className={cn(WRAP, "flex flex-1 flex-col justify-center gap-10 lg:gap-8")}>
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2
              id="sec-layanan"
              className="font-display text-[clamp(2.2rem,3.8vw,4.2rem)] font-bold leading-[1] tracking-[-0.045em] lg:col-span-9"
            >
              Empat jenis website, dikerjakan dari nol sesuai cara bisnis Anda berjalan.
            </h2>
            <p className="max-w-[40ch] text-sm leading-relaxed text-[var(--vd-ink-3)] lg:col-span-3">
              Biaya menyesuaikan kebutuhan dan dibahas terbuka saat konsultasi.
            </p>
          </div>

          <ul data-rise-group className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const sample = PROJECTS.find((p) => p.id === SERVICE_FIT[service.id]?.sampleId);
              return (
                <li
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-[var(--vd-card)] ring-1 ring-[var(--vd-line)] transition-transform duration-300 hover:-translate-y-1"
                >
                  {sample && (
                    <div className="relative overflow-hidden border-b border-[var(--vd-line)]">
                      <img
                        src={sample.screens[0].src}
                        alt={`Contoh ${service.title}: ${sample.title}`}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04] lg:aspect-[2/1]"
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#141516]/80 px-2.5 py-1 text-xs font-medium text-[#F1EFEA]">
                        Contoh: {sample.title}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-2.5 p-5">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] xl:text-2xl">{service.title}</h3>
                    <p className="text-[15px] leading-relaxed text-[var(--vd-ink-2)]">
                      Cocok untuk {SERVICE_FIT[service.id]?.idealFor.split(" yang ")[0].toLowerCase()}.
                    </p>
                    <p className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--vd-line)] pt-3 text-sm">
                      <span className="text-[var(--vd-ink-3)]">Lama pengerjaan</span>
                      <span className="font-semibold">{service.timeline ?? "Sesuai kebutuhan"}</span>
                    </p>
                    <a
                      href={consultLink(service.topic)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--vd-accent-text)] transition-opacity hover:opacity-80"
                    >
                      Konsultasi gratis
                      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. CARA KERJA — pola Sticky Scroll Reveal (21st #952) dalam satu frame: tab tahap + mock UI per tahap */}
      <section
        id="proses"
        aria-labelledby="sec-proses"
        className={cn(FRAME, DARK_ALT)}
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
                        active ? "bg-[var(--vd-card)] ring-1 ring-[var(--vd-line)]" : "hover:bg-[var(--vd-hover)]"
                      )}
                    >
                      <span className={cn("tabular font-display text-sm font-bold", active ? "text-[var(--vd-accent-text)]" : "text-[var(--vd-ink-3)]")}>
                        {step.step}
                      </span>
                      <span className="flex-1">
                        <span className={cn("block font-display text-lg font-semibold", !active && "text-[var(--vd-ink-3)]")}>
                          {step.title}
                        </span>
                        {active && (
                          <>
                            <span className="mt-1 block text-sm leading-relaxed text-[var(--vd-ink-2)]">{step.detail}</span>
                            <span className="mt-2 block text-xs font-semibold text-[var(--vd-accent-text)]">{step.output}</span>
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
            <div className="overflow-hidden rounded-md bg-[var(--vd-card)] ring-1 ring-[var(--vd-line)]">
              <div className="flex items-center gap-1.5 border-b border-[var(--vd-line)] px-4 py-3" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--vd-line-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--vd-line-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--vd-line-strong)]" />
                <span className="ml-3 text-xs text-[var(--vd-ink-3)]">{STEP_PANEL_LABEL[stepIdx]}</span>
              </div>

              <div className="h-[340px] p-5 sm:h-[400px] sm:p-7 lg:h-[min(440px,calc(100svh-300px))]">
                {stepIdx === 0 && (
                  <div ref={chatRef} className="flex h-full flex-col overflow-hidden rounded-md bg-[#EDEAE4] text-sm text-[#141516]">
                    <div className="flex items-center gap-3 bg-[#2D2F32] px-4 py-2.5 text-[#F5F5F2]">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-display font-bold text-[#141516]">V</span>
                      <span className="leading-tight">
                        <span className="block font-semibold">VORDEV</span>
                        <span className="text-xs text-[var(--vd-ink-3)]">online</span>
                      </span>
                    </div>
                    <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden p-4">
                      {CHAT.map((m, i) => (
                        <p
                          key={m.time}
                          style={{ animationDelay: `${i * 0.35}s` }}
                          className={cn(
                            "bubble max-w-[80%] rounded-lg px-3.5 py-2 leading-snug shadow-[0_1px_1px_rgba(0,0,0,0.06)]",
                            chatSeen && "is-on",
                            m.me ? "self-end rounded-br-none bg-[#FFE2CC]" : "rounded-bl-none bg-white"
                          )}
                        >
                          {m.text}
                          <span className="ml-2 inline-flex translate-y-0.5 items-center gap-0.5 text-[10px] text-[var(--vd-ink-3)]">
                            {m.time}
                            {m.me && <CheckCheck size={12} strokeWidth={2} className="text-[#3B82F6]" aria-hidden="true" />}
                          </span>
                        </p>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 bg-[#F5F3EF] px-3 py-2.5" aria-hidden="true">
                      <span className="flex-1 rounded-full bg-white px-4 py-2 text-[var(--vd-ink-3)]">Ketik pesan</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-[#141516]">
                        <Send size={15} strokeWidth={2} />
                      </span>
                    </div>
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
                    <p className="text-sm text-[var(--vd-ink-2)]">
                      Link pratinjau bisa Anda buka kapan saja untuk mengecek progres dan memberi revisi.
                    </p>
                  </div>
                )}
                {stepIdx === 3 && (
                  <ul className="grid h-full content-center gap-3 sm:grid-cols-2">
                    {["Source code lengkap", "Akses domain", "Akses hosting", "Akun admin website"].map((x) => (
                      <li key={x} className="flex items-center gap-3 rounded-md bg-[var(--vd-bg-alt)] px-5 py-6 ring-1 ring-[var(--vd-line)]">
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

      {/* KENAPA VORDEV — bento ala Cuberto "Why us" (21st Bento Features #8320): blok oranye 100% + 4 kartu */}
      <section id="kenapa" aria-labelledby="sec-kenapa" className={cn(FRAME, DARK)}>
        <div className={cn(WRAP, "flex flex-1 flex-col justify-center gap-8")}>
          <h2 id="sec-kenapa" className="font-display text-[clamp(2.2rem,4vw,4.2rem)] font-bold leading-[1] tracking-[-0.045em]">
            Kenapa bisnis memilih VORDEV
          </h2>
          <ul data-rise-group className="grid gap-3 lg:h-[min(520px,calc(100svh-300px))] lg:grid-cols-12 lg:grid-rows-2">
            <li className="flex min-h-[260px] flex-col justify-between rounded-md bg-brand p-6 text-[#141516] sm:p-8 lg:col-span-5 lg:row-span-2">
              <p className="font-display text-[clamp(5rem,10vw,9.5rem)] font-bold leading-[0.82] tracking-[-0.06em]">
                <span data-count="100" className="tabular">100</span>%
              </p>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.03em]">Semua milik Anda</h3>
                <p className="mt-2 max-w-[34ch] font-medium leading-snug">
                  Source code, domain, dan semua akses atas nama Anda. Tidak ada yang dikunci.
                </p>
                {showFounder && (
                  <p className="mt-4 border-t border-[#141516]/20 pt-4 text-sm">
                    Dikerjakan langsung oleh <span className="font-semibold">{FOUNDER.name}</span>, {FOUNDER.role}
                  </p>
                )}
              </div>
            </li>
            {REASONS.map((r) => (
              <li key={r.title} className={cn("flex flex-col justify-between gap-6 rounded-md bg-[var(--vd-card)] p-6 ring-1 ring-[var(--vd-line)]", r.span)}>
                <r.icon size={22} strokeWidth={1.5} className="text-[var(--vd-accent-text)]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{r.title}</h3>
                  <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-[var(--vd-ink-3)]">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. PERTANYAAN — pola FAQ Two Column (21st #26656): ajakan tanya + testimoni kiri, jawaban kanan */}
      <section
        id="faq"
        aria-labelledby="sec-faq"
        className={cn(FRAME, DARK_ALT)}
      >
        <div className={cn(WRAP, "grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-16")}>
          <div className="lg:col-span-4">
            <h2 id="sec-faq" className="font-display text-4xl font-bold leading-[1] tracking-[-0.04em] sm:text-6xl">
              Pertanyaan umum
            </h2>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[var(--vd-ink-3)]">
              Belum terjawab di sini? Tanyakan langsung, dibalas lewat WhatsApp.
            </p>
            <a
              href={consultLink("pertanyaan seputar pembuatan website")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-[#141516] transition-colors hover:bg-brand-hover"
            >
              <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
              Tanya lewat WhatsApp
            </a>

            {quote && (
              <figure className="mt-10 rounded-md bg-[var(--vd-card)] p-6 text-[var(--vd-ink)] ring-1 ring-[var(--vd-line)]">
                <blockquote className="text-base leading-relaxed">“{quote.quote}”</blockquote>
                <figcaption className="mt-4 flex items-center justify-between gap-3 text-xs text-[var(--vd-ink-3)]">
                  <span>
                    <span className="font-semibold text-[var(--vd-ink)]">{quote.name}</span>, {quote.role}
                  </span>
                  {testimonials.length > 1 && (
                    <span className="flex gap-1">
                      <button
                        type="button"
                        aria-label="Testimoni sebelumnya"
                        onClick={() => setQuoteIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--vd-line-strong)] hover:border-[var(--vd-ink-3)]"
                      >
                        <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Testimoni berikutnya"
                        onClick={() => setQuoteIdx((i) => (i + 1) % testimonials.length)}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--vd-line-strong)] hover:border-[var(--vd-ink-3)]"
                      >
                        <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </span>
                  )}
                </figcaption>
              </figure>
            )}
          </div>

          <ul className="border-t border-[var(--vd-line-strong)] lg:col-span-8">
            {jasaFaqs.map((item, idx) => {
              const open = idx === faqIdx;
              return (
                <li key={item.question} className="border-b border-[var(--vd-line)]">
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
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--vd-line-strong)] transition-all",
                        open && "rotate-45 border-brand bg-brand text-[#141516]"
                      )}
                    >
                      <Plus size={16} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                  {open && (
                    <p id={`faq-${idx}`} className="max-w-[68ch] pb-5 text-sm leading-relaxed text-[var(--vd-ink-2)] sm:text-base">
                      {item.answer}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6. KONTAK — pola penutup Halo Lab: ajakan di tengah, dikelilingi screenshot karya; pesan WhatsApp tersusun dari pilihan */}
      <div id="kontak" className="flex flex-col">
        <section aria-labelledby="sec-kontak" className={cn(FRAME, "overflow-hidden bg-brand text-[#141516]")}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
            {COLLAGE.map((c) => (
              <img
                key={c.src}
                src={c.src}
                alt=""
                loading="lazy"
                className={cn(
                  "absolute w-[min(20vw,320px)] rounded-xl shadow-[0_24px_50px_-20px_rgba(20,21,22,0.55)] ring-1 ring-black/10",
                  c.pos
                )}
              />
            ))}
          </div>

          <div className={cn(WRAP, "relative flex flex-1 flex-col items-center justify-center text-center")}>
            <h2
              id="sec-kontak"
              className="max-w-[16ch] font-display text-[clamp(2.4rem,3.8vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.045em] lg:max-w-none"
            >
              Mulai proyek Anda hari ini.
            </h2>
            <p className="mt-4 max-w-[48ch] text-base font-medium leading-relaxed">
              Pilih kebutuhan Anda, pesannya kami susunkan. Konsultasi gratis dan tanpa kewajiban.
            </p>

            <fieldset className="mt-6 max-w-[640px]">
              <legend className="sr-only">Butuh website apa?</legend>
              <div className="flex flex-wrap justify-center gap-2">
                {[...SERVICES.map((x) => ({ id: x.id, label: x.title })), { id: "belum", label: "Belum yakin" }].map((opt) => (
                  <label key={opt.id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="brief-service"
                      value={opt.id}
                      checked={brief.service === opt.id}
                      onChange={() => setBrief((b) => ({ ...b, service: opt.id }))}
                      className="peer sr-only"
                    />
                    <span className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[#141516] px-4 text-sm font-semibold transition-colors hover:bg-[#141516]/10 peer-checked:bg-[#141516] peer-checked:text-[#F5F5F2] peer-focus-visible:ring-2 peer-focus-visible:ring-[#141516] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-brand">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <fieldset className="flex flex-wrap justify-center gap-2">
                <legend className="sr-only">Kapan dibutuhkan?</legend>
                {WHEN.map((opt) => (
                  <label key={opt.id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="brief-when"
                      value={opt.id}
                      checked={brief.when === opt.id}
                      onChange={() => setBrief((b) => ({ ...b, when: opt.id }))}
                      className="peer sr-only"
                    />
                    <span className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[#141516]/50 px-4 text-sm font-semibold transition-colors hover:bg-[#141516]/10 peer-checked:border-[#141516] peer-checked:bg-[#FFF4EC] peer-focus-visible:ring-2 peer-focus-visible:ring-[#141516] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-brand">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </fieldset>
              <label htmlFor="brief-name" className="sr-only">
                Nama usaha (boleh dikosongkan)
              </label>
              <input
                id="brief-name"
                type="text"
                value={brief.name}
                onChange={(e) => setBrief((b) => ({ ...b, name: e.target.value }))}
                placeholder="Nama usaha (opsional)"
                className="min-h-[44px] w-[220px] rounded-full border-2 border-[#141516] bg-[#FFF4EC] px-4 text-sm text-[#141516] placeholder:text-[#141516]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141516] focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
              />
            </div>

            <div className="mt-5 w-full max-w-[560px] rounded-2xl bg-[#FFF4EC] p-4 text-left text-sm shadow-[0_20px_40px_-24px_rgba(20,21,22,0.5)]">
              <p className="text-xs font-semibold text-[#141516]/60">Pesan yang akan terkirim</p>
              <p aria-live="polite" className="mt-1 leading-snug">
                {briefMessage}
              </p>
              <p className="mt-3 flex justify-between gap-3 border-t border-black/10 pt-2.5">
                <span className="text-[#141516]/70">Estimasi pengerjaan</span>
                <span className="font-semibold">{briefService?.timeline ?? "Dibahas saat konsultasi"}</span>
              </p>
            </div>

            <a
              href={waLink(briefMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex min-h-[58px] w-full max-w-[560px] items-center justify-center gap-2.5 rounded-full bg-[#141516] px-6 text-base font-semibold text-[#F5F5F2] transition-colors hover:bg-[#232527]"
            >
              <MessageCircle size={19} strokeWidth={1.75} aria-hidden="true" />
              Kirim ke WhatsApp
              <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={`mailto:${BRAND_CONTACTS.email}?subject=${encodeURIComponent("Konsultasi website")}&body=${encodeURIComponent(briefMessage)}`}
              className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold underline decoration-[#141516]/40 underline-offset-4 hover:decoration-[#141516]"
            >
              <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
              atau kirim lewat email
            </a>
          </div>
        </section>

        <footer className="overflow-hidden bg-[var(--vd-footer)] text-[var(--vd-ink-2)]">
          <div className={cn(WRAP, "pt-16 lg:pt-20")}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-sm text-[var(--vd-ink-3)]">Punya proyek? Kirim email atau chat WhatsApp.</p>
                <a
                  href={`mailto:${BRAND_CONTACTS.email}`}
                  className="mt-3 block break-all font-display text-[clamp(1.7rem,3.9vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--vd-ink)] transition-colors hover:text-[var(--vd-accent-text)]"
                >
                  {BRAND_CONTACTS.email}
                </a>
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

              <nav aria-label="Tautan footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-5">
                {FOOTER_LINKS.map((col) => (
                  <div key={col.title}>
                    <p className="text-sm font-semibold text-[var(--vd-ink)]">{col.title}</p>
                    <ul className="mt-3 space-y-1">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <a
                            href={l.href}
                            {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                            className="inline-flex min-h-[36px] items-center text-sm transition-colors hover:text-[var(--vd-accent-text)]"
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
              className="mt-16 block select-none font-display text-[clamp(4.5rem,23vw,24rem)] font-bold leading-[0.78] tracking-[-0.06em] text-[var(--vd-ink)] transition-colors hover:text-[var(--vd-accent-text)]"
            >
              VORDEV
            </a>

            <div className="flex flex-col gap-2 border-t border-[var(--vd-line)] py-5 text-xs text-[var(--vd-ink-3)] sm:flex-row sm:justify-between">
              <span className="tabular" suppressHydrationWarning>© {new Date().getFullYear()} VORDEV. Source code milik klien.</span>
              <a href="#studio" className="inline-flex min-h-[36px] items-center gap-1.5 hover:text-[var(--vd-ink)]">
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
