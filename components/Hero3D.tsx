"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

function Blob() {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.15;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.35, 48]} />
      <MeshDistortMaterial
        color="#0e7490"
        emissive="#164e63"
        roughness={0.15}
        metalness={0.85}
        distort={0.42}
        speed={2}
      />
    </mesh>
  );
}

function Rings() {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = state.clock.elapsedTime * 0.25;
    group.current.rotation.x =
      Math.PI / 2.6 + Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
  });

  return (
    <group ref={group} rotation={[Math.PI / 2.6, 0, 0]}>
      <mesh>
        <torusGeometry args={[2.1, 0.015, 16, 128]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.6}
        />
      </mesh>
      <mesh rotation={[0.5, 0, 0]}>
        <torusGeometry args={[2.5, 0.008, 16, 128]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#34d399"
          emissiveIntensity={1.2}
        />
      </mesh>
      {/* orbiting satellite */}
      <mesh position={[2.1, 0, 0]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial
          color="#a5f3fc"
          emissive="#22d3ee"
          emissiveIntensity={2.5}
        />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#22d3ee" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#34d399" />
      <pointLight position={[0, 4, -4]} intensity={25} color="#a78bfa" />

      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.1}>
        <Blob />
        <Rings />
      </Float>

      <Sparkles
        count={90}
        scale={[7, 7, 5]}
        size={2.2}
        speed={0.35}
        color="#67e8f9"
        opacity={0.7}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
        maxPolarAngle={Math.PI / 1.6}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      aria-label="Interactive 3D animation"
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
