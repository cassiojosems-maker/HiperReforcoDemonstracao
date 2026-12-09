import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInternalRoute,
  buildTrialFormUrl,
  buildWhatsAppUrl,
  buildYouTubeEmbedUrl,
  extractOrigemParam,
  FIXED_DESCRIPTOR,
  TRIAL_FORM_URL,
  VIDEO_THUMB_PATH,
  YOUTUBE_WATCH_URL,
} from './links';
import { getRouteMeta } from './seo';
import { DEMO_TABS, evaluateDemoAnswer } from '../data/demoData';
import {
  ESPECIALISTAS_CONTENT,
  PROFESSORES_CONTENT,
} from '../data/landingContent';

test('extractOrigemParam extracts and sanitizes origem query parameter', () => {
  assert.equal(extractOrigemParam('?origem=apae'), 'apae');
  assert.equal(extractOrigemParam('?foo=1&origem=semed_cg'), 'semed_cg');
  assert.equal(extractOrigemParam('?origem=   '), null);
  assert.equal(extractOrigemParam(''), null);
});

test('buildWhatsAppUrl builds exact encoded messages for professores and especialistas', () => {
  const profBase = buildWhatsAppUrl('professores');
  assert.equal(
    profBase,
    `https://wa.me/5567992352174?text=${encodeURIComponent(
      'Olá! Vi a página do HiperReforço e sou professor(a). Quero testar.'
    )}`
  );

  const profOrigem = buildWhatsAppUrl('professores', '?origem=apae');
  assert.equal(
    profOrigem,
    `https://wa.me/5567992352174?text=${encodeURIComponent(
      'Olá! Vi a página do HiperReforço e sou professor(a). Quero testar. (origem: apae)'
    )}`
  );

  const espOrigem = buildWhatsAppUrl('especialistas', '?origem=clinica');
  assert.equal(
    espOrigem,
    `https://wa.me/5567992352174?text=${encodeURIComponent(
      'Olá! Vi a página do HiperReforço e sou especialista. Quero testar. (origem: clinica)'
    )}`
  );
});

test('buildWhatsAppUrl builds exact encoded message for redes and preserves origem', () => {
  const redesBase = buildWhatsAppUrl('redes');
  assert.equal(
    redesBase,
    `https://wa.me/5567992352174?text=${encodeURIComponent(
      'Olá! Vi a página do HiperReforço e falo por uma secretaria/rede de ensino. Quero conversar sobre um piloto.'
    )}`
  );

  const redesOrigem = buildWhatsAppUrl('redes', '?origem=semed-cg');
  assert.equal(
    redesOrigem,
    `https://wa.me/5567992352174?text=${encodeURIComponent(
      'Olá! Vi a página do HiperReforço e falo por uma secretaria/rede de ensino. Quero conversar sobre um piloto. (origem: semed-cg)'
    )}`
  );

  assert.ok(PROFESSORES_CONTENT.networks);
  assert.equal(PROFESSORES_CONTENT.networks.items.length, 3);
  assert.equal(ESPECIALISTAS_CONTENT.networks, undefined);

  const profNavIds = PROFESSORES_CONTENT.sectionNav.map((item) => item.id);
  assert.deepEqual(profNavIds, [
    'como-funciona',
    'destaque',
    'simulador-pee',
    'recursos',
    'seguranca',
    'redes',
    'perguntas',
  ]);
  const espNavIds = ESPECIALISTAS_CONTENT.sectionNav.map((item) => item.id);
  assert.deepEqual(espNavIds, [
    'como-funciona',
    'destaque',
    'simulador-pee',
    'recursos',
    'seguranca',
    'perguntas',
  ]);
});

test('buildTrialFormUrl points to validation form and preserves origem when present', () => {
  assert.equal(TRIAL_FORM_URL, 'https://hiperreforco-validacao.ai.studio');
  assert.equal(buildTrialFormUrl(''), 'https://hiperreforco-validacao.ai.studio');
  assert.equal(
    buildTrialFormUrl('?origem=apae'),
    'https://hiperreforco-validacao.ai.studio?origem=apae'
  );
});

test('buildInternalRoute preserves origem parameter when present', () => {
  assert.equal(buildInternalRoute('/professores', '?origem=apae'), '/professores?origem=apae');
  assert.equal(buildInternalRoute('/especialistas', ''), '/especialistas');
});

test('buildYouTubeEmbedUrl uses youtube-nocookie domain and target video id', () => {
  const url = buildYouTubeEmbedUrl();
  assert.ok(url.startsWith('https://www.youtube-nocookie.com/embed/tjny4N8mi8A'));
  assert.equal(YOUTUBE_WATCH_URL, 'https://youtu.be/tjny4N8mi8A');
  assert.equal(VIDEO_THUMB_PATH, '/assets/video-thumb.jpg');
});

test('route metadata matches specifications for all routes', () => {
  assert.deepEqual(getRouteMeta('/professores'), {
    title: 'HiperReforço · Para professores',
    description: 'Do interesse do estudante à atividade, e da atividade ao PEI.',
  });
  assert.deepEqual(getRouteMeta('/especialistas'), {
    title: 'HiperReforço · Para especialistas',
    description:
      'Atividades entre as sessões e um relatório do período para a sua análise.',
  });
  assert.ok(getRouteMeta('/').description.includes(FIXED_DESCRIPTOR));
});

test('interactive demo evaluates correct and incorrect options across all 3 tabs', () => {
  assert.equal(DEMO_TABS.length, 3);
  const right1 = evaluateDemoAnswer('dinossauros', '3-8');
  assert.equal(right1?.isCorrect, true);
  assert.equal(right1?.statusLabel, 'Resposta correta');

  const wrong1 = evaluateDemoAnswer('dinossauros', '5-8');
  assert.equal(wrong1?.isCorrect, false);
  assert.equal(wrong1?.statusLabel, 'Tente novamente');

  const right2 = evaluateDemoAnswer('futebol', 'goleiro');
  assert.equal(right2?.isCorrect, true);

  const right3 = evaluateDemoAnswer('planetas', 'solido');
  assert.equal(right3?.isCorrect, true);
});

test('vocabulary compliance audit for /professores and /especialistas', () => {
  const profText = JSON.stringify(PROFESSORES_CONTENT).toLowerCase();
  const strictlyBannedProf = [
    'reforço escolar',
    'nivelamento',
    'terapia',
    'terapêutico',
    'tratamento',
    'intervenção',
    'protocolo clínico',
    'paciente',
    'portador',
  ];
  for (const term of strictlyBannedProf) {
    assert.equal(
      profText.includes(term),
      false,
      `Found prohibited term "${term}" in /professores content`
    );
  }

  const espText = JSON.stringify(ESPECIALISTAS_CONTENT).toLowerCase();
  const strictlyBannedEsp = ['cura', 'saúde mental', 'paciente', 'portador'];
  for (const term of strictlyBannedEsp) {
    assert.equal(
      espText.includes(term),
      false,
      `Found prohibited term "${term}" in /especialistas content`
    );
  }
});

test('PEE simulator builds distinct complementar vs suplementar plans and increases transfer metrics across stages', async () => {
  const {
    buildSimulatedPeePlan,
    DEFAULT_SIMULATION_INPUT,
    formatSimulatedPlanText,
    INTEREST_OPTIONS,
    NATURE_OPTIONS,
    SUBJECT_OPTIONS,
    SUPPORT_OPTIONS,
  } = await import('../data/peeSimulatorData');

  const stage1 = buildSimulatedPeePlan({
    ...DEFAULT_SIMULATION_INPUT,
    stage: 1,
  });
  const stage3 = buildSimulatedPeePlan({
    ...DEFAULT_SIMULATION_INPUT,
    stage: 3,
  });

  const transfer1 = stage1.metrics.find((m) => m.id === 'transfer')?.value ?? 0;
  const transfer3 = stage3.metrics.find((m) => m.id === 'transfer')?.value ?? 0;
  assert.ok(transfer3 > transfer1, 'Stage 3 neutral-territory metric should grow vs Stage 1');
  assert.ok(stage1.ratioLabel.includes('80%'));
  assert.ok(stage3.ratioLabel.includes('50%'));

  const suplementar = buildSimulatedPeePlan({
    nature: 'suplementar',
    interest: 'planetas',
    subject: 'ciencias',
    stage: 3,
    supports: ['mediacao_humana'],
  });
  assert.equal(suplementar.interestTermTitle, 'Área de interesse dominante');
  assert.ok(suplementar.natureLabel.includes('Suplementar'));
  assert.ok(suplementar.transferMissionTitle.toLowerCase().includes('verticalização'));

  const exportedText = formatSimulatedPlanText(suplementar);
  assert.ok(exportedText.includes('Portaria MEC nº 421/2026'));
  assert.ok(exportedText.includes('Não substitui avaliação clínica especializada'));

  // Audit all generated simulator combinations for zero prohibited vocabulary
  const bannedTerms = [
    'reforço escolar',
    'revisão',
    'nivelamento',
    'terapia',
    'terapêutico',
    'tratamento',
    'intervenção',
    'protocolo clínico',
    'laudo',
    'paciente',
    'portador',
    'cura',
    'saúde mental',
  ];

  const allSupports = SUPPORT_OPTIONS.map((s) => s.id);
  for (const nature of NATURE_OPTIONS) {
    for (const interest of INTEREST_OPTIONS) {
      for (const subject of SUBJECT_OPTIONS) {
        for (const stage of [1, 2, 3] as const) {
          const plan = buildSimulatedPeePlan({
            nature: nature.id,
            interest: interest.id,
            subject: subject.id,
            stage,
            supports: allSupports,
          });
          const haystack = formatSimulatedPlanText(plan).toLowerCase();
          for (const term of bannedTerms) {
            assert.equal(
              haystack.includes(term),
              false,
              `Found banned term "${term}" in PEE simulator (${nature.id}/${interest.id}/${subject.id}/stage${stage})`
            );
          }
        }
      }
    }
  }
});
