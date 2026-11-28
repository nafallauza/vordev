import * as THREE from "three";

export interface CharacterRig {
  group: THREE.Group;
  update: (timeSec: number) => void;
}

interface CharacterOptions {
  hoodieColor: string;
  cuffColor: string;
  pantsColor: string;
  skinColor: string;
  hairColor: string;
  shoeUpperColor: string;
  headphones?: boolean;
  glasses?: boolean;
  watch?: boolean;
  pose: "desk" | "sofa";
}

function enableShadows(obj: THREE.Object3D) {
  obj.traverse((c) => {
    if ((c as THREE.Mesh).isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
}

function buildSneaker(
  upperMat: THREE.Material,
  soleMat: THREE.Material,
  accentMat: THREE.Material
): THREE.Group {
  const shoe = new THREE.Group();

  // Fuller modern sneaker proportions
  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.032, 0.24), soleMat);
  sole.position.set(0, 0.016, 0);
  const soleToe = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.032, 14), soleMat);
  soleToe.position.set(0, 0.016, -0.118);
  const soleHeel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.032, 14), soleMat);
  soleHeel.position.set(0, 0.016, 0.115);

  const upperMid = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.062, 0.175), upperMat);
  upperMid.position.set(0, 0.06, 0.02);
  const toeDome = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), upperMat);
  toeDome.scale.set(0.98, 0.7, 1.28);
  toeDome.position.set(0, 0.052, -0.082);

  const heelTab = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.032, 0.018), accentMat);
  heelTab.position.set(0, 0.09, 0.115);

  shoe.add(sole, soleToe, soleHeel, upperMid, toeDome, heelTab);
  return shoe;
}

function buildArticulatedHand(skinMat: THREE.Material): {
  handGroup: THREE.Group;
  fingers: THREE.Group[];
} {
  const handGroup = new THREE.Group();

  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.028, 0.084), skinMat);
  palm.position.set(0, 0, -0.038);
  handGroup.add(palm);

  const wristBall = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), skinMat);
  wristBall.scale.set(1.12, 0.78, 0.95);
  handGroup.add(wristBall);

  const fingers: THREE.Group[] = [];
  const xOffsets = [-0.029, -0.01, 0.01, 0.029];
  const lengths = [0.05, 0.058, 0.054, 0.044];

  xOffsets.forEach((fx, idx) => {
    const fPivot = new THREE.Group();
    fPivot.position.set(fx, 0.002, -0.075);
    fPivot.rotation.x = 0.34;

    const seg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.0095, lengths[idx], 4, 8),
      skinMat
    );
    seg.rotation.x = Math.PI / 2;
    seg.position.set(0, 0, -lengths[idx] * 0.52);
    fPivot.add(seg);

    handGroup.add(fPivot);
    fingers.push(fPivot);
  });

  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105, 0.04, 4, 8), skinMat);
  thumb.rotation.x = Math.PI / 2;
  thumb.rotation.z = 0.55;
  thumb.position.set(0.044, -0.006, -0.042);
  handGroup.add(thumb);

  return { handGroup, fingers };
}

/**
 * Proportional stylized studio 3D character with continuous shoulder yoke,
 * thick curved hoodie sleeves, hierarchically joined legs & sneakers,
 * and relaxed natural typing kinematics.
 */
export function buildSeatedCharacter(opts: CharacterOptions): CharacterRig {
  const group = new THREE.Group();
  const isSofa = opts.pose === "sofa";

  const hoodieMat = new THREE.MeshStandardMaterial({
    color: opts.hoodieColor,
    roughness: 0.78,
    metalness: 0.02,
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: opts.cuffColor,
    roughness: 0.82,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: opts.pantsColor,
    roughness: 0.86,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: opts.skinColor,
    roughness: 0.58,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: opts.hairColor,
    roughness: 0.68,
  });
  const shoeUpperMat = new THREE.MeshStandardMaterial({
    color: opts.shoeUpperColor,
    roughness: 0.62,
  });
  const soleMat = new THREE.MeshStandardMaterial({ color: "#ECE9E2", roughness: 0.5 });
  const darkMat = new THREE.MeshStandardMaterial({
    color: "#17181B",
    roughness: 0.38,
    metalness: 0.55,
  });
  const orangeMat = new THREE.MeshStandardMaterial({
    color: "#FF6600",
    roughness: 0.35,
    emissive: new THREE.Color("#FF6600"),
    emissiveIntensity: 0.22,
  });
  const stringMat = new THREE.MeshStandardMaterial({ color: "#D9D5CC", roughness: 0.85 });

  // =========================================================================
  // 1. HIERARCHICAL FULL-PROPORTION LEGS (Zero knee/shin gaps!)
  //    Origin y = 0 rests flush on top of seat cushion.
  // =========================================================================
  const pelvis = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.14, 10, 16), pantsMat);
  pelvis.rotation.z = Math.PI / 2;
  pelvis.scale.set(1, 0.86, 0.96);
  pelvis.position.set(0, 0.1, 0.02);
  group.add(pelvis);

  // Sofa seat height = 0.50 (floor at local y = -0.50); Chair seat height = 0.725 (floor at local y = -0.725)
  const thighLen = isSofa ? 0.32 : 0.28;
  const shinLen = isSofa ? 0.36 : 0.54;
  const kneeZ = isSofa ? -0.43 : -0.37;

  for (const side of [-1, 1]) {
    const lx = side * 0.125;

    // Hip joint seamlessly connects pelvis to thigh
    const hipBall = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), pantsMat);
    hipBall.position.set(lx, 0.1, -0.02);
    group.add(hipBall);

    // Thick comfortable thigh along -Z from hip to knee
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, thighLen, 8, 16), pantsMat);
    thigh.rotation.x = Math.PI / 2;
    thigh.position.set(lx, 0.1, (kneeZ - 0.02) * 0.5);
    group.add(thigh);

    // Knee pivot: shin, cuff, and sneaker are children so joints never break!
    const kneePivot = new THREE.Group();
    kneePivot.position.set(lx, 0.092, kneeZ);
    kneePivot.rotation.x = isSofa ? -0.12 : 0.04; // Sofa feet step slightly forward naturally

    const kneeBall = new THREE.Mesh(new THREE.SphereGeometry(0.084, 14, 12), pantsMat);
    kneePivot.add(kneeBall);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, shinLen, 8, 14), pantsMat);
    shin.position.set(0, -shinLen * 0.54, 0);
    kneePivot.add(shin);

    const ankleY = -shinLen - 0.055;
    const ankleCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.056, 0.048, 14), cuffMat);
    ankleCuff.position.set(0, ankleY + 0.03, 0);
    kneePivot.add(ankleCuff);

    // Keep shoe flat against the studio floor by counter-rotating knee pitch
    const shoe = buildSneaker(shoeUpperMat, soleMat, orangeMat);
    shoe.position.set(0, ankleY - 0.045, -0.045);
    shoe.rotation.x = -kneePivot.rotation.x;
    shoe.rotation.y = side * -0.1;
    kneePivot.add(shoe);

    group.add(kneePivot);
  }

  // =========================================================================
  // 2. TAILORED HOODIE TORSO + CONTINUOUS SHOULDER YOKE (Zero detached arms!)
  // =========================================================================
  const torso = new THREE.Group();
  torso.position.set(0, 0.15, 0.03);
  const baseTorsoTilt = isSofa ? 0.1 : -0.06;
  torso.rotation.x = baseTorsoTilt;
  group.add(torso);

  const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.178, 0.065, 20), cuffMat);
  hem.scale.set(1.12, 1, 0.8);
  hem.position.set(0, 0.025, 0);
  torso.add(hem);

  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.158, 0.27, 10, 20), hoodieMat);
  chest.scale.set(1.12, 1, 0.8);
  chest.position.set(0, 0.255, 0);
  torso.add(chest);

  // Continuous horizontal shoulder yoke seamlessly merging chest into left & right sleeves!
  const shoulderYoke = new THREE.Mesh(new THREE.CapsuleGeometry(0.086, 0.25, 10, 16), hoodieMat);
  shoulderYoke.rotation.z = Math.PI / 2;
  shoulderYoke.scale.set(0.95, 1, 1.05);
  shoulderYoke.position.set(0, 0.385, -0.008);
  torso.add(shoulderYoke);

  const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.11, 0.035), hoodieMat);
  pocket.position.set(0, 0.135, -0.122);
  torso.add(pocket);

  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.022, 0.008), orangeMat);
  badge.position.set(-0.075, 0.34, -0.126);
  torso.add(badge);

  for (const sx of [-0.032, 0.032]) {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.12, 6), stringMat);
    cord.position.set(sx, 0.35, -0.124);
    cord.rotation.z = sx * 1.4;
    torso.add(cord);
  }

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.04, 10, 18), hoodieMat);
  collar.rotation.x = Math.PI / 2 + 0.25;
  collar.position.set(0, 0.465, 0.015);
  const hoodFold = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), hoodieMat);
  hoodFold.scale.set(1.15, 0.65, 0.85);
  hoodFold.position.set(0, 0.435, 0.105);
  torso.add(collar, hoodFold);

  // =========================================================================
  // 3. EXPRESSIVE HEAD, LAYERED HAIR, GLASSES / HEADPHONES
  // =========================================================================
  const head = new THREE.Group();
  head.position.set(0, 0.505, -0.015);
  const baseHeadPitch = isSofa ? -0.28 : -0.08;
  head.rotation.x = baseHeadPitch;
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, 0.095, 14), skinMat);
  neck.position.set(0, 0.03, 0);
  head.add(neck);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.14, 22, 20), skinMat);
  skull.scale.set(0.94, 1.06, 0.98);
  skull.position.set(0, 0.18, 0);
  head.add(skull);

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.027, 10, 8), skinMat);
    ear.scale.set(0.55, 1.1, 0.8);
    ear.position.set(side * 0.132, 0.172, 0.008);
    head.add(ear);
  }

  const eyeMat = new THREE.MeshStandardMaterial({ color: "#151517", roughness: 0.25 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), eyeMat);
    eye.position.set(side * 0.044, 0.184, -0.128);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.008, 0.01), hairMat);
    brow.position.set(side * 0.044, 0.21, -0.126);
    brow.rotation.z = side * -0.08;
    head.add(eye, brow);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), skinMat);
  nose.scale.set(0.85, 1.12, 1.18);
  nose.position.set(0, 0.162, -0.14);
  head.add(nose);

  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.146, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCrown.position.set(0, 0.195, 0.012);
  hairCrown.rotation.x = -0.18;
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.134, 16, 14), hairMat);
  hairBack.scale.set(0.98, 0.92, 0.88);
  hairBack.position.set(0, 0.165, 0.045);
  head.add(hairCrown, hairBack);

  const tuftSpecs = [
    { x: -0.055, y: 0.27, z: -0.092, rx: 0.35, rz: 0.3, sx: 0.058, sy: 0.034, sz: 0.052 },
    { x: 0.015, y: 0.28, z: -0.102, rx: 0.42, rz: -0.15, sx: 0.068, sy: 0.036, sz: 0.055 },
    { x: 0.072, y: 0.26, z: -0.082, rx: 0.28, rz: -0.45, sx: 0.05, sy: 0.032, sz: 0.048 },
  ];
  tuftSpecs.forEach((t) => {
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), hairMat);
    tuft.scale.set(t.sx, t.sy, t.sz);
    tuft.position.set(t.x, t.y, t.z);
    tuft.rotation.set(t.rx, 0, t.rz);
    head.add(tuft);
  });

  if (opts.glasses) {
    const frameMat = new THREE.MeshStandardMaterial({ color: "#191A1D", roughness: 0.3, metalness: 0.7 });
    for (const side of [-1, 1]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.0042, 6, 16), frameMat);
      rim.position.set(side * 0.045, 0.182, -0.136);
      const temple = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.005, 0.13), frameMat);
      temple.position.set(side * 0.095, 0.184, -0.066);
      temple.rotation.y = side * -0.26;
      head.add(rim, temple);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.005, 0.005), frameMat);
    bridge.position.set(0, 0.184, -0.138);
    head.add(bridge);
  }

  if (opts.headphones) {
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.154, 0.017, 10, 24, Math.PI),
      darkMat
    );
    band.position.set(0, 0.19, 0);
    head.add(band);

    const padMat = new THREE.MeshStandardMaterial({ color: "#282A30", roughness: 0.9 });
    for (const side of [-1, 1]) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.022, 18), padMat);
      pad.rotation.z = Math.PI / 2;
      pad.position.set(side * 0.144, 0.172, 0.004);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.051, 0.047, 0.03, 18), darkMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.16, 0.172, 0.004);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.039, 0.0075, 8, 18), orangeMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(side * 0.177, 0.172, 0.004);
      head.add(pad, cup, ring);
    }
  }

  // =========================================================================
  // 4. PLUSH, RELAXED, SEAMLESSLY ATTACHED HOODIE ARMS & TYPING HANDS
  // =========================================================================
  interface ArmRig {
    shoulder: THREE.Group;
    elbow: THREE.Group;
    wrist: THREE.Group;
    fingers: THREE.Group[];
    baseElbowX: number;
    baseElbowY: number;
    baseWristX: number;
    baseShoulderY: number;
  }

  const buildArm = (side: -1 | 1): ArmRig => {
    const shoulder = new THREE.Group();
    // Anchored directly inside the ends of shoulderYoke (±0.155, y = 0.382) -> 100% seamless!
    shoulder.position.set(side * 0.155, 0.382, -0.008);

    const upperLen = isSofa ? 0.195 : 0.19;
    const upperPitch = isSofa ? 0.36 : 0.48;

    const upperPivot = new THREE.Group();
    upperPivot.rotation.x = upperPitch;
    // Relaxed natural outward elbow flare so sleeves never look stiff or glued to ribs
    upperPivot.rotation.z = side * (isSofa ? 0.2 : 0.16);

    const upperMesh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.068, upperLen, 8, 14),
      hoodieMat
    );
    upperMesh.position.set(0, -upperLen * 0.54, 0);
    upperPivot.add(upperMesh);
    shoulder.add(upperPivot);

    // Plush continuous elbow joint
    const elbow = new THREE.Group();
    elbow.position.set(0, -upperLen * 1.02, 0);
    const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.066, 14, 12), hoodieMat);
    elbow.add(elbowBall);

    const foreLen = isSofa ? 0.195 : 0.24;
    const foreMesh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.058, foreLen, 8, 14),
      hoodieMat
    );
    foreMesh.rotation.x = Math.PI / 2;
    foreMesh.position.set(0, 0, -foreLen * 0.5);
    elbow.add(foreMesh);

    const sleeveCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.04, 14), cuffMat);
    sleeveCuff.rotation.x = Math.PI / 2;
    sleeveCuff.position.set(0, 0, -foreLen - 0.01);
    elbow.add(sleeveCuff);

    if (opts.watch && side === -1) {
      const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.024, 12), darkMat);
      strap.rotation.x = Math.PI / 2;
      strap.position.set(0, 0, -foreLen - 0.04);
      const watchFace = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.014, 0.036), darkMat);
      watchFace.position.set(0, 0.044, -foreLen - 0.04);
      elbow.add(strap, watchFace);
    }

    const wrist = new THREE.Group();
    wrist.position.set(0, 0, -foreLen - 0.052);
    const { handGroup, fingers } = buildArticulatedHand(skinMat);
    if (side === 1) handGroup.scale.x = -1;
    wrist.add(handGroup);
    elbow.add(wrist);

    // Forearms angle gently inward from relaxed elbows so hands meet naturally over keys
    const baseElbowX = isSofa ? -0.58 : -0.24;
    const baseElbowY = side * (isSofa ? 0.36 : 0.32);
    const baseWristX = isSofa ? 0.14 : -0.14;
    const baseShoulderY = side * 0.06;

    elbow.rotation.x = baseElbowX;
    elbow.rotation.y = baseElbowY;
    wrist.rotation.x = baseWristX;
    shoulder.rotation.y = baseShoulderY;

    upperPivot.add(elbow);
    torso.add(shoulder);

    return {
      shoulder,
      elbow,
      wrist,
      fingers,
      baseElbowX,
      baseElbowY,
      baseWristX,
      baseShoulderY,
    };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  enableShadows(group);

  // =========================================================================
  // 5. NATURAL LIVE TYPING KINEMATICS
  // =========================================================================
  const update = (t: number) => {
    torso.position.y = 0.15 + Math.sin(t * 1.8 + (isSofa ? 1.4 : 0)) * 0.006;

    const cycle = (t + (isSofa ? 2.5 : 0)) % 6.0;
    const isTyping = cycle < 4.4;
    const burst = isTyping ? 1 : 0.15;

    if (!isSofa) {
      const useMouse = !isTyping && cycle > 4.6 && cycle < 5.7;
      const mouseBlend = useMouse ? Math.sin(((cycle - 4.6) / 1.1) * Math.PI) : 0;

      head.rotation.y = Math.sin(t * 0.72) * 0.18 - mouseBlend * 0.14;
      head.rotation.x = baseHeadPitch + Math.sin(t * 1.4) * 0.025;

      leftArm.elbow.rotation.x = leftArm.baseElbowX + Math.sin(t * 10.5) * 0.032 * burst;
      leftArm.wrist.rotation.x = leftArm.baseWristX + Math.sin(t * 14.0) * 0.08 * burst;
      leftArm.elbow.rotation.y = leftArm.baseElbowY + Math.sin(t * 2.2) * 0.04 * burst;

      rightArm.elbow.rotation.y =
        rightArm.baseElbowY - mouseBlend * 0.52 + Math.cos(t * 2.5) * 0.04 * burst;
      rightArm.elbow.rotation.x =
        rightArm.baseElbowX + Math.cos(t * 11.4) * 0.034 * burst * (1 - mouseBlend);
      rightArm.wrist.rotation.x =
        rightArm.baseWristX + Math.cos(t * 15.2) * 0.08 * burst * (1 - mouseBlend);
    } else {
      head.rotation.y = Math.sin(t * 0.48 + 0.9) * 0.09;
      head.rotation.x = baseHeadPitch + Math.sin(t * 1.1) * 0.03;

      leftArm.elbow.rotation.x = leftArm.baseElbowX + Math.sin(t * 8.6) * 0.025 * burst;
      leftArm.wrist.rotation.x = leftArm.baseWristX + Math.sin(t * 12.2) * 0.07 * burst;
      rightArm.elbow.rotation.x = rightArm.baseElbowX + Math.cos(t * 9.4) * 0.025 * burst;
      rightArm.wrist.rotation.x = rightArm.baseWristX + Math.cos(t * 13.0) * 0.07 * burst;
    }

    leftArm.fingers.forEach((f, i) => {
      const wave = Math.max(0, Math.sin(t * (13.5 + i * 1.9) + i * 1.7));
      f.rotation.x = 0.3 + wave * 0.38 * burst;
    });
    rightArm.fingers.forEach((f, i) => {
      const wave = Math.max(0, Math.sin(t * (14.2 + i * 2.1) + i * 2.3 + 1.1));
      f.rotation.x = 0.3 + wave * 0.38 * burst;
    });
  };

  return { group, update };
}

/** Sleek open laptop resting on sofa character's lap with subtle screen glow */
export function buildLaptopMesh(screenTex: THREE.Texture): THREE.Group {
  const laptop = new THREE.Group();
  const aluMat = new THREE.MeshStandardMaterial({
    color: "#25272C",
    roughness: 0.35,
    metalness: 0.78,
  });

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.018, 0.29), aluMat);
  laptop.add(base);

  const kb = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.006, 0.14),
    new THREE.MeshStandardMaterial({ color: "#121316", roughness: 0.8 })
  );
  kb.position.set(0, 0.011, -0.03);
  laptop.add(kb);

  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.01, -0.14);
  lidGroup.rotation.x = -0.34;

  const lidBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.27, 0.014), aluMat);
  lidBack.position.set(0, 0.135, 0);
  lidGroup.add(lidBack);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.39, 0.24),
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color("#FFFFFF"),
      emissiveIntensity: 0.72,
      roughness: 0.2,
    })
  );
  screen.position.set(0, 0.135, 0.008);
  lidGroup.add(screen);

  const lidDot = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.045, 0.004),
    new THREE.MeshStandardMaterial({
      color: "#FF6600",
      emissive: new THREE.Color("#FF6600"),
      emissiveIntensity: 0.4,
    })
  );
  lidDot.position.set(0, 0.14, -0.008);
  lidGroup.add(lidDot);

  laptop.add(lidGroup);
  enableShadows(laptop);
  return laptop;
}

/** Modern architectural 2-seater studio sofa with walnut legs & orange throw cushion */
export function buildStudioSofa(woodMat: THREE.Material, orangeMat: THREE.Material): THREE.Group {
  const sofa = new THREE.Group();
  const fabricMat = new THREE.MeshStandardMaterial({
    color: "#2B2D33",
    roughness: 0.92,
    metalness: 0.02,
  });
  const cushionMat = new THREE.MeshStandardMaterial({
    color: "#34373F",
    roughness: 0.9,
    metalness: 0.02,
  });

  const baseFrame = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.18, 0.88), fabricMat);
  baseFrame.position.set(0, 0.27, 0);
  sofa.add(baseFrame);

  for (const lx of [-0.84, 0.84]) {
    for (const lz of [-0.34, 0.34]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.18, 10), woodMat);
      leg.position.set(lx, 0.09, lz);
      sofa.add(leg);
    }
  }

  for (const sx of [-0.43, 0.43]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.15, 0.78), cushionMat);
    seat.position.set(sx, 0.425, -0.04);
    sofa.add(seat);
  }

  const backFrame = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.66, 0.18), fabricMat);
  backFrame.position.set(0, 0.62, 0.36);
  sofa.add(backFrame);

  for (const sx of [-0.43, 0.43]) {
    const backCushion = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.46, 0.18), cushionMat);
    backCushion.position.set(sx, 0.68, 0.22);
    backCushion.rotation.x = -0.14;
    sofa.add(backCushion);
  }

  for (const ax of [-0.91, 0.91]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.48, 0.9), fabricMat);
    arm.position.set(ax, 0.54, 0);
    sofa.add(arm);
  }

  const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.3, 0.12), orangeMat);
  pillow.position.set(0.64, 0.65, 0.06);
  pillow.rotation.y = -0.42;
  pillow.rotation.z = -0.18;
  sofa.add(pillow);

  enableShadows(sofa);
  return sofa;
}
