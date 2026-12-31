"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

function Gyroscope({ progress }: { progress: MotionValue<number> }) {
  const root = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const accent = new THREE.Color("#8ce8e2");
  const blue = new THREE.Color("#8bb9ff");
  const coral = new THREE.Color("#ff9478");

  useFrame((state, delta) => {
    const p = progress.get();
    const t = state.clock.elapsedTime;
    if (root.current) {
      root.current.rotation.y += delta * (0.12 + p * 0.22);
      root.current.rotation.x = Math.sin(t * 0.18) * 0.12 + (p - 0.5) * 0.28;
      root.current.position.y = Math.sin(t * 0.5) * 0.12;
      root.current.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.12);
    }
    if (core.current) {
      core.current.rotation.x += delta * 0.2;
      core.current.rotation.y -= delta * 0.3;
      const material = core.current.material as THREE.MeshStandardMaterial;
      material.color.copy(accent).lerp(blue, Math.min(1, p * 1.8)).lerp(coral, Math.max(0, (p - 0.72) * 3));
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.18;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.14;
    if (ringC.current) ringC.current.rotation.y += delta * 0.1;
  });

  return (
    <group ref={root}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshStandardMaterial color="#8ce8e2" metalness={0.78} roughness={0.2} flatShading />
      </mesh>
      <mesh ref={ringA} rotation={[0.8, 0.2, 0.2]}>
        <torusGeometry args={[1.45, 0.025, 12, 120]} />
        <meshStandardMaterial color="#e4f3f2" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh ref={ringB} rotation={[1.3, 0.7, 0.1]}>
        <torusGeometry args={[1.78, 0.012, 8, 140]} />
        <meshStandardMaterial color="#7bc9d4" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh ref={ringC} rotation={[0.2, 1.2, 0.8]}>
        <torusGeometry args={[2.05, 0.009, 8, 140]} />
        <meshStandardMaterial color="#f2a28d" metalness={0.8} roughness={0.3} />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 2.2, Math.sin(angle) * 2.2, Math.sin(angle * 2) * 0.25]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color={i % 2 ? "#8ce8e2" : "#ffad92"} emissive={i % 2 ? "#1c777b" : "#743c35"} emissiveIntensity={0.5} />
          </mesh>
        );
      })}
      <mesh position={[0, 0, -0.15]} scale={2.45}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#5baeb8" wireframe transparent opacity={0.075} />
      </mesh>
    </group>
  );
}

function SceneContent({ progress }: { progress: MotionValue<number> }) {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#e9ffff" />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#58d5d4" />
      <pointLight position={[3, 2, -3]} intensity={12} color="#ff9478" />
      <Stars radius={60} depth={35} count={850} factor={2.2} saturation={0.25} fade speed={0.35} />
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.16}>
        <Gyroscope progress={progress} />
      </Float>
    </>
  );
}

export default function PortfolioScene({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="scene-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 7.1], fov: 38 }} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <SceneContent progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  );
}