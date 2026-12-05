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

console.log('OK: trilha de 10 níveis mapeada às 8 etapas legadas, sem migração de progresso.');
