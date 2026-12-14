/* Renderuje dźwięk pstryknięcia długopisu z gry (funkcja pstryk() w index.html) do plików WAV.
   Ten sam algorytm co w grze: 25 ms szumu z zanikiem (1 - t)^4, filtr górnoprzepustowy 1800 Hz, głośność 0,35.
   Każde pstryknięcie w grze jest trochę inne (losowy szum), dlatego powstaje 5 wariantów.
   Uruchom: node promo/narzedzia/pstryk.js  →  promo/dzwieki/pstryk_1.wav … pstryk_5.wav (48 kHz, mono, 16 bit) */
const {chromium} = require('playwright'); const fs = require('fs'); const path = require('path');
const OUT = path.resolve(__dirname, '../dzwieki'); fs.mkdirSync(OUT, {recursive:true});
function wav(samples, rate){
  const b = Buffer.alloc(44 + samples.length * 2);
  b.write('RIFF',0); b.writeUInt32LE(36 + samples.length*2,4); b.write('WAVE',8); b.write('fmt ',12);
  b.writeUInt32LE(16,16); b.writeUInt16LE(1,20); b.writeUInt16LE(1,22); b.writeUInt32LE(rate,24);
  b.writeUInt32LE(rate*2,28); b.writeUInt16LE(2,32); b.writeUInt16LE(16,34); b.write('data',36); b.writeUInt32LE(samples.length*2,40);
  samples.forEach((s,i)=> b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(s*32767))), 44 + i*2));
  return b;
}
(async()=>{
  const b = await chromium.launch(); const p = await b.newPage();
  for (let n=1; n<=5; n++){
    const s = await p.evaluate(async () => {
      const rate = 48000, total = Math.floor(rate * 0.06);          // 60 ms: 25 ms dźwięku + cisza na wybrzmienie filtra
      const actx = new OfflineAudioContext(1, total, rate);
      const len = Math.floor(rate * 0.025);
      const buf = actx.createBuffer(1, len, rate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
      const src = actx.createBufferSource(); src.buffer = buf;
      const hp = actx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
      const gn = actx.createGain(); gn.gain.value = 0.35;
      src.connect(hp).connect(gn).connect(actx.destination); src.start();
      return Array.from((await actx.startRendering()).getChannelData(0));
    });
    fs.writeFileSync(path.join(OUT, `pstryk_${n}.wav`), wav(s, 48000));
  }
  await b.close(); console.log('zapisano 5 wariantów w', OUT);
})();
