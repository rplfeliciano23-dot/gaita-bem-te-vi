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
      id: 'level-01',
      number: 1,
      title: 'Fundamentos e instrumento',
      legacyStageId: 1,
      objective: 'Conhecer a gaita, sua anatomia, pegada, cuidados, respiração e embocadura.'
    },
    {
      id: 'level-02',
      number: 2,
      title: 'Primeiras notas e leitura',
      legacyStageId: 1,
      objective: 'Produzir notas limpas, localizar furos, alternar sopro e aspiração e ler tablaturas simples.'
    },
    {
      id: 'level-03',
      number: 3,
      title: 'Coordenação e precisão',
      legacyStageId: 2,
      objective: 'Controlar transições entre sopro e aspiração e saltos entre furos.'
    },
    {
      id: 'level-04',
      number: 4,
      title: 'Ritmo e musicalidade',
      legacyStageId: 2,
      objective: 'Executar escalas, articulação, dinâmica e melodias em tempo estável.'
    },
    {
      id: 'level-05',
      number: 5,
      title: 'Técnicas intermediárias',
      legacyStageId: 3,
      objective: 'Desenvolver bends, vibrato, concha das mãos, bloqueio de língua, trinados e improvisação inicial.'
    },
    {
      id: 'level-06',
      number: 6,
      title: 'Harmonia e posições',
      legacyStageId: 4,
      objective: 'Compreender intervalos, escalas, campo harmônico, posições e acompanhamento de blues.'
    },
    {
      id: 'level-07',
      number: 7,
      title: 'Técnica avançada',
      legacyStageId: 5,
      objective: 'Aprimorar bends, blow bends, oitavas, articulações avançadas, fraseado e solos.'
    },
    {
      id: 'level-08',
      number: 8,
      title: 'Técnicas profissionais e cromatismo',
      legacyStageId: 6,
      objective: 'Estudar overblows, overdraws, cromatismo, modos, transposição, improvisação e timbre.'
    },
    {
      id: 'level-09',
      number: 9,
      title: 'Ouvido e fluência musical',
      legacyStageId: 7,
      objective: 'Tirar melodias de ouvido, improvisar em diferentes tons, acompanhar outros músicos e criar arranjos.'
    },
    {
      id: 'level-10',
      number: 10,
      title: 'Repertório e performance',
      legacyStageId: 8,
      objective: 'Consolidar repertório, interpretação, consistência técnica, gravação e apresentação.'
    }
  ];

  function deepFreeze(value) {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(key => deepFreeze(value[key]));
    return Object.freeze(value);
  }

  deepFreeze(LEGACY_STAGES);
  deepFreeze(TRACK);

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

  root.GaitaCurriculum = Object.freeze({
    VERSION,
    LEGACY_STAGES,
    TRACK,
    getLevel,
    getLevelsForLegacyStage,
    getSourceStageForLevel,
    getCrosswalk,
    validate
  });
})(typeof window !== 'undefined' ? window : globalThis);
