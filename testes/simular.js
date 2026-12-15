// Serve a página com um banco de mentira, em memória, e casos fictícios.
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
function banco() {
  const hoje = new Date().toLocaleDateString('sv');
  const c = (consultor, conta, tipo, titulo, n) => ({ ficha: { consultor, conta, tipo, titulo, fato: n + ' registros' }, oc: Array.from({ length: n }, (_, i) => ({ d: hoje, t: 'Registro ' + (i + 1) })), hist: [], quebras: 0, rev: '', arq: false, inicio: hoje });
  const D = new Map(Object.entries({ a: c('Consultor A', 'Loja Um', '3', 'Curva A sem estoque', 3), b: c('Consultor A', 'Loja Dois', '3', 'Full sem estoque', 2), c: c('Consultor B', 'Loja Três', '1', 'Imagem errada', 1), d: c('', 'Loja Quatro', '2', 'Anúncio banido', 2) }));
  const L = [], copia = x => JSON.parse(JSON.stringify(x));
  const junta = (a, b) => { for (const k in b) a[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? junta(a[k] || {}, b[k]) : b[k]; return a; };
  const avisa = () => L.forEach(f => f({ metadata: { fromCache: false }, docs: [...D].map(([id, d]) => ({ id, data: () => copia(d) })) }));
  const doc = id => ({ id, set: async d => { D.set(id, copia(d)); avisa(); }, update: async d => { D.set(id, junta(copia(D.get(id)), d)); avisa(); } });
  const col = { doc: () => doc('n' + D.size), limit: () => col, onSnapshot: f => { L.push(f); setTimeout(avisa); } };
  window.claude = { use: async k => k === 'db' ? { doc: p => doc(p.split('/')[1]), collection: () => col } : { can: async () => true } };
}
http.createServer((q, r) => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  r.end(html.replace('</style>', () => `</style><script>(${banco})()</script>`));
}).listen(8799, '127.0.0.1', () => console.log('Simulação em http://localhost:8799 (Ctrl+C para parar)'));
