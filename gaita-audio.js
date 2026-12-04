/* Gaita Bem-te-vi | detector de altura YIN, sem dependências externas. */
(function (root) {
  'use strict';
  function detect(samples, sampleRate, options) {
    options = options || {};
    if (!samples || samples.length < 512 || !Number.isFinite(sampleRate) || sampleRate <= 0) return null;
    const minHz = Number.isFinite(options.minHz) ? options.minHz : 100;
    const maxHz = Number.isFinite(options.maxHz) ? options.maxHz : 1800;
    const threshold = Number.isFinite(options.threshold) ? options.threshold : 0.18;
    const size = samples.length;
    let energy = 0;
    for (let i = 0; i < size; i++) energy += samples[i] * samples[i];
    const rms = Math.sqrt(energy / size);
    if (!Number.isFinite(rms) || rms < (options.minRms || 0.008)) return null;
    const minLag = Math.max(2, Math.floor(sampleRate / maxHz));
    const maxLag = Math.min(Math.floor(sampleRate / minHz), Math.floor(size / 2));
    if (maxLag <= minLag + 2) return null;
    const difference = new Float32Array(maxLag + 1);
    for (let lag = 1; lag <= maxLag; lag++) {
      let sum = 0;
      const end = size - lag;
      for (let i = 0; i < end; i++) {
        const delta = samples[i] - samples[i + lag];
        sum += delta * delta;
      }
      difference[lag] = sum;
    }
    const normalized = new Float32Array(maxLag + 1);
    normalized[0] = 1;
    let running = 0;
    for (let lag = 1; lag <= maxLag; lag++) {
      running += difference[lag];
      normalized[lag] = running > 0 ? difference[lag] * lag / running : 1;
    }
    let selected = -1;
    for (let lag = minLag; lag <= maxLag; lag++) {
      if (normalized[lag] < threshold) {
        while (lag + 1 <= maxLag && normalized[lag + 1] < normalized[lag]) lag++;
        selected = lag;
        break;
      }
    }
    if (selected < 0) {
      let best = 1;
      for (let lag = minLag; lag <= maxLag; lag++) {
        if (normalized[lag] < best) { best = normalized[lag]; selected = lag; }
      }
      if (selected < 0 || normalized[selected] > 0.25) return null;
    }
    const left = normalized[Math.max(1, selected - 1)];
    const center = normalized[selected];
    const right = normalized[Math.min(maxLag, selected + 1)];
    const denominator = 2 * (2 * center - left - right);
    const shift = denominator ? (right - left) / denominator : 0;
    const refinedLag = selected + Math.max(-0.5, Math.min(0.5, shift));
    const frequency = sampleRate / refinedLag;
    if (!Number.isFinite(frequency) || frequency < minHz || frequency > maxHz) return null;
    const confidence = Math.max(0, Math.min(1, 1 - center));
    if (confidence < (options.minConfidence || 0.78)) return null;
    const midi = 69 + 12 * Math.log2(frequency / 440);
    return { frequency, midi, confidence, rms };
  }
  function levelFromRms(value) {
    const rms = Number.isFinite(value) ? Math.max(0, value) : 0;
    const status = rms < 0.008 ? 'silence' : rms < 0.02 ? 'low' : rms <= 0.3 ? 'good' : 'high';
    return { rms, percent: Math.max(0, Math.min(100, Math.round(rms * 250))), status };
  }
  root.GaitaAudio = Object.freeze({ detect, levelFromRms, VERSION: 2 });
})(typeof window !== 'undefined' ? window : globalThis);
