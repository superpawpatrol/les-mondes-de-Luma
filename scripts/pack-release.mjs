import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const releaseName = 'luma-j01-v1.0.0';
const releaseBase = path.join(root, 'dist-release');
const outDir = path.join(releaseBase, releaseName);
const zipPath = path.join(releaseBase, `${releaseName}.zip`);

const entries = [
  'package.json',
  'package-lock.json',
  'README.md',
  'CHANGELOG.md',
  'install.bat',
  'start.bat',
  'install.sh',
  'start.sh',
  'deploy',
  'packages',
  'specs',
  'docs',
  'scripts',
  'e2e',
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.rmSync(zipPath, { force: true });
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

if (process.platform === 'win32') {
  execSync(
    `powershell -NoProfile -Command "Compress-Archive -Path '${outDir}\\*' -DestinationPath '${zipPath}' -Force"`,
    { stdio: 'inherit' }
  );
} else {
  execSync(`zip -r "${zipPath}" "${releaseName}"`, { cwd: releaseBase, stdio: 'inherit' });
}

console.log(`Archive ZIP générée : ${zipPath}`);
