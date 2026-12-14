import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Seção arredondada com bordas chanfradas para refletir a luz como uma aliança polida.
function createBandGeometry() {
  const profile = [
    [0.635, -0.105],
    [0.625, -0.088],
    [0.625, 0.088],
    [0.635, 0.105],
    [0.655, 0.115],
    [0.755, 0.115],
    [0.778, 0.102],
    [0.792, 0.078],
    [0.792, -0.078],
    [0.778, -0.102],
    [0.755, -0.115],
    [0.655, -0.115],
    [0.635, -0.105],
  ].map(([radius, height]) => new THREE.Vector2(radius, height));

  const geometry = new THREE.LatheGeometry(profile, 192);
  geometry.computeVertexNormals();
  return geometry;
}

function StudioReflections() {
  return (
    <Environment resolution={256}>
      <Lightformer
        form="rect"
        intensity={3.2}
        position={[0, 4, 2]}
        scale={[7, 3, 1]}
        color="#fff1c9"
      />
      <Lightformer
        form="rect"
        intensity={2.4}
        position={[-4, 1, 1]}
        rotation={[0, 0.5, 0]}
        scale={[2, 5, 1]}
        color="#ffffff"
      />
      <Lightformer
        form="rect"
        intensity={3.8}
        position={[4, 1, -2]}
        rotation={[0, -0.65, 0]}
        scale={[2, 5, 1]}
        color="#f5cf78"
      />
      <Lightformer
        form="ring"
        intensity={1.8}
        position={[0, -2, -3]}
        scale={[4, 4, 1]}
        color="#b77a27"
      />
    </Environment>
  );
}

function WeddingRings({ stage, reducedMotion }) {
  const groupRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(createBandGeometry, []);
  const targetScale = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const gold = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#d6a943',
    metalness: 1,
    roughness: 0.16,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.7,
  }), []);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;

    const group = groupRef.current;
    const stageScale = stage === 4 ? 1.1 : stage === 3 ? 1.06 : 1 + stage * 0.018;
    group.rotation.y += delta * 0.075;
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      0.28 + pointer.current.y * 0.07,
      0.035,
    );
    group.rotation.z = THREE.MathUtils.lerp(
      group.rotation.z,
      -0.08 + pointer.current.x * 0.06,
      0.035,
    );
    group.scale.lerp(targetScale.setScalar(stageScale), 0.035);
  });

  const handlePointerMove = (event) => {
    pointer.current = { x: event.pointer.x, y: event.pointer.y };
  };
  const resetPointer = () => {
    pointer.current = { x: 0, y: 0 };
  };

  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 38 }}
      dpr={[1, 1.35]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      fallback={<div className="ring-fallback" aria-hidden="true"><span /><span /></div>}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <StudioReflections />
      <ambientLight intensity={0.28} />
      <hemisphereLight skyColor="#fff4d6" groundColor="#39210c" intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={2.6} color="#fff1cf" />
      <directionalLight position={[-4, 1, 3]} intensity={1.5} color="#ffffff" />
      <pointLight position={[1, -2, 3]} intensity={1.1} color="#f2c66c" />

      <Float
        speed={reducedMotion ? 0 : 0.42}
        rotationIntensity={reducedMotion ? 0 : 0.018}
        floatIntensity={reducedMotion ? 0 : 0.055}
      >
        <group ref={groupRef} rotation={[0.28, -0.12, -0.08]}>
          <mesh
            geometry={geometry}
            material={gold}
            position={[-0.34, -0.13, 0]}
            rotation={[Math.PI / 2 + 0.12, 0, -0.42]}
          />
          <mesh
            geometry={geometry}
            material={gold}
            position={[0.3, 0.16, 0.16]}
            rotation={[Math.PI / 2 - 0.1, 0.14, 0.48]}
          />
        </group>
      </Float>

      <Sparkles
        count={stage === 4 ? 28 : 12}
        scale={3.6}
        size={stage === 4 ? 1.8 : 1.1}
        speed={reducedMotion ? 0 : 0.12}
        color="#f0d18a"
        opacity={stage === 4 ? 0.48 : 0.2}
      />
    </Canvas>
  );
}

export default function RingSceneView({ stage, reducedMotion }) {
  if (reducedMotion) {
    return (
      <div className="ring-fallback ring-fallback--static" aria-hidden="true">
        <span />
        <span />
      </div>
    );
  }

  return <WeddingRings stage={stage} reducedMotion={reducedMotion} />;
}
