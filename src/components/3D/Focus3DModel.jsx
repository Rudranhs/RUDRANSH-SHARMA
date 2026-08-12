import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

// 3D Quantum Gyroscope Compass in Three.js
function QuantumGyroscopeCompass() {
  const mainGroupRef = useRef();
  const ringXRef = useRef();
  const ringYRef = useRef();
  const ringZRef = useRef();
  const coreNucleusRef = useRef();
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

    if (ringXRef.current) ringXRef.current.rotation.x = t * 0.6;
    if (ringYRef.current) ringYRef.current.rotation.y = t * 0.8;
    if (ringZRef.current) ringZRef.current.rotation.z = -t * 0.5;
    if (coreNucleusRef.current) {
      coreNucleusRef.current.rotation.y = t * 1.2;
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
        
        {/* Central Glowing Purple AI Nucleus */}
        <mesh ref={coreNucleusRef}>
          <dodecahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.05}
            metalness={1.0}
            emissive="#a855f7"
            emissiveIntensity={0.95}
          />
        </mesh>

        {/* Gyroscope Ring X (Outer - Purple Metallic) */}
        <mesh ref={ringXRef}>
          <torusGeometry args={[1.7, 0.03, 16, 100]} />
          <meshStandardMaterial
            color="#a855f7"
            roughness={0.1}
            metalness={1.0}
            emissive="#7e22ce"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Gyroscope Ring Y (Middle - Cyan Metallic) */}
        <mesh ref={ringYRef}>
          <torusGeometry args={[1.4, 0.025, 16, 100]} />
          <meshStandardMaterial
            color="#38bdf8"
            roughness={0.1}
            metalness={1.0}
            emissive="#0284c7"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Gyroscope Ring Z (Inner - Emerald Metallic) */}
        <mesh ref={ringZRef}>
          <torusGeometry args={[1.1, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#34d399"
            roughness={0.1}
            metalness={1.0}
            emissive="#059669"
            emissiveIntensity={0.7}
          />
        </mesh>

      </Float>
    </group>
  );
}

export default function Focus3DModel() {
  const [hasError, setHasError] = useState(false);

  if (hasError) return <CanvasFallback label="3D Quantum Gyroscope Compass" />;

  return (
    <div className="relative w-full h-[240px] sm:h-[300px] flex items-center justify-center">
      <div className="absolute w-[200px] h-[200px] rounded-full bg-purple-500/15 blur-[70px] pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#a855f7" />
        <QuantumGyroscopeCompass />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
