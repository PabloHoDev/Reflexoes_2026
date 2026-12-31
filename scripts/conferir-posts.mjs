// Confere todos os posts que têm dados/. Uso: node scripts/conferir-posts.mjs
// Em cada um: 1) recalcula os indicadores e compara com o indicadores.json guardado;
// 2) roda o scripts/conferir.mjs do post, que compara os textos com esses números.
// Post novo com dados/ e sem esses dois scripts reprova.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const posts = resolve(fileURLToPath(new URL('../posts', import.meta.url)));
const comDados = existsSync(posts)
  ? readdirSync(posts).sort().filter((p) => existsSync(join(posts, p, 'dados')))
  : [];
const rodar = (arquivo, stdio) => spawnSync(process.execPath, [arquivo], { stdio }).status === 0;
let falhas = 0;
const erro = (texto) => { falhas++; console.log('ERRO', texto); };

for (const post of comDados) {
  console.log(`\n== ${post}`);
  const analise = join(posts, post, 'scripts', 'analise.mjs');
  const conferir = join(posts, post, 'scripts', 'conferir.mjs');
  const indicadores = join(posts, post, 'dados', 'indicadores.json');
  const faltando = [analise, conferir, indicadores].filter((a) => !existsSync(a));
  if (faltando.length) { erro(`falta ${faltando.join(', ')}`); continue; }

  const guardado = readFileSync(indicadores, 'utf8');
  const calculou = rodar(analise, ['ignore', 'ignore', 'inherit']);
  const recalculado = readFileSync(indicadores, 'utf8');
  writeFileSync(indicadores, guardado); // a conferência não altera arquivos
  if (!calculou) erro('scripts/analise.mjs falhou');
  else if (guardado.replaceAll('\r\n', '\n') !== recalculado.replaceAll('\r\n', '\n')) {
    erro('indicadores.json não bate com as bases: rode scripts/analise.mjs e revise os textos');
  } else console.log('ok   indicadores.json bate com as bases');

  if (!rodar(conferir, 'inherit')) erro('scripts/conferir.mjs reprovou');
}
console.log(comDados.length ? `\n${comDados.length} post(s) com dados, ${falhas} falha(s).` : 'Nenhum post com dados ainda.');
process.exitCode = falhas ? 1 : 0;
