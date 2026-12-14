// Edite aqui os textos da experiência. Cada etapa usa a quantidade de palavras
// para calcular o tempo de leitura no hook useProposalFlow.
export const STORY_STEPS = [
  {
    id: 'intro',
    kind: 'intro',
    eyebrow: 'PARA A MINHA PESSOA FAVORITA',
    text: 'Feliz 1 ano e 1 mês, amor.',
  },
  {
    id: 'memory',
    kind: 'phrase',
    eyebrow: 'UM ANO DE NÓS',
    text: 'Entre tantos caminhos, ainda escolheria encontrar você.',
  },
  {
    id: 'future',
    kind: 'phrase',
    eyebrow: 'E SE O NOSSO PARA SEMPRE COMEÇASSE AGORA?',
    text: 'Tenho uma pergunta para fazer.',
  },
];

export const PROPOSAL_STAGE = 3;
export const ACCEPTED_STAGE = 4;

export const CLOSING_COPY = {
  eyebrow: 'ENTÃO É UM SIM',
  title: 'Que a gente continue escolhendo um ao outro, todos os dias.',
  note: 'Eu amo você. E isso é só o começo.',
};

// Fórmula de leitura: mínimo de 2,8s + 320ms por palavra, com base de 1,6s.
export function getReadingDuration(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2800, 1600 + words * 320);
}
