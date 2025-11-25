import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore';

const Particles = () => {
  const count = 3000;
  const mesh = useRef<THREE.Points>(null!);
  const view = useAppStore((state) => state.view);

  // Create two sets of positions: one for ocean (random), one for globe (sphere)
  const { oceanPositions, globePositions } = useMemo(() => {
    const ocean = new Float32Array(count * 3);
    const globe = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Ocean positions (random spread)
      // eslint-disable-next-line react-hooks/purity
      ocean[i * 3] = (Math.random() - 0.5) * 25; // x
      // eslint-disable-next-line react-hooks/purity
      ocean[i * 3 + 1] = (Math.random() - 0.5) * 25; // y
      // eslint-disable-next-line react-hooks/purity
      ocean[i * 3 + 2] = (Math.random() - 0.5) * 25; // z

      // Globe positions (spherical)
      // eslint-disable-next-line react-hooks/purity
      const phi = Math.acos(-1 + (2 * i) / count);
      // eslint-disable-next-line react-hooks/purity
      const theta = Math.sqrt(count * Math.PI) * phi;

      const r = 2.5; // Radius of the globe

      globe[i * 3] = r * Math.cos(theta) * Math.sin(phi);     // x
      globe[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi); // y
      globe[i * 3 + 2] = r * Math.cos(phi);                   // z
    }

    return { oceanPositions: ocean, globePositions: globe };
  }, [count]);

  // Buffer attribute reference for animation
  const currentPositions = useRef(new Float32Array(oceanPositions)); // Start with ocean or handle initial state

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Rotate the entire system
    if (mesh.current) {
      mesh.current.rotation.y = time * 0.05;
      mesh.current.rotation.x = time * 0.02;
    }

    // Lerp particle positions
    const positions = mesh.current.geometry.attributes.position.array as Float32Array;
    const targetPositions = view === 'landing' ? globePositions : oceanPositions;

    // Interpolation speed
    const lerpFactor = 0.03;

    for (let i = 0; i < count * 3; i++) {
      positions[i] += (targetPositions[i] - positions[i]) * lerpFactor;
    }

    mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={currentPositions.current} // Initialize
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#a5f3fc"
        sizeAttenuation
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const OceanBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-sonder-bg-end">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        {/* Darker fog for depth */}
        <fog attach="fog" args={['#050814', 2, 15]} />

        <ambientLight intensity={0.1} />

        {/* Subtle blue point light to simulate moonlight/bioluminescence from above */}
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#1e3a8a" />

        <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={0.5} />
        <Particles />

        {/* More organic sparkles */}
        <Sparkles count={300} scale={15} size={3} speed={0.3} opacity={0.3} color="#bae6fd" />
      </Canvas>
    </div>
  );
};

export default OceanBackground;
