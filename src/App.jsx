import React, { useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Float, Sparkles } from '@react-three/drei';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

function WeddingRings() {
  const ringsRef = useRef(null);
  useFrame((_, delta) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.y += delta * 0.34;
      ringsRef.current.rotation.z += delta * 0.035;
    }
  });

  const yellowGold = new THREE.MeshStandardMaterial({
    color: '#d9ad62',
    metalness: 1,
    roughness: 0.14,
  });
  const champagneGold = new THREE.MeshStandardMaterial({
    color: '#f5dfad',
    metalness: 1,
    roughness: 0.11,
  });
  const diamond = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    metalness: 0.05,
    roughness: 0.025,
    transmission: 0.18,
    thickness: 0.7,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
  });
  const darkGold = new THREE.MeshStandardMaterial({
    color: '#9c7136',
    metalness: 0.95,
    roughness: 0.2,
  });

  return (
    <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.16}>
      <group ref={ringsRef} rotation={[0.22, -0.28, -0.16]}>
        {/* Aliança clássica em ouro amarelo, com acabamento polido */}
        <group position={[-0.42, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.72, 0.145, 32, 180]} />
            <primitive object={yellowGold} attach="material" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.72, 0.151, 8, 180]} />
            <meshStandardMaterial color="#ffe6ad" metalness={1} roughness={0.09} />
          </mesh>
          <mesh position={[0, 0.84, 0.02]} rotation={[0, 0, Math.PI / 4]}>
            <octahedronGeometry args={[0.155, 1]} />
            <primitive object={diamond} attach="material" />
          </mesh>
          {[0, 1, 2, 3].map((n) => (
            <mesh
              key={n}
              position={[
                Math.cos((n * Math.PI) / 2) * 0.105,
                0.82,
                0.02 + Math.sin((n * Math.PI) / 2) * 0.105,
              ]}
            >
              <sphereGeometry args={[0.027, 12, 12]} />
              <primitive object={yellowGold} attach="material" />
            </mesh>
          ))}
        </group>

        {/* Aliança lisa em ouro champagne, ligeiramente à frente */}
        <group position={[0.43, -0.04, 0.12]} rotation={[0.02, 0, 0.12]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.72, 0.145, 32, 180]} />
            <primitive object={champagneGold} attach="material" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.72, 0.018, 12, 180]} />
            <primitive object={darkGold} attach="material" />
          </mesh>
        </group>
      </group>
    </Float>
  );
}
function RingScene({ reducedMotion }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      dpr={[1, 1.7]}
      gl={{ alpha: true, antialias: true }}
      fallback={<div className="ring-fallback" aria-hidden="true">∞</div>}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 5]} intensity={3.2} color="#fff0cf" />
      <pointLight position={[-3, -2, 2]} intensity={2.2} color="#c58b3d" />
      <WeddingRings />
      {!reducedMotion && <Sparkles count={34} scale={4.4} size={2} speed={0.22} color="#f2d99c" />}
    </Canvas>
  );
}

const openingLines = [
  { eyebrow: 'PARA A MINHA PESSOA FAVORITA', text: 'Feliz 1 ano e 1 mês, amor.' },
  { eyebrow: 'UM ANO DE NÓS', text: 'Entre tantos caminhos, ainda escolheria encontrar você.' },
  { eyebrow: 'E SE O NOSSO PARA SEMPRE COMEÇASSE AGORA?', text: 'Tenho uma pergunta para fazer.' },
];

export default function App() {
  const reducedMotion = useReducedMotion();
  const [line, setLine] = useState(0);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (accepted || line >= openingLines.length - 1) return undefined;
    const timer = window.setTimeout(() => setLine((current) => current + 1), 5200);
    return () => window.clearTimeout(timer);
  }, [line, accepted]);

  const accept = () => {
    setAccepted(true);
  };

  const restart = () => {
    setAccepted(false);
    setLine(0);
  };

  return (
    <main className="experience">
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />


      <section className="proposal-layout" aria-live="polite">
        <div className="ring-stage">
          <div className="ring-glow" />
          <RingScene reducedMotion={reducedMotion} />
          <span className="ring-caption">DUAS HISTÓRIAS, UM CAMINHO</span>
        </div>

        <div className="message-stage">
          <AnimatePresence mode="wait">
            {!accepted ? (line < 3 ? (
              <motion.div
                className="message-content"
                key={line}
                initial={reducedMotion ? false : { opacity: 0, y: 22, filter: 'blur(7px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -14, filter: 'blur(5px)' }}
                transition={{ duration: reducedMotion ? 0 : 1.1, ease: 'easeOut' }}
              >
                <p className="eyebrow">{openingLines[line].eyebrow}</p>
                <h1>{openingLines[line].text}</h1>
                {line < openingLines.length - 1 ? (
                  <div className="progress-track" aria-label={`Parte ${line + 1} de 3`}>
                    <span style={{ width: `${((line + 1) / 3) * 100}%` }} />
                  </div>
                ) : (
                  <button className="text-link" onClick={() => setLine(3)}>
                    Continuar <span aria-hidden="true">→</span>
                  </button>
                )}
              </motion.div>
            ) : null) : (
              <motion.div
                className="message-content accepted-content"
                key="accepted"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.8 }}
              >
                <p className="eyebrow">ENTÃO É UM SIM</p>
                <h1>Que a gente continue escolhendo um ao outro, todos os dias.</h1>
                <p className="accepted-note">Eu amo você. E isso é só o começo.</p>
                <button className="text-link" onClick={restart}>Ver novamente <span aria-hidden="true">↻</span></button>
              </motion.div>
            )}
          </AnimatePresence>

          {!accepted && line === 3 && (
            <motion.div
              className="question-block"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.9 }}
            >
              <p className="eyebrow">A PERGUNTA MAIS IMPORTANTE</p>
              <h2>Quer casar comigo?</h2>
              <div className="answer-buttons">
                <button className="answer-button answer-button--primary" onClick={accept}>Sim, eu aceito!</button>
                <button className="answer-button answer-button--secondary" onClick={accept}>Claro que sim!</button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

    </main>
  );
}