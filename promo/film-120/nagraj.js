const { chromium, devices } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const d = devices['iPhone 13'];
  const ctx = await b.newContext({ ...d, viewport:{width:405,height:1700}, deviceScaleFactor:1080/405 });
  const p = await ctx.newPage();
  await p.route(/supabase\.co/, r => r.abort());
  await p.goto('file:///tmp/claude-0/s/261352515832/gra-main/index.html');
  await p.waitForTimeout(1200);
  await p.click('text=Na razie gram bez konta'); await p.waitForTimeout(400);
  await p.click('[data-tab="prz"]'); await p.waitForTimeout(500);
  // zamknij dymek Liska, jeśli jest
  const msg = p.locator('text=Stuknij, żeby zamknąć').first();
  if (await msg.count()) { await msg.click(); await p.waitForTimeout(400); }
  const shots = []; let n = 0;
  async function shot(tag, tap) {
    const rects = await p.evaluate(() => {
      const r = s => { const e=document.querySelector(s); if(!e) return null; const b=e.getBoundingClientRect(); return [b.left,b.top,b.width,b.height]; };
      const box = document.querySelector('#pts').closest('.box');
      const bb = box.getBoundingClientRect();
      return { box:[bb.left,bb.top,bb.width,bb.height], pol:r('[data-sl="pol"]'), mat:r('[data-sl="mat"]'), ang:r('[data-sl="ang"]'),
        selmat:r('[data-grade="mat"]'), wol:r('[data-chk="wol"]'), cel:r('#calcCel'), pts:r('#pts'), ptsD:r('#ptsD'),
        h3sw:[...document.querySelectorAll('#panel h3')].filter(h=>h.textContent.includes('Świadectwo')).map(h=>{const b=h.getBoundingClientRect();return [b.left,b.top,b.width,b.height]})[0],
        ptsText: document.querySelector('#pts').textContent, ptsDText: document.querySelector('#ptsD').textContent };
    });
    const f = `s${String(n++).padStart(3,'0')}.png`;
    await p.screenshot({ path: f });
    shots.push({ f, tag, tap: tap||null, rects });
  }
  async function slide(k, to) {
    const from = await p.$eval(`[data-sl="${k}"]`, e => +e.value);
    const steps = 10;
    for (let i = 1; i <= steps; i++) {
      const v = Math.round(from + (to - from) * i / steps);
      await p.$eval(`[data-sl="${k}"]`, (e, v) => { e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); }, v);
      await shot('slide_'+k, k);
    }
  }
  await shot('start');
  const pnl = await p.evaluate(()=>{const e=document.getElementById('panel');return [e.scrollHeight,e.clientHeight]});
  console.log('panel', pnl);
  // cel 140
  await p.click('#calcCel');
  for (const t of ['1','14','140']) { await p.fill('#calcCel', t); await p.$eval('#calcCel', e=>e.dispatchEvent(new Event('input',{bubbles:true}))); await shot('cel', 'cel'); }
  await p.$eval('#calcCel', e=>{ e.dispatchEvent(new Event('change',{bubbles:true})); e.blur(); });
  await p.waitForTimeout(300); await shot('cel_done');
  await slide('pol', 60); await slide('ang', 70); await shot('sl_done');
  await shot('sel_tap', 'selmat');
  await p.selectOption('[data-grade="mat"]', '17'); await p.waitForTimeout(200); await shot('sel_done');
  await shot('wol_tap', 'wol');
  await p.check('[data-chk="wol"]'); await p.waitForTimeout(200); await shot('wol_done');
  await slide('mat', 70); await shot('mat_done');
  fs.writeFileSync('shots.json', JSON.stringify(shots));
  console.log(shots.map(s=>s.tag+':'+s.rects.ptsText+' | '+s.rects.ptsDText).filter((x,i,a)=>a.indexOf(x)===i).join('\n'));
  await b.close();
})();
