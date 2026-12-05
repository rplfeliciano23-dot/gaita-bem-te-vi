// Testes do motor adaptativo do professor inteligente.
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const curriculumSource=fs.readFileSync(path.join(__dirname,'gaita-curriculum.js'),'utf8');
const teacherSource=fs.readFileSync(path.join(__dirname,'gaita-teacher.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const sw=fs.readFileSync(path.join(__dirname,'sw.js'),'utf8');
const context={window:{}};
vm.createContext(context);
vm.runInContext(curriculumSource,context);
vm.runInContext(teacherSource,context);
const api=context.window.GaitaTeacher;
assert.ok(api&&typeof api.recommendNext==='function');
const now=Date.parse('2026-12-05T12:00:00Z');
const state={skip:2,best:{
 'l:l1':{acc:0.95,st:3},'l:l2':{acc:0.92,st:3},
 'a:w1':{acc:0.4,st:0},'a:w2':{acc:0.95,st:3}
},learning:{attempts:[],reviews:{}}};
const weak=api.recommendNext(state,{now,maxLegacyStage:2});
assert.equal(weak.id,'w1','Deve priorizar atividade com resultado fraco');
assert.equal(weak.accuracyPercent,40);
assert.equal(weak.levelNumber,1);
const dueState={skip:2,best:{'a:w1':{acc:0.9,st:3}},learning:{attempts:[],reviews:{w1:{score:0.9,dueAt:new Date(now-1000).toISOString()}}}};
const due=api.recommendNext(dueState,{now,maxLegacyStage:2});
assert.equal(due.id,'w1','Deve priorizar revisão vencida');
assert.equal(due.dueNow,true);
const next=api.recommendNext({skip:1,best:{},learning:{attempts:[],reviews:{}}},{now,maxLegacyStage:1});
assert.ok(next,'Deve sugerir próximo conteúdo quando ainda não há tentativas');
assert.ok(next.levelNumber<=2);
const onlyFirst=api.recommendNext({skip:1,best:{'a:w3':{acc:0.1,st:0}},learning:{attempts:[],reviews:{}}},{now,maxLegacyStage:1});
assert.notEqual(onlyFirst.id,'w3','Não deve recomendar conteúdos de etapas ainda bloqueadas');
assert.match(html,/gaita-teacher\.js/);
assert.match(html,/renderAdaptiveTeacher\(box\)/);
assert.match(sw,/gaita-teacher\.js/);
assert.match(sw,/const CACHE = CACHE_PREFIX \+ 'v\d+'/,'O cache offline deve ter versão numérica atualizável');
console.log('OK: professor prioriza dificuldades e revisões vencidas sem ultrapassar desbloqueios.');

const adaptiveState={skip:2,learning:{competencies:{},adaptive:{exercises:{}}}};
const first=api.recordPerformance(adaptiveState,{activityType:'work',activityId:'w1',accuracy:0.5,stars:0,at:new Date(now).toISOString()});
assert.equal(first.difficulty,2,'Uma execução fraca deve reduzir um nível de desafio');
assert.equal(api.getSkillProgress(adaptiveState,'level-01').attemptCount,1);
const easier=api.getAdaptiveSettings(adaptiveState,'w1',80,1);
assert.equal(easier.difficulty,2);
assert.equal(easier.bpm,70,'O ritmo deve ficar mais lento quando a dificuldade diminui');
assert.equal(easier.duration,1.15,'O intervalo das notas deve aumentar quando a dificuldade diminui');
api.recordPerformance(adaptiveState,{activityType:'work',activityId:'w1',accuracy:0.9,stars:3});
api.recordPerformance(adaptiveState,{activityType:'work',activityId:'w1',accuracy:0.9,stars:3});
assert.equal(adaptiveState.learning.adaptive.exercises.w1.difficulty,3,'Duas execuções fortes consecutivas devem elevar o desafio gradualmente');
for(let i=0;i<4;i++)api.recordPerformance(adaptiveState,{activityType:'work',activityId:'w1',accuracy:0.95,stars:3});
assert.equal(api.getSkillProgress(adaptiveState,'level-01').mastered,true,'Domínio exige histórico suficiente e consistência recente');
assert.equal(api.getSkillProgress(adaptiveState,'level-01').status,'mastered');
const newSkillState={learning:{competencies:{'level-01':{history:[{accuracy:0.5},{accuracy:0.55}],average:0.525,status:'reinforce'}},adaptive:{exercises:{}}}};
const remedial=api.getAdaptiveSettings(newSkillState,'w2',80,1);
assert.equal(remedial.difficulty,2,'Uma habilidade fraca deve começar com exercício facilitado');
assert.match(html,/getAdaptiveSettings\(S,l\.id/);
assert.match(html,/getAdaptiveSettings\(S,a\.id/);
assert.match(html,/recordPerformance\(S/);

assert.match(html,/id="skillEvolutionDashboard"/,'A Formação deve conter o painel de evolução');
assert.match(html,/function renderSkillEvolutionDashboard\\(\\)/,'O painel deve gerar os gráficos de habilidade');
assert.match(html,/Próxima do domínio/,'O painel deve identificar habilidades próximas do domínio');
assert.match(html,/renderSkillEvolutionDashboard\\(\\)/,'A evolução deve ser atualizada pela interface');
assert.match(sw,/v31/,'O cache offline deve incluir a nova versão do painel');console.log('OK: evolução de habilidades, domínio consistente e ajuste progressivo de dificuldade.');
