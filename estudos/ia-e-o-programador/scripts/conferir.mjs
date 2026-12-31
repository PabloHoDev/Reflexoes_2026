// Confere os textos contra os dados e os limites das redes. Uso: node scripts/conferir.mjs [--links]
import { readFileSync } from 'node:fs';
import { indicadores as i } from './analise.mjs';
const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const bloco = (t, titulo) => t.split(`## ${titulo}`)[1].split('```text')[1].split('```')[0].trim();
const artigo = ler('artigo.md'), post = bloco(ler('linkedin/post.md'), 'Post'), legenda = bloco(ler('instagram/legenda.md'), 'Legenda');
const n = (x) => String(Math.round(Math.abs(x)));
const v = i.vagasSoftware, e = i.empregoPorIdade.ultimo, d = i.vagasDados;
let falhas = 0;
const ok = (nome, passou, info = '') => { if (!passou) falhas++; console.log(passou ? 'ok  ' : 'ERRO', nome, info); };
const tem = (nome, texto, trecho) => ok(nome, texto.includes(trecho), `"${trecho}"`);
tem('pico', artigo, `de ${n(v.pico.v)} em fevereiro de 2022`);
tem('piso', artigo, `para ${n(v.piso.v)} em maio de 2025`);
tem('ChatGPT', artigo, `já estava em ${n(v.novembro2022.v)}`);
for (const [nome, t] of [['artigo', artigo], ['post', post]]) {
  tem(`${nome}: queda antes do ChatGPT`, t, `${n(v.parteDaQuedaAntesDoChatGPT_pct)}% da queda`);
  tem(`${nome}: recuperação`, t, `subiram ${n(v.recuperacaoDesdeOPiso_pct)}%`);
  tem(`${nome}: pré-pandemia`, t, `${n(v.contraPrePandemia_pct)}% abaixo do nível de antes`);
  tem(`${nome}: dados`, t, `${n(d.contraPrePandemia_pct)}% abaixo do nível de antes`);
}
tem('todas as vagas', artigo, `${n(v.todasAsVagas.v - 100)}% acima`);
tem('jovens', artigo, `está em ${n(e['22-25'])}`); tem('41 a 49', artigo, `está em ${n(e['41-49'])}`);
tem('post jovens', post, `caiu ${n(100 - e['22-25'])}%`); tem('post 41 a 49', post, `subiu ${n(e['41-49'] - 100)}%`);
tem('primeiro ano', artigo, `${n(i.empregoPorIdade.parteDaQueda22a25NoPrimeiroAno_pct)}% da queda máxima`);
ok('LinkedIn até 3.000', post.length <= 3000, post.length);
ok('Instagram até 2.200', legenda.length <= 2200, legenda.length);
ok('artigo até 110.000', artigo.length <= 110000, artigo.length);
ok('sem travessão', !/—/.test(artigo + post + legenda));
if (process.argv.includes('--links')) {
  const links = [...new Set([...artigo.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]))];
  await Promise.all(links.map(async (u) => {
    try { const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(25000) }); console.log(r.status === 200 ? 'ok  ' : 'ver ', r.status, u); }
    catch (x) { console.log('ver ', x.cause?.code || x.name, u); }
  }));
}
process.exitCode = falhas ? 1 : 0;
