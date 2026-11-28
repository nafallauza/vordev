import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const SCREEN_W = 720;
const SCREEN_H = 1500;

// Gambar layar chat ke canvas; dipakai sebagai tekstur layar HP 3D.
function drawScreen(ctx: CanvasRenderingContext2D, message: string) {
  ctx.fillStyle = "#EDEAE4";
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  ctx.fillStyle = "#232527";
  ctx.fillRect(0, 0, SCREEN_W, 230);
  ctx.fillStyle = "#FF6600";
  ctx.beginPath();
  ctx.arc(90, 150, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1B1C1E";
  ctx.font = "bold 44px Sora, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("V", 90, 166);
  ctx.textAlign = "left";
  ctx.fillStyle = "#F1EFEA";
  ctx.font = "600 40px 'IBM Plex Sans', sans-serif";
  ctx.fillText("VORDEV", 160, 142);
  ctx.fillStyle = "#A9A8A4";
  ctx.font = "30px 'IBM Plex Sans', sans-serif";
  ctx.fillText("Konsultasi gratis", 160, 186);

  const bubble = (text: string, right: boolean, top: number) => {
    ctx.font = "34px 'IBM Plex Sans', sans-serif";
    const maxW = 470;
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let line = "";
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = w;
      } else line = test;
    }
    if (line) lines.push(line);
    const shown = lines.slice(0, 14);
    const h = shown.length * 46 + 44;
    const w = Math.min(maxW, Math.max(...shown.map((l) => ctx.measureText(l).width))) + 48;
    const x = right ? SCREEN_W - 40 - w : 40;
    ctx.fillStyle = right ? "#FFE2CC" : "#FFFFFF";
    ctx.beginPath();
    ctx.roundRect(x, top, w, h, 24);
    ctx.fill();
    ctx.fillStyle = "#1B1C1E";
    shown.forEach((l, i) => ctx.fillText(l, x + 24, top + 54 + i * 46));
    return top + h + 28;
  };

  let y = bubble("Halo, ceritakan website yang Anda butuhkan.", false, 290);
  y = bubble(message.trim() || "…", true, y);

  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(36, SCREEN_H - 150, SCREEN_W - 190, 96, 48);
  ctx.fill();
  ctx.fillStyle = "#FF6600";
  ctx.beginPath();
  ctx.arc(SCREEN_W - 90, SCREEN_H - 102, 48, 0, Math.PI * 2);
  ctx.fill();
}

interface PhoneSceneProps {
  message: string;
  fallback: ReactNode;
}

export default function PhoneScene({ message, fallback }: PhoneSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const redrawRef = useRef<(msg: string) => void>(() => {});
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0, 9.2);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0xff6600, 30, 12);
    rim.position.set(-3, -1.5, 1.5);
    scene.add(rim);

    const phone = new THREE.Group();
    const bodyGeo = new RoundedBoxGeometry(2.3, 4.7, 0.26, 6, 0.32);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x232527, metalness: 0.55, roughness: 0.35 });
    phone.add(new THREE.Mesh(bodyGeo, bodyMat));

    const canvas = document.createElement("canvas");
    canvas.width = SCREEN_W;
    canvas.height = SCREEN_H;
    const ctx = canvas.getContext("2d")!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const screenGeo = new THREE.PlaneGeometry(2.08, 4.33);
    const screenMat = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.z = 0.131;
    phone.add(screen);
    phone.rotation.set(-0.08, -0.32, 0.05);
    scene.add(phone);

    redrawRef.current = (msg) => {
      drawScreen(ctx, msg);
      texture.needsUpdate = true;
    };
    redrawRef.current(message);
    // Font web bisa telat dimuat; gambar ulang setelah siap.
    document.fonts?.ready.then(() => redrawRef.current(message));

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // HP miring mengikuti kursor; diam kalau pengguna minta gerak dikurangi.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: -0.08, y: -0.32 };
    const onMove = (e: PointerEvent) => {
      if (still) return;
      const r = host.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      target.y = -0.32 + nx * 0.7;
      target.x = -0.08 + ny * 0.4;
    };
    const section = host.closest("section") ?? host;
    section.addEventListener("pointermove", onMove as EventListener);

    let raf = 0;
    let visible = false;
    const tick = () => {
      phone.rotation.y += (target.y - phone.rotation.y) * 0.08;
      phone.rotation.x += (target.x - phone.rotation.x) * 0.08;
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      section.removeEventListener("pointermove", onMove as EventListener);
      bodyGeo.dispose();
      bodyMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      texture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    // Scene dibuat sekali; pesan diperbarui lewat effect di bawah.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    redrawRef.current(message);
  }, [message]);

  if (failed) return <>{fallback}</>;
  return <div ref={hostRef} className="h-full w-full" aria-hidden="true" />;
}
