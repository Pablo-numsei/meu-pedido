import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Perfil arredondado da aliança. Ajuste raios e largura aqui.
function createBandGeometry() {
  const profile = [
    [0.615, -0.105], [0.735, -0.105], [0.765, -0.082],
    [0.78, -0.045], [0.78, 0.045], [0.765, 0.082],
    [0.735, 0.105], [0.615, 0.105], [0.595, 0.075],
    [0.595, -0.075], [0.615, -0.105],
  ].map(([radius, height]) => new THREE.Vector2(radius, height));

  return new THREE.LatheGeometry(profile, 128);
}

function WeddingRings({ stage, reducedMotion }) {
  const groupRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(createBandGeometry, []);
  const gold = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#e5c158',
    metalness: 0.72,
    roughness: 0.19,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    emissive: '#8a5b13',
    emissiveIntensity: 0.12,
  }), []);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;

    const group = groupRef.current;
    const stageRotation = stage >= 3 ? 0.12 : stage * 0.045;
    const stageScale = stage === 4 ? 1.12 : stage === 3 ? 1.08 : 1 + stage * 0.025;
    group.rotation.y += delta * 0.13;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0.62 + pointer.current.y * 0.09, 0.035);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, -0.14 + pointer.current.x * 0.08 + stageRotation, 0.035);
    group.scale.lerp(new THREE.Vector3(stageScale, stageScale, stageScale), 0.035);
  });

  const handlePointerMove = (event) => {
    pointer.current = { x: event.pointer.x, y: event.pointer.y };
  };
  const resetPointer = () => { pointer.current = { x: 0, y: 0 }; };

  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      fallback={<div className="ring-fallback" aria-hidden="true"><span /><span /></div>}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <ambientLight intensity={1.25} />
      <directionalLight position={[3, 4, 5]} intensity={4.5} color="#fff4ce" />
      <directionalLight position={[-4, 1, -3]} intensity={2.8} color="#d69b36" />
      <pointLight position={[-2, -2, 3]} intensity={2.4} color="#ffd978" />
      <spotLight position={[0, 5, 2]} intensity={2.2} angle={0.55} penumbra={1} color="#fff0bf" />
      <Float speed={reducedMotion ? 0 : 0.55} rotationIntensity={reducedMotion ? 0 : 0.035} floatIntensity={reducedMotion ? 0 : 0.08}>
        <group ref={groupRef} rotation={[0.62, -0.2, -0.14]}>
          {/* Posições e rotações individuais das duas alianças. */}
          <mesh geometry={geometry} material={gold} position={[-0.34, -0.2, 0]} rotation={[Math.PI / 2, 0, -0.48]} />
          <mesh geometry={geometry} material={gold} position={[0.3, 0.22, 0.2]} rotation={[Math.PI / 2, 0.12, 0.62]} />
        </group>
      </Float>
      <Sparkles
        count={stage === 4 ? 62 : 26}
        scale={4.2}
        size={stage === 4 ? 2.6 : 1.7}
        speed={reducedMotion ? 0 : 0.18}
        color="#e9c66e"
        opacity={stage === 4 ? 0.8 : 0.42}
      />
    </Canvas>
  );
}

export default function RingSceneView({ stage, reducedMotion }) {
  if (reducedMotion) {
    return <div className="ring-fallback ring-fallback--static" aria-hidden="true"><span /><span /></div>;
  }
  return <WeddingRings stage={stage} reducedMotion={reducedMotion} />;
}
