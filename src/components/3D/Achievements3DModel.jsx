import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

// 3D Floating Honor Crown & Spotlight Cluster in Three.js
function HonorCrownCluster() {
  const mainGroupRef = useRef();
  const crownRef = useRef();
  const gemRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const particlesRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  // 5 Spikes of the Crown
  const spikes = useMemo(() => [
    { pos: [0, 0.7, 0], scale: [0.22, 0.9, 0.22] },
    { pos: [-0.65, 0.45, 0], scale: [0.18, 0.75, 0.18] },
    { pos: [0.65, 0.45, 0], scale: [0.18, 0.75, 0.18] },
    { pos: [-1.1, 0.2, 0], scale: [0.15, 0.6, 0.15] },
    { pos: [1.1, 0.2, 0], scale: [0.15, 0.6, 0.15] }
  ], []);

  // 70 Floating Gold Particles
  const particles = useMemo(() => {
    const coords = new Float32Array(70 * 3);
    for (let i = 0; i < 70; i++) {
      const radius = 1.3 + Math.random() * 0.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      coords[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      coords[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      coords[i * 3 + 2] = radius * Math.cos(phi);
    }
    return coords;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (crownRef.current) {
      crownRef.current.rotation.y = t * 0.4;
    }
    if (gemRef.current) {
      gemRef.current.rotation.y = -t * 0.6;
      gemRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.4;
      ring1Ref.current.rotation.y = t * 0.25;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.35;
      ring2Ref.current.rotation.z = t * 0.3;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.15;
    }
    if (mainGroupRef.current) {
      mainGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        mainGroupRef.current.rotation.y,
        mouse.current.x * 0.45,
        0.05
      );
      mainGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        mainGroupRef.current.rotation.x,
        mouse.current.y * 0.45,
        0.05
      );
    }
  });

  return (
    <group ref={mainGroupRef}>
      <Float speed={2.5} rotationIntensity={0.7} floatIntensity={1.3}>
        
        {/* Crown 5 Spikes Cluster */}
        <group ref={crownRef}>
          {spikes.map((s, idx) => (
            <mesh key={idx} position={s.pos} scale={s.scale}>
              <coneGeometry args={[1, 1, 4]} />
              <meshStandardMaterial
                color="#fbbf24"
                roughness={0.05}
                metalness={1.0}
                emissive="#d97706"
                emissiveIntensity={0.8}
              />
            </mesh>
          ))}

          {/* Crown Base Ring */}
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[1.2, 1.25, 0.18, 32]} />
            <meshStandardMaterial
              color="#0a0a0c"
              roughness={0.1}
              metalness={0.9}
              emissive="#fbbf24"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>

        {/* Central Shimmering Diamond Core Gem */}
        <mesh ref={gemRef} position={[0, 0.15, 0]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.05}
            metalness={1.0}
            emissive="#f59e0b"
            emissiveIntensity={0.95}
          />
        </mesh>

        {/* Golden Spotlight Ring 1 */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.8, 0.025, 16, 100]} />
          <meshStandardMaterial
            color="#fbbf24"
            roughness={0.1}
            metalness={1.0}
            emissive="#b45309"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Golden Spotlight Ring 2 */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[2.1, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#fef08a"
            roughness={0.1}
            metalness={1.0}
            emissive="#78350f"
            emissiveIntensity={0.7}
          />
        </mesh>

        {/* Orbiting Gold Sparkle Field */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={70}
              array={particles}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.045}
            color="#fbbf24"
            transparent={true}
            opacity={0.9}
            blending={THREE.AdditiveBlending}
          />
        </points>

      </Float>
    </group>
  );
}

export default function Achievements3DModel() {
  const [hasError, setHasError] = useState(false);

  if (hasError) return <CanvasFallback label="3D Honor Crown Cluster" />;

  return (
    <div className="relative w-full h-[280px] sm:h-[350px] flex items-center justify-center">
      <div className="absolute w-[260px] h-[260px] rounded-full bg-amber-500/15 blur-[90px] pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#fbbf24" />
        <HonorCrownCluster />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
