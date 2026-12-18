import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve(process.argv[2] || 'index.html');
const b = await chromium.launch();
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
async function page(w = 1280, scheme = 'light') {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, colorScheme: scheme });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.goto(url); return [p, errs];
}
let [p, errs] = await page();
const D = await p.evaluate(() => { const m = window.__kdm; const mks = [...document.querySelectorAll('.mk')].map(b => { const ks = b.dataset.pl.split(','); return { key: b.dataset.pl, rs: m.DATA.filter(r => ks.includes(r.pl)) }; }); const one = mks.find(x => x.rs.length == 1), two = mks.find(x => x.rs.length >= 2); return { n: m.DATA.length, places: mks.length, one: one.key, two: two.key, twoN: two.rs.length, oneUid: one.rs[0].uid, krgExp: m.DATA.filter(r => r.a == 'krg' && r.v == 'exp').length, empty: (() => { for (const a of m.AUTH) for (const v of ['exp','asm','ass','ele','law','wmr']) if (!m.DATA.some(r => r.a == a.id && r.v == v)) return [a.id, v]; })() }; });
const PLACES = D.places;
const SHOW = await p.evaluate(() => window.__kdm.SHOW_RATINGS);
const noRatingWords = async () => { const t = await p.evaluate(() => { const m = document.querySelector('main').cloneNode(true); m.querySelectorAll('#incidents-home,#incidents').forEach(e => e.remove()); return m.textContent; }); return !['Open','Narrowed','Obstructed','Repressed','Closed'].some(w => new RegExp('\\b' + w + '\\b').test(t)); };
if (SHOW) ok(await p.locator('.board .row:not(.head)').count() === 6, 'six authority rows');
else {
  ok(await p.locator('.board').count() === 0 && await p.locator('.scale').count() === 0 && await p.locator('#noteBar').isHidden(), 'ratings hidden: no scoreboard, no scale, no notice band');
  ok(await noRatingWords(), 'home page shows no rating words');
  ok((await p.locator('#incidents-home .rev').textContent()) === 'Records compiled from published sources; under review.', 'review line under the incidents heading');
}
ok(await p.locator('.mk').count() === PLACES && await p.evaluate(() => { const m = window.__kdm, E = m.MAP.ext; const inMap = m.DATA.filter(r => { const q = m.PL[r.pl]; return q.lon >= E.w && q.lon <= E.e && q.lat >= E.s && q.lat <= E.n }).length; return [...document.querySelectorAll('.mk')].reduce((s, b) => s + m.DATA.filter(r => b.dataset.pl.split(',').includes(r.pl)).length, 0) === inMap; }), 'map circles cover all mapped records (' + PLACES + ')');
ok((await p.locator(`.mk[data-pl="${D.two}"] i`).textContent()) === String(D.twoN), 'place with several records shows its count');
ok(await p.locator('.rec').count() === D.n, 'list equals records');
await p.selectOption('#fa', D.empty[0]); await p.click(`[data-v="${D.empty[1]}"]`);
ok(await p.locator('.empty').count() === 1 && await p.locator('.mk').count() === 0, 'zero-result filter shows empty message, no circles');
await p.click('#clr');
ok(await p.locator('.mk').count() === PLACES && await p.locator('.rec').count() === D.n, 'clear filters restores all');
await p.click(`.mk[data-pl="${D.one}"]`);
ok(await p.locator(`#r-${D.oneUid}[open]`).count() === 1, 'clicking a one-record place opens its record');
await p.click(`.mk[data-pl="${D.two}"]`);
ok(await p.locator('.rec').count() === D.twoN && await p.locator('.pf').count() === 1, 'clicking a two-record place filters the list to it');
await p.click('#rmpl');
ok(await p.locator('.rec').count() === D.n, 'removing the place filter restores all');
const overlaps = await p.evaluate(() => { const ls = [...document.querySelectorAll('.ml:not(.off)')].map(l => l.getBoundingClientRect()); let n = 0; for (let i = 0; i < ls.length; i++) for (let j = i + 1; j < ls.length; j++) { const a = ls[i], c = ls[j]; if (a.left < c.right && a.right > c.left && a.top < c.bottom && a.bottom > c.top) n++; } return n; });
ok(overlaps === 0, 'no place labels overlap (' + overlaps + ')');
if (SHOW) ok((await p.locator('.vc i').first().textContent()) === '4', 'value squares carry the step number');
ok(await p.locator('meta[name=description]').count() === 1 && await p.locator('meta[property="og:image"]').count() === 1 && await p.locator('link[rel=icon]').count() === 1, 'description, social image and icon present');
if (SHOW) await p.click('.row:not(.head) >> nth=3 >> .vc >> nth=0'); else await p.evaluate(() => { location.hash = 'krg/exp'; });
await p.waitForTimeout(100);
ok((await p.locator('h1').textContent()) === 'Kurdistan Regional Government' && await p.locator('.rec').count() === D.krgExp && await p.locator('[data-v="exp"][aria-pressed="true"]').count() === 1, 'KRG x Expression opens its incidents');
if (SHOW) ok(await p.locator('.hist circle').count() === 5, 'year-by-year line has five years');
else ok(await p.locator('.hist').count() === 0 && await p.locator('.verdict').count() === 0 && await p.locator('#incidents .rev').count() === 1 && await noRatingWords(), 'authority page shows no rating, verdict or year line');
await p.evaluate(() => { location.hash = ''; }); await p.waitForTimeout(100);
await p.click('.nav a[href="#report"]'); await p.waitForTimeout(100);
ok(await p.locator('#report').count() === 1 && await p.locator('.todo').count() === 3, 'report page with placeholders for who, channel and contact');
await p.evaluate(() => { location.hash = ''; }); await p.waitForTimeout(100);
await p.evaluate(() => { const m = window.__kdm; m.DATA.push({uid:'x1',date:'2024-01-01',a:'krg',v:'exp',k:'detention',pl:Object.keys(m.PL)[0],n:null,s:{en:'<b>bold</b>'},src:[]}); m.render(); });
ok((await p.locator('#r-x1 .body p').first().textContent()) === '<b>bold</b>', 'data text is escaped');
ok(!(await p.locator('#r-x1').textContent()).includes('undefined') && !(await p.locator('#r-x1').innerHTML()).includes('People affected'), 'missing people count omitted, no undefined');
await p.evaluate(() => { location.hash = 'krg'; });
await p.waitForTimeout(100);
ok((await p.locator('h1').textContent()) === 'Kurdistan Regional Government', 'authority page title');
if (SHOW) { ok((await p.locator('.verdict .big').textContent()) === 'Repressed', 'authority overall rating'); ok(await p.locator('.val').count() === 6, 'six values on authority page'); }
// former authority
await p.evaluate(() => { location.hash = ''; }); await p.waitForTimeout(150);
if (SHOW) ok(await p.locator('.row[data-href="#aanes"] .ov .cx').count() === 1 && await p.locator('.row[data-href="#aanes"] a.vc').count() === 0, 'AANES row shows Dissolved with no rating links');
ok(await p.evaluate(() => window.__kdm.DATA.filter(r => r.a == 'aanes' && r.date > '2026-08-20').length) === 0, 'no AANES records after its integration');
await p.evaluate(() => { location.hash = 'aanes'; }); await p.waitForTimeout(150);
ok(await p.locator('.verdict .big.cx').count() === 1 && (await p.locator('.verdict .src a').count()) >= 1 && await p.locator('.hist circle').count() === (SHOW ? 4 : 0), 'AANES page explains the integration with sources');
await p.evaluate(() => { location.hash = 'krg'; }); await p.waitForTimeout(150);
// digital rights layer
const DG = await p.evaluate(() => { const D = window.__kdm.DATA; const by = (f) => D.filter(f).length;
  const tab = {}; for (const a of window.__kdm.AUTH) for (const k of ['online','device','block','shutdown']) tab[a.id + '/' + k] = by(r => r.a == a.id && r.dk == k);
  return { all: by(r => r.dk), online: by(r => r.dk == 'online'), krg: by(r => r.a == 'krg' && r.dk), tab, bad: D.filter(r => r.dk && !['online','device','block','shutdown'].includes(r.dk)).length }; });
ok(DG.bad === 0 && DG.all > 0, 'every digital record has a known category (' + DG.all + ')');
await p.evaluate(() => { location.hash = 'digital'; }); await p.waitForTimeout(150);
ok(await p.locator('#digital .dr:not(.dh):not(.df)').count() === 6, 'digital table has six authority rows');
const cellsOk = await p.evaluate((tab) => Object.entries(tab).every(([key, n]) => { const a = document.querySelector(`#digital a[href="#${key.replace('/', '/digital/')}"]`); return n ? a && a.textContent == String(n) : !a; }), DG.tab);
ok(cellsOk, 'every digital table cell matches the records');
ok((await p.locator('#digital .df .tt').textContent()).trim() === String(DG.all), 'digital total matches');
await p.evaluate(() => { location.hash = 'digital/online'; }); await p.waitForTimeout(150);
ok(await p.locator('.rec').count() === DG.online && await p.locator('[data-dg][aria-pressed="true"]').count() === 1 && await p.locator('[data-dk="online"][aria-pressed="true"]').count() === 1, 'online-speech link filters the incidents');
await p.click('[data-dk=""]');
ok(await p.locator('.rec').count() === DG.all, 'all-digital chip shows every digital record');
await p.click('[data-dg]');
ok(await p.locator('.rec').count() === await p.evaluate(() => window.__kdm.DATA.length) && await p.locator('.dks').count() === 0, 'turning the layer off restores all records');
await p.evaluate(() => { location.hash = 'krg/digital'; }); await p.waitForTimeout(150);
ok(await p.locator('.rec').count() === DG.krg && await p.locator('.rec .dgi').count() === DG.krg, 'KRG digital link shows only its digital records, each marked');
await p.locator('.rec summary').first().click();
ok(await p.locator('.rec[open] .body a[href^="#krg/digital/"]').count() === 1, 'an open digital record names its category');
await p.evaluate(() => { location.hash = 'krg'; }); await p.waitForTimeout(150);
ok(errs.length === 0, 'no script errors: ' + errs.join('; '));
await p.close();
[p, errs] = await page(1280, 'dark');
if (SHOW) { const [c4, surf] = await p.evaluate(() => [getComputedStyle(document.querySelector('.ov .c4')).backgroundColor, getComputedStyle(document.querySelector('.board')).backgroundColor]);
ok(c4 !== surf && c4 === 'rgb(217, 214, 207)', 'Closed stays visible in dark mode (' + c4 + ')'); }
await p.close();
[p, errs] = await page(375);
if (SHOW) {
ok(await p.locator('.vc .vl').first().isVisible(), 'phone shows a label beside each value square');
const vlOverlap = await p.evaluate(() => { const r = [...document.querySelectorAll('.row:not(.head)')][0]; const ls = [...r.querySelectorAll('.vl')].map(l => l.getBoundingClientRect()); let n = 0; for (let i = 0; i < ls.length; i++) for (let j = i + 1; j < ls.length; j++) { const a = ls[i], c = ls[j]; if (a.left < c.right && a.right > c.left && a.top < c.bottom && a.bottom > c.top) n++; } return n; });
ok(vlOverlap === 0, 'phone value labels do not overlap');
}
await p.close();
for (const lang of ['ckb', 'ku', 'tr']) {
  [p, errs] = await page(360);
  await p.click(`[data-l="${lang}"]`);
  ok(await p.evaluate(() => document.documentElement.dir) === (lang === 'ckb' ? 'rtl' : 'ltr'), lang + ' direction');
  ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 360, lang + ' home fits 360px (' + await p.evaluate(() => document.documentElement.scrollWidth) + ')');
  ok(!(await p.textContent('main')).includes('undefined'), lang + ' no undefined text');
  await p.evaluate(() => { location.hash = 'aanes'; }); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 360, lang + ' authority page fits 360px');
  await p.evaluate(() => { location.hash = 'digital/block'; }); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 360 && !(await p.textContent('main')).includes('undefined'), lang + ' digital view fits 360px');
  await p.evaluate(() => { location.hash = 'about'; }); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 360 && !(await p.textContent('main')).includes('undefined'), lang + ' about page fits 360px');
  ok(errs.length === 0, lang + ' no script errors ' + errs.join('; '));
  await p.close();
}
await b.close();
console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
