# Meu Pedido

Experiência de pedido de casamento feita com React, Vite, Three.js / React Three Fiber e Framer Motion. A interface combina narrativa em etapas, alianças 3D douradas e uma tela final após a resposta.

## Executar localmente

```bash
npm install
npm run dev
```

Para gerar e visualizar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura

- `src/data/story.js`: textos da narrativa, encerramento e cálculo do tempo de leitura.
- `src/hooks/useProposalFlow.js`: máquina de etapas, temporizador dinâmico, pausa e navegação.
- `src/components/RingScene.jsx`: geometria, materiais, iluminação, parallax e coreografia 3D.
- `src/components/StudioBar.jsx`: controles de desenvolvimento do Modo Ensaio.
- `src/App.jsx`: composição das telas e transições.
- `src/styles.css`: identidade visual, responsividade e movimento reduzido.

## Modo Ensaio

Ative com qualquer uma destas opções:

- Adicione `?ensaio=true` ao endereço.
- Adicione `?preview=1` ao endereço.
- Pressione `Shift + E` para alternar o modo durante a execução.

A barra permite saltar para Intro, Frase 1, Frase 2, Pergunta Final e Pós-resposta. Também permite pausar, retomar e reiniciar o temporizador.

## Personalização

- Altere as frases e os rótulos em `src/data/story.js`.
- Ajuste a fórmula `getReadingDuration` no mesmo arquivo.
- Ajuste a cor do ouro e a iluminação em `src/components/RingScene.jsx`.
- Ajuste o perfil, as posições e as rotações das alianças no mesmo componente.
- Ajuste a paleta e os pontos de quebra responsivos em `src/styles.css`.

## Decisões técnicas

- Não há backend nem coleta de dados pessoais.
- O tempo de cada frase é calculado a partir da quantidade de palavras.
- O usuário pode avançar manualmente; o temporizador continua automático.
- A cena 3D é substituída por uma representação estática quando o sistema solicita movimento reduzido.
- A cena usa fallback visual para ambientes sem suporte ao WebGL.
