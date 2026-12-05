"use client";

import { useMemo } from "react";
import { InViewCanvas } from "./InViewCanvas";
import { C, ClayMat, Lights, Hill, Robot, Blocks, Magnifier, Lever, Track, Runner, Ball, FakeShadow, makeCurve } from "./primitives";

export function RepsScene() {
  const path = useMemo(
    () =>
      makeCurve([
        [-7.5, 0.15, 1.4],
        [-4.4, 0.15, 0.3],
        [-2, 0.15, 1.7],
        [0.6, 0.15, 0.5],
        [2.9, 0.15, 1.9],
        [5.2, 0.15, 0.4],
        [7.8, 0.15, 1.5],
      ]),
    [],
  );
  return (
    <InViewCanvas shadows camera={{ position: [0, 4.4, 11.5], fov: 30 }} lookAt={[0, 0.6, 0]}>
      <fog attach="fog" args={["#fefdfb", 13, 30]} />
      <Lights shadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[70, 40]} />
        <ClayMat color="#fefdfb" roughness={1} />
      </mesh>
      <Hill position={[-9, 0, -7]} scale={5.5} color="#efece3" />
      <Hill position={[7, 0, -9]} scale={7} color="#ebe8df" />
      <Hill position={[-1, 0, -13]} scale={9} color="#e7e4da" />

      <Track curve={path} color={C.tangerine} radius={0.1} />
      {[C.lime, C.pom, C.slushie, C.lemon, C.dragonfruit].map((c, i) => (
        <Runner key={i} curve={path} color={c} offset={i / 5} speed={0.06} r={0.2} lift={0.28} />
      ))}

      <Robot position={[-4.4, 0, -1.4]} scale={0.8} color={C.tangerine} />
      <Blocks position={[0.5, 0, -1.6]} n={3} size={0.5} gap={0.1} color={C.lime} dark={C.olive} />
      <FakeShadow r={1.1} position={[4.4, 0.01, -1.1]} opacity={0.1} />
      <Magnifier position={[4.4, 1.35, -1.1]} scale={0.75} color={C.blueberry} />
      <Lever position={[7.4, 0, -2]} scale={0.6} color={C.dragonfruit} dark={C.magenta} />
      <Ball color={C.ube} r={0.35} position={[-7.5, 0.35, -0.8]} />
      <Ball color={C.lemon} r={0.25} position={[2.4, 0.25, 3.2]} />
    </InViewCanvas>
  );
}
