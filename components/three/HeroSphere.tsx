"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";

function GlowingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Slow auto-rotation
    meshRef.current.rotation.y = t * 0.25;
    meshRef.current.rotation.x = t * 0.1;
    // Subtle mouse tracking
    meshRef.current.rotation.x += mouse.y * 0.05;
    meshRef.current.rotation.y += mouse.x * 0.05;
    // Floating
    meshRef.current.position.y = Math.sin(t * 0.6) * 0.15;
  });

  return (
    <group>
      {/* Outer glow sphere */}
      <Sphere args={[1.6, 32, 32]}>
        <meshStandardMaterial
          color="#38BDF8"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Main distorted sphere */}
      <Sphere ref={meshRef} args={[1.25, 128, 128]}>
        <MeshDistortMaterial
          color="#0EA5E9"
          distort={0.45}
          speed={1.8}
          roughness={0.15}
          metalness={0.6}
          envMapIntensity={1}
        />
      </Sphere>

      {/* Inner wireframe for depth */}
      <Sphere args={[1.26, 32, 32]}>
        <meshBasicMaterial
          color="#38BDF8"
          wireframe
          transparent
          opacity={0.06}
        />
      </Sphere>

      {/* Lights */}
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={4} color="#38BDF8" />
      <pointLight position={[-3, -2, -3]} intensity={2} color="#8B5CF6" />
      <pointLight position={[0, 5, 0]} intensity={1.5} color="#ffffff" />
    </group>
  );
}

export default function HeroSphere() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <Stars radius={80} depth={50} count={800} factor={3} fade speed={1} />
        <GlowingSphere />
      </Suspense>
    </Canvas>
  );
}
