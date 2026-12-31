// Gera capas, gráficos e cards. Uso: FOTO=<jpeg> PLAYWRIGHT_CORE=<pasta> node scripts/gerar-imagens.cjs [filtro]
// A foto fica fora do repositório. Sai com 2 se algo passar da borda ou tiver letra pequena demais.
const path = require('node:path'), fs = require('node:fs'), os = require('node:os');
const { pathToFileURL } = require('node:url');
const raiz = path.join(__dirname, '..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'dev/pending-reconciliation/node_modules/playwright-core'));
const C = { tinta: '#0F1419', texto2: '#536471', linha: '#D5DBE0', cinza: '#8B98A5', papel: '#FFFFFF', creme: '#F6F3EC', alerta: '#D6331F' };
const fonte = `"Segoe UI",Arial,sans-serif`;
const num = (x) => String(x).replace('.', ',');

(async () => {
  const { ler, indicadores: ind } = await import(pathToFileURL(path.join(__dirname, 'analise.mjs')).href);
  const foto = process.env.FOTO ? `data:image/jpeg;base64,${fs.readFileSync(process.env.FOTO).toString('base64')}` : '';
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.f}" fill="${o.c || C.texto2}" font-weight="${o.w || 400}" text-anchor="${o.a || 'start'}">${s}</text>`;
  const svg = (w, h, s) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family='${fonte}'>${s}</svg>`;
  const caminho = (p) => 'M' + p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L');
  const dia = (d) => new Date(d + 'T00:00Z').getTime();

  function vagas(w, h, f) {
    const s = ler('vagas-indeed-eua.csv').filter((_, k, a) => k % 7 === 0 || k === a.length - 1);
    const m = { l: f * 2.2, r: f * 6.4, t: f * 1.6, b: f * 1.8 }, v = ind.vagasSoftware;
    const x0 = dia('2020-02-01'), x1 = dia(v.ultimo.data);
    const X = (d) => m.l + ((dia(d) - x0) / (x1 - x0)) * (w - m.l - m.r), Y = (n) => h - m.b - (n / 250) * (h - m.t - m.b);
    let o = [0, 50, 100, 150, 200, 250].map((n) => `<path d="M${m.l} ${Y(n)}H${w - m.r}" stroke="${n === 100 ? C.cinza : C.linha}" stroke-width="${n === 100 ? 2 : 1}"/>` + T(m.l - f * .4, Y(n) + f * .35, n, { f, a: 'end' })).join('');
    o += [2020, 2022, 2024, 2026].map((a) => T(X(a === 2020 ? '2020-02-01' : `${a}-01-01`), h - f * .3, a, { f, a: a === 2020 ? 'start' : 'middle' })).join('');
    const g = X('2022-11-30');
    o += `<path d="M${g} ${m.t - f * .3}V${h - m.b}" stroke="${C.tinta}" stroke-width="2" stroke-dasharray="6 7"/>` + T(g + f * .5, m.t + f * .5, 'Lançamento do ChatGPT', { f, c: C.tinta, w: 600 });
    o += `<path d="${caminho(s.filter((r) => r.todas).map((r) => [X(r.data), Y(+r.todas)]))}" fill="none" stroke="${C.cinza}" stroke-width="3"/>`;
    o += `<path d="${caminho(s.map((r) => [X(r.data), Y(+r.software)]))}" fill="none" stroke="${C.alerta}" stroke-width="5" stroke-linejoin="round"/>`;
    const p = (q, dx, dy, a) => `<circle cx="${X(q.data)}" cy="${Y(q.v)}" r="8" fill="${C.alerta}" stroke="#fff" stroke-width="3"/>` + T(X(q.data) + dx, Y(q.v) + dy, Math.round(q.v), { f: f * 1.15, c: C.tinta, w: 700, a });
    o += p(v.pico, -f * .6, f * .3, 'end') + p(v.novembro2022, f * .5, -f * .3, 'start') + p(v.piso, 0, f * 1.5, 'middle');
    const xe = w - m.r + f * .5;
    o += `<circle cx="${X(v.ultimo.data)}" cy="${Y(v.ultimo.v)}" r="8" fill="${C.alerta}" stroke="#fff" stroke-width="3"/>`;
    o += T(xe, Y(v.todasAsVagas.v) - f * .1, `<tspan font-weight="700">${Math.round(v.todasAsVagas.v)}</tspan> todas`, { f, c: C.texto2 });
    o += T(xe, Y(v.ultimo.v) + f * .7, `<tspan font-weight="700">${Math.round(v.ultimo.v)}</tspan> software`, { f, c: C.tinta });
    return svg(w, h, o);
  }

  function idade(w, h, f) {
    const s = ler('emprego-devs-por-idade-eua.csv').filter((r) => r.mes >= '2022-11-01');
    const g = ['22-25', '26-30', '31-34', '35-40', '41-49', '50+'];
    const m = { l: f * 2.2, r: f * 9.6, t: f * .8, b: f * 1.8 }, x0 = dia(s[0].mes), x1 = dia(s.at(-1).mes);
    const X = (d) => m.l + ((dia(d) - x0) / (x1 - x0)) * (w - m.l - m.r), Y = (n) => h - m.b - ((n - 70) / 60) * (h - m.t - m.b);
    let o = [70, 80, 90, 100, 110, 120, 130].map((n) => `<path d="M${m.l} ${Y(n)}H${w - m.r}" stroke="${n === 100 ? C.cinza : C.linha}" stroke-width="${n === 100 ? 2 : 1}"/>` + T(m.l - f * .4, Y(n) + f * .35, n, { f, a: 'end' })).join('');
    o += [2023, 2024, 2025, 2026].map((a) => T(X(`${a}-01-01`), h - f * .3, a, { f, a: 'middle' })).join('');
    const rot = g.map((k) => ({ k, v: +s.at(-1)[k], y: Y(+s.at(-1)[k]) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < rot.length; i++) rot[i].y = Math.max(rot[i].y, rot[i - 1].y + f * 1.15);
    for (const k of [...g].reverse()) {
      const j = k === '22-25', q = rot.find((r) => r.k === k), cor = j ? C.alerta : C.cinza;
      o += `<path d="${caminho(s.map((r) => [X(r.mes), Y(+r[k])]))}" fill="none" stroke="${cor}" stroke-width="${j ? 6 : 2.5}" stroke-linejoin="round"/>`;
      const xe = w - m.r;
      o += `<path d="M${xe + 4} ${Y(q.v)}L${xe + f * .7} ${q.y}" stroke="${cor}" stroke-width="2"/>`;
      o += T(xe + f * .95, q.y + f * .35, `<tspan font-weight="700">${Math.round(q.v)}</tspan>  ${k === '50+' ? '50 anos ou +' : k.replace('-', ' a ') + ' anos'}`, { f, c: j ? C.tinta : C.texto2, w: j ? 700 : 400 });
    }
    return svg(w, h, o);
  }

  function profissoes(w, h, f) {
    const s = ler('projecoes-bls-2025-2035.csv');
    const l = f * 14.2, r = f * 3.4, t = f * 1.7, passo = (h - t) / s.length, b = Math.min(passo * .56, 44);
    const X = (n) => l + ((n + 7) / 42) * (w - l - r), z = X(0);
    let o = `<path d="M${X(3)} ${t - f * .3}V${h}" stroke="${C.tinta}" stroke-width="2" stroke-dasharray="6 7"/>` + T(X(3), f, 'média de todas: +3%', { f, c: C.tinta, w: 600 });
    s.forEach((p, k) => {
      const v = +p.variacao_pct, y = t + k * passo + passo / 2, neg = v < 0, alvo = neg ? C.alerta : C.tinta, e = X(v);
      if (v) { const R = 4, a = y - b / 2, c = y + b / 2; o += neg ? `<path d="M${z} ${a}H${e + R}Q${e} ${a} ${e} ${a + R}V${c - R}Q${e} ${c} ${e + R} ${c}H${z}Z" fill="${alvo}"/>` : `<path d="M${z} ${a}H${e - R}Q${e} ${a} ${e} ${a + R}V${c - R}Q${e} ${c} ${e - R} ${c}H${z}Z" fill="${alvo}"/>`; }
      o += T(0, y + f * .35, p.ocupacao, { f, c: C.tinta, w: neg ? 700 : 400 });
      // Rótulo depois da barra; com fundo branco para a linha da média não cruzar o número.
      const txt = `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`, xt = (neg ? z : e) + f * .45;
      o += `<rect x="${xt - 4}" y="${y - f * .7}" width="${txt.length * f * .62 + 8}" height="${f * 1.4}" fill="#fff"/>` + T(xt, y + f * .35, txt, { f, c: C.tinta, w: 700 });
    });
    o += `<path d="M${z} ${t}V${h}" stroke="${C.cinza}" stroke-width="2"/>`;
    return svg(w, h, o);
  }

  const base = (w, h, css, corpo) => `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{width:${w}px;height:${h}px;overflow:hidden;font-family:${fonte};color:${C.tinta};background:${C.papel}}svg{display:block}${css}</style>${corpo}`;

  const grafico = (t, sub, g, fonteTxt) => ({ w: 1600, h: 1100, min: 26, html: base(1600, 1100, `body{padding:56px 64px 44px;display:flex;flex-direction:column}h1{font-size:50px;line-height:1.15;letter-spacing:-.015em}p{font-size:30px;color:${C.texto2};margin:12px 0 28px}footer{margin-top:auto;font-size:26px;color:${C.texto2}}`, `<h1>${t}</h1><p>${sub}</p>${g(1472, 770, 30)}<footer>${fonteTxt}</footer>`) });

  const palavra = `program<i style="opacity:.62">a</i><i style="opacity:.4">d</i><i style="opacity:.22">o</i><i style="opacity:.12">r</i><b></b>?`;
  const capa = (w, h, f, pad, sub, fsPeq, fsSub) => ({ w, h, min: 28, html: base(w, h, `body{background:${C.creme};padding:${pad}px;display:flex;flex-direction:column;justify-content:space-between}
    .t{font:400 ${f * .5}px/1.1 Georgia,serif}.p{font:700 ${f}px/1.15 Georgia,serif;letter-spacing:-.035em;white-space:nowrap;margin-left:-.03em}.p i{font-style:normal}.p b{display:inline-block;width:${f * .055}px;height:${f * .95}px;background:${C.alerta};margin-left:${f * .06}px;vertical-align:-${f * .16}px}
    .s{font-size:${fsSub}px;line-height:1.35;color:${C.texto2};margin-top:${f * .22}px}.s strong{color:${C.tinta};font-weight:600}.r{display:flex;justify-content:space-between;font-size:${fsPeq}px;color:${C.texto2}}.r strong{color:${C.tinta}}`,
    `<div class="r"><span>Estudo com dados</span><span>Dezembro de 2026</span></div><div><div class="t">A IA está apagando o</div><div class="p">${palavra}</div><div class="s">${sub}</div></div><div class="r"><strong>Pablo Henrique Oliveira</strong><span>Dados + Fullstack</span></div>`) });

  const ic = { com: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5z"/>', rep: '<path d="M4 9l3-3 3 3M7 6v9a3 3 0 0 0 3 3h3M20 15l-3 3-3-3M17 18V9a3 3 0 0 0-3-3h-3"/>', cur: '<path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.500 2.500C20.500 15.400 12 20.500 12 20.500z"/>', sal: '<path d="M6 3.500h12V21l-6-4.500L6 21z"/>', env: '<path d="M12 15V3.500M7.500 8L12 3.500 16.500 8M4 14v6h16v-6"/>' };
  const card = (k, corpo, fonteTxt = '', h = 1440) => ({ w: 1080, h, min: 28, html: base(1080, h, `body{padding:76px 72px 52px;display:flex;flex-direction:column}
    header{display:flex;align-items:center;gap:24px}.av{width:108px;height:108px;border-radius:50%;background:${C.linha} url(${foto}) 54% 18%/250%}header strong{font-size:38px;display:block;line-height:1.2}header span{font-size:30px;color:${C.texto2}}header em{margin-left:auto;font-style:normal;font-size:30px;color:${C.texto2}}
    main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:34px;font-size:50px;line-height:1.3}main h1{font-size:62px;line-height:1.18;letter-spacing:-.015em}main small{font-size:32px;line-height:1.4;color:${C.texto2}}main .g{font-size:40px;line-height:1.35}
    .f{font-size:28px;color:${C.texto2};margin-bottom:26px}.i{display:flex;justify-content:space-between;border-top:2px solid ${C.linha};padding:28px 20px 0}.i svg{width:46px;height:46px;fill:none;stroke:${C.texto2};stroke-width:1.700;stroke-linecap:round;stroke-linejoin:round}`,
    `<header><div class="av"></div><div><strong>Pablo Henrique Oliveira${typeof k === 'number' ? ' Araujo' : ''}</strong><span>Dados + Fullstack</span></div><em>${typeof k === 'number' ? k + '/7' : k}</em></header><main>${corpo}</main><div class="f">${fonteTxt}</div><div class="i">${Object.values(ic).map((d) => `<svg viewBox="0 0 24 24">${d}</svg>`).join('')}</div>`) });

  const v = ind.vagasSoftware;
  const pecas = {
    'medium/grafico-1-vagas.png': grafico('Cerca de metade da queda nas vagas veio antes do ChatGPT', 'Índice de vagas de software e de todas as vagas nos EUA. 1º de fevereiro de 2020 = 100', vagas, 'Fonte: Indeed Hiring Lab, via FRED, até 11/12/2026. Cálculo próprio.'),
    'medium/grafico-2-idade.png': grafico('Na mesma profissão, quem perdeu espaço foi o mais novo', 'Emprego de desenvolvedores de software nos EUA, por idade. Novembro de 2022 = 100', idade, 'Fonte: Stanford Digital Economy Lab, com dados da ADP, até nov/2026. Eixo começa em 70. Dado descritivo, não causal.'),
    'medium/grafico-3-profissoes.png': grafico('Quem só executa encolhe. Quem projeta e protege cresce', 'Variação projetada do emprego nos EUA, de 2025 a 2035', profissoes, 'Fonte: Bureau of Labor Statistics (BLS), Occupational Outlook Handbook, nov/2026. Projeção, não medição.'),
    'linkedin/1-capa.png': capa(1080, 1350, 134, 76, '<strong>Fui procurar a resposta nos dados.</strong><br>Emprego, vagas e projeções, nos EUA e no Brasil.', 30, 38),
    'medium/capa.png': capa(1920, 1080, 248, 96, '<strong>Fui procurar a resposta nos dados.</strong> Emprego, vagas e projeções, nos EUA e no Brasil.', 34, 42),
    'linkedin/2-vagas.png': card('2/4', `<h1>Cerca de metade da queda nas vagas de software veio antes do ChatGPT.</h1>${vagas(936, 540, 28)}<div class="g">Desde o piso, em 2025, elas subiram cerca de um terço.</div>`, 'Vagas nos EUA, fev/2020 = 100. Fonte: Indeed', 1350),
    'linkedin/3-idade.png': card('3/4', `<h1>Quem perdeu espaço foi quem estava começando.</h1>${idade(936, 610, 28)}<div class="g">A IA pesa nisso? Provavelmente. Mas ninguém provou quanto.</div>`, 'Emprego de devs nos EUA, nov/2022 = 100. Fonte: Stanford/ADP', 1350),
    'linkedin/4-profissoes.png': card('4/4', `<h1>O programador encolhe. O desenvolvedor cresce.</h1>${profissoes(936, 610, 28)}<div class="g">"Programador", aqui, é quem só codifica o que outro projetou.</div>`, 'Projeção para os EUA, 2025 a 2035. Fonte: BLS', 1350),
    'instagram/card-1.png': card(1, '<h1>A IA está, aos poucos, tornando o programador desnecessário?</h1><p>Fui procurar a resposta nos dados.</p><p>Tem número para assustar e número para acalmar.</p><p>A conclusão está no último card.</p>'),
    'instagram/card-2.png': card(2, '<h1>O número que assusta:</h1><p>Em 2023, a melhor IA avaliada resolvia <strong>2%</strong> dos problemas de um teste com código real.</p><p>Em 2026, <strong>97%</strong>.</p><small>O teste de 2026 é uma versão revisada, e as IAs podem ter visto parte das respostas no treinamento. O avanço é real, mas o tamanho exato é incerto.</small>', 'Fontes: SWE-bench (2023) e Vals AI (set/2026)'),
    'instagram/card-3.png': card(3, `<h1>As vagas de software despencaram. Mas cerca de metade da queda veio antes do ChatGPT.</h1>${vagas(936, 540, 28)}<div class="g">Desde o piso, em 2025, elas subiram cerca de um terço.</div>`, 'Vagas nos EUA, fev/2020 = 100. Fonte: Indeed'),
    'instagram/card-4.png': card(4, `<h1>Quem perdeu espaço foi quem estava começando.</h1>${idade(936, 640, 28)}<div class="g">A IA pesa nisso? Provavelmente. Mas ninguém provou quanto.</div>`, 'Emprego de devs nos EUA, nov/2022 = 100. Fonte: Stanford/ADP'),
    'instagram/card-5.png': card(5, `<h1>O futuro muda conforme a profissão.</h1>${profissoes(936, 680, 28)}<div class="g">"Programador", aqui, é quem só codifica o que outro projetou.</div>`, 'Projeção para os EUA, 2025 a 2035. Fonte: BLS'),
    'instagram/card-6.png': card(6, '<h1>E no Brasil?</h1><p>As vagas de entrada em TI e dados caíram cerca de <strong>11%</strong> na Gupy, de janeiro a agosto de 2026.</p><p>Já o emprego formal em software tinha previsão de <strong>crescer 3,7%</strong> no ano.</p><small>A queda é contra o mesmo período de 2025, o melhor ano da série para iniciantes. Um ano só não faz tendência.</small>', 'Fontes: Gupy, via IT Forum, e Brasscom'),
    'instagram/card-7.png': card(7, '<h1>Então, o programador está ficando desnecessário?</h1><p><strong>Hoje, não.</strong></p><p>O que perde espaço é uma parte do trabalho: receber tudo pronto e só digitar o código.</p><p>E quem está começando sente primeiro.</p><p>Se ninguém formar júnior agora, quem vai revisar o código da IA em 2035?</p>', 'Artigo completo no Medium. Link na bio.'),
  };

  const b = await chromium.launch({ channel: 'msedge' });
  let ruim = 0;
  try {
    await Promise.all(Object.entries(pecas).filter(([n]) => n.includes(process.argv[2] || '')).map(async ([nome, p]) => {
      if (p.html.includes('class="av"') && !foto) { console.log('pulado (sem FOTO):', nome); return; }
      const g = await b.newPage({ viewport: { width: p.w, height: p.h } });
      await g.setContent(p.html); await g.evaluate(() => document.fonts.ready);
      const erros = await g.evaluate(({ w, h, min }) => [...document.body.querySelectorAll('*')].flatMap((e) => {
        const c = e.getBoundingClientRect(), t = e.textContent.trim().slice(0, 40), r = [];
        if (c.right > w + 1 || c.bottom > h + 1 || c.left < -1 || c.top < -1) r.push(`fora: ${e.tagName} ${t}`);
        if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < min) r.push(`pequeno: ${t}`);
        if (e.tagName === 'text') { const s = e.ownerSVGElement.getBoundingClientRect(); if (c.right > s.right + 1 || c.left < s.left - 1) r.push(`corta no svg: ${t}`); }
        if (e.tagName === 'MAIN' && e.scrollHeight > e.clientHeight + 1) r.push('texto não coube');
        return r;
      }), p);
      await g.screenshot({ path: path.join(raiz, nome) });
      if (erros.length) ruim++;
      console.log(erros.length ? 'ERRO' : 'ok  ', nome, erros.join(' | '));
    }));
  } finally { await b.close(); }
  process.exitCode = ruim ? 2 : 0;
})().catch((e) => { console.error(e); process.exit(1); });
