import React, { useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Float, Sparkles } from '@react-three/drei';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

function createBandGeometry() {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.76, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.56, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    curveSegments: 96,
  });
}

function WeddingRings() {
  const ringsRef = useRef(null);
  const bandGeometry = React.useMemo(() => createBandGeometry(), []);

  useFrame((_, delta) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.y += delta * 0.22;
      ringsRef.current.rotation.z += delta * 0.018;
    }
  });

  const goldMaterial = new THREE.MeshPhysicalMaterial({
    color: '#FFD700',
    metalness: 0.78,
    roughness: 0.2,
    emissive: '#8A5A00',
    emissiveIntensity: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });

  return (
    <Float speed={0.65} rotationIntensity={0.045} floatIntensity={0.12}>
      <group ref={ringsRef} rotation={[0.18, -0.2, -0.12]}>
        {/* Duas alianças largas e lisas, cruzadas como na referência. */}
        <mesh
          geometry={bandGeometry}
          material={goldMaterial}
          position={[-0.34, -0.2, 0]}
          rotation={[0.92, -0.18, -0.48]}
        />
        <mesh
          geometry={bandGeometry}
          material={goldMaterial}
          position={[0.3, 0.22, 0.2]}
          rotation={[0.92, 0.18, 0.62]}
        />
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
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 4, 5]} intensity={4.2} color="#fff4c2" />
      <pointLight position={[-3, -2, 2]} intensity={3} color="#ffd45c" />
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