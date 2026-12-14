import { useCallback, useEffect, useMemo, useState } from 'react';
import { ACCEPTED_STAGE, PROPOSAL_STAGE, STORY_STEPS, getReadingDuration } from '../data/story';

const PREVIEW_QUERY = new URLSearchParams(window.location.search);
const PREVIEW_FROM_URL = PREVIEW_QUERY.get('ensaio') === 'true' || PREVIEW_QUERY.get('preview') === '1';

export function useProposalFlow() {
  const [stage, setStage] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [preview, setPreview] = useState(PREVIEW_FROM_URL);

  const currentStep = stage < STORY_STEPS.length ? STORY_STEPS[stage] : null;
  const duration = useMemo(
    () => currentStep ? getReadingDuration(currentStep.text) : 0,
    [currentStep],
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.shiftKey && event.key.toLowerCase() === 'e') {
        event.preventDefault();
        setPreview((value) => !value);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Um timeout curto atualiza a barra e permite pausar sem perder o progresso.
  useEffect(() => {
    if (paused || stage >= PROPOSAL_STAGE) return undefined;

    const timer = window.setTimeout(() => {
      if (elapsed + 50 >= duration) {
        setStage((value) => Math.min(value + 1, PROPOSAL_STAGE));
        setElapsed(0);
      } else {
        setElapsed((value) => value + 50);
      }
    }, 50);

    return () => window.clearTimeout(timer);
  }, [elapsed, duration, paused, stage]);

  const goToStage = useCallback((nextStage) => {
    const safeStage = Math.max(0, Math.min(ACCEPTED_STAGE, Number(nextStage)));
    setStage(safeStage);
    setElapsed(0);
    setPaused(false);
  }, []);

  const advance = useCallback(() => {
    if (stage < PROPOSAL_STAGE) goToStage(stage + 1);
  }, [goToStage, stage]);

  const answer = useCallback(() => goToStage(ACCEPTED_STAGE), [goToStage]);
  const restart = useCallback(() => goToStage(0), [goToStage]);
  const togglePause = useCallback(() => setPaused((value) => !value), []);
  const resetTimer = useCallback(() => {
    setElapsed(0);
    setPaused(false);
  }, []);

  return {
    stage,
    elapsed,
    duration,
    progress: duration ? Math.min(100, (elapsed / duration) * 100) : 100,
    remainingSeconds: Math.max(0, (duration - elapsed) / 1000),
    preview,
    paused,
    currentStep,
    goToStage,
    advance,
    answer,
    restart,
    togglePause,
    resetTimer,
  };
}
