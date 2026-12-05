"use client";

import { useMemo } from "react";
import { Float } from "@react-three/drei";
import { InViewCanvas } from "./InViewCanvas";
import { C, ClayMat, Lights, Rig, Hill, Cloud, Funnel, Track, Runner, Dropper, Gear, Ball, makeCurve } from "./primitives";

export function HeroScene() {
  const curve = useMemo(
    () =>
      makeCurve([
        [-5.2, 2.5, -1.2],
        [-4.2, 2.05, 0.2],
        [-2.4, 1.55, 1.7],
        [-0.4, 1.15, 0.9],
        [1.6, 0.85, 2.1],
        [3.6, 0.6, 0.8],
        [5.4, 0.45, 1.9],
        [7.6, 0.4, 0.6],
      ]),
    [],
  );
  const loop = useMemo(
    () =>
      makeCurve(
        [
          [4.4, 0.32, -3.6],
          [6.6, 0.32, -2.6],
          [7.8, 0.32, -4.6],
          [5.6, 0.32, -5.6],
        ],
        true,
      ),
    [],
  );
  const supports = useMemo(() => [0.12, 0.34, 0.56, 0.78, 0.95].map((t) => curve.getPointAt(t)), [curve]);

  return (
    <InViewCanvas shadows camera={{ position: [0, 5.4, 17.5], fov: 33, near: 0.1, far: 90 }} lookAt={[0, 1.9, 0]} dpr={[1, 1.5]}>
      <color attach="background" args={[C.green]} />
      <fog attach="fog" args={[C.green, 16, 34]} />
      <Lights shadow intensity={1.05} />
      <Rig>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[90, 90]} />
          <ClayMat color={C.meadow} roughness={1} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0.5, 0.01, 0.5]}>
          <circleGeometry args={[9.5, 64]} />
          <ClayMat color={C.meadowLight} roughness={1} />
        </mesh>
        <Hill position={[-10, 0, -7]} scale={7} color="#118a5e" />
        <Hill position={[9, 0, -9]} scale={8} color="#0e7b54" />
        <Hill position={[0, 0, -16]} scale={13} color="#0b7050" />
        <Hill position={[-14, 0, -2]} scale={5} color="#149467" />

        {/* funnel tower */}
        <mesh position={[-5.2, 1.2, -1.2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.5, 2.4, 28]} />
          <ClayMat color={C.cream} />
        </mesh>
        <Funnel position={[-5.2, 2.4, -1.2]} scale={0.85} color={C.cream} rim={C.lemon} />
        <Dropper
          position={[-5.2, 0, -1.2]}
          colors={[C.lime, C.pom, C.slushie, C.lemon, C.dragonfruit]}
          count={5}
          top={5.9}
          bottom={3.9}
          spread={1.4}
        />

        {/* marble run */}
        <Track curve={curve} color={C.tangerine} radius={0.13} />
        {[C.lime, C.pom, C.slushie, C.lemon, C.dragonfruit, C.ube, C.cream].map((c, i) => (
          <Runner key={i} curve={curve} color={c} offset={i / 7} speed={0.075} r={0.24} lift={0.34} />
        ))}
        {supports.map((p, i) => (
          <mesh key={i} position={[p.x, p.y / 2, p.z]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, p.y, 10]} />
            <ClayMat color={C.cream} />
          </mesh>
        ))}

        {/* gear machine */}
        <mesh position={[4.2, 0.9, -3.2]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 1.8, 1.6]} />
          <ClayMat color={C.blueberry} />
        </mesh>
        <Gear position={[4.2, 2.45, -2.35]} color={C.lemon} r={0.6} speed={0.8} />
        <Gear position={[5.35, 1.85, -2.35]} color={C.slushie} r={0.42} teeth={8} speed={-1.2} />

        {/* wheel tower, centre back */}
        <mesh position={[0.2, 0.9, -5.5]} castShadow receiveShadow>
          <cylinderGeometry args={[0.3, 0.38, 1.8, 24]} />
          <ClayMat color={C.cream} />
        </mesh>
        <Gear position={[0.2, 2.6, -5.5]} color={C.dragonfruit} r={0.9} teeth={12} speed={0.45} thickness={0.36} />

        {/* side loop */}
        <Track curve={loop} color={C.ube} radius={0.1} />
        <Runner curve={loop} color={C.lime} speed={0.12} r={0.2} lift={0.28} />
        <Runner curve={loop} color={C.pom} speed={0.12} offset={0.5} r={0.2} lift={0.28} />

        {/* resting toys */}
        <Ball color={C.lemon} r={0.55} position={[2.6, 0.55, 3.6]} />
        <Ball color={C.dragonfruit} r={0.38} position={[-7.4, 0.38, 2.6]} />
        <Ball color={C.slushie} r={0.3} position={[8.2, 0.3, 3.2]} />
        <mesh position={[8.8, 0.7, 0.6]} castShadow>
          <cylinderGeometry args={[0.35, 0.35, 1.4, 24]} />
          <ClayMat color={C.pom} />
        </mesh>
        <mesh position={[-8.6, 0.5, 0.9]} rotation={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <ClayMat color={C.lime} />
        </mesh>

        <Float speed={1.2} rotationIntensity={0} floatIntensity={0.6}>
          <Cloud position={[-9, 6.5, -10]} scale={1.6} />
        </Float>
        <Float speed={1} rotationIntensity={0} floatIntensity={0.5}>
          <Cloud position={[8, 7.5, -12]} scale={2} />
        </Float>
        <Float speed={1.4} rotationIntensity={0} floatIntensity={0.7}>
          <Cloud position={[1, 8.2, -14]} scale={1.3} />
        </Float>
      </Rig>
    </InViewCanvas>
  );
}
