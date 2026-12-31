// Recalcula os indicadores do artigo a partir de dados/. Uso: node scripts/analise.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const raiz = new URL('../', import.meta.url);
export const ler = (nome) => {
  const [cab, ...linhas] = readFileSync(new URL(`dados/${nome}`, raiz), 'utf8').trim().split(/\r?\n/).map((l) => l.split(','));
  return linhas.map((l) => Object.fromEntries(cab.map((c, i) => [c, l[i]])));
};
const r1 = (n) => Math.round(n * 10) / 10;
const pct = (de, para) => r1((para / de - 1) * 100);

const vagas = ler('vagas-indeed-eua.csv');
const serie = (c) => vagas.filter((v) => v[c] !== '').map((v) => ({ data: v.data, v: Number(v[c]) }));
const maior = (s) => s.reduce((a, b) => (b.v > a.v ? b : a));
const menor = (s) => s.reduce((a, b) => (b.v < a.v ? b : a));
const em = (s, d) => s.find((x) => x.data === d);
const sw = serie('software'), todas = serie('todas'), dados = serie('dados_e_analytics');
const depois = (s) => s.filter((x) => x.data > '2022-06-01');
const pico = maior(sw), gpt = em(sw, '2022-11-30'), piso = menor(depois(sw)), fim = sw.at(-1);
const dPiso = menor(depois(dados)), dFim = dados.at(-1);

const idades = ler('emprego-devs-por-idade-eua.csv');
const ult = idades.at(-1), j = '22-25';
const pos = idades.filter((x) => x.mes >= '2022-11-01');
const jPiso = pos.reduce((a, b) => (Number(b[j]) < Number(a[j]) ? b : a));
const j23 = Number(idades.find((x) => x.mes === '2023-11-01')[j]);

// O percentual muda conforme o corte: por dia ou pela média do mês. O texto usa "cerca de metade".
const media = (m) => { const x = sw.filter((q) => q.data.startsWith(m)); return x.reduce((a, q) => a + q.v, 0) / x.length; };
const meses = [...new Set(sw.map((q) => q.data.slice(0, 7)))].map((m) => ({ data: m, v: media(m) }));
const mPico = maior(meses), mPiso = menor(meses.filter((q) => q.data > '2022-06'));

export const indicadores = {
  vagasSoftware: {
    pico, novembro2022: gpt, piso, ultimo: fim,
    parteDaQuedaAntesDoChatGPT_pct: r1(((pico.v - gpt.v) / (pico.v - piso.v)) * 100),
    parteDaQuedaAntesDoChatGPT_mediaMensal_pct: r1(((mPico.v - media('2022-11')) / (mPico.v - mPiso.v)) * 100),
    recuperacaoDesdeOPiso_pct: pct(piso.v, fim.v),
    recuperacao_mediaMensal_pct: pct(mPiso.v, meses.at(-1).v),
    contraPrePandemia_pct: pct(100, fim.v),
    todasAsVagas: todas.at(-1),
  },
  vagasDados: { piso: dPiso, ultimo: dFim, recuperacaoDesdeOPiso_pct: pct(dPiso.v, dFim.v), contraPrePandemia_pct: pct(100, dFim.v) },
  empregoPorIdade: {
    mes: ult.mes, ultimo: ult,
    piso22a25: { mes: jPiso.mes, v: Number(jPiso[j]) },
    parteDaQueda22a25NoPrimeiroAno_pct: r1(((100 - j23) / (100 - Number(jPiso[j]))) * 100),
  },
};
if (process.argv[1]?.endsWith('analise.mjs')) {
  writeFileSync(new URL('dados/indicadores.json', raiz), JSON.stringify(indicadores, null, 2) + '\n');
  console.log(JSON.stringify(indicadores, null, 1));
}
