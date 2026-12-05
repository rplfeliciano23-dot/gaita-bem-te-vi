/* Gaita Bem-te-vi | mapa curricular aditivo
 * Versão 1: organiza os 8 estágios legados em 10 níveis pedagógicos.
 * Não altera estado, progresso, IDs de atividades nem regras de desbloqueio.
 */
(function (root) {
  'use strict';

  const VERSION = 1;

  const LEGACY_STAGES = [
    { id: 1, title: 'Fundamentos' },
    { id: 2, title: 'Controle e musicalidade' },
    { id: 3, title: 'Técnicas intermediárias' },
    { id: 4, title: 'Harmonia e posições' },
    { id: 5, title: 'Nível avançado' },
    { id: 6, title: 'Técnicas profissionais' },
    { id: 7, title: 'Domínio musical' },
    { id: 8, title: 'Performance' }
  ];

  const TRACK = [
    {
      id: 'level-01', number: 1, title: 'Fundamentos e instrumento', legacyStageId: 1,
      objective: 'Conhecer a gaita, sua anatomia, pegada, cuidados, respiração e embocadura.',
      lessonIds: ['t1', 't2', 't3', 't4', 't7'],
      activityIds: ['l1', 'l2', 'w1', 'w2'],
      songTitles: []
    },
    {
      id: 'level-02', number: 2, title: 'Primeiras notas e leitura', legacyStageId: 1,
      objective: 'Produzir notas limpas, localizar os dez furos, alternar sopro e aspiração e ler tablaturas simples.',
      lessonIds: ['t5', 't8', 't18', 'g1'],
      activityIds: ['l3', 'l4', 'l5'],
      songTitles: ['Mary Had a Little Lamb', 'Hot Cross Buns']
    },
    {
      id: 'level-03', number: 3, title: 'Coordenação e precisão', legacyStageId: 2,
      objective: 'Controlar transições entre sopro e aspiração e saltos entre furos.',
      lessonIds: ['t9', 'g9'],
      activityIds: ['a_alt', 'w3', 'w4'],
      songTitles: ['Twinkle Twinkle Little Star']
    },
    {
      id: 'level-04', number: 4, title: 'Ritmo e musicalidade', legacyStageId: 2,
      objective: 'Executar escalas, articulação, dinâmica e melodias em tempo estável.',
      lessonIds: ['t20'],
      activityIds: ['l6', 'a_esc', 'a_art'],
      songTitles: ['Row Row Row Your Boat', 'Ode à Alegria']
    },
    {
      id: 'level-05', number: 5, title: 'Técnicas intermediárias', legacyStageId: 3,
      objective: 'Desenvolver bends, vibrato, concha das mãos, bloqueio de língua, trinados e improvisação inicial.',
      lessonIds: ['t6', 't13', 't12', 't10', 't11'],
      activityIds: ['l7', 'l8', 'w6', 'w5', 'w8', 'a_trill'],
      songTitles: ['London Bridge', 'Au Clair de la Lune']
    },
    {
      id: 'level-06', number: 6, title: 'Harmonia e posições', legacyStageId: 4,
      objective: 'Compreender intervalos, escalas, campo harmônico, posições e acompanhamento de blues.',
      lessonIds: ['g4', 'g5', 'g6', 'g17', 't22'],
      activityIds: ['a_pent', 'w7', 'a_pos3', 'a_blues12', 'd9'],
      songTitles: ['Pentatônica de Dó (original)', 'Blues Lento em G (original)', 'Escada do Blues (original)']
    },
    {
      id: 'level-07', number: 7, title: 'Técnica avançada', legacyStageId: 5,
      objective: 'Aprimorar bends, blow bends, oitavas, articulações avançadas, fraseado e solos.',
      lessonIds: ['t16', 't21', 'g8'],
      activityIds: ['a_b3', 'l9', 'a_b10'],
      songTitles: ['Noite Feliz (Silent Night)', 'Saltos de Furos (original)']
    },
    {
      id: 'level-08', number: 8, title: 'Técnicas profissionais e cromatismo', legacyStageId: 6,
      objective: 'Estudar overblows, overdraws, cromatismo, modos, transposição, improvisação e timbre.',
      lessonIds: ['t17', 'g7'],
      activityIds: ['a_mix', 'a_min', 'a_phr'],
      songTitles: []
    },
    {
      id: 'level-09', number: 9, title: 'Ouvido e fluência musical', legacyStageId: 7,
      objective: 'Tirar melodias de ouvido, improvisar em diferentes tons, acompanhar outros músicos e criar arranjos.',
      lessonIds: ['g18', 'g11', 'g10'],
      activityIds: ['a_ear1', 'a_ear2', 'a_ear3'],
      songTitles: ['Chamada e Resposta (original)']
    },
    {
      id: 'level-10', number: 10, title: 'Repertório e performance', legacyStageId: 8,
      objective: 'Consolidar repertório, interpretação, consistência técnica, gravação e apresentação.',
      lessonIds: ['g14', 'g15', 'g12', 'g13', 'g16'],
      activityIds: [],
      songTitles: ['Ode à Alegria', 'Jingle Bells (refrão)', 'Parabéns pra Você', 'Noite Feliz (Silent Night)', 'Twinkle Twinkle Little Star', 'Frère Jacques', 'Row Row Row Your Boat', 'London Bridge'],
      songStars: 3
    }
  ];

  const HARMONY_DIAGNOSTIC = {
    id: 'harmony-positions',
    activityId: 'd9',
    title: 'Avaliação de harmonia e posições',
    practiceWeight: 0.7,
    theoryWeight: 0.3,
    questions: [
      {
        prompt: 'Em uma gaita diatônica afinada em Dó, qual é a tonalidade da 2ª posição?',
        options: ['Dó maior', 'Sol maior', 'Ré maior'],
        answer: 1
      },
      {
        prompt: 'A 2ª posição é construída a partir de qual grau em relação ao tom da gaita?',
        options: ['Tônica', 'Quinta justa', 'Oitava acima'],
        answer: 1
      },
      {
        prompt: 'Em Sol, qual sequência representa a progressão I–IV–V básica?',
        options: ['Sol – Dó – Ré', 'Dó – Fá – Sol', 'Ré – Sol – Lá'],
        answer: 0
      }
    ]
  };

  function deepFreeze(value) {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(key => deepFreeze(value[key]));
    return Object.freeze(value);
  }

  deepFreeze(LEGACY_STAGES);
  deepFreeze(TRACK);
  deepFreeze(HARMONY_DIAGNOSTIC);

  function normalizeLevelId(value) {
    if (Number.isInteger(value)) return 'level-' + String(value).padStart(2, '0');
    return typeof value === 'string' ? value.trim() : '';
  }

  function getLevel(value) {
    const id = normalizeLevelId(value);
    return TRACK.find(level => level.id === id) || null;
  }

  function getLevelsForLegacyStage(stageId) {
    const id = Number(stageId);
    if (!Number.isInteger(id)) return [];
    return TRACK.filter(level => level.legacyStageId === id);
  }

  function getSourceStageForLevel(value) {
    const level = getLevel(value);
    return level ? LEGACY_STAGES.find(stage => stage.id === level.legacyStageId) || null : null;
  }

  function getCrosswalk() {
    return LEGACY_STAGES.map(stage => Object.freeze({
      id: stage.id,
      title: stage.title,
      levels: getLevelsForLegacyStage(stage.id).map(level => level.id)
    }));
  }

  function validate() {
    if (TRACK.length !== 10 || LEGACY_STAGES.length !== 8) return false;
    const ids = TRACK.map(level => level.id);
    const numbers = TRACK.map(level => level.number);
    if (new Set(ids).size !== TRACK.length || new Set(numbers).size !== TRACK.length) return false;
    if (numbers.some((number, index) => number !== index + 1)) return false;
    if (TRACK.some(level => !LEGACY_STAGES.some(stage => stage.id === level.legacyStageId))) return false;
    return LEGACY_STAGES.every(stage => getLevelsForLegacyStage(stage.id).length > 0);
  }

  function isRecord(value) {
    return !!value && typeof value === 'object' && !Array.isArray(value);
  }

  // Migração aditiva e idempotente: nunca renomeia ou remove chaves legadas.
  function migrateState(input) {
    const state = isRecord(input) ? JSON.parse(JSON.stringify(input)) : {};
    const learning = isRecord(state.learning) ? state.learning : {};
    const previous = isRecord(learning.curriculum) ? learning.curriculum : {};
    learning.curriculum = Object.assign({}, previous);
    learning.curriculum.schemaVersion = Math.max(
      VERSION,
      Number(learning.curriculum.schemaVersion) || 0
    );
    if (!learning.curriculum.progressMode) {
      learning.curriculum.progressMode = 'derived-from-legacy';
    }
    state.learning = learning;
    return state;
  }

  function storedStars(state, kind, id) {
    const source = isRecord(state) ? state : {};
    const best = isRecord(source.best) ? source.best : {};
    const done = isRecord(source.done) ? source.done : {};
    const theory = isRecord(source.th) ? source.th : {};
    const prefixes = kind === 'song' ? ['s:'] : kind === 'lesson' ? ['l:'] : ['l:', 'w:', 'a:'];
    const bestStars = prefixes.reduce((highest, prefix) => {
      const record = best[prefix + id];
      const value = record && Number.isFinite(Number(record.st)) ? Number(record.st) : 0;
      return Math.max(highest, value);
    }, 0);
    const clampStars = value => Math.max(0, Math.min(3, Number(value) || 0));
    const legacyDone = clampStars(done[id]);
    const theoryDone = kind === 'lesson' ? clampStars(theory[id]) : 0;
    return Math.max(legacyDone, theoryDone, clampStars(bestStars));
  }

  // O progresso dos novos níveis é calculado em leitura a partir dos IDs antigos.
  // Nenhum score de nível novo é salvo por cima dos registros que já existem.
  function getLevelProgress(state, value) {
    const level = getLevel(value);
    if (!level) return null;
    const items = [];
    (level.lessonIds || []).forEach(id => items.push({ kind: 'lesson', id, stars: storedStars(state, 'lesson', id), required: 1 }));
    (level.activityIds || []).forEach(id => items.push({ kind: 'activity', id, stars: storedStars(state, 'activity', id), required: 1 }));
    (level.songTitles || []).forEach(title => items.push({ kind: 'song', id: title, stars: storedStars(state, 'song', title), required: level.songStars || 1 }));
    const completed = items.filter(item => item.stars >= item.required).length;
    const total = items.length;
    return {
      levelId: level.id,
      completed,
      total,
      percent: total ? Math.round(completed / total * 100) : 0,
      isComplete: total > 0 && completed === total,
      items
    };
  }

  root.GaitaCurriculum = Object.freeze({
    VERSION,
    LEGACY_STAGES,
    TRACK,
    getLevel,
    getLevelsForLegacyStage,
    getSourceStageForLevel,
    getCrosswalk,
    getLevelProgress,
    migrateState,
    HARMONY_DIAGNOSTIC,
    validate
  });
})(typeof window !== 'undefined' ? window : globalThis);
