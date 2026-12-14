import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';

function createBandGeometry() {
  // Perfil fechado com interior anatômico e quinas externas suavizadas.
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
  ].map(([radius, height]) => new THREE.Vector2(radius, height));

  const geometry = new THREE.LatheGeometry(profile, 192);
  geometry.computeVertexNormals();
  return geometry;
}

function createPolishRoughnessMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;

  const context = canvas.getContext('2d');
  if (!context) return null;

  context.fillStyle = 'rgb(224,224,224)';
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Ruído determinístico: micro-marcas muito discretas na direção do polimento.
  let seed = 18;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 2400; i += 1) {
    const x = random() * canvas.width;
    const y = random() * canvas.height;
    const length = 3 + random() * 30;
    const shade = random() > 0.5 ? 188 : 250;

    context.strokeStyle = `rgba(${shade},${shade},${shade},0.16)`;
    context.lineWidth = 0.25 + random() * 0.55;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + length, y + (random() - 0.5) * 0.8);
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1);
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function StudioEnvironment() {
  return (
    <Environment resolution={128}>
      <Lightformer
        form="rect"
        intensity={4.5}
        position={[-4, 2, 2]}
        rotation={[0, 0.45, 0]}
        scale={[3.5, 5, 1]}
        color="#fff4d8"
      />
      <Lightformer
        form="rect"
        intensity={5}
        position={[3, 3, 1]}
        rotation={[0, -0.5, 0]}
        scale={[3, 4, 1]}
        color="#ffffff"
      />
      <Lightformer
        form="rect"
        intensity={3.2}
        position={[0, -2, 3]}
        scale={[5, 1, 1]}
        color="#d69b42"
      />
      <Lightformer
        form="ring"
        intensity={2.2}
        position={[0, 4, -3]}
        scale={3}
        color="#fff0c2"
      />
    </Environment>
  );
}

function GoldBand({ geometry, roughnessMap, position, rotation }) {
  return (
    <mesh
      geometry={geometry}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <meshPhysicalMaterial
        color="#e5b84b"
        metalness={1}
        roughness={0.14}
        roughnessMap={roughnessMap ?? undefined}
        clearcoat={0.35}
        clearcoatRoughness={0.08}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

function RingsModel({ stage, reducedMotion }) {
  const group = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(createBandGeometry, []);
  const roughnessMap = useMemo(createPolishRoughnessMap, []);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;

    const targetX = 0.23 + pointer.current.y * 0.075;
    const targetZ = -0.06 + pointer.current.x * 0.055;
    const stageScale = stage === 4 ? 1.08 : stage === 3 ? 1.045 : 1;

    group.current.rotation.y += delta * 0.055;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      2.2,
      delta
    );
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      targetZ,
      2.2,
      delta
    );
    const nextScale = THREE.MathUtils.damp(
      group.current.scale.x,
      stageScale,
      2,
      delta
    );
    group.current.scale.setScalar(nextScale);
  });

  return (
    <group
      ref={group}
      rotation={[0.23, -0.12, -0.06]}
      onPointerMove={(event) => {
        pointer.current = { x: event.pointer.x, y: event.pointer.y };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      {/* Aliança inferior: plano horizontal, apoiada na base. */}
      <GoldBand
        geometry={geometry}
        roughnessMap={roughnessMap}
        position={[-0.28, -0.34, 0]}
        rotation={[Math.PI / 2, 0, -0.24]}
      />

      {/* Aliança superior: inclinada e apoiada visualmente na primeira. */}
      <GoldBand
        geometry={geometry}
        roughnessMap={roughnessMap}
        position={[0.31, 0.32, 0.04]}
        rotation={[1.12, 0.18, 0.48]}
      />
    </group>
  );
}

export default function WeddingRingsScene({ stage = 0, reducedMotion = false }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.25]}
      camera={{ position: [0, 0.15, 4.5], fov: 38, near: 0.1, far: 100 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'default',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      fallback={
        <div className="ring-fallback" aria-hidden="true">
          <span />
          <span />
        </div>
      }
    >
      <StudioEnvironment />

      <ambientLight intensity={0.18} />
      <hemisphereLight
        skyColor="#fff1d0"
        groundColor="#17100a"
        intensity={0.55}
      />
      <directionalLight
        position={[-3, 5, 4]}
        intensity={2.3}
        color="#fff1d5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={8}
        shadow-camera-left={-2.5}
        shadow-camera-right={2.5}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-2.5}
      />
      <pointLight
        position={[3, 1.5, -2]}
        intensity={22}
        color="#ffd78a"
        distance={8}
      />

      <RingsModel stage={stage} reducedMotion={reducedMotion} />

      <ContactShadows
        position={[0, -0.49, 0]}
        opacity={0.65}
        scale={5.5}
        blur={2}
        far={2.5}
        resolution={256}
        color="#000000"
      />

      <OrbitControls
        enablePan={false}
        enableZoom
        enableRotate
        enableDamping
        dampingFactor={0.075}
        zoomSpeed={0.65}
        rotateSpeed={0.7}
        minDistance={3.1}
        maxDistance={6.5}
        minPolarAngle={0.55}
        maxPolarAngle={Math.PI / 1.85}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.45}
        makeDefault
      />

      <EffectComposer disableNormalPass>
        <Bloom
          luminanceThreshold={1.1}
          mipmapBlur
          intensity={0.28}
        />
      </EffectComposer>
    </Canvas>
  );
}
