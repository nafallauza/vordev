import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, FileDown, MessageCircle, Rocket, ShoppingBag } from "lucide-react";
import { TEMPLATES, type TemplateItem } from "@/data/content";
import { cn, consultLink } from "@/lib/utils";

// Data dummy cuma tampil di dev supaya template palsu tidak ikut tayang di produksi.
const templates = TEMPLATES.filter((t) => import.meta.env.DEV || !t.dummy);
const hasLiveTemplates = TEMPLATES.some((t) => !t.dummy);
const CATEGORIES = ["Semua", "Company profile", "Portofolio"] as const;
const templateHref = (id: string) => (id === "semua" ? "/template" : `/template?id=${id}`);

const LYNK_STEPS = [
  {
    icon: ShoppingBag,
    title: "Pilih & bayar di Lynk.id",
    detail: "Checkout langsung lewat QRIS, e-wallet, atau VA tanpa perlu bikin akun rumit.",
  },
  {
    icon: FileDown,
    title: "Terima ZIP & panduan otomatis",
    detail: "Setelah lunas, Lynk.id mengirim file source code rapi beserta panduan ganti isi & upload.",
  },
  {
    icon: Rocket,
    title: "Pasang sendiri atau terima beres",
    detail: "Ikuti panduan untuk edit sendiri, atau klik tombol WA jika ingin kami bantu pasang sampai tayang.",
  },
];

function TemplateGrid({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Semua");
  const filtered = templates.filter((t) => category === "Semua" || t.category === category);
  const shown = limit ? filtered.slice(0, limit) : filtered;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" aria-label="Filter kategori template">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "min-h-[40px] rounded-md border px-4 text-sm font-medium transition-colors",
                category === c
                  ? "border-[#1B1C1E] bg-[#1B1C1E] text-[#FAFAFA]"
                  : "border-black/15 bg-white text-[#44403C] hover:border-[#1B1C1E]"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <span className="tabular text-xs font-medium text-[#57534E]">
          Menampilkan {shown.length} template
        </span>
      </div>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <li key={t.id}>
            <a
              href={templateHref(t.id)}
              className="group flex h-full flex-col overflow-hidden rounded-md border border-black/15 bg-[#F6F5F2] transition-colors hover:border-[#1B1C1E]"
            >
              <div className="flex items-center justify-between border-b border-black/10 bg-[#E4E2DD] px-3 py-2">
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
                </span>
                <span className="text-[11px] font-medium text-[#57534E]">{t.category}</span>
              </div>

              <div className="overflow-hidden bg-white">
                <img
                  src={t.images[0]}
                  alt={`Pratinjau template ${t.title}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-base font-bold text-[#1B1C1E] group-hover:text-[#C24E00]">
                      {t.title}
                    </h3>
                    {t.lynkUrl ? (
                      <span className="tabular shrink-0 text-sm font-semibold text-[#1B1C1E]">{t.price}</span>
                    ) : (
                      <span className="shrink-0 rounded-sm bg-[#FF6600]/15 px-2 py-0.5 text-xs font-semibold text-[#9A3412]">
                        Segera rilis
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
                    {t.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3 text-xs font-semibold text-[#1B1C1E]">
                  <span>Lihat detail &amp; cara beli</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    className="text-[#C24E00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function TemplatesSection() {
  if (templates.length === 0) return null;
  return (
    <section
      id="template"
      aria-labelledby="sec-template"
      className="border-t border-black/10 bg-[#E4E2DD] pb-8 pt-9 text-[#1B1C1E] lg:py-[45px]"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="sec-template"
            className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl"
          >
            Template siap pakai
          </h2>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#57534E]">
            Butuh cepat dengan budget lebih hemat? Pilih template, ganti isinya, langsung tayang.
          </p>
        </div>

        <TemplateGrid limit={6} />

        <a
          href={templateHref("semua")}
          className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-md border border-black/15 px-5 text-sm font-semibold transition-colors hover:border-[#1B1C1E]"
        >
          Lihat semua template
          <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function TemplateDetail({ t }: { t: TemplateItem }) {
  const [imgIdx, setImgIdx] = useState(0);
  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-md border border-black/15 bg-white">
          <div className="flex items-center justify-between border-b border-black/10 bg-[#F6F5F2] px-4 py-2.5">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-black/20" />
              <span className="h-2 w-2 rounded-full bg-black/20" />
              <span className="h-2 w-2 rounded-full bg-black/20" />
            </span>
            <span className="text-xs font-medium text-[#57534E]">
              {t.title} · {t.category}
            </span>
          </div>

          {t.video ? (
            <iframe
              src={t.video}
              title={`Video ${t.title}`}
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
              className="aspect-video w-full"
            />
          ) : (
            <img
              src={t.images[imgIdx]}
              alt={`Tampilan template ${t.title}`}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          )}
        </div>

        {t.images.length > 1 && (
          <div className="mt-3 flex gap-2.5">
            {t.images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Gambar ${i + 1}`}
                aria-pressed={i === imgIdx}
                onClick={() => setImgIdx(i)}
                className={cn(
                  "w-24 overflow-hidden rounded border-2 transition-opacity",
                  i === imgIdx ? "border-brand opacity-100" : "border-black/10 opacity-60 hover:opacity-100"
                )}
              >
                <img src={src} alt="" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-5">
        <p className="text-xs font-semibold text-[#C24E00]">
          {t.category}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
          {t.title}
        </h1>
        <p className="tabular mt-3 font-display text-2xl font-bold">{t.lynkUrl ? t.price : "Segera rilis"}</p>
        <p className="mt-4 text-sm leading-relaxed text-[#44403C] sm:text-base">{t.description}</p>

        <div className="mt-6 rounded-md border border-black/15 bg-[#F6F5F2] p-5">
          <p className="text-xs font-semibold text-[#57534E]">
            Yang Anda dapatkan
          </p>
          <ul className="mt-3 space-y-2.5">
            {t.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1C1917]">
                <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-[#C24E00]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href={t.lynkUrl || consultLink(`kabar rilis template ${t.title}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-md bg-brand px-6 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover"
          >
            <span>{t.lynkUrl ? "Beli di Lynk.id" : "Kabari saya saat rilis"}</span>
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          {t.demoUrl && (
            <a
              href={t.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-black/15 bg-white px-5 text-sm font-semibold text-[#1B1C1E] transition-colors hover:border-[#1B1C1E]"
            >
              <span>Lihat demo</span>
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
          <a
            href={consultLink(`bantu pasang atau tanya template ${t.title}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-black/15 bg-white px-5 text-sm font-semibold text-[#1B1C1E] transition-colors hover:border-[#1B1C1E]"
          >
            <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Minta bantu pasang</span>
          </a>
        </div>

        <div className="mt-6 border-t border-black/15 pt-5">
          <p className="text-xs font-semibold text-[#57534E]">
            Cara beli &amp; pakai
          </p>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#44403C]">
            {LYNK_STEPS.map((s, i) => (
              <li key={s.title}>
                <strong className="tabular font-semibold text-[#1B1C1E]">
                  {i + 1}. {s.title}:
                </strong>{" "}
                {s.detail}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}

export function TemplatePage({ id }: { id: string }) {
  const t = templates.find((x) => x.id === id);
  const isAll = id === "semua";

  useEffect(() => {
    document.title = `${isAll ? "Katalog Template" : (t?.title ?? "Template tidak ditemukan")} — VORDEV`;
  }, [isAll, t]);

  return (
    <div className="min-h-screen bg-[#E4E2DD] text-[#1B1C1E]">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#E4E2DD]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a href="/" aria-label="VORDEV — Beranda" className="inline-flex min-h-[44px] items-center">
            <img src="/assets/logo-dark.svg" alt="VORDEV" width={112} height={30} className="h-[25px] w-auto sm:h-[27px]" />
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 sm:flex">
            {[
              { label: "Karya", href: "/#karya" },
              { label: "Layanan", href: "/#layanan" },
              { label: "Template", href: "/template" },
              { label: "Kontak", href: "/#kontak" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.label === "Template" ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[40px] items-center px-3.5 text-sm font-medium transition-colors hover:text-brand",
                  item.label === "Template" ? "font-semibold text-brand" : "text-[#44403C]"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="/#kontak"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-md bg-brand px-4 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover sm:inline-flex"
          >
            <span>Mulai proyek</span>
            <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={isAll ? "/" : templateHref("semua")}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#44403C] hover:text-[#1B1C1E] sm:hidden"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            {isAll ? "Beranda" : "Semua template"}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pt-12">
        {isAll ? (
          <>
            <div className="flex flex-col gap-4 border-b border-black/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="font-display text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
                  Template website siap pakai
                </h1>
              </div>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[#44403C]">
                Alternatif cepat dari karya pilihan VORDEV untuk Company Profile &amp; Portofolio.
                Pembayaran dan pengiriman file diproses otomatis lewat{" "}
                <strong className="font-semibold text-[#1B1C1E]">Lynk.id</strong>.
              </p>
            </div>

            {/* Clear 3-Step Lynk.id Purchase & Usage Bar */}
            <ol className="my-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {LYNK_STEPS.map((s) => (
                <li
                  key={s.title}
                  className="rounded-md border border-black/15 bg-[#F6F5F2] p-5"
                >
                  <h2 className="flex items-center gap-2.5 font-display text-base font-bold">
                    <s.icon size={18} strokeWidth={1.75} className="shrink-0 text-[#C24E00]" aria-hidden="true" />
                    {s.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">{s.detail}</p>
                </li>
              ))}
            </ol>

            {templates.length > 0 ? (
              <>
                {!hasLiveTemplates && (
                  <p className="mb-5 rounded-md border border-[#C24E00]/25 bg-[#FF6600]/10 px-4 py-2.5 text-xs font-medium text-[#7C2D12]">
                    Mode pratinjau lokal (dev): data di bawah masih contoh dummy dan otomatis
                    diganti status Segera Hadir saat build produksi sebelum template asli dirilis.
                  </p>
                )}
                <TemplateGrid />
                <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-black/15 pt-6 text-sm text-[#44403C]">
                  Template company profile berikutnya sedang kami siapkan.
                  <a
                    href={consultLink("kabar rilis template VORDEV berikutnya")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#1B1C1E] underline decoration-black/25 underline-offset-4 hover:decoration-[#1B1C1E]"
                  >
                    <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
                    Kabari saya
                  </a>
                </p>
              </>
            ) : (
              <div className="rounded-md border border-black/15 bg-[#F6F5F2] p-8 sm:p-10">
                <span className="inline-flex rounded-sm border border-[#C24E00]/30 bg-[#FF6600]/10 px-2.5 py-1 text-xs font-semibold text-[#B84300]">
                  Segera Hadir
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                  Koleksi template pertama sedang kami siapkan.
                </h2>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#44403C] sm:text-base">
                  Kami merilis 2–3 template Company Profile dan Portofolio pilihan secara berkala
                  lewat Lynk.id. Jika Anda butuh website yang langsung menyesuaikan identitas brand
                  Anda hari ini, layanan jasa custom tetap buka seperti biasa.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={consultLink("kabar rilis template VORDEV di Lynk.id")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover"
                  >
                    <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>Kabari saya saat rilis</span>
                  </a>
                  <a
                    href="/#layanan"
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-md border border-black/15 bg-white px-5 text-sm font-semibold text-[#1B1C1E] transition-colors hover:border-[#1B1C1E]"
                  >
                    <span>Lihat layanan jasa custom</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </>
        ) : t ? (
          <TemplateDetail t={t} />
        ) : (
          <div className="rounded-md border border-black/15 bg-[#F6F5F2] p-8">
            <p className="text-base font-medium">Template tidak ditemukan atau belum dirilis.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={templateHref("semua")}
                className="inline-flex min-h-[44px] items-center rounded-md bg-[#1B1C1E] px-4 text-sm font-semibold text-[#FAFAFA]"
              >
                Lihat katalog template
              </a>
              <a
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-md border border-black/15 bg-white px-4 text-sm font-semibold"
              >
                Kembali ke Beranda
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
