import { PROJECTS } from "@/data/content";
import { cn } from "@/lib/utils";

// Posisi tiga tampilan proyek: berserakan di kiri-atas supaya teks hero di kanan-bawah tetap bersih.
const POS = [
  "left-[5%] top-[7%] w-[60%] -rotate-3 sm:left-[4%] sm:top-[6%] sm:w-[40%]",
  "left-[34%] top-[20%] w-[58%] rotate-2 sm:left-[30%] sm:top-[12%] sm:w-[36%]",
  "left-[9%] top-[37%] w-[54%] -rotate-1 sm:left-[10%] sm:top-[40%] sm:w-[32%]",
];

/**
 * Pengganti ruangan 3D.
 * - "loading": latar polos selagi 3D dimuat (juga yang tampil di HTML hasil build).
 * - "static": untuk perangkat tanpa WebGL, berisi tampilan tiga proyek nyata, bukan pesan teknis.
 */
export default function StudioFallback({ mode, isDay }: { mode: "loading" | "static"; isDay: boolean }) {
  const bg = isDay ? "bg-[#E5E1D8]" : "bg-[#131417]";
  if (mode === "loading") return <div aria-hidden="true" className={cn("h-full w-full", bg)} />;

  return (
    <div aria-hidden="true" className={cn("relative h-full w-full overflow-hidden", bg)}>
      {PROJECTS.slice(0, 3).map((p, i) => (
        <figure
          key={p.id}
          className={cn(
            "absolute overflow-hidden rounded-md bg-[#1A1B1D] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/10",
            POS[i]
          )}
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <img src={p.screens[0].src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-left-top" />
        </figure>
      ))}
    </div>
  );
}
