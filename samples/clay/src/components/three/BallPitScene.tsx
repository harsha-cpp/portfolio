"use client";

import * as THREE from "three";
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { InViewCanvas } from "./InViewCanvas";
import { C, Lights, Funnel, Robot, Magnifier, Blocks, Hill, Cloud, hash } from "./primitives";

const COLORS = [C.lime, C.lemon, C.blueberry, C.dragonfruit, C.pom, C.tangerine, C.ube, C.slushie, C.cream, C.magenta];

function Pit({ count = 1100 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const x = (hash(i, 1) - 0.5) * 36;
      const z = (hash(i, 2) - 0.5) * 12;
      const y = (x * x) / 75 + (z * z) / 16 + hash(i, 3) * 0.35;
      return {
        x,
        y,
        z,
        phase: hash(i, 4) * Math.PI * 2,
        r: 0.3 + hash(i, 5) * 0.26,
        color: new THREE.Color(COLORS[Math.floor(hash(i, 6) * COLORS.length)]),
      };
    });
  }, [count]);

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    data.forEach((d, i) => m.setColorAt(i, d.color));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [data]);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    for (let i = 0; i < data.length; i++) {
      const d = data[i];
      dummy.position.set(d.x, d.y + Math.sin(t * 1.1 + d.phase) * 0.06, d.z);
      dummy.scale.setScalar(d.r);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 18, 18]} />
      <meshStandardMaterial roughness={0.5} metalness={0} />
    </instancedMesh>
  );
}

export function BallPitScene() {
  return (
    <InViewCanvas className="top-[30%]" camera={{ position: [0, 7.5, 16], fov: 32 }} lookAt={[0, 1.2, 0]} dpr={[1, 1.5]}>
      <fog attach="fog" args={["#fffdf9", 20, 40]} />
      <Lights />
      <Hill position={[-14, -1.5, -9]} scale={9} color="#1c9a67" />
      <Hill position={[12, -1.5, -10]} scale={10} color="#158a5c" />
      <Hill position={[0, -2, -14]} scale={12} color="#12805a" />
      <Float speed={1} rotationIntensity={0} floatIntensity={0.5}>
        <Cloud position={[-9, 7, -9]} scale={1.5} />
      </Float>
      <Float speed={1.3} rotationIntensity={0} floatIntensity={0.6}>
        <Cloud position={[8, 8, -11]} scale={1.8} />
      </Float>
      <Pit />
      <Funnel position={[-6.5, 1.0, -0.5]} scale={0.7} />
      <Robot position={[3.6, 0.6, 1.2]} scale={0.8} />
      <Magnifier position={[-1.5, 3.0, 0.5]} scale={0.7} />
      <Blocks position={[7.4, 1.1, -0.6]} size={0.5} gap={0.1} />
    </InViewCanvas>
  );
}
