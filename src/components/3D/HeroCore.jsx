import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import CanvasFallback from './CanvasFallback';

function CoreMesh({ isMobile }) {
  const outerGroupRef = useRef();
  const coreRef = useRef();
  const innerRef = useRef();
  const particlesRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const count = isMobile ? 80 : 160;
  const [positions, connections] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const coords = [];
    
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.2 + Math.random() * 0.6;
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      coords.push(new THREE.Vector3(x, y, z));
    }

    const linePositions = [];
    const maxDist = isMobile ? 1.2 : 1.4;
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        const dist = coords[i].distanceTo(coords[j]);
        if (dist < maxDist) {
          linePositions.push(coords[i].x, coords[i].y, coords[i].z);
          linePositions.push(coords[j].x, coords[j].y, coords[j].z);
        }
      }
    }

    return [pos, new Float32Array(linePositions)];
  }, [count, isMobile]);

  useFrame((state, delta) => {
    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.y += delta * 0.15;
      outerGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.x,
        mouse.current.y * 0.3,
        0.05
      );
      outerGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.y,
        outerGroupRef.current.rotation.y + mouse.current.x * 0.05,
        0.05
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.3;
      coreRef.current.rotation.z += delta * 0.2;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x += delta * 0.4;
    }
  });

  return (
    <group ref={outerGroupRef}>
      {/* Central Dodecahedron Core */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh ref={coreRef}>
          <dodecahedronGeometry args={[1.3, 0]} />
          <meshStandardMaterial
            color="#0a0a0c"
            roughness={0.2}
            metalness={0.9}
            wireframe={true}
            emissive="#ffffff"
            emissiveIntensity={0.08}
          />
        </mesh>

        {/* Inner Solid Core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.75, 1]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.1}
            metalness={1.0}
            emissive="#60a5fa"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      {/* Floating Particles / Nodes */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.04 : 0.05}
          color="#ffffff"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Interconnecting Lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[connections, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.12}
        />
      </lineSegments>
    </group>
  );
}

export default function HeroCore() {
  const [isMobile, setIsMobile] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (hasError) {
    return <CanvasFallback label="AI Digital Core" />;
  }

  return (
    <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[560px] flex items-center justify-center">
      <div className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute w-[200px] h-[200px] rounded-full bg-purple-500/10 blur-[80px] pointer-events-none" />

      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ antialias: true, alpha: true }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#60a5fa" />
        <directionalLight position={[0, 5, 5]} intensity={1.0} color="#38bdf8" />
        
        <CoreMesh isMobile={isMobile} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}
