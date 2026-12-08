import { DISCLAIMER_TEXT } from '../utils/links';

export type AeeNature = 'complementar' | 'suplementar';
export type InterestKey = 'dinossauros' | 'futebol' | 'trens' | 'planetas';
export type SubjectKey = 'matematica' | 'portugues' | 'ciencias';
export type ProgressionStage = 1 | 2 | 3;
export type SupportKey =
  | 'mediacao_humana'
  | 'reducao_distracoes'
  | 'atividade_impressa'
  | 'turma_inteira';

export interface PeeSimulationInput {
  nature: AeeNature;
  interest: InterestKey;
  subject: SubjectKey;
  stage: ProgressionStage;
  supports: SupportKey[];
}

export interface SimulatedMetricBar {
  id: string;
  label: string;
  value: number;
  accent?: boolean;
}

export interface SimulatedPeePlan {
  docHeaderLabel: string;
  docTitle: string;
  studentLabel: string;
  natureLabel: string;
  natureExplanation: string;
  interestLabel: string;
  interestTermTitle: string;
  archetypeLabel: string;
  subjectLabel: string;
  bnccCode: string;
  bnccObjective: string;
  stageLabel: string;
  ratioLabel: string;
  cadenceLabel: string;
  activeSupports: string[];
  classroomActivityTitle: string;
  classroomActivityPrompt: string;
  transferMissionTitle: string;
  transferMissionPrompt: string;
  metrics: SimulatedMetricBar[];
  professionalSignal: string;
  familyFeedbackNote: string;
  disclaimer: string;
}

export const DEFAULT_SIMULATION_INPUT: PeeSimulationInput = {
  nature: 'complementar',
  interest: 'dinossauros',
  subject: 'matematica',
  stage: 2,
  supports: ['mediacao_humana', 'turma_inteira', 'reducao_distracoes'],
};

export const NATURE_OPTIONS: Array<{
  id: AeeNature;
  label: string;
  shortNote: string;
}> = [
  {
    id: 'complementar',
    label: 'AEE Complementar',
    shortNote: 'Interesse como ponte com transição gradual',
  },
  {
    id: 'suplementar',
    label: 'AEE Suplementar',
    shortNote: 'Enriquecimento e verticalização (AH/SD)',
  },
];

export const INTEREST_OPTIONS: Array<{
  id: InterestKey;
  label: string;
  archetype: string;
}> = [
  { id: 'dinossauros', label: 'Dinossauros', archetype: 'Taxonômico' },
  { id: 'futebol', label: 'Futebol', archetype: 'Narrativo e numérico' },
  { id: 'trens', label: 'Trens e Metrô', archetype: 'Sistêmico' },
  { id: 'planetas', label: 'Planetas e Espaço', archetype: 'Espacial' },
];

export const SUBJECT_OPTIONS: Array<{
  id: SubjectKey;
  label: string;
}> = [
  { id: 'matematica', label: 'Matemática' },
  { id: 'portugues', label: 'Língua Portuguesa' },
  { id: 'ciencias', label: 'Ciências' },
];

export const SUPPORT_OPTIONS: Array<{
  id: SupportKey;
  label: string;
  planText: string;
}> = [
  {
    id: 'mediacao_humana',
    label: 'Mediação humana ativa',
    planText: 'Mediação presencial do educador nas sessões (15 a 25 min).',
  },
  {
    id: 'turma_inteira',
    label: 'Material para a turma inteira',
    planText:
      'Proposta acessível aplicada com toda a turma (DUA sem estigmatização).',
  },
  {
    id: 'reducao_distracoes',
    label: 'Tela com menos distrações',
    planText: 'Interface limpa, foco em um item por vez e opção sem sons.',
  },
  {
    id: 'atividade_impressa',
    label: 'Folha escrita para imprimir',
    planText:
      'Versão impressa em papel com espaço para registro da produção escrita.',
  },
];

const BNCC_MATRIX: Record<
  SubjectKey,
  {
    label: string;
    complementarCode: string;
    complementarObjective: string;
    suplementarCode: string;
    suplementarObjective: string;
  }
> = {
  matematica: {
    label: 'Matemática',
    complementarCode: 'EF05MA03',
    complementarObjective:
      'Identificar e representar frações associadas a partes de um inteiro e situações do cotidiano.',
    suplementarCode: 'EF06MA07',
    suplementarObjective:
      'Comparar, ordenar e propor problemas autorais envolvendo frações, proporções e escalas.',
  },
  portugues: {
    label: 'Língua Portuguesa',
    complementarCode: 'EF05LP04',
    complementarObjective:
      'Reconhecer classes de palavras e relações de sentido na leitura de frases e textos curtos.',
    suplementarCode: 'EF06LP06',
    suplementarObjective:
      'Analisar escolhas vocabulares e produzir sínteses informativas com organização autoral.',
  },
  ciencias: {
    label: 'Ciências',
    complementarCode: 'EF05CI02',
    complementarObjective:
      'Relacionar mudanças de estado físico e características ambientais a fenômenos observáveis.',
    suplementarCode: 'EF06CI14',
    suplementarObjective:
      'Investigar modelos comparativos e construir hipóteses justificadas com base em evidências.',
  },
};

const ACTIVITY_MATRIX: Record<
  InterestKey,
  Record<
    SubjectKey,
    {
      classroom: string;
      transferNeutral: string;
      deepening: string;
    }
  >
> = {
  dinossauros: {
    matematica: {
      classroom:
        'Em uma escavação paleontológica da turma, 3 de 8 fósseis catalogados são de herbívoros. Represente a fração encontrada e compare com os demais grupos.',
      transferNeutral:
        'Na biblioteca da escola, 3 de 8 prateleiras guardam livros de aventura. Que fração representa essas prateleiras?',
      deepening:
        'Compare a proporção entre comprimento corporal e altura de três espécies do Cretáceo e monte uma tabela em escala para apresentar à turma.',
    },
    portugues: {
      classroom:
        'Na ficha técnica "O Tricerátops protege o grupo com três chifres", identifique o substantivo principal e reescreva a informação para um mural da turma.',
      transferNeutral:
        'Na frase "O carteiro entregou a encomenda cedo", identifique os substantivos e explique a função de cada um.',
      deepening:
        'Elabore um verbete científico autoral comparando dois grupos de dinossauros, destacando termos técnicos e clareza para leitores do 6º ano.',
    },
    ciencias: {
      classroom:
        'Observe como a variação de temperatura em eras antigas alterava a disponibilidade de água líquida e gelo nos continentes.',
      transferNeutral:
        'Ao retirar uma garrafa gelada da geladeira, gotículas aparecem do lado de fora. Qual mudança de estado explica esse fenômeno?',
      deepening:
        'Formule uma hipótese sobre como mudanças climáticas no final do Mesozoico afetaram cadeias alimentares e teste o argumento com duas evidências.',
    },
  },
  futebol: {
    matematica: {
      classroom:
        'Em um treino da turma, a equipe converteu 5 de 8 cobranças de pênalti. Qual fração representa os chutes convertidos?',
      transferNeutral:
        'Uma receita usa 5 de 8 xícaras separadas na bancada. Que fração do total foi utilizada?',
      deepening:
        'Calcule a taxa de aproveitamento em três rodadas fictícias e compare frações equivalentes para justificar a escolha tática.',
    },
    portugues: {
      classroom:
        'Na manchete "O goleiro defendeu a bola no último minuto", identifique os substantivos e crie uma legenda curta para o jornal da sala.',
      transferNeutral:
        'Na frase "A professora organizou os cadernos na mesa", identifique os substantivos presentes.',
      deepening:
        'Produza uma crônica esportiva breve com título, sequência temporal clara e leitura atenta de coesão entre os parágrafos.',
    },
    ciencias: {
      classroom:
        'Em uma partida sob sol forte, o suor evapora da pele dos jogadores. Qual mudança de estado físico ajuda a resfriar o corpo?',
      transferNeutral:
        'Quando a roupa molhada seca no varal em um dia ventoso, qual mudança de estado acontece com a água?',
      deepening:
        'Investigue a relação entre hidratação, evaporação e troca térmica durante o esforço físico e monte um guia breve para a turma.',
    },
  },
  trens: {
    matematica: {
      classroom:
        'Uma composição do metrô tem 6 vagões e 4 já passaram pela plataforma. Que fração do trem já cruzou a estação?',
      transferNeutral:
        'De uma caixa com 6 lápis de cor, 4 já foram usados no desenho. Qual fração representa os lápis usados?',
      deepening:
        'Modele os intervalos de chegada entre duas linhas ferroviárias usando frações de hora e identifique em quais minutos ocorrem encontros na estação.',
    },
    portugues: {
      classroom:
        'No aviso da estação "O trem expresso parte pontualmente da plataforma central", identifique os substantivos e organize um quadro de orientações.',
      transferNeutral:
        'No bilhete "O ônibus escolar chega no portão lateral", identifique quais palavras são substantivos.',
      deepening:
        'Crie um guia informativo sobre como ler mapas de linhas metropolitanas, estruturando títulos, legendas e instruções objetivas.',
    },
    ciencias: {
      classroom:
        'Nos antigos trens a vapor, a água aquecida virava vapor para mover os pistões. Qual mudança de estado físico impulsionava a locomotiva?',
      transferNeutral:
        'Ao ferver água em uma chaleira tampada, o vapor empurra a tampa. Qual transformação física ocorreu com a água?',
      deepening:
        'Compare a eficiência energética entre locomotivas a vapor, a diesel e trens elétricos, organizando vantagens e limites em quadro comparativo.',
    },
  },
  planetas: {
    matematica: {
      classroom:
        'Entre os 8 planetas do Sistema Solar, 4 são rochosos. Represente essa relação em fração e verifique uma fração equivalente.',
      transferNeutral:
        'Em uma turma com 8 mesas de trabalho, 4 têm jogos de tabuleiro. Que fração das mesas tem jogos?',
      deepening:
        'Construa uma escala proporcional comparando o diâmetro da Terra ao de Júpiter e Marte, explicando como manter as razões corretas em um cartaz.',
    },
    portugues: {
      classroom:
        'Na legenda "O telescópio registrou os anéis de Saturno", identifique os substantivos e escreva uma frase informativa complementar.',
      transferNeutral:
        'Na frase "O aluno desenhou um mapa no caderno", destaque os substantivos utilizados.',
      deepening:
        'Redija um resumo de divulgação científica sobre um planeta externo, diferenciando dados observados de hipóteses em investigação.',
    },
    ciencias: {
      classroom:
        'Em Netuno, as temperaturas são extremamente baixas. Em qual estado físico encontraríamos a água na superfície desse planeta?',
      transferNeutral:
        'Quando colocamos água líquida no congelador por algumas horas, para qual estado físico ela passa?',
      deepening:
        'Analise por que a distância ao Sol e a composição atmosférica determinam a presença de água líquida em diferentes corpos celestes.',
    },
  },
};

export function getStageLabels(nature: AeeNature): Array<{
  stage: ProgressionStage;
  title: string;
  ratio: string;
}> {
  if (nature === 'suplementar') {
    return [
      { stage: 1, title: 'Semanas 1–2', ratio: 'Exploração guiada' },
      { stage: 2, title: 'Semanas 3–4', ratio: 'Aprofundamento' },
      { stage: 3, title: 'Semanas 5–6', ratio: 'Produção autoral' },
    ];
  }
  return [
    { stage: 1, title: 'Semanas 1–2', ratio: '80% interesse · 20% neutro' },
    { stage: 2, title: 'Semanas 3–4', ratio: '65% interesse · 35% neutro' },
    { stage: 3, title: 'Semanas 5–6', ratio: '50% interesse · 50% neutro' },
  ];
}

export function buildSimulatedPeePlan(
  input: PeeSimulationInput
): SimulatedPeePlan {
  const interestMeta =
    INTEREST_OPTIONS.find((item) => item.id === input.interest) ??
    INTEREST_OPTIONS[0];
  const bncc = BNCC_MATRIX[input.subject];
  const activities = ACTIVITY_MATRIX[input.interest][input.subject];
  const stageMeta =
    getStageLabels(input.nature).find((s) => s.stage === input.stage) ??
    getStageLabels(input.nature)[0];

  const isSuplementar = input.nature === 'suplementar';
  const supportBoost = Math.min(input.supports.length, 4) * 2;
  const stageOffset = (input.stage - 1) * 7;

  const subjectOffset =
    input.subject === 'ciencias' ? 4 : input.subject === 'matematica' ? 2 : 0;

  const interestAccuracy = Math.min(
    94,
    72 + Math.round(stageOffset * 0.7) + supportBoost + subjectOffset
  );
  const transferAccuracy = Math.min(
    88,
    (isSuplementar ? 68 : 54) + stageOffset + supportBoost + subjectOffset
  );
  const participationRate = Math.min(
    96,
    76 + (input.stage - 1) * 5 + supportBoost
  );

  const activeSupports =
    input.supports.length > 0
      ? SUPPORT_OPTIONS.filter((opt) => input.supports.includes(opt.id)).map(
          (opt) => opt.planText
        )
      : ['Mediação presencial do educador definida conforme o plano escolar.'];

  const professionalSignal = isSuplementar
    ? input.stage === 3
      ? 'Sinal para análise: produção autoral consolidada na etapa; pronto para compartilhamento com a turma e registro de enriquecimento.'
      : 'Sinal para análise: alto engajamento na área dominante; aprofundar desafios autorais mantendo mediação do educador.'
    : input.stage === 1
      ? 'Sinal para análise: início da ponte pelo interesse (80/20). Observar estabilidade antes de ampliar questões em território neutro.'
      : input.stage === 2
        ? 'Sinal para análise: transição em curso (65/35). Comparar acertos no tema preferido e fora dele para ajustar o ritmo da mediação.'
        : 'Sinal para análise: equilíbrio 50/50 entre interesse e contexto neutro. Bom momento para planejar a próxima rotação de interesse.';

  const familyFeedbackNote = isSuplementar
    ? 'Registro compartilhado com a família sobre os projetos de aprofundamento realizados em 2 a 3 sessões semanais, com ciência da equipe escolar.'
    : 'Devolutiva periódica para a família explicando como o interesse apoia a habilidade curricular e como ocorre a transição gradual para novos contextos.';

  return {
    docHeaderLabel:
      'PAEE + PEI · Documento Único (Portaria MEC nº 421/2026, arts. 10 e 11)',
    docTitle: 'Simulação do Plano Educacional Especializado',
    studentLabel: isSuplementar
      ? 'Estudante B · 6º ano (fictício)'
      : 'Estudante A · 5º ano (fictício)',
    natureLabel: isSuplementar ? 'AEE Suplementar (AH/SD)' : 'AEE Complementar',
    natureExplanation: isSuplementar
      ? 'Enriquecimento curricular: a área de interesse dominante verticaliza para produção autoral (Res. CNE/CEB nº 4/2009, art. 7º).'
      : 'Acesso ao currículo: o interesse atua como ponte com diluição progressiva para contextos neutros.',
    interestLabel: interestMeta.label,
    interestTermTitle: isSuplementar
      ? 'Área de interesse dominante'
      : 'Interesse (ponto de partida)',
    archetypeLabel: interestMeta.archetype,
    subjectLabel: bncc.label,
    bnccCode: isSuplementar ? bncc.suplementarCode : bncc.complementarCode,
    bnccObjective: isSuplementar
      ? bncc.suplementarObjective
      : bncc.complementarObjective,
    stageLabel: stageMeta.title,
    ratioLabel: stageMeta.ratio,
    cadenceLabel: '2 a 3 sessões por semana · 15 a 25 min com mediação humana',
    activeSupports,
    classroomActivityTitle: 'Atividade acessível para a turma inteira (DUA)',
    classroomActivityPrompt: activities.classroom,
    transferMissionTitle: isSuplementar
      ? 'Desafio de verticalização e produção autoral'
      : 'Missão de transferência (território neutro)',
    transferMissionPrompt: isSuplementar
      ? activities.deepening
      : activities.transferNeutral,
    metrics: [
      {
        id: 'interest',
        label: isSuplementar
          ? `Aprofundamento em ${interestMeta.label}`
          : `Atividades com o tema ${interestMeta.label}`,
        value: interestAccuracy,
      },
      {
        id: 'transfer',
        label: isSuplementar
          ? 'Produção autoral e transferência'
          : 'Questões sem o tema de interesse (território neutro)',
        value: transferAccuracy,
        accent: true,
      },
      {
        id: 'cadence',
        label: 'Participação nas sessões (2–3x/semana)',
        value: participationRate,
      },
    ],
    professionalSignal,
    familyFeedbackNote,
    disclaimer: `${DISCLAIMER_TEXT} Simulação com dados fictícios. As decisões pedagógicas e a assinatura são sempre do profissional e da equipe.`,
  };
}

export function formatSimulatedPlanText(plan: SimulatedPeePlan): string {
  const lines = [
    `HIPERREFORÇO — ${plan.docTitle.toUpperCase()}`,
    `${plan.docHeaderLabel}`,
    `Estudante: ${plan.studentLabel}`,
    `Natureza: ${plan.natureLabel}`,
    `${plan.interestTermTitle}: ${plan.interestLabel} (Arquétipo: ${plan.archetypeLabel})`,
    `Área curricular: ${plan.subjectLabel} · BNCC ${plan.bnccCode}`,
    `Objetivo: ${plan.bnccObjective}`,
    `Etapa simulada: ${plan.stageLabel} (${plan.ratioLabel})`,
    `Cadência: ${plan.cadenceLabel}`,
    '',
    'MEDIDAS DE ACESSIBILIDADE E APOIOS:',
    ...plan.activeSupports.map((s) => `- ${s}`),
    '',
    `${plan.classroomActivityTitle.toUpperCase()}:`,
    plan.classroomActivityPrompt,
    '',
    `${plan.transferMissionTitle.toUpperCase()}:`,
    plan.transferMissionPrompt,
    '',
    'MONITORAMENTO ILUSTRATIVO (DADOS FICTÍCIOS):',
    ...plan.metrics.map((m) => `- ${m.label}: ${m.value}%`),
    plan.professionalSignal,
    '',
    `DEVOLUTIVA E FAMÍLIA: ${plan.familyFeedbackNote}`,
    '',
    `AVISO: ${plan.disclaimer}`,
  ];
  return lines.join('\n');
}
