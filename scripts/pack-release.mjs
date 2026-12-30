import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'dist-release', 'luma-j01-v1.0.0');
const entries = [
  'package.json',
  'package-lock.json',
  'README.md',
  'packages',
  'specs',
  'docs',
  'scripts',
  'e2e',
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const entry of entries) {
  const src = path.join(root, entry);
  if (fs.existsSync(src)) {
    fs.cpSync(src, path.join(outDir, entry), {
      recursive: true,
      filter: (p) => !p.includes('node_modules') && !p.includes('.git'),
    });
  }
}

console.log(`Archive prête dans : ${outDir}`);
