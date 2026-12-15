/* Nagrywa surowe kadry z gry 101% do rolek (opis: promo/PRZEKAZANIE.md).
   Uruchom z dowolnego katalogu: node promo/narzedzia/nagraj-kalkulator.js
   Wymaga: node + playwright (Chromium) + ffmpeg w PATH. Wynik: promo/kadry/kalkulator/ */
const {chromium, devices} = require('playwright');
const fs = require('fs'); const path = require('path'); const {execSync} = require('child_process');
const OUT = path.resolve(__dirname, '../kadry/kalkulator'); fs.mkdirSync(OUT, {recursive:true});
const URL = 'file://' + path.resolve(__dirname, '../../index.html');
const dev = {...devices['iPhone 13'], viewport:{width:390,height:693}};
const Q = `EXTRA_Q.find(q => q.q.length < 70 && q.o.every(o=>o.length<14)) || EXTRA_Q[0]`;
function stan(extra){
  return Object.assign({ v:2, wiedza:4200, total:61000, allTime:61000, clicks:340,
    gens:{zeszyt:9, fiszki:6, kolega:3, kolko:1}, cards:{}, prestige:{runs:0,bonus:0,best:0},
    msgs:[], unread:0, goldSeen:3, goldHit:2, buffUntil:0, lastSave:Date.now(),
    grades:{pol:'14',mat:'14',p1:'14',p2:'14',wyr:false,wol:false},
    reports:[], nick:'Kratkowy Radar 42', playSec:600, people:{}, pet:'lis', accAsked:true }, extra||{});
}
async function otworz(b, st, SC){
  const ctx = await b.newContext(dev);
  if (SC) await ctx.addInitScript(SC => {
    const pn=performance.now.bind(performance), s0=pn(), dn=Date.now, d0=dn();
    performance.now=()=>s0+(pn()-s0)*SC; Date.now=()=>d0+(dn()-d0)*SC;
    const raf=requestAnimationFrame.bind(window); window.requestAnimationFrame=cb=>raf(t=>cb(s0+(t-s0)*SC));
    const st=setTimeout.bind(window), si=setInterval.bind(window);
    window.setTimeout=(f,d,...a)=>st(f,(d||0)/SC,...a); window.setInterval=(f,d,...a)=>si(f,(d||0)/SC,...a);
  }, SC);
  await ctx.route(/supabase\.co/, r=>r.abort());
  await ctx.addInitScript(s => { if(!sessionStorage.getItem('_i')){ localStorage.setItem('gra101_v1', s); sessionStorage.setItem('_i','1'); } }, JSON.stringify(st));
  const p = await ctx.newPage(); await p.goto(URL); await p.waitForTimeout(1500/(SC||1));
  if (SC){ const c = await ctx.newCDPSession(p); await c.send('Animation.enable'); await c.send('Animation.setPlaybackRate',{playbackRate:SC}); p._sc=SC; } else p._sc=1;
  return {ctx,p};
}
const cisza = p => p.evaluate(() => { S.msgs = MSGS.map(m=>m.id); const t=$('toast'); t&&t.classList.remove('show'); });
const zloty = p => p.evaluate(Q2 => { goldPool = () => [eval(Q2)]; spawnGold(); }, Q);
const dobra = async p => { const txt = await p.evaluate(Q2 => eval(Q2).o[0], Q); await p.locator('.opt', {hasText: txt}).first().click(); };
async function film(p, name, akcje){
  const w0 = p.waitForTimeout.bind(p); p.waitForTimeout = ms => w0(ms/p._sc);
  const c = await p.context().newCDPSession(p); const fr = []; let on = true;
  const loop = (async()=>{ while(on){ const r = await c.send('Page.captureScreenshot',{format:'jpeg',quality:93,clip:{x:0,y:0,width:390,height:693,scale:3}}); fr.push({t:Date.now(), d:r.data}); } })();
  await akcje(); on = false; await loop;
  const dir = OUT+'/_f_'+name; fs.mkdirSync(dir,{recursive:true});
  let list = '';
  fr.forEach((f,i)=>{ const fn = `${i}.jpg`; fs.writeFileSync(`${dir}/${fn}`, Buffer.from(f.d,'base64'));
    const dur = i < fr.length-1 ? (fr[i+1].t - f.t)/1000*p._sc : 0.04; list += `file '${fn}'\nduration ${dur}\n`; });
  list += `file '${fr.length-1}.jpg'\n`; fs.writeFileSync(`${dir}/list.txt`, list);
  execSync(`ffmpeg -loglevel error -y -f concat -safe 0 -i ${dir}/list.txt -vf "fps=30,scale=1080:1920:flags=lanczos,format=yuv420p" -c:v libx264 -crf 17 -movflags +faststart ${OUT}/${name}.mp4`);
  fs.rmSync(dir,{recursive:true}); console.log(name, fr.length, 'klatek');
}

async function doKalk(p){ await p.getByText('Przyszłość', {exact:true}).last().click(); await p.waitForTimeout(600);
  await p.evaluate(()=>{ document.querySelector('[data-sl="pol"]').closest('.box').scrollIntoView({block:'start'}); }); await p.waitForTimeout(300); }
async function suwak(p, k, od, doo, krok){ for (let v=od; krok>0 ? v<=doo : v>=doo; v+=krok){ await p.evaluate(([k,v])=>{ const e=document.querySelector(`[data-sl="${k}"]`); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true})); }, [k,v]); await p.waitForTimeout(25); } }
(async()=>{
  const b = await chromium.launch();
  const st = stan({grades:{pol:'14',mat:'14',p1:'14',p2:'14',wyr:false,wol:false}});
  // zrzuty: kalkulator i trzy drogi
  let {ctx,p} = await otworz(b, st); await cisza(p); await p.waitForTimeout(500);
  await doKalk(p); await suwak(p,'pol',0,60,10); await suwak(p,'mat',0,50,10); await suwak(p,'ang',0,70,10);
  await p.screenshot({path:OUT+'/11_kalkulator_115_pkt.png'});
  await p.locator('#calcCel').fill('140'); await p.waitForTimeout(300);
  await p.evaluate(()=>{ document.getElementById('calcCel').scrollIntoView({block:'center'}); }); await p.waitForTimeout(300);
  await p.screenshot({path:OUT+'/12_kalkulator_cel_140_brakuje.png'});
  await p.locator('[data-grade="mat"]').selectOption('17'); await p.locator('[data-chk="wol"]').check(); await suwak(p,'mat',50,70,5);
  await p.evaluate(()=>{ document.getElementById('calcCel').scrollIntoView({block:'center'}); }); await p.waitForTimeout(300);
  await p.screenshot({path:OUT+'/13_kalkulator_po_zmianach.png'});
  await p.evaluate(()=>{ [...document.querySelectorAll('h2')].find(h=>h.textContent==='Trzy drogi').scrollIntoView({block:'start'}); }); await p.waitForTimeout(300);
  await p.screenshot({path:OUT+'/14_trzy_drogi.png'});
  const boxes = p.locator('.box.school'); for (let i=0;i<3;i++){ await boxes.nth(i).evaluate(e=>e.scrollIntoView({block:'center'})); await p.waitForTimeout(200); /* środek ekranu: przy krawędzi ramkę zasłaniał dolny pasek zakładek */ await boxes.nth(i).screenshot({path:OUT+`/1${5+i}_droga_${['liceum','technikum','branzowka'][i]}.png`}); }
  await ctx.close();
  // film: kalkulator
  ({ctx,p} = await otworz(b, st, 0.25)); await cisza(p); await p.waitForTimeout(1500);
  await film(p, '18_film_kalkulator_czy_wystarczy', async()=>{
    await p.waitForTimeout(500); await doKalk(p); await p.waitForTimeout(400);
    await suwak(p,'pol',0,60,2); await suwak(p,'mat',0,50,2); await suwak(p,'ang',0,70,2); await p.waitForTimeout(700);
    await p.evaluate(()=>{ document.getElementById('calcCel').scrollIntoView({block:'center', behavior:'smooth'}); }); await p.waitForTimeout(900);
    await p.locator('#calcCel').pressSequentially('140', {delay:200}); await p.waitForTimeout(1500);
    await p.locator('[data-grade="mat"]').selectOption('17'); await p.waitForTimeout(900);
    await p.locator('[data-chk="wol"]').check(); await p.waitForTimeout(900);
    await p.evaluate(()=>{ document.querySelector('[data-sl="mat"]').scrollIntoView({block:'center', behavior:'smooth'}); }); await p.waitForTimeout(700);
    await suwak(p,'mat',50,70,1); await p.waitForTimeout(300);
    await p.evaluate(()=>{ document.getElementById('calcCel').scrollIntoView({block:'center', behavior:'smooth'}); }); await p.waitForTimeout(2200);
  });
  await ctx.close(); await b.close();
})();
