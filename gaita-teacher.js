/* Gaita Bem-te-vi | professor adaptativo local
 * Usa somente evidências já registradas no aparelho; não altera desbloqueios.
 */
(function(root){
 'use strict';
 const AREAS={
  1:'fundamentos e respiração',2:'notas e leitura',3:'coordenação',4:'ritmo e musicalidade',
  5:'técnicas intermediárias',6:'harmonia e posições',7:'técnica avançada',
  8:'cromatismo e técnicas profissionais',9:'percepção auditiva',10:'repertório e performance'
 };
 function record(obj,key){return obj&&obj[key]&&typeof obj[key]==='object'?obj[key]:null}
 function rawValue(obj,key){return obj&&Object.prototype.hasOwnProperty.call(obj,key)?obj[key]:undefined}
 function itemScore(state,kind,id){
  const best=record(state.best,(kind==='lesson'?'l:':kind==='song'?'s:':'a:')+id);
  const work=kind==='activity'?record(state.best,'w:'+id):null;
  const lesson=kind==='activity'?record(state.best,'l:'+id):null;
  const candidates=[best,work,lesson].filter(Boolean);
  if(candidates.length){
   const chosen=candidates.reduce((a,b)=>Number(b.acc||0)>Number(a.acc||0)?b:a);
   return {accuracy:Math.max(0,Math.min(1,Number(chosen.acc)||0)),stars:Math.max(0,Math.min(3,Number(chosen.st)||0)),attempted:true};
  }
  const theory=kind==='lesson'?rawValue(state.th,id):undefined;
  if(theory!==undefined)return {accuracy:Math.max(0,Math.min(1,Number(theory)/3)),stars:Number(theory)||0,attempted:true};
  const done=rawValue(state.done,id);
  if(done!==undefined)return {accuracy:Math.max(0,Math.min(1,Number(done)/3)),stars:Number(done)||0,attempted:true};
  return {accuracy:null,stars:0,attempted:false};
 }
 function recommendNext(state,options){
  const s=state&&typeof state==='object'?state:{},opts=options||{},now=Number(opts.now)||Date.now();
  const maxStage=Math.max(1,Math.min(8,Number(opts.maxLegacyStage)||Number(s.skip)||1));
  const track=root.GaitaCurriculum&&root.GaitaCurriculum.TRACK||[];
  const reviews=record(s.learning,'reviews')||{};
  const attempts=Array.isArray(s.learning&&s.learning.attempts)?s.learning.attempts:[];
  const candidates=[];
  track.forEach(level=>{
   if(level.legacyStageId>maxStage)return;
   const area=AREAS[level.number]||'fundamentos';
   const add=(kind,id,title)=>{
    const evidence=itemScore(s,kind,id);
    const key=(kind==='lesson'?'theory:':'')+id;
    const review=record(reviews,key)||record(reviews,id);
    const due=review&&review.dueAt?Date.parse(review.dueAt):NaN;
    const last=attempts.filter(a=>String(a.activityId)===String(id)).slice(-1)[0];
    const accuracy=last&&Number.isFinite(Number(last.accuracy))?Math.max(0,Math.min(1,Number(last.accuracy))):evidence.attempted?evidence.accuracy:null;
    const attempted=evidence.attempted||!!last;
    const dueNow=Number.isFinite(due)&&due<=now;
    const weak=accuracy!==null&&accuracy<0.8;
    candidates.push({kind,id,title,levelId:level.id,levelNumber:level.number,area,accuracy,stars:evidence.stars,attempted,dueNow,reviewDueAt:Number.isFinite(due)?new Date(due).toISOString():null,reason:dueNow?'Está na hora de revisar este conteúdo':weak?'Seu último resultado indica que esta habilidade precisa de reforço':!attempted?'Próximo conteúdo ainda não praticado':'Prática para consolidar o aprendizado'});
   };
   (level.lessonIds||[]).forEach(id=>add('lesson',id,id));
   (level.activityIds||[]).forEach(id=>add('activity',id,id));
   (level.songTitles||[]).forEach(id=>add('song',id,id));
  });
  if(!candidates.length)return null;
  const weak=candidates.filter(c=>c.attempted&&c.accuracy!==null&&c.accuracy<0.8);
  const weakAreas=weak.reduce((map,item)=>{map[item.area]=(map[item.area]||0)+1;return map;},{});
  const due=candidates.filter(c=>c.dueNow);
  let chosen;
  if(due.length)chosen=due.sort((a,b)=>(a.accuracy??1)-(b.accuracy??1)||a.levelNumber-b.levelNumber)[0];
  else if(weak.length)chosen=weak.sort((a,b)=>(weakAreas[b.area]||0)-(weakAreas[a.area]||0)||a.accuracy-b.accuracy||a.levelNumber-b.levelNumber)[0];
  else chosen=candidates.find(c=>!c.attempted)||candidates.find(c=>c.accuracy!==null&&c.accuracy<0.9)||candidates[0];
  const weaknessCount=weakAreas[chosen.area]||0;
  const reason=chosen.dueNow?chosen.reason:weaknessCount>1?'Dificuldade recorrente em '+chosen.area+': '+weaknessCount+' conteúdos abaixo de 80%':chosen.reason;
  return Object.assign({},chosen,{reason,weaknessCount,areaLabel:chosen.area,accuracyPercent:chosen.accuracy===null?null:Math.round(chosen.accuracy*100),levelTitle:(track.find(x=>x.id===chosen.levelId)||{}).title||''});
 }

 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function levelForItem(kind,id){
  const field=kind==='lesson'?'lessonIds':kind==='song'?'songTitles':'activityIds';
  return trackForEach(level=>level[field]&&level[field].some(value=>String(value)===String(id)));
 }
 function trackForEach(fn){const list=root.GaitaCurriculum&&root.GaitaCurriculum.TRACK||[];return list.find(fn)||null}
 function recordPerformance(state,attempt){
  if(!state||typeof state!=='object'||!attempt)return null;
  state.learning=state.learning&&typeof state.learning==='object'?state.learning:{};
  const learning=state.learning;
  learning.competencies=learning.competencies&&typeof learning.competencies==='object'?learning.competencies:{};
  learning.adaptive=learning.adaptive&&typeof learning.adaptive==='object'?learning.adaptive:{};
  learning.adaptive.exercises=learning.adaptive.exercises&&typeof learning.adaptive.exercises==='object'?learning.adaptive.exercises:{};
  const kind=attempt.activityType==='lesson'?'lesson':attempt.activityType==='song'?'song':'activity';
  const id=String(attempt.activityId||'');
  const level=levelForItem(kind,id);
  if(!id||!level)return null;
  const score=clamp(Number(attempt.accuracy)||0,0,1);
  const entry={activityId:id,accuracy:score,stars:clamp(Number(attempt.stars)||0,0,3),at:attempt.at||new Date().toISOString()};
  const skill=learning.competencies[level.id]&&typeof learning.competencies[level.id]==='object'?learning.competencies[level.id]:{history:[]};
  skill.history=Array.isArray(skill.history)?skill.history:[];
  skill.history.push(entry);if(skill.history.length>30)skill.history.splice(0,skill.history.length-30);
  const recent=skill.history.slice(-5),avg=recent.reduce((sum,item)=>sum+clamp(Number(item.accuracy)||0,0,1),0)/recent.length;
  const lastThree=skill.history.slice(-3);
  skill.average=avg;skill.attemptCount=skill.history.length;
  skill.mastered=skill.history.length>=5&&avg>=0.85&&lastThree.length===3&&lastThree.every(item=>Number(item.accuracy)>=0.8);
  skill.status=skill.mastered?'mastered':skill.history.length<2?'in_progress':avg<0.65?'reinforce':'developing';
  skill.lastAttemptAt=entry.at;learning.competencies[level.id]=skill;
  const ex=learning.adaptive.exercises[id]&&typeof learning.adaptive.exercises[id]==='object'?learning.adaptive.exercises[id]:{history:[],difficulty:3};
  ex.history=Array.isArray(ex.history)?ex.history:[];ex.history.push(entry);if(ex.history.length>12)ex.history.splice(0,ex.history.length-12);
  const last=ex.history.slice(-2);
  let difficulty=clamp(Number(ex.difficulty)||3,1,5);
  if(score<0.6)difficulty=Math.max(1,difficulty-1);
  else if(last.length===2&&last.every(item=>Number(item.accuracy)>=0.85))difficulty=Math.min(5,difficulty+1);
  ex.difficulty=difficulty;ex.lastAccuracy=score;ex.updatedAt=entry.at;learning.adaptive.exercises[id]=ex;
  return {levelId:level.id,levelNumber:level.number,average:avg,attemptCount:skill.attemptCount,mastered:skill.mastered,status:skill.status,difficulty};
 }
 function getSkillProgress(state,levelId){
  const skill=record(record(state&&state.learning,'competencies'),String(levelId));
  const history=skill&&Array.isArray(skill.history)?skill.history:[];
  const recent=history.slice(-5),average=recent.length?recent.reduce((sum,item)=>sum+clamp(Number(item.accuracy)||0,0,1),0)/recent.length:null;
  return {attemptCount:history.length,average,percent:average===null?0:Math.round(average*100),mastered:!!(skill&&skill.mastered),status:skill&&skill.status||'not_started'};
 }
 function getAdaptiveSettings(state,activityId,baseBpm,baseDuration){
  const learning=record(state,'learning')||{},adaptive=record(learning,'adaptive')||{},exercises=record(adaptive,'exercises')||{};
  const exercise=record(exercises,String(activityId))||{},level=levelForItem('activity',activityId);
  const skill=level?getSkillProgress(state,level.id):{average:null,mastered:false};
  let difficulty=clamp(Number(exercise.difficulty)||3,1,5);
  if(!exercise.history||!exercise.history.length){
   if(skill.average!==null&&skill.average<0.6)difficulty=2;
   else if(skill.mastered)difficulty=4;
  }
  const tempo=[0.75,0.875,1,1.1,1.2][difficulty-1];
  const spacing=[1.3,1.15,1,0.9,0.82][difficulty-1];
  return {difficulty,baseBpm:Number(baseBpm)||60,bpm:clamp(Math.round((Number(baseBpm)||60)*tempo),40,140),baseDuration:Number(baseDuration)||1,duration:Math.max(0.35,Math.round((Number(baseDuration)||1)*spacing*100)/100),skillAverage:skill.average,skillStatus:skill.status||'not_started'};
 }

 root.GaitaTeacher=Object.freeze({recommendNext,AREAS,recordPerformance,getSkillProgress,getAdaptiveSettings});
})(typeof window!=='undefined'?window:globalThis);
