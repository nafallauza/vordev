import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { OVERVIEW_CAMERA, STATIONS, type StationId } from "@/data/content";
import { buildStudioRoom, type InteractiveTarget } from "@/scene/buildStudioRoom";
import { cn } from "@/lib/utils";

interface StudioCanvasProps {
  activeStation: StationId;
  activeScreenSrc: string;
  isDay: boolean;
  onSelectStation: (station: StationId) => void;
  onToggleDay: () => void;
}

export default function StudioCanvas({
  activeStation,
  activeScreenSrc,
  isDay,
  onSelectStation,
  onToggleDay,
}: StudioCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    activeStation,
    isDay,
    onSelectStation,
    onToggleDay,
  });
  stateRef.current = { activeStation, isDay, onSelectStation, onToggleDay };

  const flightRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    targetLook: THREE.Vector3;
  }>({
    active: false,
    targetPos: new THREE.Vector3(...OVERVIEW_CAMERA.pos),
    targetLook: new THREE.Vector3(...OVERVIEW_CAMERA.target),
  });

  const screenUpdaterRef = useRef<((src: string) => void) | null>(null);

  // Trigger smooth camera flight whenever activeStation changes
  useEffect(() => {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const isNarrow = aspect < 0.85;
    const scaleDist = isNarrow ? Math.min(2.35, 1.45 / aspect) : aspect < 1.35 ? 1.12 : 1;

    if (activeStation === "overview") {
      flightRef.current.targetPos.set(
        OVERVIEW_CAMERA.pos[0] * scaleDist,
        OVERVIEW_CAMERA.pos[1] * (isNarrow ? 1.48 : scaleDist),
        OVERVIEW_CAMERA.pos[2] * scaleDist
      );
      flightRef.current.targetLook.set(...OVERVIEW_CAMERA.target);
    } else {
      const meta = STATIONS.find((s) => s.id === activeStation);
      if (meta) {
        flightRef.current.targetPos.set(
          meta.cameraPos[0],
          meta.cameraPos[1] + (isNarrow ? 0.45 : 0),
          meta.cameraPos[2] + (isNarrow ? 1.15 : 0)
        );
        flightRef.current.targetLook.set(...meta.cameraTarget);
      }
    }
    flightRef.current.active = true;
  }, [activeStation]);

  // Swap live 3D monitor texture whenever selected project screen changes
  useEffect(() => {
    screenUpdaterRef.current?.(activeScreenSrc);
  }, [activeScreenSrc]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color("#131417");
    scene.background = bgColor;

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      60
    );
    const initAspect = container.clientWidth / Math.max(1, container.clientHeight);
    const isInitialNarrow = initAspect < 0.85;
    const initScale = isInitialNarrow
      ? Math.min(2.35, 1.45 / initAspect)
      : initAspect < 1.35
        ? 1.12
        : 1;
    camera.position.set(
      OVERVIEW_CAMERA.pos[0] * initScale,
      OVERVIEW_CAMERA.pos[1] * (isInitialNarrow ? 1.48 : initScale),
      OVERVIEW_CAMERA.pos[2] * initScale
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...OVERVIEW_CAMERA.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    // Disable wheel zoom so page scroll glides naturally past the 3D hero
    controls.enableZoom = false;
    controls.minPolarAngle = 0.44;
    controls.maxPolarAngle = Math.PI / 2 - 0.16;
    controls.minAzimuthAngle = 0.16;
    controls.maxAzimuthAngle = Math.PI / 2 - 0.16;
    controls.update();

    const cancelFlight = () => {
      flightRef.current.active = false;
    };
    controls.addEventListener("start", cancelFlight);

    const room = buildStudioRoom();
    scene.add(room.root);

    // Cache & swap real project WebP screenshots on the 3D desk monitor
    const loader = new THREE.TextureLoader();
    const texCache = new Map<string, THREE.Texture>();
    const applyScreenTexture = (src: string) => {
      const cached = texCache.get(src);
      if (cached) {
        room.monitorScreenMat.map = cached;
        room.monitorScreenMat.emissiveMap = cached;
        room.monitorScreenMat.needsUpdate = true;
        return;
      }
      loader.load(src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        texCache.set(src, tex);
        room.monitorScreenMat.map = tex;
        room.monitorScreenMat.emissiveMap = tex;
        room.monitorScreenMat.needsUpdate = true;
      });
    };
    screenUpdaterRef.current = applyScreenTexture;
    applyScreenTexture(activeScreenSrc);

    // Raycasting for direct 3D object hover highlight & click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const getHitTarget = (clientX: number, clientY: number): InteractiveTarget | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(room.interactables, true);
      if (hits.length === 0) return null;
      const id = hits[0].object.userData.interactiveId as InteractiveTarget | undefined;
      return id ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const hit = getHitTarget(e.clientX, e.clientY);
      room.setHover(hit);
      renderer.domElement.style.cursor = hit ? "pointer" : "grab";
    };

    const onPointerLeave = () => {
      room.setHover(null);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const hit = getHitTarget(e.clientX, e.clientY);
      if (!hit) return;
      if (hit === "lampu") {
        stateRef.current.onToggleDay();
      } else {
        stateRef.current.onSelectStation(hit);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Smooth theme target colors
    const nightBg = new THREE.Color("#131417");
    const dayBg = new THREE.Color("#E5E1D8");
    const nightWall = new THREE.Color("#313238");
    const dayWall = new THREE.Color("#DCD7CC");
    const nightWin = new THREE.Color("#223454");
    const dayWin = new THREE.Color("#F3F7FF");
    const nightWinLight = new THREE.Color("#7DA8E8");
    const dayWinLight = new THREE.Color("#FFF4DE");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTime = performance.now();
    let rafId = 0;
    let inView = true;

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!inView) return;

      room.update(reducedMotion ? 0 : (performance.now() - startTime) * 0.001);

      if (flightRef.current.active) {
        const alpha = reducedMotion ? 1 : 0.085;
        camera.position.lerp(flightRef.current.targetPos, alpha);
        controls.target.lerp(flightRef.current.targetLook, alpha);
        if (
          camera.position.distanceTo(flightRef.current.targetPos) < 0.015 &&
          controls.target.distanceTo(flightRef.current.targetLook) < 0.015
        ) {
          camera.position.copy(flightRef.current.targetPos);
          controls.target.copy(flightRef.current.targetLook);
          flightRef.current.active = false;
        }
      }

      controls.update();

      const day = stateRef.current.isDay;
      const tEase = reducedMotion ? 1 : 0.08;
      bgColor.lerp(day ? dayBg : nightBg, tEase);
      room.wallMat.color.lerp(day ? dayWall : nightWall, tEase);
      room.windowMat.color.lerp(day ? dayWin : nightWin, tEase);
      room.windowLight.color.lerp(day ? dayWinLight : nightWinLight, tEase);

      room.ambientLight.intensity += ((day ? 1.2 : 0.85) - room.ambientLight.intensity) * tEase;
      room.keyLight.intensity += ((day ? 2.2 : 1.72) - room.keyLight.intensity) * tEase;
      room.windowLight.intensity += ((day ? 1.5 : 0.85) - room.windowLight.intensity) * tEase;
      room.deskSpotLight.intensity += ((day ? 0.25 : 6.6) - room.deskSpotLight.intensity) * tEase;
      room.galleryLight.intensity += ((day ? 0.35 : 2.5) - room.galleryLight.intensity) * tEase;
      room.lampBulbMat.emissiveIntensity +=
        ((day ? 0.15 : 2.4) - room.lampBulbMat.emissiveIntensity) * tEase;
      room.monitorScreenMat.emissiveIntensity +=
        ((day ? 0.22 : 0.65) - room.monitorScreenMat.emissiveIntensity) * tEase;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      controls.removeEventListener("start", cancelFlight);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      room.dispose();
      texCache.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center px-6 text-center",
          isDay ? "bg-[#E5E1D8] text-[#141414]" : "bg-[#131417] text-[#F5F5F4]"
        )}
      >
        <div className="max-w-md">
          <img
            src={isDay ? "/assets/logo-dark.svg" : "/assets/logo-light.svg"}
            alt="VORDEV"
            className="mx-auto h-9 w-auto"
          />
          <p className="mt-4 text-sm opacity-75">
            Browser Anda tidak mengaktifkan WebGL. Gunakan menu di bawah untuk menjelajahi Karya,
            Layanan, Alur Kerja, FAQ, dan Kontak VORDEV.
          </p>
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="relative h-full w-full select-none overflow-hidden" />;
}
