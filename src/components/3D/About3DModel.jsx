import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

// High-End 3D Cybernetic Neural Sphere in Three.js
function CyberneticNeuralSphere() {
  const mainGroupRef = useRef();
  const outerSphereRef = useRef();
  const innerOctaRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const particlesRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  // 120 Orbiting Neural Particle Nodes
  const particles = useMemo(() => {
    const coords = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      const radius = 1.3 + Math.random() * 0.7;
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

    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y = t * 0.35;
      outerSphereRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (innerOctaRef.current) {
      innerOctaRef.current.rotation.y = -t * 0.6;
      innerOctaRef.current.rotation.z = t * 0.3;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.4;
      ring1Ref.current.rotation.y = t * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.5;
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
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.2}>
        
        {/* Outer Glowing Wireframe Sphere Shell */}
        <mesh ref={outerSphereRef}>
          <icosahedronGeometry args={[1.2, 2]} />
          <meshStandardMaterial
            color="#0ea5e9"
            roughness={0.1}
            metalness={0.9}
            wireframe={true}
            emissive="#38bdf8"
            emissiveIntensity={0.7}
          />
        </mesh>

        {/* Inner Solid Crystal Dodecahedron */}
        <mesh ref={innerOctaRef}>
          <dodecahedronGeometry args={[0.65, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.05}
            metalness={1.0}
            emissive="#a855f7"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* Orbital Cyan Metallic Ring 1 */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.6, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#38bdf8"
            roughness={0.1}
            metalness={1.0}
            emissive="#0284c7"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Orbital Purple Metallic Ring 2 */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.9, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#c084fc"
            roughness={0.1}
            metalness={1.0}
            emissive="#9333ea"
            emissiveIntensity={0.7}
          />
        </mesh>

        {/* Floating Neural Particle Field */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={120}
              array={particles}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.045}
            color="#38bdf8"
            transparent={true}
            opacity={0.9}
            blending={THREE.AdditiveBlending}
          />
        </points>

      </Float>
    </group>
  );
}

export default function About3DModel() {
  const [hasError, setHasError] = useState(false);

  if (hasError) return <CanvasFallback label="3D Cybernetic Neural Sphere" />;

  return (
    <div className="relative w-full h-[240px] sm:h-[280px] flex items-center justify-center">
      <div className="absolute w-[220px] h-[220px] rounded-full bg-cyan-500/15 blur-[80px] pointer-events-none" />
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#38bdf8" />
        <CyberneticNeuralSphere />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
