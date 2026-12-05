// Testes do mapa curricular aditivo: não migra nem altera o progresso legado.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, 'gaita-curriculum.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);

const curriculum = context.window.GaitaCurriculum;
assert.ok(curriculum, 'O registro curricular deve ser exportado');
assert.equal(curriculum.VERSION, 1);
assert.equal(curriculum.validate(), true, 'O mapa precisa cobrir os dez níveis e as oito etapas antigas');
assert.equal(curriculum.TRACK.length, 10);
assert.equal(curriculum.LEGACY_STAGES.length, 8);

const sourceIds = Array.from(curriculum.TRACK, level => level.legacyStageId);
assert.deepEqual(sourceIds, [1, 1, 2, 2, 3, 4, 5, 6, 7, 8]);
assert.deepEqual(Array.from(curriculum.getLevelsForLegacyStage(1), level => level.id), ['level-01', 'level-02']);
assert.deepEqual(Array.from(curriculum.getLevelsForLegacyStage(2), level => level.id), ['level-03', 'level-04']);
assert.equal(curriculum.getLevelsForLegacyStage(8).length, 1);
assert.equal(curriculum.getLevel(1).id, 'level-01');
assert.equal(curriculum.getLevel('level-10').legacyStageId, 8);
assert.equal(curriculum.getLevel('unknown'), null);
assert.equal(curriculum.getSourceStageForLevel(10).title, 'Performance');
assert.equal(curriculum.getCrosswalk().length, 8);
assert.ok(Object.isFrozen(curriculum.TRACK));
assert.ok(Object.isFrozen(curriculum.TRACK[0]));
assert.doesNotMatch(source, /localStorage|sessionStorage/, 'O mapa não deve tocar no progresso persistido');

assert.match(html, /gaita-curriculum\.js/, 'O registro curricular deve ser carregado pelo app');
assert.match(serviceWorker, /gaita-curriculum\.js/, 'O registro curricular deve fazer parte do cache offline');
for (const title of [
  'Fundamentos',
  'Controle e musicalidade',
  'Técnicas intermediárias',
  'Harmonia e posições',
  'Nível avançado',
  'Técnicas profissionais',
  'Domínio musical',
  'Performance'
]) {
  assert.ok(html.includes("t:'" + title + "'"), 'A etapa legada deve permanecer no app: ' + title);
}


const legacyState = {
  xp: 475, streak: 8, skip: 3,
  done: { l1: 2, l2: 1, l4: 3 },
  best: {
    'l:l1': { acc: 0.9, st: 2 },
    'w:w1': { acc: 0.8, st: 2 },
    'a:l2': { acc: 0.7, st: 1 },
    's:Hot Cross Buns': { acc: 0.95, st: 3 }
  },
  th: { t1: 3, t2: 1, g17: 2 },
  chk: { 1: { 0: true, 1: false } },
  skills: { 0: 2 },
  cals: { 60: 12 },
  imp: [{ t: 'Importada', bpm: 90, raw: [{ m: 60, t: 0, d: 1 }] }],
  fav: { 'Ode à Alegria': true },
  recent: ['Hot Cross Buns'],
  learning: {
    attempts: [{ id: 'attempt-old', activityId: 'l1', accuracy: 0.9 }],
    reviews: { l1: { score: 0.9 } },
    placement: { status: 'completed', recommendedStage: 3 },
    customField: 'preservar'
  },
  extensionField: { keep: true }
};
const beforeMigration = JSON.stringify(legacyState);
const migrated = curriculum.migrateState(legacyState);
assert.notEqual(migrated, legacyState, 'A migração deve devolver uma cópia, sem mutar o objeto recebido');
assert.equal(JSON.stringify(legacyState), beforeMigration, 'A migração não pode alterar o estado legado original');
assert.equal(migrated.xp, 475);
assert.equal(migrated.skip, 3);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.done)), legacyState.done);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.best)), legacyState.best);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.th)), legacyState.th);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.chk)), legacyState.chk);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.cals)), legacyState.cals);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.imp)), legacyState.imp);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.learning.attempts)), legacyState.learning.attempts);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.learning.reviews)), legacyState.learning.reviews);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.learning.placement)), legacyState.learning.placement);
assert.equal(migrated.learning.customField, 'preservar');
assert.equal(migrated.extensionField.keep, true);
assert.equal(migrated.learning.curriculum.schemaVersion, 1);
assert.equal(migrated.learning.curriculum.progressMode, 'derived-from-legacy');
assert.deepEqual(JSON.parse(JSON.stringify(curriculum.migrateState(migrated))), JSON.parse(JSON.stringify(migrated)), 'A migração deve ser idempotente');

const levelOneProgress = curriculum.getLevelProgress(legacyState, 'level-01');
assert.equal(levelOneProgress.total, 9);
assert.equal(levelOneProgress.completed, 4, 'O progresso de aulas e exercícios deve ser derivado dos registros antigos');
const levelTwoProgress = curriculum.getLevelProgress(legacyState, 'level-02');
assert.equal(levelTwoProgress.total, 9);
assert.equal(levelTwoProgress.completed, 2, 'Atividades l4 e l5 começam sem estrelas, sem afetar o histórico da etapa 1');
const finalLevel = curriculum.getLevelProgress({ best: { 's:Ode à Alegria': { st: 2 } } }, 'level-10');
assert.ok(finalLevel.items.some(item => item.kind === 'song' && item.required === 3));
assert.equal(curriculum.getLevelProgress({}, 'not-a-level'), null);

assert.ok(curriculum.TRACK[1].activityIds.includes('l4'));
assert.ok(curriculum.TRACK[1].activityIds.includes('l5'));
assert.equal(curriculum.HARMONY_DIAGNOSTIC.activityId, 'd9');
assert.equal(curriculum.HARMONY_DIAGNOSTIC.questions.length, 3);
assert.equal(curriculum.HARMONY_DIAGNOSTIC.practiceWeight + curriculum.HARMONY_DIAGNOSTIC.theoryWeight, 1);

assert.match(html, /id:'l4',t:'Furos graves 1 · 2 · 3'/, 'A aula l4 deve continuar no catálogo');
assert.match(html, /id:'l5',t:'Furos agudos 7 · 8 · 9'/, 'A aula l5 deve continuar no catálogo');
assert.match(html, /extraAct:\['l4','l5'\]/, 'As aulas l4/l5 devem aparecer como complementares sem mudar os requisitos antigos');
assert.match(html, /id:'d9',t:'Diagnóstico: harmonia e posições'/, 'O teste complementar de harmonia deve existir');
assert.match(html, /extraAct:\['d9'\]/, 'O diagnóstico deve incluir a avaliação prática d9');
assert.match(html, /harmonyDiagnosticQuiz/, 'O diagnóstico deve exibir o questionário de teoria');
assert.match(html, /renderCurriculumLevels\(\)/, 'Os dez níveis devem ser conectados à interface');
assert.match(html, /showCurriculumLevel\(/, 'Cada nível deve abrir sua página de conteúdo');
assert.match(html, /id="levelPlay"/, 'A tela de detalhe dos novos níveis deve existir');
assert.match(html, /migrateState\(migrated\)/, 'A migração curricular deve ser chamada depois da migração legada');

console.log('OK: trilha de 10 níveis mapeada às 8 etapas legadas, sem migração de progresso.');
