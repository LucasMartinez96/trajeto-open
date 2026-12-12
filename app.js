'use strict';
const $ = id => document.getElementById(id);
function calculate() {
  try {
    const raw = $('stops').value.trim();
    const entries = raw.split(',').map(s => s.trim());
    if (raw && entries.some(s => !/^\d+$/.test(s))) throw new Error('Use apenas números separados por vírgulas.');
    const r = Trajeto.capacity(Number($('seats').value), raw ? entries.map(Number) : []);
    $('capacity').textContent = `Total: ${r.total} · Vagas livres: ${r.remaining} · ${r.fits ? 'Dentro da capacidade' : 'Excesso: ' + r.excess}`;
  } catch (err) { $('capacity').textContent = err.message; }
}
const selects = [];
for (let i = 1; i <= 3; i++) {
  const label = document.createElement('label');
  label.textContent = `Passageiro fictício ${i}`;
  const select = document.createElement('select');
  select.id = `sample-${i}`;
  label.htmlFor = select.id;
  for (const [value, title] of [['pending','Pendente'],['present','Presente'],['absent','Ausente']]) {
    const option = document.createElement('option'); option.value = value; option.textContent = title; select.append(option);
  }
  selects.push(select); select.addEventListener('change', summarize); $('attendance').append(label, select);
}
function summarize() {
  const r = Trajeto.attendance(selects.map(s => s.value));
  $('summary').textContent = `Presentes: ${r.present} · Ausentes: ${r.absent} · Pendentes: ${r.pending}`;
}
$('calculate').addEventListener('click', calculate);
$('reset').addEventListener('click', () => { selects.forEach(s => s.value = 'pending'); $('seats').value = '15'; $('stops').value = '4, 3, 5'; calculate(); summarize(); });
calculate(); summarize();
