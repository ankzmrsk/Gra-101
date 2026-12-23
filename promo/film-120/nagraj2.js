const { chromium, devices } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage();
  await p.route(/supabase\.co/, r => r.abort());
  await p.goto('file:///tmp/claude-0/s/261352515832/gra-main/index.html');
  await p.waitForTimeout(1200);
  await p.click('text=Na razie gram bez konta'); await p.waitForTimeout(400);
  await p.click('[data-tab="prz"]'); await p.waitForTimeout(500);
  const msg = p.locator('text=Stuknij, żeby zamknąć').first();
  if (await msg.count()) { await msg.click(); await p.waitForTimeout(400); }
  const shots = []; let n = 0;
  async function shot(tag, tapSel) {
    let tap = null;
    if (tapSel) tap = await p.$eval(tapSel, e => { const b = e.getBoundingClientRect(); return [b.left + b.width/2, b.top + b.height/2]; });
    const f = `v2/s${String(n++).padStart(3,'0')}.png`;
    await p.screenshot({ path: f });
    const txt = await p.$eval('#pts', e => e.textContent) + ' | ' + await p.$eval('#ptsD', e => e.textContent);
    shots.push({ f, tag, tap, txt });
  }
  const st = () => p.$eval('#panel', e => e.scrollTop);
  async function scrollTo(to, tag) {
    const from = await st(); const k = 8;
    for (let i = 1; i <= k; i++) { const t = i / k, e = t < .5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2;
      await p.$eval('#panel', (el, v) => el.scrollTop = v, Math.round(from + (to - from) * e)); await shot(tag); }
  }
  async function slide(k, to, tag) {
    const from = await p.$eval(`[data-sl="${k}"]`, e => +e.value);
    for (let i = 1; i <= 10; i++) {
      const v = Math.round(from + (to - from) * i / 10);
      await p.$eval(`[data-sl="${k}"]`, (e, v) => { e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); }, v);
      // kciuk suwaka
      const tap = await p.$eval(`[data-sl="${k}"]`, e => { const b = e.getBoundingClientRect(); return [b.left + 12 + (b.width - 24) * e.value / 100, b.top + b.height/2]; });
      const f = `v2/s${String(n++).padStart(3,'0')}.png`; await p.screenshot({ path: f });
      shots.push({ f, tag, tap, txt: '' });
    }
  }
  const A = 170, R = 860, SW = 560;
  await p.$eval('#panel', (el, v) => el.scrollTop = v, A); await shot('hook');
  await scrollTo(R, 'toR1'); await shot('start');
  await shot('cel_tap', '#calcCel');
  for (const t of ['1','14','140']) { await p.fill('#calcCel', t); await p.$eval('#calcCel', e=>e.dispatchEvent(new Event('input',{bubbles:true}))); await shot('cel_type', '#calcCel'); }
  await p.$eval('#calcCel', e=>{ e.dispatchEvent(new Event('change',{bubbles:true})); e.blur(); });
  await p.$eval('#panel', (el, v) => el.scrollTop = v, R);
  await p.waitForTimeout(200); await shot('cel_done');
  await scrollTo(A, 'toA'); await slide('pol', 60, 'sl'); await slide('ang', 70, 'sl'); await shot('sl_hold');
  await scrollTo(R, 'toR2'); await shot('sl_done');
  await scrollTo(SW, 'toS'); await shot('sel_tap', '[data-grade="mat"]');
  await p.selectOption('[data-grade="mat"]', '17'); await p.$eval('#panel', (el, v) => el.scrollTop = v, SW); await p.waitForTimeout(150); await shot('sel_ch');
  await scrollTo(R, 'toR3'); await shot('sel_done');
  await shot('wol_tap', '[data-chk="wol"]');
  await p.check('[data-chk="wol"]'); await p.$eval('#panel', (el, v) => el.scrollTop = v, R); await p.waitForTimeout(150); await shot('wol_done');
  await scrollTo(A, 'toA2'); await slide('mat', 70, 'mat'); await shot('mat_hold');
  await scrollTo(R, 'toR4'); await shot('mat_done');
  fs.writeFileSync('v2/shots.json', JSON.stringify(shots));
  console.log(shots.filter(s=>/done|start/.test(s.tag)).map(s=>s.tag+': '+s.txt).join('\n'));
  await b.close();
})();
