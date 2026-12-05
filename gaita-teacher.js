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
 root.GaitaTeacher=Object.freeze({recommendNext,AREAS});
})(typeof window!=='undefined'?window:globalThis);
