import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

// 3D Graduation Cap & Knowledge Orbit in Three.js
function GraduationCapOrbit() {
  const mainGroupRef = useRef();
  const capPlateRef = useRef();
  const orbitRingRef = useRef();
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

    if (capPlateRef.current) {
      capPlateRef.current.rotation.y = t * 0.45;
      capPlateRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.x = t * 0.3;
      orbitRingRef.current.rotation.z = -t * 0.25;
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
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1.2}>
        
        {/* 3D Mortarboard Graduation Cap Group */}
        <group ref={capPlateRef}>
          {/* Top Square Plate */}
          <mesh position={[0, 0.4, 0]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[2.0, 0.08, 2.0]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.1}
              metalness={0.9}
              emissive="#34d399"
              emissiveIntensity={0.5}
            />
          </mesh>

          {/* Center Button Node */}
          <mesh position={[0, 0.46, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.1}
              metalness={1.0}
              emissive="#38bdf8"
              emissiveIntensity={0.9}
            />
          </mesh>

          {/* Base Cap Body */}
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.7, 0.8, 0.7, 32]} />
            <meshStandardMaterial
              color="#0284c7"
              roughness={0.1}
              metalness={0.95}
              wireframe={true}
              emissive="#34d399"
              emissiveIntensity={0.4}
            />
          </mesh>

          {/* Tassel Strand */}
          <mesh position={[0.7, 0.15, 0.7]}>
            <cylinderGeometry args={[0.03, 0.05, 0.6, 12]} />
            <meshStandardMaterial
              color="#fbbf24"
              roughness={0.1}
              emissive="#fbbf24"
              emissiveIntensity={0.8}
            />
          </mesh>
        </group>

        {/* 2023-2027 Knowledge Timeline Ring */}
        <mesh ref={orbitRingRef}>
          <torusGeometry args={[2.0, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#34d399"
            roughness={0.1}
            metalness={1.0}
            emissive="#059669"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Timeline Node Beads */}
        {[-1.8, 0, 1.8].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.1}
              metalness={1.0}
              emissive="#38bdf8"
              emissiveIntensity={0.9}
            />
          </mesh>
        ))}

      </Float>
    </group>
  );
}

export default function Education3DModel() {
  const [hasError, setHasError] = useState(false);

  if (hasError) return <CanvasFallback label="3D Graduation Cap Orbit" />;

  return (
    <div className="relative w-full h-[260px] sm:h-[320px] flex items-center justify-center">
      <div className="absolute w-[220px] h-[220px] rounded-full bg-emerald-500/15 blur-[70px] pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#34d399" />
        <GraduationCapOrbit />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
