import React from 'react';
import { ACCEPTED_STAGE, PROPOSAL_STAGE, STORY_STEPS } from '../data/story';

const stageOptions = [
  { value: 0, label: 'Intro' },
  ...STORY_STEPS.slice(1).map((step, index) => ({ value: index + 1, label: `Frase ${index + 1}` })),
  { value: PROPOSAL_STAGE, label: 'Pergunta final' },
  { value: ACCEPTED_STAGE, label: 'Pós-resposta' },
];

export default function StudioBar({ flow }) {
  if (!flow.preview) return null;

  return (
    <aside className="studio-bar" aria-label="Controles do modo ensaio">
      <div className="studio-heading">
        <span className="studio-dot" />
        <strong>Modo ensaio</strong>
        <span className="studio-shortcut">SHIFT + E</span>
      </div>
      <label className="studio-field">
        <span>Etapa</span>
        <select value={flow.stage} onChange={(event) => flow.goToStage(event.target.value)}>
          {stageOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      <div className="studio-actions">
        <button type="button" onClick={flow.togglePause} disabled={flow.stage >= PROPOSAL_STAGE}>
          {flow.paused ? 'Retomar' : 'Pausar'}
        </button>
        <button type="button" onClick={flow.resetTimer} disabled={flow.stage >= PROPOSAL_STAGE}>Reiniciar tempo</button>
        <button type="button" onClick={flow.restart}>Reiniciar ensaio</button>
      </div>
      <div className="studio-readout">
        <span>Tempo da frase</span>
        <strong>{flow.duration ? `${(flow.duration / 1000).toFixed(2)}s` : '—'}</strong>
        <span>Restante: {flow.duration ? `${flow.remainingSeconds.toFixed(1)}s` : '—'}</span>
      </div>
    </aside>
  );
}
