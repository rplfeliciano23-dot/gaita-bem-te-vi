const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(require.resolve('./gaita-audio.js'), 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const detector = context.window.GaitaAudio.detect;
function tone(hz, rate = 44100, size = 4096, amplitude = 0.2) {
  return Float32Array.from({ length: size }, (_, i) => amplitude * Math.sin(2 * Math.PI * hz * i / rate));
}
for (const hz of [110, 174.61, 196, 261.63, 329.63, 440, 659.25, 880]) {
  const result = detector(tone(hz), 44100);
  assert.ok(result, 'deve detectar ' + hz + ' Hz');
  assert.ok(Math.abs(result.frequency - hz) / hz < 0.025, 'erro de frequência em ' + hz + ' Hz');
  assert.ok(result.confidence >= 0.78);
}
assert.equal(detector(new Float32Array(4096), 44100), null, 'silêncio não deve virar nota');
assert.equal(detector(new Float32Array(128), 44100), null, 'janela curta deve ser rejeitada');
assert.equal(detector(tone(80), 44100), null, 'frequência fora da faixa deve ser rejeitada');
assert.equal(context.window.GaitaAudio.levelFromRms(0).status, 'silence');
assert.equal(context.window.GaitaAudio.levelFromRms(0.012).status, 'low');
assert.equal(context.window.GaitaAudio.levelFromRms(0.08).status, 'good');
assert.equal(context.window.GaitaAudio.levelFromRms(0.4).status, 'high');
console.log('OK: detector YIN, notas sintéticas, confiança e rejeição de silêncio.');
