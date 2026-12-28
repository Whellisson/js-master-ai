const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');

const PORT = 3417;
let proc;
before(async () => {
  proc = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore',
  });
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(`http://localhost:${PORT}/health`); if (r.ok) return; } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('servidor não subiu');
});
after(() => proc.kill());

test('GET / serve a página', async () => {
  const r = await fetch(`http://localhost:${PORT}/`);
  assert.equal(r.status, 200);
  assert.match(await r.text(), /JS Master AI/);
});
test('GET /health responde ok', async () => {
  const r = await fetch(`http://localhost:${PORT}/health`);
  assert.equal(r.status, 200);
});
test('bloqueia acesso fora de public/', async () => {
  const r = await fetch(`http://localhost:${PORT}/..%2fserver.js`);
  assert.ok([403, 404].includes(r.status));
  assert.doesNotMatch(await r.text(), /createServer/);
});
test('JSON inválido retorna 400', async () => {
  const r = await fetch(`http://localhost:${PORT}/dica`, { method: 'POST', body: 'não é json' });
  assert.equal(r.status, 400);
});
