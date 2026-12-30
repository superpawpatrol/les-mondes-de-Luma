import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildApp } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..', '..');

const allowLan = process.env.LUMA_ALLOW_LAN === '1';
const host = allowLan ? '0.0.0.0' : '127.0.0.1';
const port = Number(process.env.LUMA_PORT ?? process.env.PORT ?? 4173);
const dbPath = process.env.LUMA_DB_PATH ?? path.resolve(repoRoot, 'data', 'luma.sqlite');
const adminPin = process.env.LUMA_ADMIN_PIN ?? '1234';
const clientDistDir = path.resolve(repoRoot, 'packages', 'client', 'dist');

const { app } = buildApp({ dbPath, adminPin, clientDistDir });
app.listen({ host, port }).then(() => {
  console.log(`Les Mondes de Luma actif sur http://${host}:${port} (LAN=${allowLan ? 'oui' : 'non'})`);
});
