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
assert.match(sw,/v29/);
console.log('OK: professor prioriza dificuldades e revisões vencidas sem ultrapassar desbloqueios.');
