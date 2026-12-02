#!/usr/bin/env node
// Checks the expert consultants: how often each firm is right against the
// confidence it states. Loads the engine from index.html, as calibrate.js does.
//
// Usage:  node tools/consult_check.js [--games 1500]
//
// Each game is played on a scenario (rotating), Standard difficulty, a random
// event response and a random plan each week, drawn from a fixed-seed RNG so
// the output is reproducible. Every firm answers every available question every
// week. "Near threshold" means the true Rₑ or bed-demand ratio is within ±25%
// (|ln value| < 0.25) of 1, where the plan questions are genuinely hard.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const args = process.argv.slice(2);
const GAMES = +(args[args.indexOf('--games')+1] || 1500) || 1500;
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const sec = (a, b) => { const i = html.indexOf(a), j = html.indexOf(b, i); if (i<0||j<0) throw new Error('section '+a); return html.slice(i, j); };
const code = sec('// ══ CONSTANTS', '// ══ DECISIONS FROM DOM') + sec('// ══ FORMATTERS', '// ══ BUDGET')
  + `;globalThis.A = { newGame, beginWeek, openEvent, applyEventOption, decisionCost, stepGame, commissionConsult,
       consultAvailable, makeRng, FIRMS, CONSULT_QS, get G(){ return G; }, setup(x){ SETUP = x; } };`;
const ctx = vm.createContext({ console, Math }); vm.runInContext(code, ctx); const A = ctx.A;
const R = A.makeRng('consult-check'), pick = n => Math.floor(R()*n);
const stats = {};
for (let g = 0; g < GAMES; g++){
  A.setup({ scenario:['baseline','fast','slow','storm'][g%4], difficulty:'standard', lobbies:5 });
  A.newGame('s'+g);
  for (let w = 1; w <= 12; w++){
    const ev = A.beginWeek();
    if (ev){ const o = A.openEvent(ev); A.applyEventOption(o.opts[pick(o.opts.length)]); }
    const G = A.G;
    const d = { perm:0, surge:pick(4), staff:pick(4), test:pick(6), vax:w>=G.sc.vaxWeek?pick(6):0, epi:0, poe:pick(3), comms:pick(6),
                lock:pick(4), shield:pick(3), finance:0, masks:R()<.5, schools:R()<.3, travel:R()<.3, vaxPriority:'elderly' };
    A.FIRMS.forEach(f=>A.CONSULT_QS.forEach(q=>{ if (A.consultAvailable(q.key, w)) A.commissionConsult(f.key, q.key, d); }));
    A.decisionCost(d); A.stepGame(d); G.week++;
  }
  A.G.consults.forEach(c=>{
    if (!c.resolved) throw new Error('unresolved report');
    const k = c.firm + (c.truthVal!=null ? ' plan ' : ' event');
    const s = stats[k] || (stats[k] = { n:0, right:0, conf:0, near:0, nearRight:0 });
    s.n++; s.right += c.correct; s.conf += c.conf;
    if (c.truthVal!=null && Math.abs(Math.log(c.truthVal)) < 0.25){ s.near++; s.nearRight += c.correct; }
  });
}
const p = x => (x*100).toFixed(1)+'%';
console.log(`${GAMES} games\nfirm / kind           reports   right   stated   near-threshold right`);
for (const [k, s] of Object.entries(stats))
  console.log(`${k.padEnd(20)} ${String(s.n).padStart(8)}  ${p(s.right/s.n).padStart(6)}  ${p(s.conf/s.n).padStart(7)}   ${s.near ? p(s.nearRight/s.near)+' of '+s.near : '—'}`);
