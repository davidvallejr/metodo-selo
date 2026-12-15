// Testa as regras reais do index.html, sem navegador e sem cópia do código.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const trecho = (a, b) => { const i = html.indexOf(a), f = html.indexOf(b, i); assert(i >= 0 && f > i, `não achei o trecho ${a}`); return html.slice(i, f); };
const { gate, prazo, uteis, qf, reabre } = new Function(
  trecho('let K={}', 'function draw()') + trecho('const SEM=', 'const norm=') +
  'const vazio=()=>"";' + trecho('const limpa=', 'async function voltou') + 'return{gate,prazo,uteis,qf,reabre}')();

const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('sv'); };
const S = { conta: 'Loja Exemplo', fato: '3 vendas', cont: 'pausado', avisou: true };
const E = { ...S, pqs: 'a\nb\nc', causa: 'SKU repetido', marca: 'Fato', prova: 'link', t1: true, t2: true, t3: true };
const L = { ...E, corr: 'ok', iguais: '0', trava: 'campo único', forca: 'Bloqueia', teste: 'ok' };
const O = { ...L, data: dia(-31), num: '0', d7: true, d15: true, d30: true };
const caso = (ficha, x) => ({ ficha, oc: [{}], hist: [], quebras: 0, inicio: '2026-12-18', ...x });
const etapa = c => gate(qf(c.ficha), c).s;

test('cada etapa só avança com prova', () => {
  assert.equal(etapa(caso({})), 'Aberto');
  assert.equal(etapa(caso(S)), 'Contido, sem causa provada');
  assert.equal(etapa(caso(E)), 'Causa provada, sem trava');
  assert.equal(etapa(caso(L)), 'Lacrado, em observação');
  assert.equal(etapa(caso(O)), 'Selado');
});
test('barra culpa, hipótese, memória e selo antes de 30 dias', () => {
  assert.equal(etapa(caso({ ...E, causa: 'falta de atenção' })), 'Contido, sem causa provada');
  assert.equal(etapa(caso({ ...E, marca: 'Hipótese' })), 'Contido, sem causa provada');
  assert.equal(etapa(caso({ ...L, forca: 'x' })), 'Causa provada, sem trava');
  assert.equal(etapa(caso({ ...O, data: dia(-10) })), 'Lacrado, em observação');
});
test('problema que volta exige mais', () => {
  const duas = { oc: [{}, {}] };
  assert.equal(etapa(caso(L, duas)), 'Contido, sem causa provada');
  assert.equal(etapa(caso({ ...L, volta: 'não testamos', forca: 'Avisa antes' }, duas)), 'Lacrado, em observação');
  assert.equal(etapa(caso({ ...L, volta: 'não testamos', forca: 'Avisa antes' }, { ...duas, quebras: 1 })), 'Causa provada, sem trava');
});
test('reabrir volta para a causa e guarda o que falhou', () => {
  const r = reabre(caso(O), 'Lacre quebrado.');
  assert.equal(etapa(caso({ ...O, ...r.ficha })), 'Contido, sem causa provada');
  assert.match(r.hist[0].t, /SKU repetido.*campo único/);
});
test('prazos pulam o fim de semana e seguem os dias 7, 15 e 30', () => {
  const p = c => prazo(c, qf(c.ficha), gate(qf(c.ficha), c));
  assert.equal(uteis('2026-12-18', 1), '2026-12-21');
  assert.equal(p(caso({})), '2026-12-18');
  assert.equal(p(caso(S)), '2026-12-22');
  assert.equal(p(caso(E)), '2026-12-25');
  assert.equal(p(caso({ ...L, data: '2026-12-01', d7: true })), '2026-12-16');
  assert.equal(p(caso(O)), '');
});
