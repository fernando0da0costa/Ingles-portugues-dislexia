#!/usr/bin/env node
/**
 * Valida verbs.json antes do deploy.
 * Sai com código 1 se algo estiver quebrado, e o Pages não publica.
 *
 * Rodar na mão:  node scripts/check-verbs.js
 */
const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "verbs.json");
const GRUPOS = ["base", "dia", "fala", "mov", "ti", "acad"];

let verbs;
try {
  verbs = JSON.parse(fs.readFileSync(FILE, "utf8"));
} catch (e) {
  console.error("✗ verbs.json não é JSON válido:", e.message);
  process.exit(1);
}

/**
 * Formas de passado que um verbo regular poderia ter.
 * Só serve para dar aviso — "said" e "paid" terminam em -d
 * mas não são o -ed previsível de "say" e "pay".
 */
function regularesPossiveis(base) {
  if (!base) return [];
  const ult = base.slice(-1);
  const penult = base.slice(-2, -1);
  const vogal = c => "aeiou".includes(c);
  const formas = [base + "ed"];
  if (ult === "e") formas.push(base + "d");
  if (ult === "y" && !vogal(penult)) formas.push(base.slice(0, -1) + "ied");
  if (!vogal(ult) && vogal(penult) && !"wxy".includes(ult))
    formas.push(base + ult + "ed");          // stop → stopped
  return formas;
}

const erros = [];
const avisos = [];

if (!Array.isArray(verbs) || !verbs.length) {
  erros.push("verbs.json precisa ser uma lista com pelo menos um verbo");
}

const vistos = new Map();

verbs.forEach((v, i) => {
  const onde = `[${i}] ${(v.en && v.en[0]) || "?"}`;

  if (!Array.isArray(v.en) || v.en.length !== 5)
    erros.push(`${onde}: "en" precisa ter 5 formas (base, +s, -ing, passado, acabado)`);
  if (!Array.isArray(v.pt) || v.pt.length !== 3)
    erros.push(`${onde}: "pt" precisa ter 3 formas (infinitivo, gerúndio, particípio)`);
  if (!Array.isArray(v.pres) || v.pres.length !== 5)
    erros.push(`${onde}: "pres" precisa ter 5 pessoas`);
  if (!Array.isArray(v.past) || v.past.length !== 5)
    erros.push(`${onde}: "past" precisa ter 5 pessoas`);
  if (v.irr !== 0 && v.irr !== 1)
    erros.push(`${onde}: "irr" precisa ser 0 ou 1`);
  if (!GRUPOS.includes(v.g))
    erros.push(`${onde}: grupo "${v.g}" não existe (use ${GRUPOS.join(", ")})`);

  [...(v.en || []), ...(v.pt || []), ...(v.pres || []), ...(v.past || [])].forEach(s => {
    if (typeof s !== "string" || !s.trim())
      erros.push(`${onde}: tem campo vazio`);
  });

  // base duplicada quebra a busca e o histórico
  const base = v.en && v.en[0];
  if (base) {
    if (vistos.has(base)) erros.push(`${onde}: verbo "${base}" repetido (também em ${vistos.get(base)})`);
    else vistos.set(base, onde);
  }

  if (v.irr === 0 && v.en) {
    if (v.en[3] !== v.en[4])
      avisos.push(`${onde}: marcado regular mas passado ("${v.en[3]}") e acabado ("${v.en[4]}") são diferentes — deveria ser irr: 1?`);
    else if (v.en[3] && !regularesPossiveis(v.en[0]).includes(v.en[3]))
      avisos.push(`${onde}: marcado regular mas o passado é "${v.en[3]}" — deveria ser irr: 1?`);
  }
  // irregular só é falso alarme se AS DUAS formas forem o -ed previsível.
  // show/showed/shown é irregular de verdade: só o particípio foge.
  if (v.irr === 1 && v.en && v.en[3] === v.en[4] && regularesPossiveis(v.en[0]).includes(v.en[3]))
    avisos.push(`${onde}: marcado irregular mas passado e acabado são o -ed previsível`);

  // duas entradas com a mesma tradução confundem a busca em português
  if (v.pt && v.pt[0]) {
    const k = "pt:" + v.pt[0];
    if (vistos.has(k)) avisos.push(`${onde}: tradução "${v.pt[0]}" já usada em ${vistos.get(k)}`);
    else vistos.set(k, onde);
  }
});

// ordem alfabética — a lista da tela depende dela
const bases = verbs.map(v => (v.en && v.en[0]) || "");
const ordenado = [...bases].sort((a, b) => a.localeCompare(b));
if (JSON.stringify(bases) !== JSON.stringify(ordenado))
  erros.push("a lista não está em ordem alfabética por verbo em inglês");

// relatório
const porGrupo = verbs.reduce((a, v) => ((a[v.g] = (a[v.g] || 0) + 1), a), {});
console.log(`verbs.json: ${verbs.length} verbos`);
Object.entries(porGrupo).forEach(([g, n]) => console.log(`  ${g.padEnd(6)} ${n}`));

avisos.forEach(a => console.log("⚠ " + a));

if (erros.length) {
  console.error(`\n✗ ${erros.length} erro(s):`);
  erros.forEach(e => console.error("  " + e));
  process.exit(1);
}
console.log(`\n✓ tudo certo${avisos.length ? ` (${avisos.length} aviso(s), não bloqueiam)` : ""}`);
