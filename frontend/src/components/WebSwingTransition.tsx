import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface WebSwingTransitionProps {
  onComplete: () => void;
  userName?: string;
}

interface BuildingMesh extends THREE.Mesh {
  userData: {
    targetY: number;
    startY: number;
    delay: number;
  };
}

interface ZiplinePulse {
  curve: THREE.CatmullRomCurve3;
  orb: THREE.Mesh;
  speed: number;
  offset: number;
}

const DURATION_SECONDS = 2.65;

function createWindowTexture(): THREE.CanvasTexture {
  const winCanvas = document.createElement('canvas');
  winCanvas.width = 128;
  winCanvas.height = 256;
  const wCtx = winCanvas.getContext('2d');

  if (wCtx) {
    wCtx.fillStyle = '#0b0e14';
    wCtx.fillRect(0, 0, 128, 256);

    for (let y = 10; y < 248; y += 16) {
      for (let x = 10; x < 118; x += 18) {
        const rand = Math.random();
        if (rand > 0.34) {
          wCtx.fillStyle = rand > 0.85 ? '#ff2a4b' : 'rgba(226, 232, 240, 0.34)';
          wCtx.fillRect(x, y, 8, 9);
        }
      }
    }
  }

  const windowTexture = new THREE.CanvasTexture(winCanvas);
  windowTexture.wrapS = THREE.RepeatWrapping;
  windowTexture.wrapT = THREE.RepeatWrapping;
  windowTexture.repeat.set(1, 2);
  return windowTexture;
}

function createPortalHaloTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255, 30, 66, 0.92)');
    grad.addColorStop(0.38, 'rgba(217, 27, 56, 0.45)');
    grad.addColorStop(0.72, 'rgba(217, 27, 56, 0.12)');
    grad.addColorStop(1, 'rgba(9, 11, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

function build3DCityAndWebs() {
  const worldGroup = new THREE.Group();
  const buildings: BuildingMesh[] = [];
  const ziplinePulses: ZiplinePulse[] = [];

  // Cyber-boulevard ground plane & glowing grid lines down the central canyon
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x07090d,
    roughness: 0.25,
    metalness: 0.85
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(48, 60), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -4.5, -12);
  worldGroup.add(floor);

  const gridHelper = new THREE.GridHelper(52, 42, 0xd91b38, 0x1a2030);
  gridHelper.position.set(0, -4.48, -12);
  worldGroup.add(gridHelper);

  // Glowing crimson highway median tracers
  const laneGeo = new THREE.BoxGeometry(0.06, 0.02, 48);
  const laneMat = new THREE.MeshBasicMaterial({
    color: 0xff2a4b,
    transparent: true,
    opacity: 0.72
  });
  [-0.95, 0.95].forEach((laneX) => {
    const lane = new THREE.Mesh(laneGeo, laneMat);
    lane.position.set(laneX, -4.46, -12);
    worldGroup.add(lane);
  });

  const windowTexture = createWindowTexture();
  const buildingDarkMat = new THREE.MeshStandardMaterial({
    color: 0x111520,
    map: windowTexture,
    emissive: 0xffffff,
    emissiveMap: windowTexture,
    emissiveIntensity: 0.68,
    roughness: 0.35,
    metalness: 0.75
  });

  const edgeCrimsonMat = new THREE.LineBasicMaterial({
    color: 0xd91b38,
    transparent: true,
    opacity: 0.58
  });

  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xff2a4b
  });

  const rows = 14;
  const cols = 10;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const xOffset = (c - cols / 2 + 0.5) * 2.15;
      if (Math.abs(xOffset) < 2.25) continue;

      const zPos = -r * 2.6 + 4;
      const height = 3.6 + ((r * 7 + c * 13) % 9) * 0.88;
      const width = 1.48;
      const depth = 1.48;

      const geo = new THREE.BoxGeometry(width, height, depth);
      const mesh = new THREE.Mesh(geo, buildingDarkMat) as unknown as BuildingMesh;
      mesh.position.set(xOffset, height / 2 - 4.5, zPos);

      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(edges, edgeCrimsonMat);
      mesh.add(line);

      if (height > 7.4) {
        const spire = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.03, 0.95, 6),
          buildingDarkMat
        );
        spire.position.y = height / 2 + 0.47;
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), beaconMat);
        tip.position.y = height / 2 + 0.96;
        mesh.add(spire, tip);
      }

      mesh.userData = {
        targetY: height / 2 - 4.5,
        startY: -height - 6.5,
        delay: r * 0.032 + Math.abs(c - cols / 2) * 0.018
      };
      mesh.position.y = mesh.userData.startY;

      worldGroup.add(mesh);
      buildings.push(mesh);
    }
  }

  // Dynamic 3D Web Ziplines & Racing Web Energy Pulses spanning across the canyon
  const webGroup = new THREE.Group();
  const webWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.78,
    roughness: 0.2
  });

  const webCrimsonMat = new THREE.MeshStandardMaterial({
    color: 0xd91b38,
    emissive: 0xd91b38,
    emissiveIntensity: 0.88,
    roughness: 0.2
  });

  const ziplineCoords: THREE.Vector3[][] = [
    [new THREE.Vector3(-4.6, 2.8, 1.5), new THREE.Vector3(0, 0.4, -4), new THREE.Vector3(4.9, 3.2, -9.5)],
    [new THREE.Vector3(4.7, 2.2, 2.2), new THREE.Vector3(0.2, -0.2, -3), new THREE.Vector3(-4.9, 2.6, -8.5)],
    [new THREE.Vector3(-5.2, 3.6, -5), new THREE.Vector3(-0.3, 1.1, -10), new THREE.Vector3(5.0, 3.9, -15.5)],
    [new THREE.Vector3(5.1, 1.5, -6), new THREE.Vector3(0.1, -0.5, -11), new THREE.Vector3(-4.4, 1.9, -16.5)],
    [new THREE.Vector3(-4.8, 3.0, -12), new THREE.Vector3(0, 1.4, -17), new THREE.Vector3(4.8, 3.3, -21)]
  ];

  const pulseOrbGeo = new THREE.SphereGeometry(0.1, 10, 10);
  const pulseWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const pulseRedMat = new THREE.MeshBasicMaterial({ color: 0xff2a4b });

  ziplineCoords.forEach((pts, idx) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.032, 8, false);
    const strand = new THREE.Mesh(tubeGeo, idx % 2 === 0 ? webWhiteMat : webCrimsonMat);
    webGroup.add(strand);

    const orb = new THREE.Mesh(pulseOrbGeo, idx % 2 === 0 ? pulseRedMat : pulseWhiteMat);
    webGroup.add(orb);
    ziplinePulses.push({
      curve,
      orb,
      speed: 0.65 + idx * 0.12,
      offset: idx * 0.22
    });
  });

  worldGroup.add(webGroup);

  return { worldGroup, buildings, webGroup, ziplinePulses };
}

function buildSpiderEclipsePortal() {
  const eclipseGroup = new THREE.Group();
  eclipseGroup.position.set(0, 3.2, -25);

  // Soft Additive Glow Halo Sprite behind portal
  const haloTex = createPortalHaloTexture();
  const haloSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  haloSprite.scale.set(18, 18, 1);
  haloSprite.position.z = -0.35;
  eclipseGroup.add(haloSprite);

  // 1. Deep Crimson Core Sphere
  const coreMesh = new THREE.Mesh(
    new THREE.SphereGeometry(4.0, 36, 36),
    new THREE.MeshBasicMaterial({ color: 0x8f0d22 })
  );
  eclipseGroup.add(coreMesh);

  // 2. Glowing Outer Corona Ring
  const coronaMesh = new THREE.Mesh(
    new THREE.RingGeometry(3.95, 5.5, 64),
    new THREE.MeshBasicMaterial({
      color: 0xff1e42,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.68
    })
  );
  coronaMesh.position.z = 0.05;
  eclipseGroup.add(coronaMesh);

  // 3. Concentric Web Matrix & Radial Spokes inside the Portal
  const webMat = new THREE.MeshBasicMaterial({
    color: 0xffccd5,
    transparent: true,
    opacity: 0.58
  });

  const webMatrix = new THREE.Group();
  webMatrix.position.z = 0.25;

  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    const spoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 11.4, 6),
      webMat
    );
    spoke.rotation.z = angle;
    webMatrix.add(spoke);
  }

  [1.4, 2.5, 3.6, 4.7, 5.6].forEach((radius) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.024, 8, 64), webMat);
    webMatrix.add(ring);
  });
  eclipseGroup.add(webMatrix);

  // 4. Counter-Rotating Dimensional Tech Rings + Tilted Gyro Ring
  const outerRingA = new THREE.Mesh(
    new THREE.TorusGeometry(6.3, 0.065, 10, 80, Math.PI * 1.45),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  outerRingA.position.z = 0.4;

  const outerRingB = new THREE.Mesh(
    new THREE.TorusGeometry(6.85, 0.085, 10, 80, Math.PI * 1.2),
    new THREE.MeshBasicMaterial({ color: 0xd91b38 })
  );
  outerRingB.rotation.z = Math.PI;
  outerRingB.position.z = 0.5;

  const gyroRing = new THREE.Mesh(
    new THREE.TorusGeometry(7.35, 0.04, 8, 72, Math.PI * 0.9),
    new THREE.MeshBasicMaterial({ color: 0xff4d6d, transparent: true, opacity: 0.8 })
  );
  gyroRing.rotation.set(0.42, 0.28, 0.5);
  gyroRing.position.z = 0.55;

  eclipseGroup.add(outerRingA, outerRingB, gyroRing);

  // 5. Center 3D Metallic Obsidian Spider Emblem Silhouette with Glowing Cyber Eyes & Hourglass
  const spiderEmblem = new THREE.Group();
  spiderEmblem.position.z = 0.78;

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x090b10,
    roughness: 0.22,
    metalness: 0.88
  });
  const crimsonGlowMat = new THREE.MeshBasicMaterial({ color: 0xff1e42 });

  const abdomen = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 1), obsidianMat);
  abdomen.scale.set(0.72, 1.35, 0.35);
  abdomen.position.y = -0.45;

  const thorax = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 1), obsidianMat);
  thorax.scale.set(0.85, 0.95, 0.35);
  thorax.position.y = 0.48;

  const hourglass = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), crimsonGlowMat);
  hourglass.scale.set(0.65, 1.25, 0.25);
  hourglass.position.set(0, -0.42, 0.26);

  const eyeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.08), crimsonGlowMat);
  eyeLeft.position.set(-0.14, 0.58, 0.22);
  eyeLeft.rotation.z = -0.35;

  const eyeRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.08), crimsonGlowMat);
  eyeRight.position.set(0.14, 0.58, 0.22);
  eyeRight.rotation.z = 0.35;

  spiderEmblem.add(abdomen, thorax, hourglass, eyeLeft, eyeRight);

  const legAngles = [0.45, 0.85, -0.45, -0.85];
  ([-1, 1] as const).forEach((side) => {
    legAngles.forEach((ang, idx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.11, 0.12), obsidianMat);
      leg.position.set(side * 0.95, (idx < 2 ? 0.55 : -0.35) + ang * 0.45, 0);
      leg.rotation.z = side * ang;
      spiderEmblem.add(leg);
    });
  });

  eclipseGroup.add(spiderEmblem);

  return { eclipseGroup, webMatrix, outerRingA, outerRingB, gyroRing, spiderEmblem };
}

export default function WebSwingTransition({ onComplete, userName }: WebSwingTransitionProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const statusRef = useRef<string>('ERECTING WEBSLING METROPOLIS...');
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [statusLabel, setStatusLabel] = useState<string>('ERECTING WEBSLING METROPOLIS...');
  const [exiting, setExiting] = useState<boolean>(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch {
      const fallbackTimer = window.setTimeout(() => {
        onCompleteRef.current();
      }, 900);
      return () => window.clearTimeout(fallbackTimer);
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090b10);
    scene.fog = new THREE.FogExp2(0x090b10, 0.038);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 110);
    camera.position.set(0, 1.4, 7.5);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.58);
    const redMoonLight = new THREE.PointLight(0xd91b38, 4.5, 40);
    redMoonLight.position.set(0, 8, -14);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(4, 10, 8);
    scene.add(ambient, redMoonLight, keyLight);

    const { eclipseGroup, webMatrix, outerRingA, outerRingB, gyroRing, spiderEmblem } =
      buildSpiderEclipsePortal();
    scene.add(eclipseGroup);

    // Floating Crimson & White Web Embers
    const emberCount = 280;
    const emberPositions = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount * 3; i += 3) {
      emberPositions[i] = (Math.random() - 0.5) * 20;
      emberPositions[i + 1] = Math.random() * 11 - 2;
      emberPositions[i + 2] = -Math.random() * 30 + 6;
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
    const emberMat = new THREE.PointsMaterial({
      color: 0xff4d6d,
      size: 0.09,
      transparent: true,
      opacity: 0.88
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    const { worldGroup, buildings, webGroup, ziplinePulses } = build3DCityAndWebs();
    webGroup.scale.set(0.01, 0.01, 0.01);
    scene.add(worldGroup);

    // Dual 3D Sonic Pulse Rings rushing down the canyon
    const pulseRingGeo = new THREE.TorusGeometry(2.15, 0.036, 12, 64);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85
    });
    const pulseRing = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    pulseRing.position.set(0, 0.8, -16);
    scene.add(pulseRing);

    const pointerOffset = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointerOffset.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.55;
      pointerOffset.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * -0.35;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const startTime = performance.now();
    let frameId = 0;
    let completionScheduled = false;
    let exitTimerId = 0;

    const animate = () => {
      const elapsed = (performance.now() - startTime) / 1000;
      const t = Math.min(elapsed / DURATION_SECONDS, 1);

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.round(t * 100)}%`;
      }

      const nextStatus =
        t < 0.34
          ? 'ERECTING WEBSLING METROPOLIS...'
          : t < 0.68
            ? 'ANCHORING WEB LINES...'
            : t < 0.88
              ? 'OPENING SPIDER-VERSE PORTAL...'
              : 'ENTERING WEBSLING 2026...';

      if (statusRef.current !== nextStatus) {
        statusRef.current = nextStatus;
        setStatusLabel(nextStatus);
      }

      // 1. Staggered Skyscraper Rise Animation
      buildings.forEach((b) => {
        const localT = Math.max(0, Math.min((elapsed - b.userData.delay * 0.65) * 2.25, 1));
        const easeOut = 1 - Math.pow(1 - localT, 3);
        b.position.y = THREE.MathUtils.lerp(b.userData.startY, b.userData.targetY, easeOut);
      });

      // 2. Snap Web Ziplines & Animate Racing Energy Orbs
      if (elapsed > 0.32) {
        const webT = Math.min((elapsed - 0.32) * 3.2, 1);
        const elastic = 1 - Math.pow(1 - webT, 4);
        webGroup.scale.setScalar(elastic);
      }

      ziplinePulses.forEach((pulse) => {
        const u = (elapsed * pulse.speed + pulse.offset) % 1;
        pulse.curve.getPointAt(u, pulse.orb.position);
      });

      // 3. Sonic Pulse Ring rushing toward camera
      pulseRing.position.z = -18 + ((elapsed * 14.5) % 26);
      pulseRing.rotation.z = elapsed * 2.3;

      // 4. Animate Spider-Verse Portal Eclipse & Floating Embers
      webMatrix.rotation.z = elapsed * 0.48;
      outerRingA.rotation.z = -elapsed * 1.2;
      outerRingB.rotation.z = elapsed * 0.9;
      gyroRing.rotation.z = -elapsed * 1.5;
      gyroRing.rotation.x = 0.42 + Math.sin(elapsed * 2) * 0.16;
      spiderEmblem.scale.setScalar(1 + Math.sin(elapsed * 6.5) * 0.075);
      embers.position.z = (elapsed * 4.6) % 10;

      // 5. High-Speed Parkour Glide & Portal Warp Zoom into Landing Page
      const glideZ = THREE.MathUtils.lerp(7.5, -18.8, Math.pow(t, 2.2));
      const swayX = Math.sin(elapsed * 4.5) * 0.42 * (1 - t) + pointerOffset.x * (1 - t * 0.6);
      const bobY =
        1.4 + Math.abs(Math.sin(elapsed * 6.0)) * 0.32 + pointerOffset.y * (1 - t * 0.6);

      if (t > 0.72) {
        const warpT = (t - 0.72) / 0.28;
        camera.fov = THREE.MathUtils.lerp(60, 92, warpT * warpT);
        camera.updateProjectionMatrix();
      }

      camera.position.set(swayX, bobY, glideZ);
      camera.rotation.z = -swayX * 0.16;
      camera.lookAt(pointerOffset.x * 0.4, 1.85 + pointerOffset.y * 0.4, glideZ - 10);

      renderer?.render(scene, camera);

      if (t < 1) {
        frameId = window.requestAnimationFrame(animate);
      } else if (!completionScheduled) {
        completionScheduled = true;
        setExiting(true);
        exitTimerId = window.setTimeout(() => {
          onCompleteRef.current();
        }, 320);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(exitTimerId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);

      const disposedTextures = new Set<THREE.Texture>();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          materials.forEach((mat) => {
            if ('map' in mat && mat.map instanceof THREE.Texture && !disposedTextures.has(mat.map)) {
              mat.map.dispose();
              disposedTextures.add(mat.map);
            }
            mat.dispose();
          });
        } else if (obj instanceof THREE.Sprite) {
          if (obj.material.map && !disposedTextures.has(obj.material.map)) {
            obj.material.map.dispose();
            disposedTextures.add(obj.material.map);
          }
          obj.material.dispose();
        }
      });

      renderer?.dispose();
    };
  }, []);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => {
      onCompleteRef.current();
    }, 180);
  };

  return (
    <motion.div
      className="webswing-portal-root"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.06 : 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-label="Entering WebSling 2026"
    >
      <div ref={mountRef} className="webswing-portal-canvas-host" />
      <div className="webswing-portal-vignette" aria-hidden="true" />

      {/* Top-Left Brand Tag */}
      <div className="webswing-portal-brand">
        <div className="webswing-portal-icon-box" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 7a2 2 0 0 1 2 2v1.2l2.6-1.9 1.2 1.6-3.1 2.2.7 1.4 3.4-.9.5 1.9-3.2.9.6 2.6-1.9.4-.6-2.4h-4.4l-.6 2.4-1.9-.4.6-2.6-3.2-.9.5-1.9 3.4.9.7-1.4-3.1-2.2 1.2-1.6 2.6 1.9V9a2 2 0 0 1 2-2z" />
          </svg>
        </div>
        <div>
          <p className="webswing-portal-kicker">CSE-B PRESENTS</p>
          <p className="webswing-portal-name">WEBSLING 2026</p>
        </div>
      </div>

      {/* Center Title Callout */}
      <motion.div
        className="webswing-portal-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
      >
        <h2 className="webswing-portal-heading">
          WEB<span className="is-red">SLING</span> 2026
        </h2>
        <p className="webswing-portal-tagline">
          {userName ? `Welcome ${userName} • ` : ''}Code • Create • Compete
        </p>
      </motion.div>

      {/* Bottom HUD & Skip Button */}
      <div className="webswing-portal-hud">
        <div className="webswing-portal-status-pill">
          <span className="webswing-portal-ping" />
          <span>{statusLabel}</span>
        </div>

        <div className="webswing-portal-track" aria-hidden="true">
          <div ref={progressBarRef} className="webswing-portal-fill" />
        </div>

        <button type="button" className="webswing-portal-skip" onClick={handleSkip}>
          Skip Intro →
        </button>
      </div>
    </motion.div>
  );
}
