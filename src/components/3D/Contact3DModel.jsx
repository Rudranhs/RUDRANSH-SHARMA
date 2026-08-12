import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

// 3D Satellite Dish & Transmission Radar in Three.js
function SatelliteRadarMesh() {
  const mainGroupRef = useRef();
  const dishRef = useRef();
  const wave1Ref = useRef();
  const wave2Ref = useRef();
  const wave3Ref = useRef();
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

    if (dishRef.current) {
      dishRef.current.rotation.y = Math.sin(t * 0.5) * 0.4;
      dishRef.current.rotation.x = Math.cos(t * 0.3) * 0.15;
    }
    if (wave1Ref.current) wave1Ref.current.rotation.z = t * 0.5;
    if (wave2Ref.current) wave2Ref.current.rotation.z = -t * 0.4;
    if (wave3Ref.current) wave3Ref.current.rotation.z = t * 0.3;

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
        
        {/* 3D Satellite Dish Bowl Mesh */}
        <group ref={dishRef}>
          <mesh position={[0, -0.2, 0]} rotation={[0.4, 0, 0]}>
            <sphereGeometry args={[1.2, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
            <meshStandardMaterial
              color="#0284c7"
              roughness={0.1}
              metalness={0.9}
              side={THREE.DoubleSide}
              wireframe={true}
              emissive="#38bdf8"
              emissiveIntensity={0.6}
            />
          </mesh>

          {/* Dish Receiver Feed Horn */}
          <mesh position={[0, 0.4, 0.4]} rotation={[0.4, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.8, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.05}
              metalness={1.0}
              emissive="#38bdf8"
              emissiveIntensity={0.9}
            />
          </mesh>

          {/* Transmission Beam Node Tip */}
          <mesh position={[0, 0.7, 0.7]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.1}
              metalness={1.0}
              emissive="#38bdf8"
              emissiveIntensity={1.0}
            />
          </mesh>
        </group>

        {/* Pulsing Transmission Wave Rings */}
        <mesh ref={wave1Ref} position={[0, 0.7, 0.7]}>
          <torusGeometry args={[0.6, 0.015, 16, 60]} />
          <meshStandardMaterial
            color="#38bdf8"
            roughness={0.1}
            emissive="#0284c7"
            emissiveIntensity={0.8}
          />
        </mesh>

        <mesh ref={wave2Ref} position={[0, 1.0, 1.0]}>
          <torusGeometry args={[1.1, 0.015, 16, 60]} />
          <meshStandardMaterial
            color="#a855f7"
            roughness={0.1}
            emissive="#9333ea"
            emissiveIntensity={0.7}
          />
        </mesh>

        <mesh ref={wave3Ref} position={[0, 1.4, 1.4]}>
          <torusGeometry args={[1.6, 0.015, 16, 60]} />
          <meshStandardMaterial
            color="#34d399"
            roughness={0.1}
            emissive="#059669"
            emissiveIntensity={0.6}
          />
        </mesh>

      </Float>
    </group>
  );
}

export default function Contact3DModel() {
  const [hasError, setHasError] = useState(false);

  if (hasError) return <CanvasFallback label="3D Satellite Transmission Radar" />;

  return (
    <div className="relative w-full h-[280px] sm:h-[350px] flex items-center justify-center">
      <div className="absolute w-[240px] h-[240px] rounded-full bg-blue-500/15 blur-[80px] pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#38bdf8" />
        <SatelliteRadarMesh />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
