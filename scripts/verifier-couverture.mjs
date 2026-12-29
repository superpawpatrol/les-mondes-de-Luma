#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

function parseCsv(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const parseLine = (line) => {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
        else { inQuotes = !inQuotes; }
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };
  const headers = parseLine(lines[0]);
  return lines.slice(1).map((line, idx) => {
    const cols = parseLine(line);
    const obj = { __line: idx + 2 };
    headers.forEach((h, i) => { obj[h] = cols[i] ?? ''; });
    return obj;
  });
}

const root = process.cwd();
const couvPath = path.join(root, 'specs', 'couverture.csv');
const passPath = path.join(root, 'specs', 'passerelles.csv');

const errors = [];
const warnings = [];

const couv = parseCsv(couvPath);
const pass = parseCsv(passPath);

const idRegex = /^[A-Z0-9]+(?:-[A-Z0-9]+)+$/;
const seenIds = new Set();
const graph = new Map();

for (const row of couv) {
  if (!row.id || !idRegex.test(row.id)) {
    errors.push(`couverture.csv:${row.__line}: identifiant invalide "${row.id}"`);
  }
  if (seenIds.has(row.id)) {
    errors.push(`couverture.csv:${row.__line}: doublon d'identifiant "${row.id}"`);
  }
  seenIds.add(row.id);

  if (!row.texte_bo || !row.url || !row.url.startsWith('https://')) {
    errors.push(`couverture.csv:${row.__line}: source ou URL manquante/invalide pour "${row.id}"`);
  }
  if (!row.jeu_responsable || row.jeu_responsable === 'NON_ATTRIBUE') {
    warnings.push(`couverture.csv:${row.__line}: domaine sans jeu propriétaire pour "${row.id}" (${row.matiere} - ${row.niveau})`);
  }
  const prereqs = row.prerequis ? row.prerequis.split(';').map((s) => s.trim()).filter(Boolean) : [];
  graph.set(row.id, prereqs);
}

// Verify prerequisite existence
for (const [id, prereqs] of graph.entries()) {
  for (const p of prereqs) {
    if (!seenIds.has(p)) {
      errors.push(`couverture.csv: prérequis inconnu "${p}" référencé par "${id}"`);
    }
  }
}

// Detect cycles (DFS)
const state = new Map(); // 0=unvisited, 1=visiting, 2=visited
function dfs(node, stack) {
  state.set(node, 1);
  for (const next of graph.get(node) || []) {
    if (state.get(next) === 1) {
      errors.push(`Cycle de prérequis détecté: ${[...stack, next].join(' -> ')}`);
    } else if (!state.get(next)) {
      dfs(next, [...stack, next]);
    }
  }
  state.set(node, 2);
}
for (const id of graph.keys()) {
  if (!state.get(id)) dfs(id, [id]);
}

// Verify passerelles.csv
const seenPass = new Set();
for (const row of pass) {
  if (!row.id || !idRegex.test(row.id)) {
    errors.push(`passerelles.csv:${row.__line}: identifiant invalide "${row.id}"`);
  }
  if (seenPass.has(row.id) || seenIds.has(row.id)) {
    errors.push(`passerelles.csv:${row.__line}: doublon d'identifiant "${row.id}"`);
  }
  seenPass.add(row.id);
  if (!row.url_destination || !row.url_destination.startsWith('https://')) {
    errors.push(`passerelles.csv:${row.__line}: URL de destination invalide pour "${row.id}"`);
  }
  if (row.prerequis_source && !seenIds.has(row.prerequis_source)) {
    errors.push(`passerelles.csv:${row.__line}: prérequis source inconnu "${row.prerequis_source}"`);
  }
  if (row.isolement_bilan !== 'oui' || row.retour_libre !== 'oui') {
    errors.push(`passerelles.csv:${row.__line}: isolement_bilan et retour_libre doivent valoir "oui" pour "${row.id}"`);
  }
}

console.log(`Objectifs vérifiés: ${couv.length} | Passerelles vérifiées: ${pass.length}`);
console.log(`Erreurs bloquantes: ${errors.length} | Avertissements (domaines sans propriétaire): ${warnings.length}`);
if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
