import * as THREE from "three";

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function finalizeTexture(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Warm architectural micro-cement floor tiles with fine grain and joints */
export function createConcreteFloorTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = "#2A2927";
  ctx.fillRect(0, 0, 512, 512);

  // Fine mineral grain
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 34 + Math.floor(Math.random() * 22);
    ctx.fillStyle = `rgba(${v + 2}, ${v + 1}, ${v}, 0.25)`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle architectural tile seams
  ctx.strokeStyle = "rgba(12, 12, 12, 0.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);
  ctx.strokeRect(257, 1, 254, 254);
  ctx.strokeRect(1, 257, 254, 254);
  ctx.strokeRect(257, 257, 254, 254);

  return finalizeTexture(canvas, 5.5, 5.5);
}

/** Natural warm walnut grain for studio desk and shelves */
export function createWoodTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = "#6B4A31";
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 10 + Math.cos(y * 0.018) * 6;
    const shade = 84 + Math.floor(wave + (Math.random() - 0.5) * 14);
    ctx.fillStyle = `rgb(${shade + 24}, ${Math.floor(shade * 0.72)}, ${Math.floor(shade * 0.48)})`;
    ctx.fillRect(0, y, 512, 2);
  }

  // Soft longitudinal wood pores
  ctx.fillStyle = "rgba(38, 22, 12, 0.18)";
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillRect(x, y, 22 + Math.random() * 55, 1.5);
  }

  return finalizeTexture(canvas, 1, 1);
}

/** Woven charcoal studio rug with subtle orange woven edge stripe */
export function createRugTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = "#1D1D1E";
  ctx.fillRect(0, 0, 512, 512);

  // Woven grid micro-texture
  for (let y = 0; y < 512; y += 4) {
    for (let x = 0; x < 512; x += 6) {
      const bright = (x + y) % 8 === 0 ? 37 : 26;
      ctx.fillStyle = `rgb(${bright}, ${bright}, ${bright + 1})`;
      ctx.fillRect(x, y, 4, 2);
    }
  }

  // Architectural border
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 476);

  return finalizeTexture(canvas, 1, 1);
}

/** Crisp architectural Services Pinboard displayed on the right studio wall */
export function createBlueprintWallTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 640);

  // Deep architectural slate board
  ctx.fillStyle = "#141517";
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle architectural drafting dots
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  for (let y = 32; y < 620; y += 32) {
    for (let x = 32; x < 1000; x += 32) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Header strip
  ctx.fillStyle = "#FF6600";
  ctx.fillRect(48, 48, 10, 46);
  ctx.fillStyle = "#FAFAFA";
  ctx.font = "700 34px sans-serif";
  ctx.fillText("LAYANAN VORDEV", 76, 82);
  ctx.fillStyle = "#8F8F8F";
  ctx.font = "500 18px sans-serif";
  ctx.fillText("KLIK PAPAN UNTUK DETAIL", 720, 78);

  // Three pinned paper/slate cards
  const cards = [
    { num: "01", title: "Company Profile", lines: ["Desain custom", "Statis / CMS", "SEO & Maps"] },
    { num: "02", title: "Toko Online", lines: ["QRIS, VA, E-wallet", "Kurir otomatis", "Stok & Promo"] },
    { num: "03", title: "ERP Custom", lines: ["POS & Inventory", "Role & Audit", "Laporan PDF/XLS"] },
  ];

  cards.forEach((card, i) => {
    const cx = 48 + i * 316;
    const cy = 140;
    const cw = 296;
    const ch = 436;

    ctx.fillStyle = i === 1 ? "#1E1F22" : "#1A1B1E";
    ctx.fillRect(cx, cy, cw, ch);
    ctx.strokeStyle = i === 1 ? "#FF6600" : "rgba(255,255,255,0.14)";
    ctx.lineWidth = 3;
    ctx.strokeRect(cx, cy, cw, ch);

    // Pin dot
    ctx.fillStyle = "#FF6600";
    ctx.beginPath();
    ctx.arc(cx + cw / 2, cy + 26, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FF6600";
    ctx.font = "700 22px sans-serif";
    ctx.fillText(card.num, cx + 26, cy + 84);

    ctx.fillStyle = "#FAFAFA";
    ctx.font = "700 28px sans-serif";
    ctx.fillText(card.title, cx + 26, cy + 128);

    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(cx + 26, cy + 150, cw - 52, 2);

    ctx.fillStyle = "#C8C8C8";
    ctx.font = "400 21px sans-serif";
    card.lines.forEach((line, li) => {
      ctx.fillStyle = "#FF6600";
      ctx.fillRect(cx + 26, cy + 194 + li * 48, 8, 8);
      ctx.fillStyle = "#D4D4D4";
      ctx.fillText(line, cx + 48, cy + 205 + li * 48);
    });

    // Bottom bar
    ctx.fillStyle = "rgba(255, 102, 0, 0.14)";
    ctx.fillRect(cx + 26, cy + ch - 68, cw - 52, 42);
    ctx.fillStyle = "#FF6600";
    ctx.font = "600 18px sans-serif";
    ctx.fillText("Konsultasi WA ->", cx + 44, cy + ch - 41);
  });

  return finalizeTexture(canvas, 1, 1);
}

/** Secondary vertical developer monitor displaying clean studio system lines */
export function createCodeScreenTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(320, 512);
  ctx.fillStyle = "#0D0E10";
  ctx.fillRect(0, 0, 320, 512);

  // Header bar
  ctx.fillStyle = "#17181B";
  ctx.fillRect(0, 0, 320, 34);
  ctx.fillStyle = "#FF6600";
  ctx.fillRect(16, 13, 8, 8);
  ctx.fillStyle = "#A3A3A3";
  ctx.font = "600 13px monospace";
  ctx.fillText("vordev.build.ts", 34, 22);

  // Clean abstracted code lines
  const lines = [
    { indent: 0, w: 120, color: "#FF6600" },
    { indent: 1, w: 180, color: "#E5E5E5" },
    { indent: 1, w: 145, color: "#737373" },
    { indent: 2, w: 165, color: "#D4D4D4" },
    { indent: 2, w: 110, color: "#FF6600" },
    { indent: 1, w: 90, color: "#737373" },
    { indent: 0, w: 0, color: "" },
    { indent: 0, w: 150, color: "#E5E5E5" },
    { indent: 1, w: 195, color: "#A3A3A3" },
    { indent: 1, w: 130, color: "#FF6600" },
    { indent: 2, w: 155, color: "#D4D4D4" },
    { indent: 2, w: 120, color: "#737373" },
    { indent: 1, w: 80, color: "#A3A3A3" },
    { indent: 0, w: 0, color: "" },
    { indent: 0, w: 130, color: "#FF6600" },
    { indent: 1, w: 175, color: "#E5E5E5" },
    { indent: 1, w: 140, color: "#A3A3A3" },
  ];

  lines.forEach((l, i) => {
    if (!l.w) return;
    ctx.fillStyle = l.color;
    ctx.fillRect(22 + l.indent * 18, 62 + i * 22, l.w, 8);
  });

  // Bottom build OK bar
  ctx.fillStyle = "#16181A";
  ctx.fillRect(18, 444, 284, 46);
  ctx.fillStyle = "#FF6600";
  ctx.fillRect(18, 444, 6, 46);
  ctx.fillStyle = "#FAFAFA";
  ctx.font = "600 14px sans-serif";
  ctx.fillText("BUILD READY", 38, 466);
  ctx.fillStyle = "#8F8F8F";
  ctx.font = "400 12px monospace";
  ctx.fillText("100% source code", 38, 482);

  return finalizeTexture(canvas, 1, 1);
}

/** Live animated "Incoming WhatsApp Call" screen texture for the ringing carpet phone */
export function createRingingPhoneScreen(): {
  texture: THREE.CanvasTexture;
  update: (timeSec: number, ringAmp: number) => void;
} {
  const [canvas, ctx] = makeCanvas(256, 448);
  const texture = finalizeTexture(canvas, 1, 1);

  let lastDraw = -1;

  const draw = (timeSec: number, ringAmp: number) => {
    // Deep incoming call dark gradient surface
    const bg = ctx.createLinearGradient(0, 0, 0, 448);
    bg.addColorStop(0, "#171A1E");
    bg.addColorStop(1, "#0B0C0E");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 448);

    // Top status pill
    ctx.fillStyle = ringAmp > 0.1 ? "#22C55E" : "#FF6600";
    ctx.beginPath();
    ctx.arc(54, 42, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#D4D4D8";
    ctx.font = "600 15px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Panggilan masuk...", 68, 47);

    // Expanding call-ringing ripple circles behind VORDEV avatar
    const cx = 128;
    const cy = 164;
    for (let i = 0; i < 3; i++) {
      const p = (timeSec * 0.95 + i / 3) % 1;
      const r = 46 + p * 54;
      const alpha = (1 - p) * (0.28 + ringAmp * 0.45);
      ctx.strokeStyle = `rgba(255, 102, 0, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center VORDEV avatar disc
    ctx.fillStyle = "#FF6600";
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();

    // Bold V glyph inside avatar
    ctx.fillStyle = "#0B0B0B";
    ctx.font = "800 44px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("V", cx, cy + 16);

    // Caller title & number
    ctx.fillStyle = "#FAFAFA";
    ctx.font = "700 28px sans-serif";
    ctx.fillText("VORDEV", cx, 256);

    ctx.fillStyle = "#A1A1AA";
    ctx.font = "500 15px sans-serif";
    ctx.fillText("WhatsApp Studio", cx, 282);

    // Bottom Answer (pulsing green) & Decline (red) circular call buttons
    const ansPulse = 1 + ringAmp * 0.14;
    const ansY = 368;

    // Decline button (left)
    ctx.fillStyle = "#DC2626";
    ctx.beginPath();
    ctx.arc(70, ansY, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(58, ansY + 3);
    ctx.quadraticCurveTo(70, ansY - 8, 82, ansY + 3);
    ctx.stroke();

    // Answer button (right, pulsing & glowing)
    ctx.fillStyle = "rgba(34, 197, 94, 0.28)";
    ctx.beginPath();
    ctx.arc(186, ansY, 31 * ansPulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#22C55E";
    ctx.beginPath();
    ctx.arc(186, ansY, 27 * ansPulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#062310";
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(175, ansY - 6);
    ctx.quadraticCurveTo(182, ansY + 8, 197, ansY + 5);
    ctx.stroke();

    ctx.fillStyle = "#D4D4D8";
    ctx.font = "600 13px sans-serif";
    ctx.fillText("Tolak", 70, 418);
    ctx.fillStyle = "#4ADE80";
    ctx.fillText("Angkat", 186, 418);

    ctx.textAlign = "left";
    texture.needsUpdate = true;
  };

  draw(0, 0.5);

  const update = (timeSec: number, ringAmp: number) => {
    // Throttle canvas redraw to ~16fps for silky ripples with minimal CPU overhead
    if (timeSec - lastDraw < 0.06 && lastDraw >= 0) return;
    lastDraw = timeSec;
    draw(timeSec, ringAmp);
  };

  return { texture, update };
}
