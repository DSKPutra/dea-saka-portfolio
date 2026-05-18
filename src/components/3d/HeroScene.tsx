"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sphere,
  MeshDistortMaterial,
  Stars,
  Line,
} from "@react-three/drei";
import * as THREE from "three";

function NeuralNode({
  position,
  size = 0.06,
  color = "#2563eb",
}: {
  position: [number, number, number];
  size?: number;
  color?: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.15;
  });
  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

function NeuralNetwork() {
  const nodes = useMemo<[number, number, number][]>(
    () => [
      [-2.5, 1, -2], [-1.2, 2.2, -1.5], [0.5, 1.8, -2.5],
      [2.2, 1, -1.8], [1.8, -0.8, -2.2], [-0.5, -1.5, -1.8],
      [-2, -0.5, -2.5], [0, 0.5, -3], [1, 2.5, -2],
      [-1.5, 1.5, -3], [2.5, 0.5, -2.5],
    ],
    []
  );

  const connections = useMemo(() => {
    const pairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = new THREE.Vector3(...nodes[i]);
        const b = new THREE.Vector3(...nodes[j]);
        if (a.distanceTo(b) < 2.2) pairs.push([a, b]);
      }
    }
    return pairs;
  }, [nodes]);

  return (
    <group>
      {connections.map(([a, b], i) => (
        <Line
          key={i}
          points={[a, b]}
          color="#2563eb"
          lineWidth={0.4}
          transparent
          opacity={0.25}
        />
      ))}
      {nodes.map((pos, i) => (
        <NeuralNode
          key={i}
          position={pos}
          color={i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#2563eb" : "#34d399"}
          size={0.05 + (i % 3) * 0.015}
        />
      ))}
    </group>
  );
}

function FloatingOrb({
  position,
  scale = 1,
  color,
  distort,
}: {
  position: [number, number, number];
  scale?: number;
  color: string;
  distort: number;
}) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <Sphere args={[0.4 * scale, 48, 48]} position={position}>
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          distort={distort}
          speed={2.5}
          transparent
          opacity={0.35}
          roughness={0.1}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

function ParticleField() {
  const count = 600;
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = Math.sin(i * 12.9898) * 43758.5453;
      const y = Math.sin(i * 78.233) * 24634.6345;
      const z = Math.sin(i * 39.425) * 13571.3579;
      arr[i * 3] = ((x - Math.floor(x)) - 0.5) * 20;
      arr[i * 3 + 1] = ((y - Math.floor(y)) - 0.5) * 20;
      arr[i * 3 + 2] = ((z - Math.floor(z)) - 0.5) * 10 - 5;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.015;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute args={[positions, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial
        color="#2563eb"
        size={0.025}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function GeometricRing({ radius = 3, color = "#2563eb" }: { radius?: number; color?: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.2;
    ref.current.rotation.y = state.clock.elapsedTime * 0.1;
  });
  return (
    <mesh ref={ref} position={[0, 0, -4]}>
      <torusGeometry args={[radius, 0.015, 8, 80]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

function CameraRig() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      (state.pointer.x * 0.5),
      0.05
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      (state.pointer.y * 0.3),
      0.05
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ position: "absolute", inset: 0 }}
    >
      <CameraRig />
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#2563eb" />
      <pointLight position={[-5, -3, -2]} intensity={1} color="#10b981" />
      <pointLight position={[0, 3, 2]} intensity={0.8} color="#60a5fa" />

      <Suspense fallback={null}>
        <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />
        <NeuralNetwork />
        <ParticleField />

        <FloatingOrb position={[-3, 1.5, -2]} scale={1.2} color="#2563eb" distort={0.5} />
        <FloatingOrb position={[3.5, -1, -2.5]} scale={0.8} color="#10b981" distort={0.4} />
        <FloatingOrb position={[0, 2.5, -3]} scale={0.6} color="#34d399" distort={0.6} />
        <FloatingOrb position={[-2, -2, -3]} scale={0.9} color="#1d4ed8" distort={0.45} />

        <GeometricRing radius={4} color="#2563eb" />
        <GeometricRing radius={3} color="#10b981" />
        <GeometricRing radius={5} color="#1d4ed8" />
      </Suspense>
    </Canvas>
  );
}
