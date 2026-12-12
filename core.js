'use strict';
(function () {
  function integer(value, min, max) {
    if (!Number.isSafeInteger(value) || value < min || value > max) throw new Error('Informe um número inteiro válido.');
    return value;
  }
  function capacity(seats, stops) {
    integer(seats, 1, 1000);
    if (!Array.isArray(stops) || stops.length > 100) throw new Error('Lista de paradas inválida.');
    const total = stops.reduce((sum, count) => sum + integer(count, 0, 1000), 0);
    return { total, remaining: Math.max(seats - total, 0), excess: Math.max(total - seats, 0), fits: total <= seats };
  }
  function attendance(states) {
    if (!Array.isArray(states) || states.length > 1000) throw new Error('Lista de presença inválida.');
    const result = { present: 0, absent: 0, pending: 0 };
    for (const state of states) {
      if (!['present', 'absent', 'pending'].includes(state)) throw new Error('Estado inválido.');
      result[state]++;
    }
    return result;
  }
  const api = Object.freeze({ capacity, attendance });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else globalThis.Trajeto = api;
})();
