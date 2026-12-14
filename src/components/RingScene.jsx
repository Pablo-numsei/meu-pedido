import React from 'react';
import WeddingRingsScene from './WeddingRingsScene';

export default function RingSceneView({ stage, reducedMotion }) {
  if (reducedMotion) {
    return (
      <div className="ring-fallback ring-fallback--static" aria-hidden="true">
        <span />
        <span />
      </div>
    );
  }

  return (
    <WeddingRingsScene
      stage={stage}
      reducedMotion={Boolean(reducedMotion)}
    />
  );
}
