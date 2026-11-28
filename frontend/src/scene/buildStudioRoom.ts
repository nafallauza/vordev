import * as THREE from "three";
import {
  createBlueprintWallTexture,
  createCodeScreenTexture,
  createConcreteFloorTexture,
  createRingingPhoneScreen,
  createRugTexture,
  createWoodTexture,
} from "@/scene/textures";
import {
  buildLaptopMesh,
  buildSeatedCharacter,
  buildStudioSofa,
} from "@/scene/buildCharacters";
import type { StationId } from "@/data/content";

export type InteractiveTarget = Exclude<StationId, "overview"> | "lampu";

export interface BuiltStudioRoom {
  root: THREE.Group;
  interactables: THREE.Object3D[];
  monitorScreenMat: THREE.MeshStandardMaterial;
  lampBulbMat: THREE.MeshStandardMaterial;
  deskSpotLight: THREE.SpotLight;
  galleryLight: THREE.PointLight;
  windowMat: THREE.MeshBasicMaterial;
  windowLight: THREE.DirectionalLight;
  ambientLight: THREE.HemisphereLight;
  keyLight: THREE.DirectionalLight;
  wallMat: THREE.MeshStandardMaterial;
  setHover: (target: InteractiveTarget | null) => void;
  update: (timeSec: number) => void;
  dispose: () => void;
}

function tagInteractive(obj: THREE.Object3D, id: InteractiveTarget) {
  obj.userData.interactiveId = id;
  obj.traverse((child) => {
    child.userData.interactiveId = id;
  });
}

function enableShadows(obj: THREE.Object3D, cast = true, receive = true) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

/** Build official 3D extruded VORDEV split-V emblem mounted on the studio slat wall */
function buildVordevWallEmblem(orangeMat: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const s = 0.0036; // scale SVG (269x191) to ~0.96m wide
  const cx = 134.5;
  const cy = 95.5;
  const pt = (x: number, y: number): [number, number] => [(x - cx) * s, (cy - y) * s];

  const leftShape = new THREE.Shape();
  const lPts = [pt(0, 1), pt(86, 1), pt(177, 133), pt(136, 191), pt(123, 191)];
  leftShape.moveTo(lPts[0][0], lPts[0][1]);
  for (let i = 1; i < lPts.length; i++) leftShape.lineTo(lPts[i][0], lPts[i][1]);
  leftShape.closePath();

  const rightShape = new THREE.Shape();
  const rPts = [pt(269, 0), pt(189, 0), pt(150, 63), pt(187, 111)];
  rightShape.moveTo(rPts[0][0], rPts[0][1]);
  for (let i = 1; i < rPts.length; i++) rightShape.lineTo(rPts[i][0], rPts[i][1]);
  rightShape.closePath();

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2,
  };

  const leftMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(leftShape, extrudeSettings), orangeMat);
  const rightMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(rightShape, extrudeSettings), orangeMat);
  group.add(leftMesh, rightMesh);
  enableShadows(group, true, true);
  return group;
}

export function buildStudioRoom(): BuiltStudioRoom {
  const root = new THREE.Group();
  const interactables: THREE.Object3D[] = [];
  const stationGroups = new Map<InteractiveTarget, THREE.Group>();

  // Procedural architectural textures
  const concreteTex = createConcreteFloorTexture();
  const woodTex = createWoodTexture();
  const rugTex = createRugTexture();
  const blueprintTex = createBlueprintWallTexture();
  const codeTex = createCodeScreenTexture();
  const ringingScreen = createRingingPhoneScreen();
  const contactTex = ringingScreen.texture;

  // Core studio materials
  const floorMat = new THREE.MeshStandardMaterial({
    map: concreteTex,
    roughness: 0.86,
    metalness: 0.05,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    color: "#141415",
    roughness: 0.9,
    metalness: 0.08,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: "#222224",
    roughness: 0.88,
    metalness: 0.04,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: "#161719",
    roughness: 0.42,
    metalness: 0.72,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.62,
    metalness: 0.04,
  });
  const darkSlatMat = new THREE.MeshStandardMaterial({
    color: "#4E3624",
    roughness: 0.68,
    metalness: 0.05,
  });
  const orangeMat = new THREE.MeshStandardMaterial({
    color: "#FF6600",
    roughness: 0.36,
    metalness: 0.12,
    emissive: new THREE.Color("#FF6600"),
    emissiveIntensity: 0.14,
  });
  const ceramicMat = new THREE.MeshStandardMaterial({
    color: "#E4E1DA",
    roughness: 0.38,
    metalness: 0.04,
  });
  const feltMat = new THREE.MeshStandardMaterial({
    color: "#1D1E21",
    roughness: 0.95,
    metalness: 0.02,
  });

  // =========================================================================
  // 1. FULL-BLEED ARCHITECTURAL STUDIO SHELL (Inner walls at Z = -3.30 & X = -3.30)
  // =========================================================================
  const floor = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.32, 13.2), floorMat);
  floor.position.set(3.0, -0.16, 3.0);
  floor.receiveShadow = true;
  root.add(floor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(13.2, 5.8, 0.3), wallMat);
  backWall.position.set(3.0, 2.9, -3.45);
  enableShadows(backWall, true, true);
  root.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.8, 13.2), wallMat);
  leftWall.position.set(-3.45, 2.9, 3.0);
  enableShadows(leftWall, true, true);
  root.add(leftWall);

  // Architectural baseboard trim extending cleanly along both walls
  const backSkirt = new THREE.Mesh(new THREE.BoxGeometry(12.9, 0.11, 0.04), plinthMat);
  backSkirt.position.set(3.15, 0.055, -3.28);
  const leftSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.11, 12.9), plinthMat);
  leftSkirt.position.set(-3.28, 0.055, 3.15);
  root.add(backSkirt, leftSkirt);

  // Wooden Acoustic Slat Panel behind main workstation (Back Wall)
  const slatBacking = new THREE.Mesh(new THREE.BoxGeometry(4.1, 3.55, 0.04), plinthMat);
  slatBacking.position.set(0.65, 1.88, -3.28);
  root.add(slatBacking);

  const slatGeo = new THREE.BoxGeometry(0.085, 3.52, 0.06);
  for (let i = 0; i < 24; i++) {
    const slat = new THREE.Mesh(slatGeo, darkSlatMat);
    slat.position.set(-1.3 + i * 0.17, 1.88, -3.25);
    slat.castShadow = true;
    slat.receiveShadow = true;
    root.add(slat);
  }

  // Official 3D VORDEV Emblem mounted on acoustic wall
  const emblem = buildVordevWallEmblem(orangeMat);
  emblem.position.set(0.65, 3.02, -3.22);
  root.add(emblem);

  // Recessed Studio Window on Left Wall (front section)
  const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 1.45), darkMetalMat);
  windowFrame.position.set(-3.29, 2.02, 2.25);
  const windowMat = new THREE.MeshBasicMaterial({ color: "#1C2940" });
  const windowPane = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 2.18), windowMat);
  windowPane.rotation.y = Math.PI / 2;
  windowPane.position.set(-3.21, 2.02, 2.25);
  // Subtle mullions
  const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.2, 0.045), darkMetalMat);
  mullionV.position.set(-3.21, 2.02, 2.25);
  const mullionH = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.045, 1.3), darkMetalMat);
  mullionH.position.set(-3.21, 2.18, 2.25);
  root.add(windowFrame, windowPane, mullionV, mullionH);

  // Woven studio rug beneath desk area
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.025, 3.5),
    new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.96, metalness: 0.0 })
  );
  rug.position.set(0.62, 0.0125, -1.05);
  rug.receiveShadow = true;
  root.add(rug);

  // =========================================================================
  // 2. STATION 01: KARYA (Main Architect Desk + Live Project Monitor)
  // =========================================================================
  const deskGroup = new THREE.Group();

  // Solid walnut tabletop (top surface at Y = 1.065)
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.09, 1.36), woodMat);
  deskTop.position.set(0.55, 1.02, -2.05);
  deskGroup.add(deskTop);

  // Matte black steel sled legs
  for (const lx of [-1.08, 2.18]) {
    const legFront = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.98, 0.07), darkMetalMat);
    legFront.position.set(lx, 0.49, -1.48);
    const legBack = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.98, 0.07), darkMetalMat);
    legBack.position.set(lx, 0.49, -2.62);
    const legBottom = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 1.22), darkMetalMat);
    legBottom.position.set(lx, 0.03, -2.05);
    deskGroup.add(legFront, legBack, legBottom);
  }
  const crossBar = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.08, 0.05), darkMetalMat);
  crossBar.position.set(0.55, 0.88, -2.55);
  deskGroup.add(crossBar);

  // Desk mat, Keychron-style keyboard & mouse
  const deskMat = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.014, 0.62), feltMat);
  deskMat.position.set(0.58, 1.072, -1.78);
  deskGroup.add(deskMat);

  const kbBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.028, 0.22), darkMetalMat);
  kbBase.position.set(0.52, 1.093, -1.72);
  deskGroup.add(kbBase);

  const keyMat = new THREE.MeshStandardMaterial({ color: "#2D2E32", roughness: 0.7 });
  const keyGeo = new THREE.BoxGeometry(0.032, 0.016, 0.032);
  const animatedKeys: THREE.Mesh[] = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 13; col++) {
      const isAccent = (row === 0 && col === 0) || (row === 2 && col === 12);
      const key = new THREE.Mesh(keyGeo, isAccent ? orangeMat : keyMat);
      key.position.set(0.25 + col * 0.044, 1.112, -1.8 + row * 0.048);
      if (row >= 1 && row <= 2 && col >= 2 && col <= 10) {
        animatedKeys.push(key);
      }
      deskGroup.add(key);
    }
  }

  const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.032, 0.135), darkMetalMat);
  mouse.position.set(1.06, 1.095, -1.72);
  deskGroup.add(mouse);

  // Ceramic coffee mug
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.052, 0.13, 18), ceramicMat);
  mug.position.set(-0.28, 1.13, -1.72);
  const coffee = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.01, 16),
    new THREE.MeshStandardMaterial({ color: "#26140B", roughness: 0.2 })
  );
  coffee.position.set(-0.28, 1.185, -1.72);
  deskGroup.add(mug, coffee);

  // Ergonomic studio chair with armrests in front of desk
  const chair = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.085, 0.66), feltMat);
  seat.position.set(0, 0.68, 0);
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.66, 0.075), feltMat);
  backrest.position.set(0, 1.06, 0.31);
  backrest.rotation.x = 0.08;
  const lumbarBar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.09, 0.04), darkMetalMat);
  lumbarBar.position.set(0, 0.88, 0.345);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.54, 12), darkMetalMat);
  stem.position.set(0, 0.37, 0);
  const baseHub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.08, 12), darkMetalMat);
  baseHub.position.set(0, 0.09, 0);
  chair.add(seat, backrest, lumbarBar, stem, baseHub);

  // Sleek armrests on left & right of studio chair
  for (const ax of [-0.36, 0.36]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.05), darkMetalMat);
    post.position.set(ax, 0.8, 0.05);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.035, 0.36), feltMat);
    pad.position.set(ax, 0.93, 0.0);
    chair.add(post, pad);
  }

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.038, 0.38), darkMetalMat);
    arm.position.set(Math.sin(a) * 0.18, 0.07, Math.cos(a) * 0.18);
    arm.rotation.y = a;
    chair.add(arm);
  }
  chair.position.set(0.55, 0, -1.16);
  chair.rotation.y = -0.04;

  // Detailed seated developer actively typing on the mechanical keyboard
  const deskPerson = buildSeatedCharacter({
    hoodieColor: "#282E3A",
    cuffColor: "#1D212A",
    pantsColor: "#1A1C21",
    skinColor: "#DFAF8B",
    hairColor: "#191614",
    shoeUpperColor: "#2C2F36",
    headphones: true,
    watch: true,
    pose: "desk",
  });
  deskPerson.group.position.set(0, 0.725, 0.02);
  chair.add(deskPerson.group);
  deskGroup.add(chair);

  enableShadows(deskGroup, true, true);
  root.add(deskGroup);

  // Clickable Station 01 Group: Main Live Monitor + Secondary Code Display
  const karyaGroup = new THREE.Group();
  const standFoot = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.28), darkMetalMat);
  standFoot.position.set(0.55, 1.078, -2.38);
  const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.06), darkMetalMat);
  standNeck.position.set(0.55, 1.38, -2.44);
  const monitorBezel = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.1, 0.065), darkMetalMat);
  monitorBezel.position.set(0.55, 1.78, -2.36);

  const monitorScreenMat = new THREE.MeshStandardMaterial({
    color: "#FFFFFF",
    roughness: 0.22,
    metalness: 0.05,
    emissive: new THREE.Color("#FFFFFF"),
    emissiveIntensity: 0.58,
  });
  const monitorScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.64, 1.025), monitorScreenMat);
  monitorScreen.position.set(0.55, 1.78, -2.325);
  karyaGroup.add(standFoot, standNeck, monitorBezel, monitorScreen);

  // Vertical secondary code monitor on right
  const secGroup = new THREE.Group();
  const secBezel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.96, 0.055), darkMetalMat);
  const secScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.9),
    new THREE.MeshStandardMaterial({
      map: codeTex,
      emissiveMap: codeTex,
      emissive: new THREE.Color("#FFFFFF"),
      emissiveIntensity: 0.55,
      roughness: 0.25,
    })
  );
  secScreen.position.z = 0.03;
  secGroup.add(secBezel, secScreen);
  secGroup.position.set(1.72, 1.72, -2.14);
  secGroup.rotation.y = -0.34;
  karyaGroup.add(secGroup);

  enableShadows(karyaGroup, true, true);
  tagInteractive(karyaGroup, "karya");
  root.add(karyaGroup);
  interactables.push(karyaGroup);
  stationGroups.set("karya", karyaGroup);

  // =========================================================================
  // 3. INTERACTIVE LAMP (Toggle Studio Night / Day)
  // =========================================================================
  const lampGroup = new THREE.Group();
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.04, 20), darkMetalMat);
  lampBase.position.set(2.08, 1.085, -2.42);
  const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 10), darkMetalMat);
  arm1.position.set(2.12, 1.38, -2.42);
  arm1.rotation.z = -0.22;
  const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 10), darkMetalMat);
  arm2.position.set(1.98, 1.74, -2.32);
  arm2.rotation.z = 0.72;
  arm2.rotation.x = 0.28;
  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.24, 20, 1, false),
    darkMetalMat
  );
  shade.position.set(1.78, 1.84, -2.18);
  shade.rotation.z = 0.45;
  shade.rotation.x = 0.2;

  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: "#FFB36B",
    emissive: new THREE.Color("#FF7A1A"),
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), lampBulbMat);
  bulb.position.set(1.74, 1.76, -2.15);
  lampGroup.add(lampBase, arm1, arm2, shade, bulb);
  enableShadows(lampGroup, true, true);
  tagInteractive(lampGroup, "lampu");
  root.add(lampGroup);
  interactables.push(lampGroup);
  stationGroups.set("lampu", lampGroup);

  // =========================================================================
  // 4. STATION 02: LAYANAN (Blueprint Wall on Left Wall X = -3.28)
  // =========================================================================
  const layananGroup = new THREE.Group();
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.66, 2.58), darkMetalMat);
  boardFrame.position.set(-3.26, 2.02, 0.22);
  const boardSurface = new THREE.Mesh(
    new THREE.PlaneGeometry(2.46, 1.54),
    new THREE.MeshStandardMaterial({
      map: blueprintTex,
      emissiveMap: blueprintTex,
      emissive: new THREE.Color("#FFFFFF"),
      emissiveIntensity: 0.22,
      roughness: 0.55,
    })
  );
  boardSurface.rotation.y = Math.PI / 2;
  boardSurface.position.set(-3.21, 2.02, 0.22);

  // Gallery overhead lamp bar
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 1.35), darkMetalMat);
  railBar.position.set(-3.12, 2.98, 0.22);
  layananGroup.add(boardFrame, boardSurface, railBar);
  enableShadows(layananGroup, true, true);
  tagInteractive(layananGroup, "layanan");
  root.add(layananGroup);
  interactables.push(layananGroup);
  stationGroups.set("layanan", layananGroup);

  // =========================================================================
  // 5. STATION 03: ALUR KERJA (Sofa Lounge + Person Holding Laptop under Window)
  // =========================================================================
  const prosesGroup = new THREE.Group();
  const lounge = new THREE.Group();
  lounge.position.set(-2.72, 0, 2.02);
  lounge.rotation.y = -Math.PI / 2; // Local -Z faces +X into the studio room

  const sofa = buildStudioSofa(woodMat, orangeMat);
  lounge.add(sofa);

  const sofaPerson = buildSeatedCharacter({
    hoodieColor: "#D6CFC3",
    cuffColor: "#C2B9AA",
    pantsColor: "#202227",
    skinColor: "#D4A07D",
    hairColor: "#1E1A17",
    shoeUpperColor: "#33363E",
    headphones: false,
    glasses: true,
    pose: "sofa",
  });
  sofaPerson.group.position.set(-0.32, 0.5, -0.04);
  lounge.add(sofaPerson.group);

  const laptop = buildLaptopMesh(codeTex);
  laptop.position.set(-0.32, 0.695, -0.41);
  laptop.rotation.x = 0.06;
  lounge.add(laptop);

  // Soft glow from laptop screen onto sofa character in Night mode
  const laptopGlow = new THREE.PointLight("#FFE3C8", 0.36, 1.9, 2);
  laptopGlow.position.set(-0.32, 0.88, -0.3);
  lounge.add(laptopGlow);

  // Low modern coffee table with generous legroom in front of sofa
  const coffeeBase = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.34, 0.58), plinthMat);
  coffeeBase.position.set(0.05, 0.17, -1.32);
  const coffeeTop = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.06, 0.64), woodMat);
  coffeeTop.position.set(0.05, 0.37, -1.32);
  lounge.add(coffeeBase, coffeeTop);

  const tubeGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.46, 14);
  const tube1 = new THREE.Mesh(tubeGeo, ceramicMat);
  tube1.rotation.z = Math.PI / 2;
  tube1.rotation.y = 0.24;
  tube1.position.set(-0.22, 0.445, -1.3);
  const tube2 = new THREE.Mesh(tubeGeo, ceramicMat);
  tube2.rotation.z = Math.PI / 2;
  tube2.rotation.y = 0.1;
  tube2.position.set(-0.18, 0.445, -1.4);
  const notebook = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.18), orangeMat);
  notebook.position.set(0.32, 0.416, -1.3);
  notebook.rotation.y = -0.22;
  lounge.add(tube1, tube2, notebook);

  prosesGroup.add(lounge);
  enableShadows(prosesGroup, true, true);
  tagInteractive(prosesGroup, "proses");
  root.add(prosesGroup);
  interactables.push(prosesGroup);
  stationGroups.set("proses", prosesGroup);

  // =========================================================================
  // 6. STATION 04: FAQ (Archive Bookshelf & Plant in Back-Left Corner)
  // =========================================================================
  const faqGroup = new THREE.Group();
  const shelfX = -2.56;
  const shelfZ = -2.62;
  // 4 vertical steel posts
  for (const px of [-0.52, 0.52]) {
    for (const pz of [-0.26, 0.26]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.38, 0.045), darkMetalMat);
      post.position.set(shelfX + px, 1.19, shelfZ + pz);
      faqGroup.add(post);
    }
  }
  // 4 walnut shelves
  for (const sy of [0.22, 0.88, 1.54, 2.2]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.045, 0.54), woodMat);
    shelf.position.set(shelfX, sy, shelfZ);
    faqGroup.add(shelf);
  }
  // Books & signature orange VORDEV FAQ binder
  const bookColors = ["#2B2D31", "#3D3F45", "#1F2024", "#FF6600", "#D9D6CE", "#26282C"];
  bookColors.forEach((c, i) => {
    const isOrange = c === "#FF6600";
    const bh = 0.28 + (i % 3) * 0.06;
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(isOrange ? 0.11 : 0.075, bh, 0.32),
      isOrange
        ? orangeMat
        : new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 })
    );
    book.position.set(shelfX - 0.34 + i * 0.125, 1.56 + bh / 2, shelfZ);
    if (i === 5) book.rotation.z = -0.18;
    faqGroup.add(book);
  });

  // Lower archive boxes
  const box1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.36), feltMat);
  box1.position.set(shelfX - 0.22, 1.04, shelfZ);
  const box2 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.36), ceramicMat);
  box2.position.set(shelfX + 0.22, 1.04, shelfZ);
  faqGroup.add(box1, box2);

  // Stylized modern studio plant beside shelf
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.36, 18), ceramicMat);
  pot.position.set(-2.72, 0.18, -1.78);
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.04, 16),
    new THREE.MeshStandardMaterial({ color: "#221912", roughness: 1 })
  );
  soil.position.set(-2.72, 0.35, -1.78);
  const leafMat = new THREE.MeshStandardMaterial({ color: "#2D523A", roughness: 0.65 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), leafMat);
    leaf.scale.set(0.65, 1.45, 0.22);
    leaf.position.set(-2.72 + Math.cos(a) * 0.14, 0.56 + (i % 2) * 0.12, -1.78 + Math.sin(a) * 0.14);
    leaf.rotation.y = -a;
    leaf.rotation.z = 0.42;
    faqGroup.add(leaf);
  }
  faqGroup.add(pot, soil);

  enableShadows(faqGroup, true, true);
  tagInteractive(faqGroup, "faq");
  root.add(faqGroup);
  interactables.push(faqGroup);
  stationGroups.set("faq", faqGroup);

  // =========================================================================
  // 7. STATION 05: KONTAK (Stylized Smartphone Resting on Front Carpet + Vibrate)
  // =========================================================================
  const kontakGroup = new THREE.Group();
  const phonePivot = new THREE.Group();
  phonePivot.position.set(-0.32, 0.044, 0.24);
  phonePivot.rotation.y = 0.48;

  // Stylized readable matte-aluminum smartphone resting face-up on the rug
  const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.024, 0.5), darkMetalMat);
  phonePivot.add(phoneBody);

  const phoneScreenMat = new THREE.MeshStandardMaterial({
    map: contactTex,
    emissiveMap: contactTex,
    emissive: new THREE.Color("#FFFFFF"),
    emissiveIntensity: 0.95,
    roughness: 0.16,
  });
  const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.248, 0.452), phoneScreenMat);
  phoneScreen.rotation.x = -Math.PI / 2;
  phoneScreen.position.y = 0.013;
  phonePivot.add(phoneScreen);

  // Subtle orange side button accent
  const sideBtn = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.012, 0.06), orangeMat);
  sideBtn.position.set(0.143, 0, -0.05);
  phonePivot.add(sideBtn);

  // Soft pulsing ringing screen glow casting onto the woven carpet
  const phoneGlow = new THREE.PointLight("#FF8833", 0.9, 1.9, 2);
  phoneGlow.position.set(0, 0.24, 0);
  phonePivot.add(phoneGlow);

  // Forgiving invisible hit area around the carpet phone for effortless clicks
  const phoneHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.22, 0.8),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  phoneHit.position.set(0, 0.08, 0);
  phonePivot.add(phoneHit);

  kontakGroup.add(phonePivot);
  enableShadows(kontakGroup, true, true);
  phoneHit.castShadow = false;
  phoneHit.receiveShadow = false;
  tagInteractive(kontakGroup, "kontak");
  root.add(kontakGroup);
  interactables.push(kontakGroup);
  stationGroups.set("kontak", kontakGroup);

  // =========================================================================
  // 7B. SUBTLE PER-STATION HOVER SHEEN RIG
  // =========================================================================
  const HOVER_TINT = new THREE.Color("#FFDCC2");
  interface HighlightEntry {
    mat: THREE.MeshStandardMaterial;
    baseEmissive: THREE.Color;
    baseIntensity: number;
  }
  const highlightMap = new Map<InteractiveTarget, HighlightEntry[]>();
  const hoverLerp = new Map<InteractiveTarget, number>();

  // Clone standard materials per station so hovering tints ONLY that object cleanly
  stationGroups.forEach((group, id) => {
    hoverLerp.set(id, 0);
    const entries: HighlightEntry[] = [];
    group.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || Array.isArray(mesh.material)) return;
      if (
        mesh.material === monitorScreenMat ||
        mesh.material === lampBulbMat ||
        mesh.material === phoneScreenMat
      ) {
        return;
      }
      if (mesh.material instanceof THREE.MeshStandardMaterial) {
        const cloned = mesh.material.clone();
        mesh.material = cloned;
        entries.push({
          mat: cloned,
          baseEmissive: cloned.emissive.clone(),
          baseIntensity: cloned.emissiveIntensity,
        });
      }
    });
    highlightMap.set(id, entries);
  });

  // =========================================================================
  // 8. ARCHITECTURAL LIGHTING RIG (Night / Day Dynamic)
  // =========================================================================
  const ambientLight = new THREE.HemisphereLight("#C8D4E6", "#1F1915", 0.55);
  root.add(ambientLight);

  const keyLight = new THREE.DirectionalLight("#FFF4E6", 1.35);
  keyLight.position.set(5.5, 8.2, 5.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  keyLight.shadow.camera.left = -6;
  keyLight.shadow.camera.right = 6;
  keyLight.shadow.camera.top = 6;
  keyLight.shadow.camera.bottom = -6;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.025;
  root.add(keyLight);

  // Warm architect desk lamp spotlight
  const deskSpotLight = new THREE.SpotLight("#FF8A38", 5.5, 7.5, Math.PI / 3.2, 0.55, 1.4);
  deskSpotLight.position.set(1.74, 1.74, -2.14);
  deskSpotLight.target.position.set(0.7, 1.05, -1.75);
  deskSpotLight.castShadow = true;
  deskSpotLight.shadow.mapSize.set(1024, 1024);
  deskSpotLight.shadow.bias = -0.0008;
  root.add(deskSpotLight, deskSpotLight.target);

  // Soft gallery light over the Services Blueprint Wall & warm wall wash over acoustic slats
  const galleryLight = new THREE.PointLight("#FFDFC4", 2.4, 6.5, 1.4);
  galleryLight.position.set(-2.45, 2.8, 0.22);
  root.add(galleryLight);

  const slatWashLight = new THREE.PointLight("#FF8C42", 2.2, 6.2, 1.5);
  slatWashLight.position.set(0.65, 3.35, -2.55);
  root.add(slatWashLight);

  // Cool/warm window directional fill from Left studio window
  const windowLight = new THREE.DirectionalLight("#6993D6", 0.55);
  windowLight.position.set(-6.5, 4.2, 2.5);
  root.add(windowLight);

  // Smooth hover state tracking (applied smoothly inside update loop)
  let hovered: InteractiveTarget | null = null;
  const setHover = (target: InteractiveTarget | null) => {
    hovered = target;
  };

  // Realistic live typing + carpet phone buzz + smooth 3D object hover color glow
  const update = (timeSec: number) => {
    deskPerson.update(timeSec);
    sofaPerson.update(timeSec);

    const activeBurst = timeSec % 6.0 < 4.4;
    animatedKeys.forEach((k, idx) => {
      const press =
        activeBurst && Math.sin(timeSec * 15 + idx * 2.7) > 0.82 ? 0.0065 : 0;
      k.position.y = 1.112 - press;
    });

    // Realistic double-ring incoming call pattern (ring-ring ... pause) on the carpet phone
    const ringCycle = timeSec % 2.8;
    const burst1 = ringCycle < 0.38 ? Math.sin((ringCycle / 0.38) * Math.PI) : 0;
    const burst2 =
      ringCycle > 0.52 && ringCycle < 0.9
        ? Math.sin(((ringCycle - 0.52) / 0.38) * Math.PI)
        : 0;
    const ringAmp = Math.max(burst1, burst2);

    phonePivot.position.x = -0.32 + Math.sin(timeSec * 82) * 0.006 * ringAmp;
    phonePivot.position.z = 0.24 + Math.cos(timeSec * 76) * 0.004 * ringAmp;
    phonePivot.rotation.y = 0.48 + Math.cos(timeSec * 74) * 0.032 * ringAmp;
    phoneScreenMat.emissiveIntensity = 0.85 + ringAmp * 0.55;
    phoneGlow.intensity = 0.72 + ringAmp * 1.1;
    ringingScreen.update(timeSec, ringAmp);

    // Smoothly highlight hovered 3D object with warm #FF6600 rim tint
    stationGroups.forEach((group, id) => {
      const targetVal = hovered === id ? 1 : 0;
      const prev = hoverLerp.get(id) ?? 0;
      const curr = prev + (targetVal - prev) * 0.16;
      hoverLerp.set(id, curr);

      if (id !== "lampu") {
        group.position.y = curr * 0.022;
      }

      const entries = highlightMap.get(id);
      if (entries) {
        for (const e of entries) {
          e.mat.emissive.copy(e.baseEmissive).lerp(HOVER_TINT, curr * 0.25);
          e.mat.emissiveIntensity = e.baseIntensity + curr * 0.085;
        }
      }
    });
  };

  const dispose = () => {
    [concreteTex, woodTex, rugTex, blueprintTex, codeTex, contactTex].forEach((t) => t.dispose());
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });
  };

  return {
    root,
    interactables,
    monitorScreenMat,
    lampBulbMat,
    deskSpotLight,
    galleryLight,
    windowMat,
    windowLight,
    ambientLight,
    keyLight,
    wallMat,
    setHover,
    update,
    dispose,
  };
}
