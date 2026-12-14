import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import RingSceneView from './components/RingScene';
import StudioBar from './components/StudioBar';
import { CLOSING_COPY, PROPOSAL_STAGE } from './data/story';
import { useProposalFlow } from './hooks/useProposalFlow';

function StoryContent({ flow, reducedMotion }) {
  const step = flow.currentStep;

  return (
    <motion.div
      className="message-content"
      key={step.id}
      initial={reducedMotion ? false : { opacity: 0, y: 22, filter: 'blur(7px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={reducedMotion ? undefined : { opacity: 0, y: -14, filter: 'blur(5px)' }}
      transition={{ duration: reducedMotion ? 0 : 0.9, ease: 'easeOut' }}
    >
      <p className="eyebrow">{step.eyebrow}</p>
      <h1>{step.text}</h1>

      <div className="story-controls">
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Progresso da frase"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(flow.progress)}
        >
          <span style={{ width: `${flow.progress}%` }} />
        </div>
        <button className="text-link" type="button" onClick={flow.advance}>
          Avançar <span aria-hidden="true">→</span>
        </button>
      </div>
    </motion.div>
  );
}

function QuestionContent({ onAnswer, reducedMotion }) {
  return (
    <motion.div
      className="question-block"
      key="question"
      initial={reducedMotion ? false : { opacity: 0, y: 20, filter: 'blur(5px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: reducedMotion ? 0 : 0.9 }}
    >
      <p className="eyebrow">A PERGUNTA MAIS IMPORTANTE</p>
      <h2>Quer casar comigo?</h2>
      <div className="answer-buttons">
        <button className="answer-button answer-button--primary" type="button" onClick={onAnswer}>Sim, eu aceito!</button>
        <button className="answer-button answer-button--secondary" type="button" onClick={onAnswer}>Claro que sim!</button>
      </div>
    </motion.div>
  );
}

function ClosingContent({ onRestart, reducedMotion }) {
  return (
    <motion.div
      className="message-content accepted-content"
      key="accepted"
      initial={reducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(5px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: reducedMotion ? 0 : 1 }}
    >
      <motion.div
        className="closing-glint"
        initial={reducedMotion ? false : { scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 1.2 }}
        aria-hidden="true"
      />
      <p className="eyebrow">{CLOSING_COPY.eyebrow}</p>
      <h1>{CLOSING_COPY.title}</h1>
      <p className="accepted-note">{CLOSING_COPY.note}</p>
      <button className="text-link" type="button" onClick={onRestart}>
        Ver novamente <span aria-hidden="true">↻</span>
      </button>
    </motion.div>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const flow = useProposalFlow();

  return (
    <main className={`experience ${flow.stage === 4 ? 'experience--accepted' : ''}`}>
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />

      <section className="proposal-layout" aria-live="polite">
        <div className="ring-stage">
          <div className="ring-glow" />
          <RingSceneView stage={flow.stage} reducedMotion={Boolean(reducedMotion)} />
          <span className="ring-caption">DUAS HISTÓRIAS, UM CAMINHO</span>
        </div>

        <div className="message-stage">
          <AnimatePresence mode="wait">
            {flow.stage < PROPOSAL_STAGE && (
              <StoryContent key={flow.stage} flow={flow} reducedMotion={Boolean(reducedMotion)} />
            )}
            {flow.stage === PROPOSAL_STAGE && (
              <QuestionContent key="question" onAnswer={flow.answer} reducedMotion={Boolean(reducedMotion)} />
            )}
            {flow.stage === 4 && (
              <ClosingContent key="closing" onRestart={flow.restart} reducedMotion={Boolean(reducedMotion)} />
            )}
          </AnimatePresence>
        </div>
      </section>

      <StudioBar flow={flow} />
    </main>
  );
}
