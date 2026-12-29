#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const clientPkgPath = path.join(root, 'packages', 'client', 'package.json');
const lockPath = path.join(root, 'package-lock.json');
const indexHtmlPath = path.join(root, 'packages', 'client', 'index.html');

const errors = [];

if (!fs.existsSync(clientPkgPath)) {
  errors.push('packages/client/package.json introuvable.');
} else {
  const pkg = JSON.parse(fs.readFileSync(clientPkgPath, 'utf8'));
  const phaserVersion = pkg.dependencies?.phaser;
  if (!phaserVersion) {
    errors.push('Dépendance "phaser" absente de packages/client/package.json.');
  } else if (!/^4\.\d+\.\d+$/.test(phaserVersion)) {
    errors.push(`Version Phaser invalide ou non verrouillée exactement en 4.x : "${phaserVersion}" (attendu ex: 4.3.0).`);
  }
}

if (fs.existsSync(indexHtmlPath)) {
  const html = fs.readFileSync(indexHtmlPath, 'utf8');
  if (/https?:\/\//i.test(html)) {
    errors.push('URL externe ou CDN détecté dans packages/client/index.html.');
  }
}

if (!fs.existsSync(lockPath)) {
  errors.push('package-lock.json absent : exécutez "npm install --save-exact phaser@4.3.0 -w packages/client" puis versionnez package-lock.json.');
} else {
  const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
  const locked =
    lock.packages?.['node_modules/phaser']?.version ||
    lock.packages?.['packages/client/node_modules/phaser']?.version;
  if (!locked || !locked.startsWith('4.')) {
    errors.push(`Version Phaser verrouillée invalide dans package-lock.json : "${locked ?? 'absente'}".`);
  }
}

if (errors.length > 0) {
  console.error('ECHEC controle Phaser 4 :\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('OK : Phaser 4.x verrouillé sans CDN.');
