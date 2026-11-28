import { Suspense, lazy, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, BadgeCheck, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import StudioFallback from "@/components/StudioFallback";
import StationDrawer from "@/components/StationDrawer";
import PageSections from "@/components/PageSections";
import { PROJECTS, type StationId } from "@/data/content";
import { cn, hasWebGL } from "@/lib/utils";
import { initScroll } from "@/lib/scroll";

const NAV_LINKS = [
  { id: "karya", label: "Karya", href: "#karya" },
  { id: "layanan", label: "Layanan", href: "#layanan" },
  { id: "template", label: "Template", href: "/template" },
  { id: "kontak", label: "Kontak", href: "#kontak" },
];

const CHAPTER_RAIL = [
  { id: "studio", label: "Studio 3D", href: "#studio" },
  { id: "tentang", label: "Tentang", href: "#tentang" },
  { id: "karya", label: "Karya", href: "#karya" },
  { id: "layanan", label: "Layanan", href: "#layanan" },
  { id: "proses", label: "Cara kerja", href: "#proses" },
  { id: "kenapa", label: "Kenapa kami", href: "#kenapa" },
  { id: "faq", label: "Pertanyaan", href: "#faq" },
  { id: "kontak", label: "Kontak", href: "#kontak" },
];

const SECTION_IDS = CHAPTER_RAIL.map((c) => c.id);

// three.js (±200 KB) baru diunduh setelah halaman tampil, dan hanya kalau perangkat mendukung WebGL.
const StudioCanvas = lazy(() => import("@/components/StudioCanvas"));

export default function App() {
  const [activeStation, setActiveStation] = useState<StationId>("overview");
  const [activeSection, setActiveSection] = useState("studio");
  const [projectIdx, setProjectIdx] = useState(0);
  const [screenIdx, setScreenIdx] = useState(0);
  const [isDay, setIsDay] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // null = belum dicek (juga di HTML hasil build), false = tanpa WebGL, true = ruangan 3D dimuat.
  const [webgl, setWebgl] = useState<boolean | null>(null);

  const activeProject = PROJECTS[projectIdx] ?? PROJECTS[0];
  const activeScreenSrc = (activeProject.screens[screenIdx] ?? activeProject.screens[0]).src;

  useEffect(() => initScroll(), []);

  useEffect(() => setWebgl(hasWebGL()), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveStation("overview");
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Bagian bawah gelap; hanya Kontak (oranye) dan studio versi siang yang terang.
  const railOnLight = isDay || activeSection === "kontak";

  const handleSelectProject = (idx: number, nextScreen = 0) => {
    setProjectIdx(idx);
    setScreenIdx(nextScreen);
  };

  const navBg = isDay
    ? "border-black/10 bg-[#F3F1EB]/95 text-[#141414]"
    : "border-white/10 bg-[#111113]/95 text-[#F5F5F4]";

  const dockCls = isDay
    ? "border-black/15 bg-[#F7F5F0]/90 text-[#141414]"
    : "border-white/15 bg-[#111113]/90 text-[#F5F5F4]";

  return (
    <div
      className={cn(
        "min-h-screen transition-colors duration-500",
        isDay ? "bg-[#F3F1EB] text-[#141414]" : "bg-[#111113] text-[#F5F5F4]"
      )}
    >
      {/* Sticky Top Navbar */}
      <header className={cn("sticky top-0 z-40 border-b backdrop-blur-md transition-colors", navBg)}>
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a
            href="#studio"
            onClick={() => setActiveStation("overview")}
            aria-label="VORDEV — Kembali ke atas"
            className="inline-flex min-h-[44px] items-center"
          >
            <img
              src={isDay ? "/assets/logo-dark.svg" : "/assets/logo-light.svg"}
              alt="VORDEV"
              width={112}
              height={30}
              className="h-[25px] w-auto sm:h-[27px]"
            />
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveStation("overview")}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-[40px] items-center px-3.5 text-sm font-medium transition-colors hover:text-brand",
                    isActive
                      ? "font-semibold text-brand"
                      : isDay
                        ? "text-[#44403C]"
                        : "text-[#A3A3A3]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}

          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDay((d) => !d)}
              aria-label={isDay ? "Ganti ke tampilan malam (gelap)" : "Ganti ke tampilan siang (terang)"}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors hover:border-brand",
                isDay ? "border-black/15" : "border-white/15"
              )}
            >
              {isDay ? (
                <Moon size={14} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Sun size={14} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{isDay ? "Malam" : "Siang"}</span>
            </button>

            <a
              href="#kontak"
              onClick={() => setActiveStation("overview")}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-md bg-brand px-4 text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover sm:inline-flex sm:text-sm"
            >
              <span>Mulai proyek</span>
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              className={cn(
                "inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border lg:hidden",
                isDay ? "border-black/15" : "border-white/15"
              )}
            >
              {menuOpen ? (
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Navigasi seluler"
            className={cn(
              "border-t px-5 py-4 lg:hidden",
              isDay ? "border-black/10 bg-[#F3F1EB]" : "border-white/10 bg-[#111113]"
            )}
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMenuOpen(false);
                    setActiveStation("overview");
                  }}
                  className="flex min-h-[46px] items-center justify-between text-base font-medium"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
            <a
              href="#kontak"
              onClick={() => {
                setMenuOpen(false);
                setActiveStation("overview");
              }}
              className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-md bg-brand text-sm font-semibold text-[#0B0B0B]"
            >
              <span>Konsultasi gratis</span>
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </nav>
        )}
      </header>

      {/* Right-Edge Editorial Chapter Rail (Desktop) */}
      <nav
        aria-label="Indikator halaman"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        {CHAPTER_RAIL.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveStation("overview")}
              aria-label={`Ke bagian ${item.label}`}
              aria-current={isActive ? "location" : undefined}
              className="group flex items-center gap-2 py-1"
            >
              <span
                className={cn(
                  "text-[11px] font-medium transition-all",
                  isActive
                    ? "opacity-100 text-brand"
                    : cn(
                        "opacity-0 group-hover:opacity-100",
                        railOnLight ? "text-[#44403C]" : "text-[#A3A3A3]"
                      )
                )}
              >
                {item.label}
              </span>
              <span
                className={cn(
                  "block h-0.5 rounded-full transition-all duration-300",
                  isActive
                    ? "w-6 bg-brand"
                    : cn(
                        "w-2.5 group-hover:w-4",
                        railOnLight ? "bg-black/25 group-hover:bg-black/60" : "bg-white/25 group-hover:bg-white/70"
                      )
                )}
              />
            </a>
          );
        })}
      </nav>

      <main>
        {/* ===============================================================
            HERO SECTION: Full-Viewport Interactive 3D VORDEV Studio Room
           =============================================================== */}
        <section
          id="studio"
          aria-label="Ruangan Studio 3D Interaktif VORDEV"
          className="screen-frame relative h-[calc(100svh-64px)] min-h-[540px] w-full overflow-hidden"
        >
          <h1 className="sr-only">
            VORDEV — Studio Website Company Profile, Portofolio, dan Sistem Web Custom
          </h1>

          {webgl ? (
            <Suspense fallback={<StudioFallback mode="loading" isDay={isDay} />}>
              <StudioCanvas
                activeStation={activeStation}
                activeScreenSrc={activeScreenSrc}
                isDay={isDay}
                onSelectStation={setActiveStation}
                onToggleDay={() => setIsDay((d) => !d)}
                onUnavailable={() => setWebgl(false)}
              />
            </Suspense>
          ) : (
            <StudioFallback mode={webgl === false ? "static" : "loading"} isDay={isDay} />
          )}

          {/* Bottom-Right Hero Statement & Action Cue */}
          {activeStation === "overview" && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-end px-6 pb-7 sm:px-10 sm:pb-10">
              <div
                className={cn(
                  "pointer-events-auto flex max-w-xl flex-col items-end text-right",
                  // Siang: ruangan 3D terang tapi dinding kayunya gelap, jadi teks gelap butuh alas krem.
                  isDay && "rounded-2xl bg-[#F7F2EA]/90 p-5 shadow-[0_18px_40px_-24px_rgba(31,26,21,0.45)] ring-1 ring-black/5 sm:p-6"
                )}
              >
                <p
                  className={cn(
                    "font-display text-4xl font-bold leading-[0.98] tracking-[-0.04em] sm:text-5xl lg:text-[3.6rem]",
                    isDay
                      ? "text-[#141414]"
                      : "text-[#FAFAFA] drop-shadow-[0_4px_22px_rgba(0,0,0,0.78)]"
                  )}
                >
                  <span className="block">Website rapi.</span>
                  <span className="mt-1 block">
                    Milik Anda sepenuhnya<span className="text-brand">.</span>
                  </span>
                </p>
                <p
                  className={cn(
                    "mt-3 max-w-[36ch] text-sm leading-relaxed sm:text-base",
                    isDay ? "text-[#44403C]" : "text-[#D0D0D4]"
                  )}
                >
                  Company profile, portofolio, dan web custom yang dikerjakan langsung. Source code,
                  domain, dan akses diserahkan penuh ke Anda.
                </p>
                <p className={cn("mt-2.5 text-xs sm:text-sm", isDay ? "text-[#44403C]" : "text-[#A9A8A4]")}>
                  <BadgeCheck size={16} strokeWidth={1.75} className="-mt-0.5 mr-1.5 inline text-brand" aria-hidden="true" />
                  Dipercaya {PROJECTS[0].title}, {PROJECTS[1].title}, dan {PROJECTS.length - 2} klien lain
                </p>
                <div className="mt-4 flex flex-wrap justify-end gap-2.5">
                  <a
                    href="#kontak"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-brand px-5 text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover sm:text-sm"
                  >
                    <span>Mulai konsultasi</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <a
                    href="#tentang"
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2 rounded-md border px-5 text-xs font-medium backdrop-blur-md transition-colors hover:border-brand sm:text-sm",
                      dockCls
                    )}
                  >
                    <span>Jelajahi</span>
                    <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Interactive Station Quick Drawer (opens inside the 3D Hero when clicking objects) */}
          {activeStation !== "overview" && (
            <StationDrawer
              station={activeStation}
              isDay={isDay}
              projectIdx={projectIdx}
              screenIdx={screenIdx}
              onSelectProject={(idx) => handleSelectProject(idx, 0)}
              onSelectScreen={setScreenIdx}
              onClose={() => setActiveStation("overview")}
            />
          )}
        </section>

        {/* Scrollable Editorial Sections Below the 3D Studio Hero */}
        <PageSections isDay={isDay} onSyncMonitorProject={handleSelectProject} />
      </main>

      {/* HP: tombol konsultasi selalu terlihat setelah hero (disembunyikan di Kontak supaya tidak dobel). */}
      {activeSection !== "studio" && activeSection !== "kontak" && (
        <a
          href="#kontak"
          className="fixed inset-x-4 bottom-4 z-40 flex min-h-[54px] items-center justify-center gap-2 rounded-md bg-brand text-sm font-semibold text-[#0B0B0B] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.7)] lg:hidden"
        >
          <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" />
          Konsultasi gratis
        </a>
      )}
    </div>
  );
}
