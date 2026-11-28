import { ArrowUpRight, Check, Mail, MessageCircle, Plus, X } from "lucide-react";
import {
  FAQS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  STATIONS,
  type StationId,
} from "@/data/content";
import { BRAND_CONTACTS, cn, consultLink } from "@/lib/utils";

interface StationDrawerProps {
  station: Exclude<StationId, "overview">;
  isDay: boolean;
  projectIdx: number;
  screenIdx: number;
  onSelectProject: (idx: number) => void;
  onSelectScreen: (idx: number) => void;
  onClose: () => void;
}

export default function StationDrawer({
  station,
  isDay,
  projectIdx,
  screenIdx,
  onSelectProject,
  onSelectScreen,
  onClose,
}: StationDrawerProps) {
  const meta = STATIONS.find((s) => s.id === station)!;
  const activeProject = PROJECTS[projectIdx] ?? PROJECTS[0];
  const activeScreen = activeProject.screens[screenIdx] ?? activeProject.screens[0];

  const surfaceCls = isDay
    ? "bg-[#F7F5F0]/95 text-[#141414] border-black/15"
    : "bg-[#111113]/95 text-[#F5F5F4] border-white/15";
  const mutedCls = isDay ? "text-[#57534E]" : "text-[#A3A3A3]";
  const lineCls = isDay ? "border-black/10" : "border-white/10";
  const subtleBgCls = isDay ? "bg-black/[0.04]" : "bg-white/[0.04]";

  return (
    <aside
      data-lenis-prevent
      aria-label={`Detail ${meta.label}`}
      className={cn(
        "drawer-up md:drawer-in absolute inset-x-0 bottom-0 z-30 flex max-h-[76%] flex-col border-t backdrop-blur-md md:inset-y-4 md:left-auto md:right-4 md:max-h-none md:w-[440px] md:rounded-lg md:border",
        surfaceCls
      )}
    >
      {/* Panel Header */}
      <div className={cn("flex items-center justify-between gap-4 border-b px-5 py-4", lineCls)}>
        <div>
          <span className="tabular text-xs font-semibold text-brand">
            {meta.code} · {meta.objectName}
          </span>
          <h2 className="mt-0.5 font-display text-xl font-bold tracking-[-0.025em]">
            {meta.label}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Kembali ke tampilan ruangan"
          className={cn(
            "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border transition-colors",
            lineCls,
            isDay ? "hover:bg-black/5" : "hover:bg-white/10"
          )}
        >
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        {station === "karya" && (
          <div>
            {/* Project switcher pills — synced live with the 3D monitor! */}
            <div className="flex flex-wrap gap-1.5">
              {PROJECTS.map((proj, idx) => {
                const selected = idx === projectIdx;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProject(idx)}
                    className={cn(
                      "min-h-[38px] rounded-md px-3 text-xs font-medium transition-colors",
                      selected
                        ? "bg-brand font-semibold text-[#0B0B0B]"
                        : cn("border", lineCls, mutedCls, isDay ? "hover:text-[#141414]" : "hover:text-white")
                    )}
                  >
                    {proj.index} {proj.title.replace("Wedang Uwuh ", "").replace(" D.I. Yogyakarta", " DIY")}
                  </button>
                );
              })}
            </div>

            {/* Active project preview */}
            <div className={cn("mt-4 overflow-hidden rounded-lg border", lineCls)}>
              {activeProject.screens.length > 1 && (
                <div className={cn("flex gap-1.5 border-b p-2", lineCls, subtleBgCls)}>
                  {activeProject.screens.map((sc, i) => (
                    <button
                      key={sc.label}
                      type="button"
                      onClick={() => onSelectScreen(i)}
                      className={cn(
                        "min-h-[34px] rounded px-3 text-xs font-medium transition-colors",
                        screenIdx === i
                          ? "bg-brand font-semibold text-[#0B0B0B]"
                          : mutedCls
                      )}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              )}
              <div className="aspect-[16/10] w-full bg-[#0A0A0A]">
                <img
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  width={1440}
                  height={900}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="mt-4">
              <div className={cn("flex items-center gap-2 text-xs", mutedCls)}>
                <span className="font-semibold text-brand">{activeProject.tag}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.region}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular">{activeProject.year}</span>
              </div>

              <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em]">
                {activeProject.title}
              </h3>
              <p className={cn("mt-2 text-sm leading-relaxed", mutedCls)}>
                {activeProject.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeProject.deliverables.map((item) => (
                  <span
                    key={item}
                    className={cn("rounded border px-2.5 py-1 text-xs", lineCls, subtleBgCls)}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={consultLink(activeProject.topic)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover"
            >
              <span>Tanya proyek serupa via WhatsApp</span>
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        )}

        {station === "layanan" && (
          <div className={cn("divide-y", lineCls)}>
            {SERVICES.map((service) => (
              <div key={service.id} className="py-4 first:pt-0 last:pb-0">
                <h3 className="font-display text-base font-bold">{service.title}</h3>
                <p className={cn("mt-1.5 text-sm leading-relaxed", mutedCls)}>{service.detail}</p>
                <ul className="mt-3 space-y-1.5">
                  {service.scope.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs">
                      <Check size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={consultLink(service.topic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                >
                  <span>Diskusikan {service.title}</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        )}

        {station === "proses" && (
          <div>
            <p className={cn("text-sm leading-relaxed", mutedCls)}>
              Proses terbuka sejak hari pertama — desain & penawaran disepakati sebelum coding
              dimulai.
            </p>
            <ol className={cn("mt-4 divide-y border-t", lineCls)}>
              {PROCESS_STEPS.map((item) => (
                <li key={item.step} className="flex gap-4 py-4">
                  <span className="tabular font-display text-xs font-bold text-brand pt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold">{item.title}</h3>
                    <p className={cn("mt-1 text-xs leading-relaxed", mutedCls)}>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={consultLink("alur pengerjaan dan estimasi proyek")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover"
            >
              <span>Mulai konsultasi gratis</span>
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        )}

        {station === "faq" && (
          <div className={cn("divide-y border-y", lineCls)}>
            {FAQS.map((item, idx) => (
              <details key={item.question} open={idx === 0}>
                <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 py-3 text-left font-display text-sm font-semibold">
                  <span>{item.question}</span>
                  <Plus
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={cn("faq-icon shrink-0 transition-transform", mutedCls)}
                  />
                </summary>
                <p className={cn("pb-4 pr-6 text-xs leading-relaxed", mutedCls)}>{item.answer}</p>
              </details>
            ))}
          </div>
        )}

        {station === "kontak" && (
          <div>
            <p className={cn("text-sm leading-relaxed", mutedCls)}>
              Ceritakan kebutuhan company profile, toko online, atau sistem custom bisnis Anda.
              Konsultasi awal gratis tanpa komitmen.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={consultLink("pembuatan website atau sistem bisnis")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-brand-hover"
              >
                <MessageCircle size={17} strokeWidth={1.75} aria-hidden="true" />
                <span>WhatsApp · {BRAND_CONTACTS.whatsappDisplay}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${BRAND_CONTACTS.email}`}
                className={cn(
                  "inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors",
                  lineCls,
                  isDay ? "hover:bg-black/5" : "hover:bg-white/5"
                )}
              >
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{BRAND_CONTACTS.email}</span>
              </a>
            </div>

            <div className={cn("mt-6 border-t pt-4", lineCls)}>
              <p className={cn("text-xs font-semibold uppercase tracking-wider", mutedCls)}>
                Media Sosial
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {BRAND_CONTACTS.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex min-h-[42px] items-center justify-between rounded-lg border px-3 text-xs font-medium transition-colors",
                      lineCls,
                      subtleBgCls,
                      "hover:border-brand"
                    )}
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
