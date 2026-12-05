"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { InViewCanvas } from "./InViewCanvas";
import { C, ClayMat, Lights, Magnifier, Robot, Blocks, Lever, Flag, Track, Runner, Ball, FakeShadow, makeCurve } from "./primitives";

function Platform({ color = "#f4f3f0", r = 2.3, y = -1.3 }: { color?: string; r?: number; y?: number }) {
  return (
    <group position={[0, y, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[r, r * 1.06, 0.22, 56]} />
        <ClayMat color={color} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.12, 0]}>
        <circleGeometry args={[r * 0.98, 56]} />
        <meshStandardMaterial color="#ffffff" roughness={1} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Orbit({ r = 1.5, y = 1.2, colors = [C.slushie, C.lemon, C.pom] }: { r?: number; y?: number; colors?: string[] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.7;
  });
  return (
    <group ref={ref} position={[0, y, 0]}>
      {colors.map((c, i) => {
        const a = (i / colors.length) * Math.PI * 2;
        return <Ball key={i} color={c} r={0.16} position={[Math.cos(a) * r, Math.sin(a * 2) * 0.25, Math.sin(a) * r]} />;
      })}
    </group>
  );
}

export function DataScene() {
  const stream = useMemo(
    () =>
      makeCurve([
        [-4.6, 0.45, 1.3],
        [-2.2, 0.62, 0.6],
        [0.2, 0.7, 0],
        [2.2, 0.62, -0.6],
        [4.6, 0.45, -1.3],
      ]),
    [],
  );
  return (
    <InViewCanvas camera={{ position: [0, 1.6, 7.6], fov: 34 }} lookAt={[0, 0.2, 0]}>
      <Lights />
      <Platform color="#e9f2fb" r={2.1} y={-1.45} />
      <FakeShadow r={1.5} position={[0.2, -1.16, 0]} opacity={0.12} />
      <Magnifier position={[0.2, 0.75, 0]} color={C.blueberry} />
      <Track curve={stream} color="#bedffe" radius={0.05} />
      {[C.slushie, C.ink, C.cream, C.blueberry, C.lemon, C.slushie].map((c, i) => (
        <Runner key={i} curve={stream} color={c} speed={0.09} offset={i / 6} r={0.13} lift={0.18} />
      ))}
      <Float speed={1.5} floatIntensity={0.6} rotationIntensity={0.3}>
        <Ball color={C.lemon} r={0.28} position={[-2.6, 2.0, -1]} />
      </Float>
      <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0.3}>
        <Ball color={C.dragonfruit} r={0.2} position={[2.7, 2.2, -0.6]} />
      </Float>
    </InViewCanvas>
  );
}

export function AgentsScene() {
  return (
    <InViewCanvas camera={{ position: [0, 2.2, 7.4], fov: 34 }} lookAt={[0, 0.35, 0]}>
      <Lights />
      <Platform color="#fde7d9" />
      <FakeShadow r={1.2} position={[0, -1.16, 0]} opacity={0.14} />
      <Robot position={[0, -1.18, 0]} scale={0.95} color={C.tangerine} />
      <Orbit y={1.0} />
    </InViewCanvas>
  );
}

export function OrchestrationScene() {
  const loop = useMemo(
    () =>
      makeCurve(
        [
          [-2.6, -1.1, 1.7],
          [2.6, -1.1, 1.7],
          [3.3, -1.1, 0],
          [2.6, -1.1, -1.7],
          [-2.6, -1.1, -1.7],
          [-3.3, -1.1, 0],
        ],
        true,
      ),
    [],
  );
  return (
    <InViewCanvas camera={{ position: [0.6, 3.4, 7.2], fov: 34 }} lookAt={[0, -0.3, 0]}>
      <Lights />
      <Platform color="#f6f8dc" r={2.6} />
      <Blocks position={[0, -1.18, 0]} n={3} color={C.lime} dark={C.olive} />
      <Track curve={loop} color={C.olive} radius={0.07} />
      {[C.lime, C.cream, C.lemon, C.lime].map((c, i) => (
        <Runner key={i} curve={loop} color={c} speed={0.07} offset={i / 4} r={0.17} lift={0.22} />
      ))}
    </InViewCanvas>
  );
}

export function ExecutionScene() {
  return (
    <InViewCanvas camera={{ position: [0.3, 2.4, 9.2], fov: 34 }} lookAt={[0.3, 0.5, 0]}>
      <Lights />
      <Platform color="#fde8f6" r={3} />
      <Lever position={[-0.9, -1.18, 0]} scale={0.9} color={C.dragonfruit} dark={C.magenta} />
      <mesh position={[2.7, -0.2, -0.15]}>
        <torusGeometry args={[0.55, 0.08, 14, 40]} />
        <ClayMat color={C.magenta} />
      </mesh>
      <mesh position={[2.7, -0.92, -0.15]}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
        <ClayMat color={C.ink} />
      </mesh>
      <Flag position={[-3.1, -1.18, -0.9]} color={C.pom} />
    </InViewCanvas>
  );
}
