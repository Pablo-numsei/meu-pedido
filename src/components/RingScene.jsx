import React from 'react';
import WeddingRingsScene from './WeddingRingsScene';

export default function RingSceneView({ stage, reducedMotion }) {
  // A preferência por movimento reduzido deve desativar apenas as animações.
  // A geometria 3D continua sendo renderizada normalmente.
  return (
    <WeddingRingsScene
      stage={stage}
      reducedMotion={Boolean(reducedMotion)}
    />
  );
}
