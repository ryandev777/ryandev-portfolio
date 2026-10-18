"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const PALETTES = {
  light: { body: "#7c3aed", sheen: "#c4b5fd", outline: "#3b1a7a", cheek: "#f9a8d4", emissive: "#000000" },
  dark: { body: "#f5f3fa", sheen: "#ffffff", outline: "#1e1a26", cheek: "#f9a8d4", emissive: "#4c3d73" },
};

const EYE = { white: "#ffffff", pupil: "#1b1c4a" };
const CHIP = { background: "#f4f2ee", text: "#3f5a2c" };

const CHIPS = ["TS", "Node", "SQL", "Nest"];
const BODY_RADIUS = 0.85;
const SKIRT_HEIGHT = 0.78;
const SKIRT_WAVES = 9;
const HOP_DURATION = 1.1;
const EYE_X = 0.29;
const EYE_Y = 0.13;

type PointerState = { x: number; y: number };
type ThemeName = keyof typeof PALETTES;

function makeLabelTexture(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;

  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = CHIP.background;
  ctx.beginPath();
  ctx.roundRect(0, 0, 256, 256, 48);
  ctx.fill();

  ctx.fillStyle = CHIP.text;
  ctx.font = `700 ${text.length > 3 ? 74 : 96}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 136);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// Z of the dome surface at a given (x, y), so face details sit flush on the body.
function surfaceZ(x: number, y: number) {
  return Math.sqrt(Math.max(BODY_RADIUS ** 2 - x ** 2 - y ** 2, 0));
}

function Ghost({
  pointer,
  hopRequest,
  reducedMotion,
  showChips,
  theme,
}: {
  pointer: React.RefObject<PointerState>;
  hopRequest: number;
  reducedMotion: boolean;
  showChips: boolean;
  theme: ThemeName;
}) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);
  const chipGroup = useRef<THREE.Group>(null);
  const skirtMesh = useRef<THREE.Mesh>(null);
  const skirtBase = useRef<Float32Array>(new Float32Array());

  const hopStart = useRef<number | null>(null);
  const nextBlink = useRef(2.5);
  const elapsed = useRef(0);

  const geometries = useMemo(() => {
    const skirt = new THREE.CylinderGeometry(BODY_RADIUS, BODY_RADIUS, SKIRT_HEIGHT, 96, 10, true);
    skirt.translate(0, -SKIRT_HEIGHT / 2, 0);

    return {
      dome: new THREE.SphereGeometry(BODY_RADIUS, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2),
      skirt,
      eye: new THREE.SphereGeometry(0.2, 48, 32),
      disc: new THREE.CircleGeometry(1, 48),
      chip: new RoundedBoxGeometry(0.44, 0.44, 0.08, 4, 0.06),
    };
  }, []);

  // Shared materials so a theme switch can tween every surface from one place.
  const materials = useMemo(() => {
    const palette = PALETTES[theme];

    return {
      body: new THREE.MeshPhysicalMaterial({
        color: palette.body,
        emissive: palette.emissive,
        emissiveIntensity: 0.35,
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        sheen: 0.6,
        sheenColor: new THREE.Color(palette.sheen),
        sheenRoughness: 0.4,
        side: THREE.DoubleSide,
      }),
      outline: new THREE.MeshStandardMaterial({ color: palette.outline, roughness: 0.4 }),
      eyeWhite: new THREE.MeshPhysicalMaterial({ color: EYE.white, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05 }),
      pupil: new THREE.MeshBasicMaterial({ color: EYE.pupil }),
      highlight: new THREE.MeshBasicMaterial({ color: "#ffffff" }),
      cheek: new THREE.MeshBasicMaterial({ color: palette.cheek, transparent: true, opacity: 0.55, depthWrite: false }),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- created once; theme changes are tweened in useFrame
  }, []);

  const chipTextures = useMemo(() => CHIPS.map(makeLabelTexture), []);
  const targetColors = useMemo(
    () => ({
      body: new THREE.Color(PALETTES[theme].body),
      sheen: new THREE.Color(PALETTES[theme].sheen),
      outline: new THREE.Color(PALETTES[theme].outline),
      emissive: new THREE.Color(PALETTES[theme].emissive),
    }),
    [theme],
  );

  useEffect(() => {
    skirtBase.current = Float32Array.from(geometries.skirt.attributes.position.array);
  }, [geometries]);

  useEffect(
    () => () => {
      Object.values(geometries).forEach((geometry) => geometry.dispose());
      Object.values(materials).forEach((material) => material.dispose());
      chipTextures.forEach((texture) => texture.dispose());
    },
    [geometries, materials, chipTextures],
  );

  useEffect(() => {
    if (hopRequest > 0) hopStart.current = elapsed.current;
  }, [hopRequest]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsed.current += dt;
    const t = elapsed.current;
    const motion = reducedMotion ? 0 : 1;
    const ease = 1 - Math.exp(-dt * 6);
    const { x, y } = pointer.current;

    const colorEase = 1 - Math.exp(-dt * 5);
    materials.body.color.lerp(targetColors.body, colorEase);
    materials.body.sheenColor.lerp(targetColors.sheen, colorEase);
    materials.body.emissive.lerp(targetColors.emissive, colorEase);
    materials.outline.color.lerp(targetColors.outline, colorEase);

    let hop = 0;
    let spin = 0;

    if (hopStart.current !== null) {
      const progress = (t - hopStart.current) / HOP_DURATION;

      if (progress >= 1) {
        hopStart.current = null;
      } else {
        hop = Math.sin(progress * Math.PI);
        spin = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      }
    }

    if (root.current) {
      root.current.position.y = -0.1 + Math.sin(t * 1.4) * 0.09 * motion + hop * 0.38;
      root.current.scale.setScalar(THREE.MathUtils.lerp(root.current.scale.x, 1, reducedMotion ? 1 : ease * 0.8));
    }

    if (body.current) {
      body.current.rotation.y = THREE.MathUtils.lerp(body.current.rotation.y, x * 0.45, ease);
      body.current.rotation.x = THREE.MathUtils.lerp(body.current.rotation.x, y * 0.18, ease);
      body.current.rotation.z = Math.sin(t * 1.1) * 0.06 * motion;
      body.current.scale.set(1 + hop * 0.04, 1 - hop * 0.05, 1 + hop * 0.04);
    }

    if (spinner.current) spinner.current.rotation.y = spin * Math.PI * 2;

    // Classic ghost skirt: the bottom ripples while the top of the cylinder stays attached to the dome.
    const skirt = skirtMesh.current?.geometry;
    const positions = skirt?.attributes.position;
    const base = skirtBase.current;
    const canRipple = skirt && positions && base.length === positions.array.length;

    for (let i = 0; canRipple && i < positions.count; i++) {
      const bx = base[i * 3];
      const by = base[i * 3 + 1];
      const bz = base[i * 3 + 2];
      const weight = (-by / SKIRT_HEIGHT) ** 2;
      const angle = Math.atan2(bz, bx);
      const ripple = Math.sin(angle * SKIRT_WAVES + t * 4.5 * (reducedMotion ? 0.2 : 1));
      const flare = 1 + weight * 0.07;

      positions.setXYZ(i, bx * flare, by + ripple * 0.1 * weight, bz * flare);
    }

    if (canRipple) {
      positions.needsUpdate = true;
      skirt.computeVertexNormals();
    }

    if (eyes.current) {
      if (t > nextBlink.current) nextBlink.current = t + 2.6 + Math.random() * 3.4;
      const blinkPhase = nextBlink.current - t;
      eyes.current.scale.y = blinkPhase < 0.14 ? Math.max(0.08, Math.abs(blinkPhase - 0.07) / 0.07) : 1;
    }

    if (pupils.current) {
      const follow = 1 - Math.exp(-dt * 10);
      pupils.current.position.x = THREE.MathUtils.lerp(pupils.current.position.x, x * 0.06, follow);
      pupils.current.position.y = THREE.MathUtils.lerp(pupils.current.position.y, -y * 0.06, follow);
    }

    if (chipGroup.current) {
      chipGroup.current.children.forEach((chip, index) => {
        const angle = t * 0.45 * (reducedMotion ? 0.15 : 1) + (index / CHIPS.length) * Math.PI * 2;
        // Tilted ring: chips pass below the ghost in front and behind it at the back.
        chip.position.set(Math.cos(angle) * 1.6, 0.05 - Math.sin(angle) * 1.12, Math.sin(angle) * 0.9);
        chip.rotation.set(Math.sin(t + index) * 0.15, Math.sin(t * 0.8 + index) * 0.35, Math.sin(t * 0.6 + index) * 0.1);
      });
    }
  });

  const eyeZ = surfaceZ(EYE_X, EYE_Y);
  const cheekX = 0.5;
  const cheekY = -0.08;

  return (
    <group ref={root} scale={reducedMotion ? 1 : 0.6}>
      <group ref={body}>
        <group ref={spinner}>
          <mesh geometry={geometries.dome} material={materials.body} />
          <mesh ref={skirtMesh} geometry={geometries.skirt} material={materials.body} />

          <group ref={eyes} position={[0, EYE_Y, 0]}>
            {[-EYE_X, EYE_X].map((eyeX) => (
              <group key={eyeX} position={[eyeX, 0, eyeZ - 0.02]} rotation={[0, Math.atan2(eyeX, eyeZ) * 0.6, 0]}>
                <mesh geometry={geometries.eye} material={materials.outline} scale={[0.95, 1.24, 0.3]} position={[0, 0, -0.012]} />
                <mesh geometry={geometries.eye} material={materials.eyeWhite} scale={[0.84, 1.12, 0.34]} />
              </group>
            ))}

            <group ref={pupils}>
              {[-EYE_X, EYE_X].map((eyeX) => (
                <group key={eyeX} position={[eyeX * 1.04, -0.02, eyeZ + 0.052]} rotation={[0, Math.atan2(eyeX, eyeZ) * 0.6, 0]}>
                  <mesh geometry={geometries.disc} material={materials.pupil} scale={[0.085, 0.1, 1]} />
                  <mesh geometry={geometries.disc} material={materials.highlight} scale={0.026} position={[0.03, 0.045, 0.002]} />
                </group>
              ))}
            </group>
          </group>

          {[-cheekX, cheekX].map((x) => (
            <mesh
              key={x}
              geometry={geometries.disc}
              material={materials.cheek}
              scale={[0.085, 0.05, 1]}
              position={[x, cheekY, surfaceZ(x, cheekY) + 0.005]}
              rotation={[0, Math.atan2(x, surfaceZ(x, cheekY)), 0]}
            />
          ))}
        </group>
      </group>

      <group ref={chipGroup} visible={showChips}>
        {chipTextures.map((texture, index) => (
          <group key={CHIPS[index]}>
            <mesh geometry={geometries.chip}>
              <meshStandardMaterial color={CHIP.background} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0, 0.042]}>
              <planeGeometry args={[0.38, 0.38]} />
              <meshBasicMaterial map={texture} transparent />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

type Ghost3DProps = {
  className?: string;
  showChips?: boolean;
  cameraDistance?: number;
  cameraHeight?: number;
  externalHop?: number;
  paused?: boolean;
  greet?: boolean;
};

export default function Ghost3D({
  className,
  showChips = true,
  cameraDistance = 6.6,
  cameraHeight = 0.35,
  externalHop = 0,
  paused = false,
  greet = true,
}: Ghost3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<PointerState>({ x: 0, y: 0 });
  const { resolvedTheme } = useTheme();
  const [visible, setVisible] = useState(true);
  const [internalHop, setInternalHop] = useState(0);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const theme: ThemeName = resolvedTheme === "dark" ? "dark" : "light";

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
      const y = (event.clientY - (rect.top + rect.height * 0.45)) / (window.innerHeight / 2);
      pointer.current = { x: THREE.MathUtils.clamp(x, -1, 1), y: THREE.MathUtils.clamp(y, -1, 1) };
    };

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const greeting = reducedMotion || !greet ? undefined : window.setTimeout(() => setInternalHop((count) => count + 1), 1100);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      if (greeting) window.clearTimeout(greeting);
    };
  }, [reducedMotion, greet]);

  return (
    <div
      ref={containerRef}
      className={className}
      onPointerEnter={() => setInternalHop((count) => count + 1)}
      onClick={() => setInternalHop((count) => count + 1)}
      aria-hidden="true"
    >
      <Canvas
        frameloop={visible && !paused ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, cameraHeight, cameraDistance], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.7} />
        <hemisphereLight args={["#ffffff", "#d9d2ea", 0.6]} />
        <directionalLight position={[3, 4, 5]} intensity={1.7} />
        <directionalLight position={[-4, 1.5, -3]} intensity={1.2} color="#c4b5fd" />
        <directionalLight position={[0, -2, 4]} intensity={0.35} />
        <Ghost
          pointer={pointer}
          hopRequest={internalHop + externalHop}
          reducedMotion={reducedMotion}
          showChips={showChips}
          theme={theme}
        />
      </Canvas>
    </div>
  );
}
