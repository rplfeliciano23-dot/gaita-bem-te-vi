// Testes da fundação pedagógica versionada.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, 'gaita-architecture.js'), 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const api = context.window.GaitaArchitecture;
assert.ok(api, 'Módulo de aprendizagem deve ser exportado');

const placement = api.evaluatePlacement({ a: 0.95, b: 0.85, c: 0.9, d: 1 });
assert.equal(placement.recommendedStage, 3);
assert.equal(placement.confidence, 1);
assert.equal(api.evaluatePlacement({}).recommendedStage, 1);
const advancedPlacement = api.evaluatePlacement({
  stage1: [0.9, 0.95], stage2: [0.8], stage3: [0.9],
  stage4: [0.85], stage5: [0.8], stage6: [0.78], stage7: [0.82], stage8: [0.9]
});
assert.equal(advancedPlacement.recommendedStage, 8, 'Evidências explícitas permitem recomendar até a etapa 8');
assert.equal(advancedPlacement.stageResults.stage8, 0.9);
assert.equal(api.evaluatePlacement({ stage1: [0.9], stage2: [0.4], stage3: [1] }).recommendedStage, 1, 'Não deve pular uma etapa com lacuna');

const mastered = api.competencyStatus({ theory: 0.9, practice: 0.95, selfCheck: true });
assert.equal(mastered.status, 'mastered');
const reinforce = api.competencyStatus({ theory: 0.5, practice: 0.6, selfCheck: false });
assert.equal(reinforce.status, 'reinforce');

const now = Date.parse('2026-12-04T12:00:00.000Z');
assert.equal(api.nextReview({ score: 0.4, now }), new Date(now).toISOString());
assert.equal(api.nextReview({ score: 0.7, now }), new Date(now + 86400000).toISOString());
assert.equal(api.nextReview({ score: 0.9, repetitions: 2, now }), new Date(now + 7 * 86400000).toISOString());

assert.equal(api.canUnlock({ requiredLessons: ['a'], completedLessons: { a: true } }), true);
assert.equal(api.canUnlock({ requiredCompetencies: ['pitch'], competencies: { pitch: { status: 'mastered' } } }), true);
assert.equal(api.canUnlock({ requiredCompetencies: ['pitch'], competencies: { pitch: { status: 'reinforce' } } }), false);

const before = { xp: 10, learning: { attempts: [] } };
const after = api.recordAttempt(before, { activityId: 'lesson-1', accuracy: 0.8 });
assert.equal(before.learning.attempts.length, 0, 'Registro não deve alterar o objeto de origem');
assert.equal(after.learning.attempts.length, 1);
assert.equal(after.learning.attempts[0].activityId, 'lesson-1');
assert.ok(after.learning.attempts[0].id);
console.log('OK: nivelamento, competências, pré-requisitos, revisão espaçada e histórico.');
