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
