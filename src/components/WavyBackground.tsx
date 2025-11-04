import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function WavyPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  // Create geometry with more segments for smoother waves
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(20, 20, 80, 80);
    return geo;
  }, []);

  // Animate the vertices to create flowing wave motion
  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime();
      const positions = geometry.attributes.position;

      // Create flowing, organic wave patterns inspired by the logo
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);

        // Multiple wave frequencies for complex, organic movement
        const wave1 = Math.sin(x * 0.3 + time * 0.5) * 0.8;
        const wave2 = Math.cos(y * 0.4 + time * 0.3) * 0.6;
        const wave3 = Math.sin((x + y) * 0.2 + time * 0.4) * 0.5;
        const wave4 = Math.cos(x * 0.5 - y * 0.3 + time * 0.2) * 0.4;

        // Combine waves for flowing, ribbon-like movement
        const z = wave1 + wave2 + wave3 + wave4;
        positions.setZ(i, z);
      }

      positions.needsUpdate = true;
      geometry.computeVertexNormals();

      // Subtle rotation for added depth
      meshRef.current.rotation.z = Math.sin(time * 0.1) * 0.05;
    }

    // Subtle opacity pulse
    if (materialRef.current) {
      materialRef.current.opacity = 0.15 + Math.sin(clock.getElapsedTime() * 0.5) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 4, 0, 0]} position={[0, 0, -5]}>
      <meshStandardMaterial
        ref={materialRef}
        color="#00d4ff"
        transparent
        opacity={0.15}
        side={THREE.DoubleSide}
        wireframe={false}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

function SecondaryWave() {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(18, 18, 60, 60);
  }, []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime();
      const positions = geometry.attributes.position;

      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);

        // Different wave pattern for layered effect
        const wave1 = Math.cos(x * 0.4 - time * 0.4) * 0.7;
        const wave2 = Math.sin(y * 0.35 + time * 0.5) * 0.5;
        const wave3 = Math.cos((x - y) * 0.25 + time * 0.35) * 0.4;

        const z = wave1 + wave2 + wave3;
        positions.setZ(i, z);
      }

      positions.needsUpdate = true;
      geometry.computeVertexNormals();

      meshRef.current.rotation.z = Math.cos(time * 0.15) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 3.5, 0, 0]} position={[2, -1, -7]}>
      <meshStandardMaterial
        color="#6e59a5"
        transparent
        opacity={0.12}
        side={THREE.DoubleSide}
        metalness={0.7}
        roughness={0.3}
      />
    </mesh>
  );
}

function TertiaryWave() {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(22, 22, 70, 70);
  }, []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime();
      const positions = geometry.attributes.position;

      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);

        // Warmer, softer wave pattern
        const wave1 = Math.sin(x * 0.25 - time * 0.35) * 0.65;
        const wave2 = Math.cos(y * 0.3 + time * 0.45) * 0.55;
        const wave3 = Math.sin((x + y) * 0.18 - time * 0.3) * 0.45;

        const z = wave1 + wave2 + wave3;
        positions.setZ(i, z);
      }

      positions.needsUpdate = true;
      geometry.computeVertexNormals();

      meshRef.current.rotation.z = Math.sin(time * 0.12) * 0.04;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 3.8, 0, 0]} position={[-3, 1, -9]}>
      <meshStandardMaterial
        color="#ffb5a0"
        transparent
        opacity={0.08}
        side={THREE.DoubleSide}
        metalness={0.6}
        roughness={0.4}
      />
    </mesh>
  );
}

export function WavyBackground() {
  return (
    <div className="absolute inset-0 opacity-60">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#00d4ff" />
        <pointLight position={[8, -8, 5]} intensity={0.6} color="#ffb5a0" />
        <spotLight position={[0, 15, 10]} angle={0.3} intensity={1} color="#6e59a5" />
        
        <WavyPlane />
        <SecondaryWave />
        <TertiaryWave />
      </Canvas>
    </div>
  );
}
