import type { Audience, PageContent } from '../types/landing';

const SHARED_SOCIAL_PROOF_ITEMS: string[] = [
  'Professores da rede municipal de Terenos (MS) usando em sala desde novembro de 2026.',
  'Cartas de intenção das redes municipais de Corumbá e Terenos para uso acompanhado em 2027.',
  'Pesquisa de validação com professores, famílias e especialistas.',
  'Selecionado para a Formação GovTech Hub Goiás 2026–2027.',
  'Programa de computador com registro no INPI.',
];

export const PROFESSORES_CONTENT: PageContent = {
  audience: 'professores',
  meta: {
    title: 'HiperReforço · Para professores',
    description: 'Do interesse do estudante à atividade, e da atividade ao PEI.',
  },
  switchAudience: {
    prompt: 'Atende crianças fora da escola?',
    linkLabel: 'Ver página para especialistas',
    to: '/especialistas',
  },
  hero: {
    title: 'Trinta estudantes, trinta interesses diferentes. Um professor.',
    subtitleBeforeItalic:
      'A Portaria MEC nº 421/2026 pede que o atendimento parta do interesse de cada estudante e que o PAEE e o PEI sejam registrados e atualizados. O HiperReforço é o ',
    subtitleItalic: 'como',
    subtitleAfterItalic:
      ': transforma o interesse do estudante em atividade e organiza o registro sem dobrar o seu trabalho.',
    primaryCta: 'Quero testar gratuitamente',
    secondaryCta: 'Ver o vídeo (2 min)',
    trialNote:
      'Teste gratuito · Preencha o formulário com seu e-mail do Gmail para liberar o acesso.',
  },
  sectionNav: [
    { id: 'como-funciona', label: 'Como funciona', icon: 'listChecks' },
    { id: 'destaque', label: 'Relatório', icon: 'barChart' },
    { id: 'simulador-pee', label: 'Simulador de PEI', icon: 'sliders' },
    { id: 'recursos', label: 'Recursos', icon: 'sparkles' },
    { id: 'seguranca', label: 'Segurança', icon: 'shield' },
    { id: 'redes', label: 'Redes de ensino', icon: 'building' },
    { id: 'perguntas', label: 'Perguntas', icon: 'help' },
  ],
  video: {
    eyebrow: 'Veja em 2 minutos',
    title: 'Como o interesse vira atividade e alimenta o registro do AEE',
    subtitle:
      'O vídeo do YouTube só é carregado após o seu clique, sem rastreamento prévio.',
  },
  howItWorks: {
    title: 'Como funciona em 3 passos',
    subtitle:
      'Pensado para caber na rotina da sala de recursos e da sala comum, com mediação do professor em todas as etapas.',
    steps: [
      {
        number: '01',
        title: 'Cadastre o interesse',
        description:
          'Dinossauros, futebol, trens, um desenho favorito. O ponto de partida é o que já prende a atenção do estudante.',
      },
      {
        number: '02',
        title: 'Gere a atividade',
        description:
          'Escolha a matéria e o conteúdo. O sistema monta perguntas e atividades escritas que você revisa e edita antes de enviar.',
      },
      {
        number: '03',
        title: 'Acompanhe',
        description:
          'Cada atividade concluída alimenta o acompanhamento: acertos por matéria, evolução semanal e devolutivas.',
      },
    ],
  },
  highlight: {
    badgeStatus: 'validating',
    badgeLabel: 'Em validação com redes parceiras',
    title: 'O PEI que se alimenta do que o estudante fez',
    bodyBeforeBold:
      'PAEE e PEI num documento único, organizado conforme os artigos 10 e 11 da Portaria MEC nº 421/2026 (art. 7º, §2º, permite o documento único). A parte de acompanhamento e monitoramento é preenchida com os dados reais das atividades: evolução semanal, acertos por matéria e o desempenho do estudante ',
    bodyBold: 'em questões sem o tema de interesse',
    bodyAfterBold:
      ', que mostra se a aprendizagem está indo além do hiperfoco.',
    checklist: [
      'Estudo de caso e barreiras no contexto escolar',
      'Medidas de acessibilidade e apoios usados',
      'Registro de devolutivas e ciência da família',
      'Versões com data de revisão e impressão',
    ],
    note: 'O documento é um apoio ao registro. As decisões pedagógicas e a assinatura são sempre do professor e da equipe.',
    document: {
      variant: 'pei',
      docLabel: 'PAEE + PEI · Documento Único (Portaria MEC nº 421/2026)',
      docTitle: 'Acompanhamento Pedagógico',
      studentLabel: 'Estudante A · 5º ano',
      periodLabel: 'Dados ilustrativos · Últimas 4 semanas',
      bars: [
        { label: 'Matemática', value: 78 },
        { label: 'Língua Portuguesa', value: 72 },
        { label: 'Ciências', value: 84 },
        { label: 'Questões sem o tema de interesse', value: 65, accent: true },
      ],
      transferNote:
        'Acompanhe o desempenho fora do tema de interesse para observar a transferência de habilidades.',
      blocks: [
        {
          title: 'Estudo de caso e apoios',
          detail: 'Barreiras identificadas, recursos de acessibilidade e estratégias de mediação.',
        },
        {
          title: 'Devolutivas e versões',
          detail: 'Histórico com data de atualização, ciência da família e impressão organizada.',
        },
      ],
    },
  },
  features: {
    title: 'Recursos para a rotina escolar',
    subtitle:
      'Ferramentas focadas em acessibilidade metodológica, economia de tempo no preparo e registro contínuo.',
    items: [
      {
        id: 'atividades-interesse',
        icon: 'sparkles',
        title: 'Atividades a partir do interesse',
        description:
          'Perguntas e missões montadas sobre o tema que engaja cada estudante.',
        status: 'live',
      },
      {
        id: 'atividade-escrita',
        icon: 'printer',
        title: 'Atividade escrita para imprimir',
        description:
          'Folha em papel e espaço para o professor registrar a análise da produção escrita.',
        status: 'live',
      },
      {
        id: 'planejamento-lote',
        icon: 'layers',
        title: 'Planejamento da semana em lote',
        description:
          'Monte rascunhos para vários estudantes de uma vez, revise, aprove e envie.',
        status: 'live',
      },
      {
        id: 'seu-material',
        icon: 'fileText',
        title: 'Atividade a partir do seu material',
        description:
          'Envie um PDF ou DOCX da aula e gere perguntas sobre aquele conteúdo.',
        status: 'live',
      },
      {
        id: 'relatorio-periodo',
        icon: 'barChart',
        title: 'Relatório do período',
        description:
          'Acertos, missões em outros contextos e sinais de atenção para análise do professor.',
        status: 'live',
      },
      {
        id: 'pei-documento-unico',
        icon: 'clipboardCheck',
        title: 'PEI · Documento Único',
        description:
          'PAEE e PEI integrados, com monitoramento a partir das atividades.',
        status: 'validating',
      },
      {
        id: 'mapa-interesses',
        icon: 'compass',
        title: 'Mapa de novos interesses',
        description:
          'Questionário que sugere temas próximos ao interesse atual, para ampliar o repertório aos poucos.',
        status: 'live',
      },
      {
        id: 'acessibilidade-tela',
        icon: 'eye',
        title: 'Acessibilidade na tela',
        description:
          'Modo com menos distrações visuais e opção sem sons.',
        status: 'live',
      },
    ],
  },
  whereItFits: {
    title: 'Onde se encaixa na escola',
    subtitle:
      'Do atendimento no contraturno ao trabalho na sala comum e à organização da coordenação.',
    items: [
      {
        title: 'Sala de recursos (AEE)',
        description:
          'Núcleo do uso: 2 a 3 vezes por semana, de 15 a 25 minutos, com mediação do professor.',
      },
      {
        title: 'Sala comum',
        description:
          'O professor regente gera uma versão do material que já ia usar, com entrada pelo interesse. ',
        emphasis: 'Material que a turma toda pode usar',
        descriptionAfter: ', nunca uma atividade que marque o estudante.',
      },
      {
        title: 'Coordenação',
        description:
          'PAEE e PEI organizados num só lugar, prontos para revisão.',
      },
    ],
  },
  socialProof: {
    title: 'Quem já está usando e acompanhando',
    subtitle:
      'Projeto em validação ativa com redes públicas, educadores e famílias.',
    items: SHARED_SOCIAL_PROOF_ITEMS,
  },
  security: {
    title: 'Segurança e proteção de dados',
    subtitle:
      'Construído com cuidado específico para o ambiente escolar e a proteção de crianças.',
    items: [
      'Nenhum fluxo exige laudo, CID ou diagnóstico (Portaria MEC nº 421/2026, art. 7º, §4º).',
      'O diagnóstico nunca aparece para o estudante nem para a turma.',
      'A IA usada roda em contrato pago, sem uso dos dados para treinar modelos.',
      'Cada profissional só vê os estudantes vinculados a ele.',
    ],
  },
  whatItIsNot: {
    title: 'O que o HiperReforço não é',
    subtitle:
      'Transparência sobre limites faz parte da seriedade pedagógica.',
    items: [
      'Não substitui o professor, o mediador ou o profissional de apoio.',
      'Não é método de alfabetização.',
      'Não é para uso diário e contínuo: foi desenhado para 2 a 3 sessões por semana.',
      'Não promete nota nem resultado. Apoia o processo e o registro.',
    ],
  },
  networks: {
    title: 'Para secretarias e redes de ensino',
    subtitle:
      'Piloto acompanhado nas Salas de Recursos Multifuncionais, com indicadores combinados com a rede.',
    items: [
      'Implantação em um grupo de SRMs escolhido pela secretaria, com formação dos professores de AEE e suporte durante todo o período.',
      'PEI no documento único e relatório do período por estudante, alinhados à Portaria MEC nº 421/2026, para a coordenação acompanhar sem planilha paralela.',
      'Proposta técnica e comercial sob medida para o porte do piloto, com a forma de contratação definida junto à equipe jurídica da secretaria.',
    ],
    ctaLabel: 'Conversar sobre um piloto na minha rede',
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        id: 'custo',
        question: 'Quanto custa para testar e como libero o acesso?',
        answer:
          'O teste é gratuito para qualquer professor ou coordenador que quiser utilizar o sistema. Basta responder ao formulário de validação informando o seu e-mail do Gmail para liberarmos o acesso.',
      },
      {
        id: 'instalacao',
        question: 'Preciso instalar alguma coisa?',
        answer:
          'Não. Funciona no navegador do computador, do tablet ou do celular.',
      },
      {
        id: 'diagnostico',
        question: 'Preciso informar o diagnóstico do estudante?',
        answer: 'Não. Nenhuma funcionalidade depende de laudo ou CID.',
      },
      {
        id: 'pei-oficial',
        question: 'O PEI gerado é oficial?',
        answer:
          'Ele é um apoio para organizar o registro conforme a Portaria 421. A validade do documento depende da elaboração e da assinatura da equipe escolar, como já acontece hoje.',
      },
      {
        id: 'sala-comum',
        question: 'Serve para a sala comum?',
        answer:
          'Sim, pelas mãos do professor regente, como material que a turma toda usa.',
      },
    ],
  },
  finalCta: {
    title: 'Quer testar gratuitamente com seus estudantes?',
    description:
      'Para liberar o acesso gratuito, responda ao formulário de validação informando o seu e-mail do Gmail — é com ele que você entrará no sistema.',
    primaryButton: 'Responder formulário (teste gratuito)',
    secondaryButton: 'Já tenho acesso · Entrar',
    whatsappPrompt: 'Prefere tirar uma dúvida antes?',
  },
};

export const ESPECIALISTAS_CONTENT: PageContent = {
  audience: 'especialistas',
  meta: {
    title: 'HiperReforço · Para especialistas',
    description:
      'Atividades entre as sessões e um relatório do período para a sua análise.',
  },
  switchAudience: {
    prompt: 'Atua na escola, no AEE ou na coordenação?',
    linkLabel: 'Ver página para professores',
    to: '/professores',
  },
  hero: {
    title: 'O que acontece entre uma sessão e outra também conta.',
    subtitleAfterItalic:
      'O HiperReforço transforma o interesse da criança em atividades curtas para os dias entre os atendimentos e devolve a você um relatório do período, pronto para orientar a próxima sessão e conversar com a escola.',
    primaryCta: 'Quero testar gratuitamente',
    secondaryCta: 'Ver o vídeo (2 min)',
    trialNote:
      'Teste gratuito · Preencha o formulário com seu e-mail do Gmail para liberar o acesso.',
  },
  sectionNav: [
    { id: 'como-funciona', label: 'Como funciona', icon: 'listChecks' },
    { id: 'destaque', label: 'Relatório', icon: 'barChart' },
    { id: 'simulador-pee', label: 'Simulador de PEI', icon: 'sliders' },
    { id: 'recursos', label: 'Recursos', icon: 'sparkles' },
    { id: 'seguranca', label: 'Segurança', icon: 'shield' },
    { id: 'perguntas', label: 'Perguntas', icon: 'help' },
  ],
  video: {
    eyebrow: 'Veja em 2 minutos',
    title: 'Atividades entre as sessões e relatório do período na prática',
    subtitle:
      'O vídeo do YouTube só é carregado após o seu clique, sem rastreamento prévio.',
  },
  howItWorks: {
    title: 'Como funciona em 3 passos',
    subtitle:
      'Um fluxo simples para manter continuidade entre os atendimentos, sempre com mediação humana.',
    steps: [
      {
        number: '01',
        title: 'Cadastre o interesse',
        description: 'O ponto de partida é o que a criança já ama.',
      },
      {
        number: '02',
        title: 'Gere a atividade',
        description:
          'A partir do conteúdo escolar ou de um material seu. Você revisa e edita antes de enviar.',
      },
      {
        number: '03',
        title: 'Leia o relatório',
        description:
          'Acertos por matéria, evolução no período e sinais para a sua análise.',
      },
    ],
  },
  highlight: {
    badgeStatus: 'live',
    badgeLabel: 'No ar',
    title: 'Um relatório que mostra se a aprendizagem vai além do hiperfoco',
    bodyBeforeBold:
      'O relatório do período mostra acertos por matéria, evolução semanal, o desempenho em atividades ',
    bodyBold: 'fora do tema de interesse',
    bodyAfterBold:
      ' e sinais de atenção, como resistência a contextos novos ou estreitamento do interesse. São sinais para a sua análise profissional: o sistema não toma decisão nem classifica a criança.',
    checklist: [
      'Filtro por período e por matéria',
      'Missões de transferência para outros contextos',
      'Observações do mediador registradas junto',
      'Exportação dos dados em planilha (CSV)',
    ],
    document: {
      variant: 'relatorio',
      docLabel: 'Relatório do Período · Acompanhamento',
      docTitle: 'Resumo das atividades entre sessões',
      studentLabel: 'Estudante A · 5º ano',
      periodLabel: 'Dados ilustrativos · Últimas 4 semanas',
      bars: [
        { label: 'Matemática', value: 80 },
        { label: 'Língua Portuguesa', value: 74 },
        { label: 'Ciências', value: 86 },
        { label: 'Fora do tema de interesse', value: 62, accent: true },
      ],
      transferNote:
        'Sinal para análise: compare o desempenho no tema preferido e em contextos neutros.',
      blocks: [
        {
          title: 'Observações do mediador',
          detail: 'Registros curtos de cada sessão reunidos junto ao histórico das missões.',
        },
        {
          title: 'Exportação organizada',
          detail: 'Dados estruturados em planilha CSV para o seu plano de atendimento.',
        },
      ],
    },
  },
  features: {
    title: 'Recursos para o seu acompanhamento',
    subtitle:
      'Apoio organizado para planejar atividades entre as sessões e dialogar com a família e a escola.',
    items: [
      {
        id: 'atividades-interesse-esp',
        icon: 'sparkles',
        title: 'Atividades a partir do interesse',
        description:
          'Perguntas e missões curtas montadas sobre o tema que engaja a criança entre as sessões.',
        status: 'live',
      },
      {
        id: 'seu-material-esp',
        icon: 'fileText',
        title: 'Atividade a partir do seu material (PDF ou DOCX)',
        description:
          'Envie um PDF ou DOCX e monte perguntas sobre aquele conteúdo, com edição antes de enviar.',
        status: 'live',
      },
      {
        id: 'relatorio-sinais',
        icon: 'barChart',
        title: 'Relatório do período com sinais de atenção',
        description:
          'Acertos por matéria, desempenho em novos contextos e padrões reunidos para a sua leitura.',
        status: 'live',
      },
      {
        id: 'mapa-interesses-esp',
        icon: 'compass',
        title: 'Mapa de novos interesses',
        description:
          'Sugere temas próximos ao interesse atual, em níveis de distância, para ampliar o repertório.',
        status: 'live',
      },
      {
        id: 'observacoes-devolutivas',
        icon: 'messageSquare',
        title: 'Registro de observações e devolutivas',
        description:
          'Mantenha anotações do plano de atendimento e retornos da família no mesmo acompanhamento.',
        status: 'live',
      },
      {
        id: 'ponte-escola-pei',
        icon: 'school',
        title: 'Ponte com a escola: o PEI',
        description:
          'Quando a criança está no AEE, o acompanhamento conversa com o PEI da escola.',
        status: 'validating',
      },
    ],
  },
  whereItFits: {
    title: 'Onde se encaixa no acompanhamento',
    subtitle:
      'Conectando o espaço de atendimento, a rotina em casa com um adulto e o diálogo com a escola.',
    items: [
      {
        title: 'No consultório',
        description:
          'Para escolher o tema e o conteúdo da próxima sessão com base no que aconteceu.',
      },
      {
        title: 'Em casa, entre as sessões',
        description:
          'Atividades curtas, com um adulto por perto, 2 a 3 vezes por semana.',
      },
      {
        title: 'Com a escola',
        description:
          'Uma linguagem comum para conversar com o professor de AEE.',
      },
    ],
  },
  socialProof: {
    title: 'Quem já está usando e acompanhando',
    subtitle:
      'Projeto em validação ativa com redes públicas, educadores e especialistas.',
    items: SHARED_SOCIAL_PROOF_ITEMS,
  },
  security: {
    title: 'Segurança e proteção de dados',
    subtitle:
      'Construído com minimização de dados e respeito à privacidade da criança e da família.',
    items: [
      'Nenhum fluxo exige laudo, CID ou diagnóstico (Portaria MEC nº 421/2026, art. 7º, §4º).',
      'O diagnóstico nunca aparece para a criança nem para a turma.',
      'A IA usada roda em contrato pago, sem uso dos dados para treinar modelos.',
      'Cada profissional só vê as crianças vinculadas a ele.',
    ],
  },
  whatItIsNot: {
    title: 'O que o HiperReforço não é',
    subtitle:
      'Limites claros para apoiar — nunca substituir — a sua leitura profissional.',
    items: [
      'Não faz diagnóstico, não indica tratamento e não substitui o atendimento profissional.',
      'Não é para uso diário e contínuo.',
      'Não promete resultado clínico nem escolar.',
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        id: 'custo-esp',
        question: 'Quanto custa para testar e como libero o acesso?',
        answer:
          'O teste é gratuito para qualquer profissional que quiser utilizar o sistema. Basta responder ao formulário de validação informando o seu e-mail do Gmail para liberarmos o acesso.',
      },
      {
        id: 'familia-instala',
        question: 'A família precisa instalar algo?',
        answer: 'Não. Funciona no navegador.',
      },
      {
        id: 'sinais-atencao',
        question: 'Os sinais de atenção são um diagnóstico?',
        answer:
          'Não. São padrões nos dados das atividades, para análise do profissional. Sem a sua leitura, não significam nada.',
      },
      {
        id: 'proprio-material',
        question: 'Posso usar meu próprio material?',
        answer:
          'Sim. Envie um PDF ou DOCX e gere perguntas sobre aquele conteúdo.',
      },
    ],
  },
  finalCta: {
    title: 'Quer testar gratuitamente com seus atendidos?',
    description:
      'Para liberar o acesso gratuito, responda ao formulário de validação informando o seu e-mail do Gmail — é com ele que você entrará no sistema.',
    primaryButton: 'Responder formulário (teste gratuito)',
    secondaryButton: 'Já tenho acesso · Entrar',
    whatsappPrompt: 'Prefere tirar uma dúvida antes?',
  },
};

export function getPageContent(audience: Audience): PageContent {
  return audience === 'professores' ? PROFESSORES_CONTENT : ESPECIALISTAS_CONTENT;
}
