# Meu Pedido

Uma experiência romântica e responsiva feita em React, com alianças 3D, mensagens em sequência e uma chuva de pétalas de girassol.

## Tecnologias
- React + Vite
- Three.js com React Three Fiber e Drei para as alianças 3D
- Framer Motion para transições
- CSS responsivo e suporte a `prefers-reduced-motion`

## Executar localmente
```bash
npm install
npm run dev
```

## Gerar build
```bash
npm run build
npm run preview
```

## Decisões técnicas
- **Front-end:** React organiza a experiência em componentes e estados; Vite mantém o ambiente de desenvolvimento simples e rápido.
- **3D:** Three.js via React Three Fiber permite renderizar as alianças no próprio canvas, sem vídeo externo.
- **Animações:** Framer Motion controla a entrada das mensagens. CSS anima as pétalas para manter o efeito leve.
- **Persistência:** não há backend nem dados pessoais armazenados. A animação de pétalas acontece sempre que a página é aberta.
- **Acessibilidade:** o layout considera telas pequenas e respeita a preferência do sistema por movimento reduzido.

## Personalização
As frases estão no array `openingLines` em `src/App.jsx`. A data no rodapé também pode ser alterada nesse arquivo.