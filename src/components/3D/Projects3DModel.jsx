import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

// 3D Floating Glass Screen Portal Ring in Three.js
function GlassPortalShowcase() {
  const mainGroupRef = useRef();
  const portalRingRef = useRef();
  const screen1Ref = useRef();
  const screen2Ref = useRef();
  const screen3Ref = useRef();
  const mouse = useRef({ x: 0, y: 0 });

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

    if (portalRingRef.current) {
      portalRingRef.current.rotation.z = t * 0.4;
      portalRingRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (screen1Ref.current) screen1Ref.current.position.y = Math.sin(t * 1.5) * 0.1;
    if (screen2Ref.current) screen2Ref.current.position.y = Math.sin(t * 1.5 + 1) * 0.1;
    if (screen3Ref.current) screen3Ref.current.position.y = Math.sin(t * 1.5 + 2) * 0.1;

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
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1.3}>
        
        {/* Central Emerald Cyber Portal Ring */}
        <mesh ref={portalRingRef}>
          <torusGeometry args={[1.6, 0.04, 16, 100]} />
          <meshStandardMaterial
            color="#34d399"
            roughness={0.1}
            metalness={1.0}
            emissive="#059669"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Inner Octahedron Core Node */}
        <mesh>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.05}
            metalness={1.0}
            emissive="#38bdf8"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* 3D Glass Display Screen 1 (Left) */}
        <group ref={screen1Ref} position={[-1.4, 0, 0.3]} rotation={[0, 0.35, 0]}>
          <mesh>
            <boxGeometry args={[0.9, 0.6, 0.05]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.1}
              metalness={0.9}
              transparent
              opacity={0.85}
              wireframe={true}
              emissive="#38bdf8"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>

        {/* 3D Glass Display Screen 2 (Center Front) */}
        <group ref={screen2Ref} position={[0, 0.2, 0.7]}>
          <mesh>
            <boxGeometry args={[1.1, 0.75, 0.05]} />
            <meshStandardMaterial
              color="#0284c7"
              roughness={0.1}
              metalness={0.95}
              transparent
              opacity={0.9}
              wireframe={true}
              emissive="#34d399"
              emissiveIntensity={0.7}
            />
          </mesh>
        </group>

        {/* 3D Glass Display Screen 3 (Right) */}
        <group ref={screen3Ref} position={[1.4, 0, 0.3]} rotation={[0, -0.35, 0]}>
          <mesh>
            <boxGeometry args={[0.9, 0.6, 0.05]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.1}
              metalness={0.9}
              transparent
              opacity={0.85}
              wireframe={true}
              emissive="#c084fc"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>

      </Float>
    </group>
  );
}

export default function Projects3DModel() {
  const [hasError, setHasError] = useState(false);

  if (hasError) return <CanvasFallback label="3D Glass Portal Showcase" />;

  return (
    <div className="relative w-full h-[320px] sm:h-[380px] flex items-center justify-center">
      <div className="absolute w-[260px] h-[260px] rounded-full bg-emerald-500/15 blur-[90px] pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#34d399" />
        <GlassPortalShowcase />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
