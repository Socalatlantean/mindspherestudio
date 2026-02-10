import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function ArchitecturalFabric({ yOffset, zOffset, color, opacity, segments, speed }: {
  yOffset: number; zOffset: number; color: string; opacity: number; segments: number; speed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => new THREE.PlaneGeometry(28, 28, segments, segments), [segments]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() * speed;
    const pos = geometry.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);

      // Slow, coherent, breath-like waves — no jitter
      const z =
        Math.sin(x * 0.18 + t * 0.7) * 1.1 +
        Math.cos(y * 0.22 + t * 0.5) * 0.8 +
        Math.sin((x + y) * 0.12 + t * 0.35) * 0.6;

      pos.setZ(i, z);
    }

    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 3.2, 0, 0]} position={[0, yOffset, zOffset]}>
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        roughness={0.65}
        metalness={0.05}
        clearcoat={0.3}
        clearcoatRoughness={0.4}
        transmission={0.15}
      />
    </mesh>
  );
}

export function WavyBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 14], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        dpr={[1, 1.5]}
      >
        {/* Warm, diffused lighting — no harsh highlights */}
        <ambientLight intensity={1.2} color="#faf6f0" />
        <directionalLight position={[5, 8, 10]} intensity={0.6} color="#fff8ee" />
        <directionalLight position={[-4, -3, 8]} intensity={0.3} color="#e8f0e8" />

        {/* Three layered fabric sheets — pearl, warm ivory, soft sage */}
        <ArchitecturalFabric yOffset={1} zOffset={-6} color="#f5f0e8" opacity={0.35} segments={70} speed={0.12} />
        <ArchitecturalFabric yOffset={-1} zOffset={-8} color="#eae6dc" opacity={0.25} segments={60} speed={0.09} />
        <ArchitecturalFabric yOffset={0} zOffset={-10} color="#e0ebe0" opacity={0.18} segments={55} speed={0.07} />
      </Canvas>
    </div>
  );
}
