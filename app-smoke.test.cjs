// Smoke tests do aplicativo, sem dependências externas.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.webmanifest'), 'utf8'));
const serviceWorker = fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8');

const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(inlineScripts.length, 1, 'O app deve ter um script inline principal');
const appScript = inlineScripts[0][1];
assert.doesNotThrow(() => new vm.Script(appScript, { filename: 'index.html:inline-script' }), 'JavaScript principal deve ser sintaticamente válido');

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'IDs HTML não podem estar duplicados');
const refs = [...html.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
const missing = [...new Set(refs.filter(id => !ids.includes(id)))];
assert.deepEqual(missing, [], 'Toda chamada $(id) deve apontar para um elemento HTML existente');

assert.match(appScript, /state\.best=Object\.fromEntries/, 'Progresso de músicas precisa ser normalizado');
assert.match(appScript, /state\.chk=Object\.fromEntries/, 'Autoavaliações precisam ser normalizadas');
assert.match(appScript, /state\.cals=Object\.fromEntries/, 'Calibrações precisam ser normalizadas');
assert.match(appScript, /state\.xp=clampNumber\(state\.xp,0,1000000000,0\)/, 'XP inválido precisa ser limitado');
assert.match(appScript, /const BD=\{d:\{1:\[1,2\].*5:\[1\]/, 'Mapa precisa incluir os bends dos furos 1 e 5');
assert.match(appScript, /id:'w8',t:'Bends nos furos 1 e 5'/, 'Exercício de bends precisa estar na trilha');
assert.match(appScript, /if\(!notes\.length\)\{toast\(/, 'Música sem notas compatíveis deve ser tratada');

function extractSimpleFunction(source, name) {
  const start = source.indexOf('function ' + name + '(');
  assert.notEqual(start, -1, 'Função ' + name + ' não encontrada');
  const brace = source.indexOf('{', start);
  let depth = 0, quote = null, escaped = false;
  for (let i = brace; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '\`') { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error('Bloco da função ' + name + ' não terminou');
}
const scoreSandbox = { hits: 0, errs: 0, vib: () => {}, mHit: () => {}, mMiss: () => {} };
vm.createContext(scoreSandbox);
vm.runInContext(extractSimpleFunction(appScript, 'setHit'), scoreSandbox);
vm.runInContext(extractSimpleFunction(appScript, 'setBad'), scoreSandbox);
const note = { s: 'p' };
scoreSandbox.setBad(note);
assert.equal(scoreSandbox.errs, 1);
scoreSandbox.setHit(note);
assert.equal(note.s, 'ok');
assert.equal(scoreSandbox.errs, 0, 'Erro provisório deve ser corrigido quando a nota fica certa');
assert.equal(scoreSandbox.hits, 1);
scoreSandbox.setHit(note);
assert.equal(scoreSandbox.hits, 1, 'A mesma nota não pode pontuar duas vezes');

assert.equal(manifest.display, 'standalone');
assert.equal(manifest.name, 'Gaita Bem-te-vi');
assert.ok(manifest.icons.some(icon => icon.src === 'bem-te-vi-icon.jpg' && icon.type === 'image/jpeg'));
assert.ok(serviceWorker.includes("'v22'"), 'Cache offline deve ser renovado');
assert.match(serviceWorker, /AbortController/);
assert.match(serviceWorker, /bem-te-vi-icon\.jpg/);
assert.match(serviceWorker, /gaita-audio\.js/);
assert.match(html, /gaita-audio\.js/);
assert.match(html, /rel="icon" type="image\/jpeg"/, 'Favicon precisa apontar para a arte original');
assert.match(appScript, /window\.__gaitaHandleBack=function\(\)/, 'O botão voltar nativo deve delegar a navegação ao app');
assert.match(html, /id="navFlight"/, 'A camada de voo do mascote deve existir');
assert.match(html, /@keyframes mascotScreenFlight/, 'A troca de tela deve animar o voo de ida e volta do mascote');
assert.match(appScript, /setTimeout\\(change,460\\)/, 'A tela deve mudar durante o voo do mascote');
assert.match(appScript, /navBusy=true/, 'Toques repetidos devem ser bloqueados durante a animação');
const androidWorkflow = fs.readFileSync(path.join(__dirname, '.github/workflows/android-apk.yml'), 'utf8');
assert.match(androidWorkflow, /MainActivity\.java/, 'Build Android deve instalar o tratamento de voltar nativo');
assert.match(androidWorkflow, /bem-te-vi-icon\.jpg/, 'Build Android deve gerar o ícone nativo a partir da arte original');
assert.match(html, /id="micDevice"/, 'Afinador deve permitir selecionar a entrada de áudio');
assert.match(html, /id="micLevelBar"/, 'Afinador deve mostrar nível do microfone');
assert.match(html, /minHz:100/, 'Detector integrado deve aceitar notas graves');
assert.match(html, /evaluatePlacement\(scores\)/, 'Diagnóstico deve integrar o nivelamento pedagógico');
assert.match(html, /'d1','d2','d3','d4','d5','d6','d7','d8'/, 'Diagnóstico deve avaliar oito etapas');

console.log('OK: estrutura, JavaScript, dados persistidos, pontuação, mapa de bends, PWA e fallback offline.');
