// Confere os textos contra os dados e os limites das redes. Uso: node scripts/conferir.mjs [--links]
import { readFileSync } from 'node:fs';
import { indicadores as i, ler as csv } from './analise.mjs';
const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const bloco = (t, titulo) => t.split(`## ${titulo}`)[1].split('```text')[1].split('```')[0].trim();
const artigo = ler('medium/artigo.md'), posts = ['1-capa', '2-vagas', '3-idade', '4-profissoes'].map((p) => bloco(ler(`linkedin/${p}.md`), 'Post')), [, vagas, idade, prof] = posts, legenda = bloco(ler('instagram/legenda.md'), 'Legenda');
const n = (x) => String(Math.round(Math.abs(x)));
const v = i.vagasSoftware, e = i.empregoPorIdade.ultimo, d = i.vagasDados;
let falhas = 0;
const ok = (nome, passou, info = '') => { if (!passou) falhas++; console.log(passou ? 'ok  ' : 'ERRO', nome, info); };
const tem = (nome, texto, trecho) => ok(nome, texto.includes(trecho), `"${trecho}"`);
tem('pico', artigo, `de ${n(v.pico.v)} em fevereiro de 2022`);
tem('piso', artigo, `para ${n(v.piso.v)} em maio de 2025`);
tem('ChatGPT', artigo, `já estava em ${n(v.novembro2022.v)}`);
for (const [nome, t] of [['artigo', artigo], ['post 2', vagas]]) {
  ok(`${nome}: queda antes do ChatGPT`, /cerca de metade da queda/i.test(t));
  tem(`${nome}: pré-pandemia`, t, `${n(v.contraPrePandemia_pct)}% abaixo do nível de antes`);
}
for (const [nome, t] of [['artigo', artigo], ['post 2', vagas], ['post 4', prof]]) tem(`${nome}: vagas de dados`, t, `${n(d.contraPrePandemia_pct)}% abaixo do nível de antes`);
for (const x of [`saiu de 234`.replace('234', n(v.pico.v)), `para ${n(v.piso.v)}`, `para ${n(v.novembro2022.v)}`, 'cerca de um terço', `${n(v.todasAsVagas.v - 100)}% acima`]) tem('post 2', vagas, x);
const bls = Object.fromEntries(csv('projecoes-bls-2025-2035.csv').map((l) => [l.codigo, n(l.variacao_pct)]));
for (const x of [`queda de ${bls['15-1251']}%`, `Alta de ${bls['15-1252']}%`, `cresce ${bls['15-1212']}%`, `cresce ${bls['15-1243']}%`, `com ${bls['15-2051']}%`]) tem('post 4', prof, x);
const perto = (x, alvo, folga) => Math.abs(x - alvo) <= folga;
ok('"cerca de metade" vale por dia e por mês', perto(v.parteDaQuedaAntesDoChatGPT_pct, 50, 5) && perto(v.parteDaQuedaAntesDoChatGPT_mediaMensal_pct, 50, 5));
ok('"cerca de um terço" vale por dia e por mês', perto(v.recuperacaoDesdeOPiso_pct, 33, 4) && perto(v.recuperacao_mediaMensal_pct, 33, 4));
tem('artigo: dois cortes', artigo, `${n(v.parteDaQuedaAntesDoChatGPT_pct)}% usando o valor de cada dia, ${n(v.parteDaQuedaAntesDoChatGPT_mediaMensal_pct)}% usando a média`);
tem('artigo: recuperação', artigo, `subiram ${n(v.recuperacaoDesdeOPiso_pct)}%`);
tem('todas as vagas', artigo, `${n(v.todasAsVagas.v - 100)}% acima`);
tem('jovens', artigo, `está em ${n(e['22-25'])}`); tem('41 a 49', artigo, `está em ${n(e['41-49'])}`);
tem('post 3 jovens', idade, `caiu cerca de ${n(100 - e['22-25'])}%`); ok('post 3, 41 a 49', idade.includes('subiu mais de 20%') && e['41-49'] > 120);
tem('primeiro ano', artigo, `${n(i.empregoPorIdade.parteDaQueda22a25NoPrimeiroAno_pct)}% da queda máxima`);
posts.forEach((p, k) => ok(`LinkedIn ${k + 1} até 3.000`, p.length <= 3000, p.length));
ok('Instagram até 2.200', legenda.length <= 2200, legenda.length);
ok('sem travessão', !/—/.test(artigo + posts.join('') + legenda));
if (process.argv.includes('--links')) {
  const links = [...new Set([...artigo.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]))];
  await Promise.all(links.map(async (u) => {
    try { const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(25000) }); console.log(r.status === 200 ? 'ok  ' : 'ver ', r.status, u); }
    catch (x) { console.log('ver ', x.cause?.code || x.name, u); }
  }));
}
process.exitCode = falhas ? 1 : 0;
