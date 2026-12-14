import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';
const url = 'file://' + path.resolve(process.argv[2] || 'index.html');
const b = await chromium.launch();
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
async function page(w = 1280) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.goto(url); return [p, errs];
}
let [p, errs] = await page();
ok(await p.locator('.board a.row').count() === 6, 'six authority rows');
ok(await p.locator('rect.pt').count() === 18, 'pins equal records (18)');
ok(await p.locator('.rec').count() === 18, 'list equals records');
await p.selectOption('#fa', 'tr'); await p.click('[data-v="wmr"]');
ok(await p.locator('.empty').count() === 1 && await p.locator('rect.pt').count() === 0, 'zero-result filter shows empty message, no pins');
await p.click('#clr');
ok(await p.locator('rect.pt').count() === 18, 'clear filters restores all');
await p.click('rect.pt[data-r="k1"]');
ok(await p.locator('#r-k1[open]').count() === 1, 'clicking a pin opens its record');
await p.evaluate(() => { const m = window.__kdm; m.DATA.push({uid:'x1',date:'2024-01-01',a:'krg',v:'exp',k:'detention',pl:'sil',n:null,s:{en:'<b>bold</b>'},src:[]}); m.render(); });
ok((await p.locator('#r-x1 .body p').first().textContent()) === '<b>bold</b>', 'data text is escaped');
ok(!(await p.locator('#r-x1').textContent()).includes('undefined') && !(await p.locator('#r-x1').innerHTML()).includes('People affected'), 'missing people count omitted, no undefined');
await p.evaluate(() => { location.hash = 'krg'; });
await p.waitForTimeout(100);
ok((await p.locator('h1').textContent()) === 'Kurdistan Regional Government', 'authority page title');
ok((await p.locator('.verdict .big').textContent()) === 'Repressed', 'authority overall rating');
ok(await p.locator('.val').count() === 6, 'six values on authority page');
ok(errs.length === 0, 'no script errors: ' + errs.join('; '));
await p.close();
for (const lang of ['ckb', 'ku', 'tr']) {
  [p, errs] = await page(360);
  await p.click(`[data-l="${lang}"]`);
  ok(await p.evaluate(() => document.documentElement.dir) === (lang === 'ckb' ? 'rtl' : 'ltr'), lang + ' direction');
  ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 360, lang + ' home fits 360px (' + await p.evaluate(() => document.documentElement.scrollWidth) + ')');
  ok(!(await p.textContent('main')).includes('undefined'), lang + ' no undefined text');
  await p.evaluate(() => { location.hash = 'aanes'; }); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 360, lang + ' authority page fits 360px');
  ok(errs.length === 0, lang + ' no script errors ' + errs.join('; '));
  await p.close();
}
await b.close();
console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
