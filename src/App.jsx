import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

function WeddingRings() {
  const gold = new THREE.MeshStandardMaterial({
    color: '#d7ad62',
    metalness: 0.94,
    roughness: 0.19,
  });
  const lightGold = new THREE.MeshStandardMaterial({
    color: '#f3d99a',
    metalness: 0.98,
    roughness: 0.13,
  });

  return (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
      <group rotation={[0.28, -0.25, -0.22]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[-0.43, 0, 0]}>
          <torusGeometry args={[0.82, 0.105, 24, 120]} />
          <primitive object={gold} attach="material" />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0.43, 0.04, 0.1]}>
          <torusGeometry args={[0.82, 0.105, 24, 120]} />
          <primitive object={lightGold} attach="material" />
        </mesh>
        <mesh position={[-0.43, 0.83, 0]}>
          <octahedronGeometry args={[0.13, 0]} />
          <meshStandardMaterial color="#fff0c4" metalness={0.5} roughness={0.08} />
        </mesh>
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
      <Environment preset="studio" />
    </Canvas>
  );
}

const openingLines = [
  { eyebrow: 'PARA A MINHA PESSOA FAVORITA', text: 'Feliz 1 ano e 1 mês, amor.' },
  { eyebrow: 'UM ANO DE NÓS', text: 'Entre tantos caminhos, ainda escolheria encontrar você.' },
  { eyebrow: 'E SE O NOSSO PARA SEMPRE COMEÇASSE AGORA?', text: 'Tenho uma pergunta para fazer.' },
];

function PetalShower({ burst = false }) {
  const petals = Array.from({ length: burst ? 76 : 34 }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    delay: Math.random() * (burst ? 0.8 : 2.4),
    duration: 4.5 + Math.random() * 4.5,
    drift: (Math.random() - 0.5) * 190,
    rotate: Math.random() * 720 - 360,
    size: 7 + Math.random() * 9,
  }));

  return (
    <div className={`petal-layer ${burst ? 'petal-layer--burst' : ''}`} aria-hidden="true">
      {petals.map((petal) => (
        <span
          className="petal"
          key={petal.id}
          style={{
            '--left': `${petal.left}%`,
            '--delay': `${petal.delay}s`,
            '--duration': `${petal.duration}s`,
            '--drift': `${petal.drift}px`,
            '--rotate': `${petal.rotate}deg`,
            '--size': `${petal.size}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [line, setLine] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [celebration, setCelebration] = useState(0);

  useEffect(() => {
    if (accepted || line >= openingLines.length - 1) return undefined;
    const timer = window.setTimeout(() => setLine((current) => current + 1), 5200);
    return () => window.clearTimeout(timer);
  }, [line, accepted]);

  const accept = () => {
    setAccepted(true);
    setCelebration((count) => count + 1);
  };

  const restart = () => {
    setAccepted(false);
    setLine(0);
    setCelebration((count) => count + 1);
  };

  return (
    <main className="experience">
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />
      <PetalShower key={`petals-${celebration}`} burst={celebration > 0} />

      <header className="topbar">
        <span className="topbar-mark">M<span>♥</span>K</span>
        <span className="topbar-caption">UM PEDACINHO DA NOSSA HISTÓRIA</span>
      </header>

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

      <footer className="footer">
        <span>FEITO COM AMOR, PARA VOCÊ</span>
        <span className="footer-heart">♥</span>
        <span>15 · 12 · 2026</span>
      </footer>
    </main>
  );
}