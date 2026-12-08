import type { DemoTab } from '../types/landing';

export const DEMO_NOTE =
  'Exemplos ilustrativos. No sistema, as atividades são geradas a partir do interesse cadastrado e do conteúdo escolhido pelo profissional.';

export const DEMO_TABS: DemoTab[] = [
  {
    id: 'dinossauros',
    interest: 'Dinossauros',
    subject: 'Matemática',
    topic: 'Frações',
    question:
      'O Tiranossauro comeu 3 de 8 pedaços de uma presa. Que fração ele comeu?',
    options: [
      {
        id: '3-8',
        label: '3/8',
        isCorrect: true,
        feedback:
          'Certo! 3 representa as partes comidas e 8 representa o total de pedaços.',
      },
      {
        id: '5-8',
        label: '5/8',
        isCorrect: false,
        feedback:
          'Quase lá: 5/8 mostra o que sobrou. A pergunta pede a fração que ele comeu (3 de 8).',
      },
      {
        id: '3-5',
        label: '3/5',
        isCorrect: false,
        feedback:
          'Ainda não: o número de baixo indica o total de pedaços da presa, que é 8.',
      },
      {
        id: '8-3',
        label: '8/3',
        isCorrect: false,
        feedback:
          'Quase lá: a ordem ficou invertida. As partes comidas (3) vão em cima e o total (8) embaixo.',
      },
    ],
  },
  {
    id: 'futebol',
    interest: 'Futebol',
    subject: 'Língua Portuguesa',
    topic: 'Substantivo',
    question:
      "Na frase 'O goleiro defendeu a bola', qual palavra é um substantivo?",
    options: [
      {
        id: 'goleiro',
        label: 'goleiro',
        isCorrect: true,
        feedback:
          "Certo! 'Goleiro' dá nome a quem joga no gol — é um substantivo.",
      },
      {
        id: 'defendeu',
        label: 'defendeu',
        isCorrect: false,
        feedback:
          "Ainda não: 'defendeu' indica uma ação, por isso é um verbo.",
      },
      {
        id: 'o',
        label: 'o',
        isCorrect: false,
        feedback:
          "Ainda não: 'o' acompanha o substantivo, funcionando como artigo.",
      },
      {
        id: 'a',
        label: 'a',
        isCorrect: false,
        feedback:
          "Ainda não: 'a' acompanha a palavra 'bola', funcionando como artigo.",
      },
    ],
  },
  {
    id: 'planetas',
    interest: 'Planetas',
    subject: 'Ciências',
    topic: 'Estados físicos',
    question:
      'Em Netuno faz muito frio. A água lá estaria em qual estado?',
    options: [
      {
        id: 'solido',
        label: 'sólido',
        isCorrect: true,
        feedback:
          'Certo! Em temperaturas muito baixas, a água congela e fica no estado sólido.',
      },
      {
        id: 'liquido',
        label: 'líquido',
        isCorrect: false,
        feedback:
          'Ainda não: para ficar líquida, a água precisa de temperaturas mais amenas que as de Netuno.',
      },
      {
        id: 'gasoso',
        label: 'gasoso',
        isCorrect: false,
        feedback:
          'Ainda não: a água vira gás quando recebe muito calor, não no frio extremo.',
      },
      {
        id: 'plasma',
        label: 'plasma',
        isCorrect: false,
        feedback:
          'Ainda não: o plasma ocorre em temperaturas altíssimas, como nas estrelas.',
      },
    ],
  },
];

export interface DemoEvaluation {
  isCorrect: boolean;
  statusLabel: 'Resposta correta' | 'Tente novamente';
  feedback: string;
}

export function evaluateDemoAnswer(
  tabId: string,
  optionId: string
): DemoEvaluation | null {
  const tab = DEMO_TABS.find((t) => t.id === tabId);
  if (!tab) return null;
  const option = tab.options.find((o) => o.id === optionId);
  if (!option) return null;
  return {
    isCorrect: option.isCorrect,
    statusLabel: option.isCorrect ? 'Resposta correta' : 'Tente novamente',
    feedback: option.feedback,
  };
}
