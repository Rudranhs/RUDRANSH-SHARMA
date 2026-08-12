import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

// Golden Credential Badge & Starburst Prism in Three.js
function GoldenCredentialBadge() {
  const mainGroupRef = useRef();
  const starburstRef = useRef();
  const outerShieldRef = useRef();
  const orbitRingRef = useRef();
  const particlesRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  // 60 Floating Star Sparkle Particles
  const particles = useMemo(() => {
    const coords = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      const radius = 1.2 + Math.random() * 0.8;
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

    if (starburstRef.current) {
      starburstRef.current.rotation.z = t * 0.5;
      starburstRef.current.rotation.y = Math.sin(t * 0.4) * 0.3;
    }
    if (outerShieldRef.current) {
      outerShieldRef.current.rotation.y = -t * 0.3;
    }
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.x = t * 0.4;
      orbitRingRef.current.rotation.y = t * 0.25;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.12;
    }
    if (mainGroupRef.current) {
      mainGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        mainGroupRef.current.rotation.y,
        mouse.current.x * 0.4,
        0.05
      );
      mainGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        mainGroupRef.current.rotation.x,
        mouse.current.y * 0.4,
        0.05
      );
    }
  });

  return (
    <group ref={mainGroupRef}>
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.2}>
        
        {/* Outer 8-Point Starburst Metallic Prism Core */}
        <mesh ref={starburstRef}>
          <cylinderGeometry args={[1.1, 1.1, 0.2, 8]} />
          <meshStandardMaterial
            color="#fbbf24"
            roughness={0.05}
            metalness={1.0}
            emissive="#d97706"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Inner Golden Crest Core Emblem */}
        <mesh position={[0, 0, 0.12]}>
          <cylinderGeometry args={[0.6, 0.6, 0.1, 32]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.05}
            metalness={1.0}
            emissive="#38bdf8"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* Outer Wireframe Shield Border */}
        <mesh ref={outerShieldRef}>
          <cylinderGeometry args={[1.5, 1.5, 0.1, 12]} />
          <meshStandardMaterial
            color="#0a0a0c"
            roughness={0.1}
            metalness={0.9}
            wireframe={true}
            emissive="#fbbf24"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Orbit Verification Ring */}
        <mesh ref={orbitRingRef}>
          <torusGeometry args={[1.9, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#38bdf8"
            roughness={0.1}
            metalness={1.0}
            emissive="#0284c7"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Floating Starburst Particle Field */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={60}
              array={particles}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.04}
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

export default function Certificates3DModel() {
  const [hasError, setHasError] = useState(false);

  if (hasError) return <CanvasFallback label="Golden Credential Badge" />;

  return (
    <div className="relative w-full h-[280px] sm:h-[350px] flex items-center justify-center">
      <div className="absolute w-[240px] h-[240px] rounded-full bg-amber-500/15 blur-[80px] pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#fbbf24" />
        <GoldenCredentialBadge />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
