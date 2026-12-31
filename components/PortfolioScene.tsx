"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

function SolarWing({ side }: { side: -1 | 1 }) {
  return (
    <group position={[side * 1.65, 0, 0]}>
      <mesh position={[side * 0.88, 0, 0]}>
        <boxGeometry args={[1.72, 0.045, 1.12]} />
        <meshStandardMaterial color="#193c4a" metalness={0.75} roughness={0.3} />
      </mesh>
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[side * (0.22 + i * 0.34), 0.03, 0]}>
          <boxGeometry args={[0.012, 0.012, 1.1]} />
          <meshBasicMaterial color="#8ce8e2" />
        </mesh>
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh key={i} position={[side * 0.88, 0.035, -0.43 + i * 0.28]}>
          <boxGeometry args={[1.7, 0.012, 0.012]} />
          <meshBasicMaterial color="#8ce8e2" />
        </mesh>
      ))}
    </group>
  );
}

function Satellite({ progress }: { progress: MotionValue<number> }) {
  const assembly = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const p = progress.get();
    const t = state.clock.elapsedTime;
    if (assembly.current) {
      assembly.current.rotation.y += delta * (0.1 + p * 0.25);
      assembly.current.rotation.x = Math.sin(t * 0.22) * 0.1 + (p - 0.45) * 0.35;
      assembly.current.position.y = Math.sin(t * 0.45) * 0.1;
      assembly.current.scale.setScalar(0.9 + Math.sin(p * Math.PI) * 0.13);
    }
    if (body.current) body.current.rotation.y = Math.sin(t * 0.25) * 0.12;
    if (orbit.current) {
      orbit.current.rotation.z += delta * (0.08 + p * 0.18);
      orbit.current.rotation.x = 0.8 + p * 0.5;
    }
  });
  return (
    <group ref={assembly}>
      <mesh ref={body}>
        <cylinderGeometry args={[0.48, 0.58, 1.25, 8, 1]} />
        <meshStandardMaterial color="#b6c6c5" metalness={0.86} roughness={0.24} />
      </mesh>
      <mesh position={[0, 0.67, 0]}>
        <cylinderGeometry args={[0.3, 0.42, 0.14, 8]} />
        <meshStandardMaterial color="#8ce8e2" metalness={0.72} roughness={0.2} emissive="#164f52" />
      </mesh>
      <mesh position={[0, -0.74, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.42, 0.42, 8]} />
        <meshStandardMaterial color="#ff9478" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.22, 0.34, 0.16, 12, 1, true]} />
        <meshStandardMaterial color="#ff9478" metalness={0.8} roughness={0.22} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.03, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.72, 8]} />
        <meshStandardMaterial color="#d9e8e6" metalness={0.8} />
      </mesh>
      <mesh position={[0, 1.42, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#8ce8e2" emissive="#236f70" emissiveIntensity={0.8} />
      </mesh>
      <SolarWing side={-1} />
      <SolarWing side={1} />
      <group ref={orbit}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.85, 0.014, 8, 160]} />
          <meshBasicMaterial color="#8ce8e2" transparent opacity={0.62} />
        </mesh>
        <mesh position={[2.85, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color="#ff9478" />
        </mesh>
      </group>
      <mesh rotation={[0.4, 0.3, 0.2]} scale={3.2}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#5baeb8" wireframe transparent opacity={0.055} />
      </mesh>
    </group>
  );
}

function SceneContent({ progress }: { progress: MotionValue<number> }) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 5]} intensity={2.1} color="#e9ffff" />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#58d5d4" />
      <pointLight position={[3, 2, -3]} intensity={13} color="#ff9478" />
      <Stars radius={60} depth={35} count={650} factor={2} saturation={0.25} fade speed={0.22} />
      <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.12}>
        <Satellite progress={progress} />
      </Float>
    </>
  );
}

export default function PortfolioScene({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="scene-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0, 8.5], fov: 38 }} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}><SceneContent progress={progress} /></Suspense>
      </Canvas>
    </div>
  );
}