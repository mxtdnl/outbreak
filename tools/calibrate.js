#!/usr/bin/env node
// Calibration harness for the Class Scorecard lobbies.
//
// Usage:  node tools/calibrate.js [--difficulty standard|hard|nightmare|all] [--n 20000] [--seeds 8]
//
// Loads the engine straight from index.html (constants, events, scoring, the
// pure model and the pure game loop), so there is no second copy of the model
// to drift out of sync. Each run plays a full 12-week game as a player would:
// scheduled events from the seed, triggered events by pickEvent's rules, an
// event response, the weekly budget and vaccine banking.
//
// Sampling (per difficulty): `n` runs drawn evenly from four policy families,
// each on a random scenario and one of `seeds` seed words, plus every named
// strategy on every scenario × seed × event-response mode.
//   uniform  — random weekly plans, trimmed to the budget
//   sticky   — a random plan that changes one to three levers about every fourth week
//   rule     — escalates and relaxes restrictions on lagged Rₑ / hospital-load thresholds
//   named    — distinct political choices (see NAMED below)
// Event responses: random, cheapest or most expensive, chosen per run.
//
// Anchor rules for the Trade Unions and Young People lobbies (the only anchors
// this tool proposes; the five original lobbies' anchors are reported, not changed):
//   gd (working-age deaths best/worst): the percentiles of sampled general-group
//      deaths that match the percentiles the existing vd anchors occupy in sampled
//      vulnerable deaths. The union death component is then exactly as strict,
//      relative to play, as the Vulnerable lobby.
//   td (total deaths best/worst, the Young People health term): the same
//      percentile-matching rule as gd, applied to working-age + vulnerable deaths.
//   yb (youth burden that scores 0): the 95th percentile of the mean weekly
//      youth burden across Standard sampled play, used for every difficulty.
//      The burden is a policy quantity: difficulty changes what restrictions
//      achieve, not what they impose on the young. Per-difficulty p95s are
//      printed for reference only; they fall on Hard because tighter budgets
//      make sampled plans less restrictive. (The 99th left the index bunched near
//      the top, median 80, so the group was almost never the weakest.)
// Anchors are rounded to two significant figures.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf('--'+k); return i>=0 ? args[i+1] : d; };
const N = +arg('n', 20000), NSEEDS = +arg('seeds', 8);
const DIFFS = arg('difficulty', 'all') === 'all' ? ['standard','hard','nightmare'] : [arg('difficulty')];

// ── Load the engine ─────────────────────────────────────────
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const section = (from, to) => {
  const a = html.indexOf(from), b = html.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`engine section not found: ${from}`);
  return html.slice(a, b);
};
const code = section('// ══ CONSTANTS', '// ══ DECISIONS FROM DOM')
           + section('// ══ FORMATTERS', '// ══ BUDGET')
           + `;globalThis.API = { newGame, beginWeek, openEvent, applyEventOption, decisionCost, stepGame,
                computeLobbyScores, activeLobbies, gradeOf, makeRng, LOBBIES, LOBBY_CAL, SCENARIOS, DIFFICULTIES,
                HOSP_G, HOSP_V, CAP_BASE, BASE_BUDGET, WEEKS,
                get G(){ return G; }, setup(x){ SETUP = x; } };`;
const ctx = vm.createContext({ console, Math });
vm.runInContext(code, ctx);
const A = ctx.API;
const LKEYS = A.LOBBIES.map(l => l.key);

// ── Policies ────────────────────────────────────────────────
const LEVERS = { lock:3, shield:2, finance:2, perm:5, surge:5, staff:5, test:5, vax:5, epi:5, poe:5, comms:5 };
const BOOLS  = ['masks','schools','travel'];
const blank  = () => ({ perm:0,surge:0,staff:0,test:0,vax:0,epi:0,poe:0,comms:0,
                        masks:false,schools:false,travel:false,lock:0,shield:0,finance:0,vaxPriority:'elderly' });
const PRIOS  = ['elderly','balanced','workers'];
const ri = (rng, n) => Math.floor(rng()*(n+1));     // 0..n inclusive

function randomPlan(rng){
  const d = blank();
  for (const k in LEVERS) d[k] = Math.min(LEVERS[k], ri(rng, LEVERS[k]) * (rng()<0.5 ? 1 : 0) + (rng()<0.3 ? 1 : 0));
  BOOLS.forEach(k => d[k] = rng() < 0.4);
  d.vaxPriority = PRIOS[Math.floor(rng()*3)];
  return d;
}

const uniform = rng => () => randomPlan(rng);
function sticky(rng){
  let plan = randomPlan(rng);
  return () => {
    if (rng() < 0.25){
      const fresh = randomPlan(rng), keys = Object.keys(LEVERS).concat(BOOLS, ['vaxPriority']);
      for (let i = 1 + Math.floor(rng()*3); i > 0; i--){ const k = keys[Math.floor(rng()*keys.length)]; plan[k] = fresh[k]; }
    }
    return Object.assign({}, plan);
  };
}
function rule(rng){
  const base = randomPlan(rng); base.lock = 0; base.schools = false; base.travel = false; base.finance = 0;
  const rUp = 0.9 + rng()*0.8, rDown = 0.6 + rng()*0.4, loadUp = 0.5 + rng()*0.9, maxLock = 1 + ri(rng, 2);
  const schoolsAt = 1 + ri(rng, 3), travelAt = 1 + ri(rng, 3), finWithLock = ri(rng, 2);
  let lock = 0;
  return (G) => {
    const h = G.history[G.history.length-1], load = h.hospLoad/(h.hospCap||A.CAP_BASE);
    if (h.Reff > rUp || load > loadUp) lock = Math.min(maxLock, lock+1);
    else if (h.Reff < rDown && load < loadUp*0.6) lock = Math.max(0, lock-1);
    const d = Object.assign({}, base, { lock });
    d.schools = lock >= schoolsAt; d.travel = lock >= travelAt; d.finance = lock > 0 ? finWithLock : 0;
    return d;
  };
}
// Named strategies: distinct political choices a class is likely to make.
const NAMED = {
  nothing:     () => () => blank(),
  strict:      () => () => Object.assign(blank(), { lock:3, comms:1 }),
  balanced:    () => (G) => { const c = G.comp, w = G.week, load = c.Ig*A.HOSP_G + c.Iv*A.HOSP_V;
                  return Object.assign(blank(), { lock: w<7?2:1, staff:2, test:2, comms:3, shield:1, poe: w<=3?2:1,
                    perm: w<=3?1:0, surge: load>1200?2:0, epi:1, vax:3, masks:true, finance: w<7?1:0 }); },
  shieldFocus: () => () => Object.assign(blank(), { shield:2, staff:2, test:1, comms:2, vax:3, masks:true }),
  economyFirst:() => () => Object.assign(blank(), { staff:2, test:3, vax:3, vaxPriority:'workers', surge:1 }),
  suppression: () => () => Object.assign(blank(), { lock:3, schools:true, travel:true, masks:true, test:2, finance:1, comms:2 }),
  unionFirst:  () => (G) => Object.assign(blank(), { lock: G.week<7?2:1, finance:2, vax:3, vaxPriority:'workers', comms:1, staff:1 }),
  youthFirst:  () => () => Object.assign(blank(), { lock:1, test:4, staff:2, vax:3, vaxPriority:'balanced', shield:1, comms:2 }),
};
const GOOD = ['balanced'];   // must grade well on the government score
const BAD  = ['nothing','strict'];

// Drops levers in a random order until the week's spend fits the budget.
function fitBudget(d, G, rng){
  if (G.week < G.sc.vaxWeek) d.vax = 0;
  const budget = () => G.budget + (G.eventMods.bonusBudget||0);
  A.decisionCost(d);
  let guard = 0;
  while (d.total > budget() && guard++ < 200){
    const on = Object.keys(LEVERS).filter(k => d[k] > 0).concat(BOOLS.filter(k => d[k]));
    if (!on.length) break;
    const k = on[Math.floor(rng()*on.length)];
    if (typeof d[k] === 'boolean') d[k] = false; else d[k]--;
    A.decisionCost(d);
  }
  return d;
}

function play(scenario, difficulty, seed, policy, evMode, rng){
  A.setup({ scenario, difficulty, lobbies:7 });
  A.newGame(seed);
  const G = A.G;
  while (G.week <= A.WEEKS){
    const ev = A.beginWeek();
    if (ev){
      const { opts } = A.openEvent(ev);
      const pick = evMode === 'cheap' ? opts.reduce((a,o) => o.cost < a.cost ? o : a)
                 : evMode === 'dear'  ? opts.reduce((a,o) => o.cost > a.cost ? o : a)
                 : opts[Math.floor(rng()*opts.length)];
      A.applyEventOption(pick);
    }
    const d = fitBudget(policy(G), G, rng);
    if (d.total > G.budget + (G.eventMods.bonusBudget||0)) { // event cost alone exceeds budget: spend nothing else
      Object.assign(d, blank()); A.decisionCost(d);
    }
    A.stepGame(d);
    G.vaxReleased = 0; G.week++;
  }
  const s = A.computeLobbyScores();
  const vals = n => A.LOBBIES.filter(l => l.tier <= n).map(l => Math.max(0, s[l.key]));
  const gm = v => Math.round(Math.pow(v.reduce((a,b)=>a*b,1), 1/v.length));
  s.gov3 = gm(vals(3)); s.gov5 = gm(vals(5)); s.gov7 = gm(vals(7));
  return s;
}

// ── Statistics ──────────────────────────────────────────────
const pct = (arr, p) => { const a = arr.slice().sort((x,y)=>x-y); const i = (a.length-1)*p/100, lo = Math.floor(i);
                          return a[lo] + (a[Math.min(a.length-1, lo+1)] - a[lo])*(i-lo); };
const rankOf = (arr, v) => 100*arr.filter(x => x < v).length/arr.length;
const sig2 = v => { if (v <= 0) return 0; const m = Math.pow(10, Math.floor(Math.log10(v)) - 1); return Math.round(v/m)*m; };
const corr = (a, b) => { const n = a.length, ma = a.reduce((x,y)=>x+y,0)/n, mb = b.reduce((x,y)=>x+y,0)/n;
  let sab=0, saa=0, sbb=0; for (let i=0;i<n;i++){ const x=a[i]-ma, y=b[i]-mb; sab+=x*y; saa+=x*x; sbb+=y*y; }
  return sab/Math.sqrt(saa*sbb||1); };
const P = [1,5,10,25,50,75,90,95,99];
const row = (name, arr, f=(v)=>v.toFixed(1)) => console.log(name.padEnd(22) + P.map(p => f(pct(arr,p)).padStart(9)).join(''));

// ── Main ────────────────────────────────────────────────────
const SCN = Object.keys(A.SCENARIOS), SEEDS = Array.from({length:NSEEDS}, (_,i) => 'cal'+(i+1));
const proposals = {};
for (const diff of DIFFS){
  const rng = A.makeRng('calibrate|'+diff);
  const runs = [];
  const fams = { uniform, sticky, rule };
  const famNames = Object.keys(fams);
  for (let i = 0; i < N; i++){
    const fam = famNames[i % famNames.length];
    const scn = SCN[Math.floor(rng()*SCN.length)], seed = SEEDS[Math.floor(rng()*SEEDS.length)];
    const evMode = ['random','cheap','dear'][Math.floor(rng()*3)];
    runs.push(Object.assign(play(scn, diff, seed, fams[fam](rng), evMode, rng), { fam, scn }));
  }
  const named = {};
  for (const nm in NAMED) for (const scn of SCN) for (const seed of SEEDS) for (const evMode of ['random','cheap','dear']){
    const s = play(scn, diff, seed, NAMED[nm](), evMode, rng);
    (named[nm+'|'+scn] = named[nm+'|'+scn] || []).push(s);
    runs.push(Object.assign(s, { fam:'named', scn }));
  }

  const cal = A.LOBBY_CAL[diff] || A.LOBBY_CAL.hard;
  const col = k => runs.map(r => r[k]);
  console.log(`\n══ ${diff.toUpperCase()} — ${runs.length} runs (${N} sampled + named) · ${NSEEDS} seeds · `
              + `${A.LOBBY_CAL[diff] ? 'own calibration' : 'no LOBBY_CAL entry: Hard values used'}`);
  console.log('percentile'.padEnd(22) + P.map(p => ('p'+p).padStart(9)).join(''));
  row('vulnerable deaths', col('vDeaths'), v=>v.toFixed(0));
  row('working-age deaths', col('gDeaths'), v=>v.toFixed(0));
  row('total deaths', col('tDeaths'), v=>v.toFixed(0));
  row('peak util %', col('peakUtil'), v=>v.toFixed(0));
  row('final economy', col('finalE')); row('mean economy', col('meanE'));
  row('final satisfaction', col('finalS')); row('mean satisfaction', col('meanS'));
  row('spend fraction', col('frac'), v=>v.toFixed(2));
  row('pay covered %', col('cover'), v=>v.toFixed(0));
  row('youth burden', col('burden'), v=>v.toFixed(3));
  console.log('— indices (current anchors) —');
  for (const k of LKEYS.concat(['gov3','gov5','gov7'])) row(k, col(k), v=>v.toFixed(0));

  // Proposed anchors for the two new lobbies.
  const vdBestPct = rankOf(col('vDeaths'), cal.vd[0]), vdWorstPct = rankOf(col('vDeaths'), cal.vd[1]);
  const gd = [sig2(Math.max(1, pct(col('gDeaths'), vdBestPct))), sig2(pct(col('gDeaths'), vdWorstPct))];
  const td = [sig2(Math.max(1, pct(col('tDeaths'), vdBestPct))), sig2(pct(col('tDeaths'), vdWorstPct))];
  const yb = Math.round(pct(col('burden'), 95)*100)/100;
  proposals[diff] = diff === 'standard' ? { gd, td, yb } : { gd, td };
  console.log(`\nvd anchors ${cal.vd.join(' / ')} sit at p${vdBestPct.toFixed(1)} / p${vdWorstPct.toFixed(1)} of sampled vulnerable deaths.`);
  console.log(`Proposed: gd ${gd.join(' / ')} · td ${td.join(' / ')} (same percentiles of working-age / total deaths) · yb ${yb} (p95 of youth burden${diff==='standard' ? '; shared by all difficulties' : ', reference only: Standard value is used'})`);
  const live = cal.gd && cal.gd[0]===gd[0] && cal.gd[1]===gd[1] && cal.td && cal.td[0]===td[0] && cal.td[1]===td[1]
               && (diff!=='standard' || cal.yb===yb);
  console.log(live ? 'index.html already uses these values; the checks below apply to them.'
                   : 'index.html uses different values; re-run after updating them for the checks to apply.');

  console.log('\nPinned share (index = 0 / = 100):');
  console.log('  ' + LKEYS.map(k => `${k} ${(100*runs.filter(r=>r[k]<=0).length/runs.length).toFixed(1)}%/${(100*runs.filter(r=>r[k]>=100).length/runs.length).toFixed(1)}%`).join(' · '));

  console.log('\nPearson correlation of lobby indices across sampled play:');
  console.log('     ' + LKEYS.map(k => k.padStart(6)).join(''));
  for (const a of LKEYS) console.log(a.padEnd(5) + LKEYS.map(b => corr(col(a), col(b)).toFixed(2).padStart(6)).join(''));

  console.log('\nNamed strategies — median government grade (3 / 5 / 7 groups) and median U, Y by scenario:');
  for (const nm in NAMED){
    const cells = SCN.map(scn => { const r = named[nm+'|'+scn], m = k => pct(r.map(x=>x[k]), 50);
      return `${scn.slice(0,5)} ${A.gradeOf(m('gov3')).g}/${A.gradeOf(m('gov5')).g}/${A.gradeOf(m('gov7')).g} U${m('U').toFixed(0)} Y${m('Y').toFixed(0)}`; });
    console.log('  ' + nm.padEnd(13) + cells.map(c => c.padEnd(26)).join(''));
  }
  const fails = [];
  for (const scn of SCN){
    for (const nm of GOOD) if (!['A+','A'].includes(A.gradeOf(pct(named[nm+'|'+scn].map(x=>x.gov7),50)).g)) fails.push(`${nm}/${scn} below A`);
    for (const nm of BAD)  if (!['D','F'].includes(A.gradeOf(pct(named[nm+'|'+scn].map(x=>x.gov7),50)).g)) fails.push(`${nm}/${scn} above D`);
  }
  console.log('Acceptance (7 groups, median over seeds × event modes): ' + (fails.length ? 'FAIL — ' + fails.join('; ') : 'pass'));
  const capt = runs.filter(r => LKEYS.some(k => r[k] >= 90) && LKEYS.some(k => r[k] <= 0));
  console.log(`Capture: ${capt.length} runs max one lobby (≥90) and zero another; government grade F in ${capt.filter(r => A.gradeOf(r.gov7).g==='F').length}.`);
}
console.log('\nProposed LOBBY_CAL additions (gd, td per difficulty; yb from Standard, shared):');
console.log(JSON.stringify(proposals, null, 2));
