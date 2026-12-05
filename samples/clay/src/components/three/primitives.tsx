"use client";

import * as THREE from "three";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useMemo, useRef, type ReactNode } from "react";

type GroupProps = ThreeElements["group"];
type MeshProps = ThreeElements["mesh"];

/** Deterministic pseudo-random in [0,1) from an index + salt (pure, SSR-safe). */
export function hash(i: number, salt = 0) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const C = {
  lime: "#cbd810",
  olive: "#8a8a00",
  lemon: "#fdbe11",
  blueberry: "#395afa",
  sky: "#429eff",
  slushie: "#3bd3fd",
  dragonfruit: "#ff70d2",
  magenta: "#cc089e",
  pom: "#fb4450",
  tangerine: "#ff7714",
  ube: "#a17bf9",
  cream: "#fefdfb",
  oat: "#f4f3f0",
  ink: "#1b1a18",
  green: "#035d44",
  meadow: "#0f8a5f",
  meadowLight: "#22a273",
};

export function ClayMat({
  color,
  roughness = 0.6,
  transparent,
  opacity,
  side,
}: {
  color: string;
  roughness?: number;
  transparent?: boolean;
  opacity?: number;
  side?: THREE.Side;
}) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={0}
      transparent={transparent}
      opacity={opacity}
      side={side}
    />
  );
}

export function Lights({ intensity = 1, shadow = false }: { intensity?: number; shadow?: boolean }) {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#cfc9bb", 0.75 * intensity]} />
      <directionalLight
        position={[5, 9, 6]}
        intensity={2.1 * intensity}
        castShadow={shadow}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={1}
        shadow-camera-far={45}
      />
      <directionalLight position={[-6, 4, -5]} intensity={0.5 * intensity} color="#dfe9ff" />
    </>
  );
}

export function Rig({ children, strength = 0.06 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ pointer }, dt) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * strength, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * strength * 0.5, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}

export function Ball({ color, r = 0.3, ...props }: { color: string; r?: number } & MeshProps) {
  return (
    <mesh castShadow {...props}>
      <sphereGeometry args={[r, 32, 32]} />
      <ClayMat color={color} roughness={0.5} />
    </mesh>
  );
}

export function FakeShadow({ r = 1, opacity = 0.16, ...props }: { r?: number; opacity?: number } & MeshProps) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} {...props}>
      <circleGeometry args={[r, 40]} />
      <meshBasicMaterial color="#000" transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
}

export function makeCurve(points: [number, number, number][], closed = false) {
  return new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(...p)),
    closed,
    "catmullrom",
    0.5,
  );
}

export function Track({
  curve,
  radius = 0.12,
  color = C.tangerine,
  segments = 240,
}: {
  curve: THREE.CatmullRomCurve3;
  radius?: number;
  color?: string;
  segments?: number;
}) {
  const geo = useMemo(
    () => new THREE.TubeGeometry(curve, segments, radius, 14, curve.closed),
    [curve, radius, segments],
  );
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <ClayMat color={color} roughness={0.55} />
    </mesh>
  );
}

export function Runner({
  curve,
  speed = 0.08,
  offset = 0,
  color = C.lime,
  r = 0.22,
  lift = 0.3,
}: {
  curve: THREE.CatmullRomCurve3;
  speed?: number;
  offset?: number;
  color?: string;
  r?: number;
  lift?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    const t = (((clock.elapsedTime * speed + offset) % 1) + 1) % 1;
    const p = curve.getPointAt(t);
    m.position.set(p.x, p.y + lift, p.z);
    m.rotation.x += 0.06;
    m.rotation.z += 0.02;
  });
  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[r, 24, 24]} />
      <ClayMat color={color} roughness={0.45} />
    </mesh>
  );
}

export function Funnel({ color = C.cream, rim = C.lemon, ...props }: { color?: string; rim?: string } & GroupProps) {
  const geo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.16, 0),
      new THREE.Vector2(0.2, 0.55),
      new THREE.Vector2(0.36, 0.75),
      new THREE.Vector2(1.3, 1.85),
      new THREE.Vector2(1.42, 1.98),
      new THREE.Vector2(1.5, 2.0),
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow receiveShadow>
        <ClayMat color={color} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[1.5, 0.1, 14, 56]} />
        <ClayMat color={rim} />
      </mesh>
    </group>
  );
}

export function Dropper({
  colors,
  count = 4,
  top = 4,
  bottom = 0.6,
  spread = 0.9,
  speed = 1.1,
  ...props
}: { colors: string[]; count?: number; top?: number; bottom?: number; spread?: number; speed?: number } & GroupProps) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const seeds = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      phase: i / count,
      x: (hash(i, 1) - 0.5) * spread,
      z: (hash(i, 2) - 0.5) * spread,
    }));
  }, [count, spread]);
  useFrame(({ clock }) => {
    seeds.forEach((s, i) => {
      const m = refs.current[i];
      if (!m) return;
      const t = ((clock.elapsedTime * speed) / 4 + s.phase) % 1;
      const y = top - (top - bottom) * (t * t);
      m.position.set(s.x * (1 - t * 0.8), y, s.z * (1 - t * 0.8));
      const sc = t > 0.9 ? 1 - (t - 0.9) / 0.1 : t < 0.05 ? t / 0.05 : 1;
      m.scale.setScalar(Math.max(0.001, sc));
    });
  });
  return (
    <group {...props}>
      {seeds.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          castShadow
        >
          <sphereGeometry args={[0.22, 20, 20]} />
          <ClayMat color={colors[i % colors.length]} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

export function Gear({
  color = C.blueberry,
  teeth = 10,
  r = 0.8,
  speed = 0.7,
  thickness = 0.3,
  ...props
}: { color?: string; teeth?: number; r?: number; speed?: number; thickness?: number } & GroupProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <group {...props}>
      <group ref={ref}>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[r, r, thickness, 40]} />
          <ClayMat color={color} />
        </mesh>
        {Array.from({ length: teeth }).map((_, i) => {
          const a = (i / teeth) * Math.PI * 2;
          return (
            <mesh key={i} castShadow position={[Math.cos(a) * r, Math.sin(a) * r, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.34, 0.3, thickness]} />
              <ClayMat color={color} />
            </mesh>
          );
        })}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, thickness * 0.55]}>
          <cylinderGeometry args={[r * 0.3, r * 0.3, 0.1, 24]} />
          <ClayMat color={C.cream} />
        </mesh>
      </group>
    </group>
  );
}

export function Robot({
  color = C.tangerine,
  accent = C.cream,
  dark = C.ink,
  ...props
}: { color?: string; accent?: string; dark?: string } & GroupProps) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Mesh>(null);
  const armR = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (body.current) body.current.position.y = Math.sin(t * 1.7) * 0.05;
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 0.7) * 0.55;
      head.current.rotation.z = Math.sin(t * 1.1) * 0.05;
    }
    if (armL.current) armL.current.rotation.x = Math.sin(t * 1.7) * 0.25;
    if (armR.current) armR.current.rotation.x = -Math.sin(t * 1.7) * 0.25;
  });
  return (
    <group {...props}>
      <group ref={body}>
        <RoundedBox args={[1.25, 1.15, 0.95]} radius={0.12} smoothness={4} position={[0, 0.85, 0]} castShadow>
          <ClayMat color={color} />
        </RoundedBox>
        <mesh position={[0, 0.8, 0.49]}>
          <boxGeometry args={[0.72, 0.6, 0.04]} />
          <ClayMat color={accent} />
        </mesh>
        <mesh position={[-0.18, 0.86, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.04, 16]} />
          <ClayMat color={C.slushie} />
        </mesh>
        <mesh position={[0.18, 0.86, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.04, 16]} />
          <ClayMat color={C.pom} />
        </mesh>
        <mesh ref={armL} position={[-0.78, 0.95, 0]} castShadow>
          <boxGeometry args={[0.22, 0.75, 0.22]} />
          <ClayMat color={dark} />
        </mesh>
        <mesh ref={armR} position={[0.78, 0.95, 0]} castShadow>
          <boxGeometry args={[0.22, 0.75, 0.22]} />
          <ClayMat color={dark} />
        </mesh>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.2, 16]} />
          <ClayMat color={dark} />
        </mesh>
        <group ref={head} position={[0, 1.95, 0]}>
          <RoundedBox args={[1.05, 0.78, 0.88]} radius={0.12} smoothness={4} castShadow>
            <ClayMat color={color} />
          </RoundedBox>
          <mesh position={[0, 0, 0.45]}>
            <boxGeometry args={[0.82, 0.46, 0.04]} />
            <ClayMat color={dark} />
          </mesh>
          <mesh position={[-0.2, 0.03, 0.49]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <ClayMat color={accent} roughness={0.3} />
          </mesh>
          <mesh position={[0.2, 0.03, 0.49]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <ClayMat color={accent} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.58, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.4, 10]} />
            <ClayMat color={dark} />
          </mesh>
          <mesh position={[0, 0.82, 0]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <ClayMat color={C.pom} />
          </mesh>
        </group>
      </group>
      <RoundedBox args={[0.36, 0.32, 1.05]} radius={0.08} smoothness={3} position={[-0.48, 0.16, 0]} castShadow>
        <ClayMat color={dark} />
      </RoundedBox>
      <RoundedBox args={[0.36, 0.32, 1.05]} radius={0.08} smoothness={3} position={[0.48, 0.16, 0]} castShadow>
        <ClayMat color={dark} />
      </RoundedBox>
    </group>
  );
}

export function Magnifier({ color = C.blueberry, ...props }: { color?: string } & GroupProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.y = Math.sin(t * 0.6) * 0.3;
      ref.current.position.y = Math.sin(t * 1.3) * 0.07;
    }
  });
  return (
    <group {...props}>
      <group ref={ref}>
        <mesh castShadow>
          <torusGeometry args={[1, 0.17, 24, 72]} />
          <ClayMat color={color} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.86, 56]} />
          <meshStandardMaterial color="#cfe8ff" transparent opacity={0.32} roughness={0.15} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh position={[1.05, -1.2, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <cylinderGeometry args={[0.17, 0.17, 1.5, 24]} />
          <ClayMat color={color} />
        </mesh>
        <mesh position={[1.62, -1.77, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.55, 24]} />
          <ClayMat color={C.ink} />
        </mesh>
      </group>
    </group>
  );
}

export function Blocks({
  color = C.lime,
  dark = C.olive,
  n = 3,
  size = 0.62,
  gap = 0.14,
  ...props
}: { color?: string; dark?: string; n?: number; size?: number; gap?: number } & GroupProps) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const cells = useMemo(() => Array.from({ length: n * n }, (_, i) => ({ x: i % n, z: Math.floor(i / n) })), [n]);
  const pitch = size + gap;
  const off = ((n - 1) * pitch) / 2;
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    cells.forEach((c, i) => {
      const m = refs.current[i];
      if (!m) return;
      const w = Math.sin(t * 2 - (c.x + c.z) * 0.7);
      m.position.y = size / 2 + Math.max(0, w) * 0.45;
      m.rotation.y = Math.max(0, w) * 0.4;
    });
  });
  return (
    <group {...props}>
      {cells.map((c, i) => (
        <RoundedBox
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          args={[size, size, size]}
          radius={size * 0.12}
          smoothness={3}
          position={[c.x * pitch - off, size / 2, c.z * pitch - off]}
          castShadow
          receiveShadow
        >
          <ClayMat color={(c.x + c.z) % 2 === 0 ? color : dark} />
        </RoundedBox>
      ))}
    </group>
  );
}

export function Lever({ color = C.dragonfruit, dark = C.magenta, ...props }: { color?: string; dark?: string } & GroupProps) {
  const plank = useRef<THREE.Group>(null);
  const ballL = useRef<THREE.Mesh>(null);
  const flyer = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const ang = Math.sin(t * 1.5) * 0.3;
    if (plank.current) plank.current.rotation.z = ang;
    if (ballL.current) ballL.current.position.set(-1.25 * Math.cos(ang), 1.12 - Math.sin(ang) * 1.25 + 0.3, 0);
    if (flyer.current) {
      const u = (t * 0.45) % 1;
      flyer.current.position.set(-1.3 + u * 4.4, 1.5 + Math.sin(u * Math.PI) * 1.7, -0.15);
      const sc = u < 0.06 ? u / 0.06 : u > 0.94 ? (1 - u) / 0.06 : 1;
      flyer.current.scale.setScalar(Math.max(0.001, sc));
    }
  });
  return (
    <group {...props}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.8, 3]} />
        <ClayMat color={dark} />
      </mesh>
      <group ref={plank} position={[0, 1.12, 0]}>
        <RoundedBox args={[2.8, 0.14, 0.5]} radius={0.05} smoothness={3} castShadow>
          <ClayMat color={color} />
        </RoundedBox>
        <mesh position={[-1.3, 0.12, 0]}>
          <boxGeometry args={[0.2, 0.2, 0.5]} />
          <ClayMat color={dark} />
        </mesh>
      </group>
      <mesh ref={ballL} castShadow>
        <sphereGeometry args={[0.3, 24, 24]} />
        <ClayMat color={C.lemon} roughness={0.45} />
      </mesh>
      <mesh ref={flyer} castShadow>
        <sphereGeometry args={[0.24, 24, 24]} />
        <ClayMat color={C.slushie} roughness={0.45} />
      </mesh>
    </group>
  );
}

export function Flag({ color = C.pom, ...props }: { color?: string } & GroupProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = Math.sin(clock.elapsedTime * 2.2) * 0.35;
  });
  return (
    <group {...props}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 2, 10]} />
        <ClayMat color={C.ink} />
      </mesh>
      <mesh ref={ref} position={[0.0, 1.7, 0]}>
        <boxGeometry args={[0.9, 0.5, 0.04]} />
        <ClayMat color={color} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function Hill({ color = C.meadowLight, ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props}>
      <mesh receiveShadow scale={[1, 0.38, 1]}>
        <sphereGeometry args={[1, 40, 24]} />
        <ClayMat color={color} roughness={1} />
      </mesh>
    </group>
  );
}

export function Cloud(props: GroupProps) {
  return (
    <group {...props}>
      <mesh>
        <sphereGeometry args={[0.6, 20, 20]} />
        <ClayMat color={C.cream} roughness={1} />
      </mesh>
      <mesh position={[0.6, -0.1, 0]}>
        <sphereGeometry args={[0.45, 20, 20]} />
        <ClayMat color={C.cream} roughness={1} />
      </mesh>
      <mesh position={[-0.6, -0.12, 0]}>
        <sphereGeometry args={[0.42, 20, 20]} />
        <ClayMat color={C.cream} roughness={1} />
      </mesh>
    </group>
  );
}
