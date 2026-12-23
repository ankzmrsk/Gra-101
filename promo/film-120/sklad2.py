import json, os, subprocess
from PIL import Image, ImageDraw, ImageFont
FB='/usr/share/fonts/opentype/inter/Inter-Bold.otf'
BG=(32,48,63); INK=(17,17,17)
SW=820; SC=SW/1170; SH=round(1992*SC); BZ=24
PX=(1080-SW-2*BZ)//2; PY=470
def phone(shot, tap=None):
    im=Image.new('RGB',(1080,1920),BG); d=ImageDraw.Draw(im)
    d.rounded_rectangle((PX,PY,PX+SW+2*BZ,PY+SH+2*BZ),84,fill=(10,10,10),outline=(90,90,90),width=3)
    sc=Image.open(shot).convert('RGB').resize((SW,SH),Image.LANCZOS)
    m=Image.new('L',(SW,SH),0); ImageDraw.Draw(m).rounded_rectangle((0,0,SW,SH),60,fill=255)
    im.paste(sc,(PX+BZ,PY+BZ),m)
    if tap:
        cx=PX+BZ+tap[0]*3*SC; cy=PY+BZ+tap[1]*3*SC
        ov=Image.new('RGBA',im.size,(0,0,0,0)); od=ImageDraw.Draw(ov)
        od.ellipse((cx-38,cy-38,cx+38,cy+38),fill=(120,120,120,120),outline=(255,255,255,200),width=4)
        im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB')
    return im
def wrap(t,f,w):
    ws=t.split(' '); m=[]
    for x in ws:
        if m and len(m[-1].split(' ')[-1])==1 and m[-1][-1].isalpha(): m[-1]+=' '+x
        else: m.append(x)
    out=[];cur=''
    for x in m:
        s=(cur+' '+x).strip()
        if f.getlength(s)<=w: cur=s
        else: out.append(cur);cur=x
    out.append(cur);return out
def caption(im,text,size=58):
    d=ImageDraw.Draw(im); f=ImageFont.truetype(FB,size); lh=int(size*1.22)
    L=wrap(text,f,900); w=max(f.getlength(l) for l in L)+64; h=lh*len(L)+40
    cy=(170+PY-20)//2; y=cy-h//2; x=(1080-w)//2
    d.rounded_rectangle((x,y,x+w,y+h),20,fill=(255,255,255))
    for i,l in enumerate(L): d.text(((1080-f.getlength(l))//2,y+18+i*lh),l,font=f,fill=INK)
    return im
os.chdir('/tmp/claude-0/s/261352515832/nagr'); shots=json.load(open('v2/shots.json'))
C={'hook':('120 punktów to dużo?',78),'start':('Start: 50% z egzaminu i same czwórki.',58),'cel':('Zależy od jednej liczby: progu szkoły.',58),
   'sl':('Wynik z próbnego: 60\u00a0/\u00a050\u00a0/\u00a070%.',58),'sel':('Z czwórki na piątkę z matmy: +3',58),'wol':('121,5. Dużo? Do tej szkoły brakuje 18,5.',58),
   'mat':('Matma na egzaminie: z 50 na 70% to +7',58)}
# tag -> (klucz napisu, czas klatki, pstryk)
T={'hook':('hook',2.0,True),'toR1':('hook',0.05,False),'start':('start',2.6,False),'cel_tap':('cel',0.4,True),'cel_type':('cel',0.3,False),'cel_done':('cel',2.6,False),
   'toA':('sl',0.05,False),'sl':('sl',0.07,False),'sl_hold':('sl',0.6,False),'toR2':('sl',0.05,False),'sl_done':('sl',2.4,False),
   'toS':('sel',0.05,False),'sel_tap':('sel',0.6,True),'sel_ch':('sel',0.8,False),'toR3':('sel',0.05,False),'sel_done':('sel',2.2,False),
   'wol_tap':('wol',0.5,True),'wol_done':('wol',3.0,False),'toA2':('mat',0.05,False),'mat':('mat',0.07,False),'mat_hold':('mat',0.5,False),'toR4':('mat',0.05,False),'mat_done':('mat',2.6,False)}
os.makedirs('v2/kl',exist_ok=True); seq=[]; seen=set()
for s in shots:
    k,t,pop=T[s['tag']]
    if s['tag'] in('sl','mat') and s['tag'] not in seen: pop=True
    seen.add(s['tag'])
    im=caption(phone(s['f'],s['tap']),*C[k]); n=f'v2/kl/k{len(seq):03d}.png'; im.save(n); seq.append((n,t,pop))
last=shots[-1]['f']
for txt,t in [('Progi z zeszłego roku często są w internecie. Wpisz: progi punktowe + nazwa szkoły.',3.8),('Policz swoje: gra101.app – zakładka Przyszłość',2.8)]:
    im=caption(phone(last),txt,56); n=f'v2/kl/k{len(seq):03d}.png'; im.save(n); seq.append((n,t,True))
json.dump(seq,open('v2/seq.json','w'))
tot=sum(t for _,t,_ in seq)
with open('v2/lista.txt','w') as f:
    for n,t,p in seq: f.write(f"file '/tmp/claude-0/s/261352515832/nagr/{n}'\nduration {t}\n")
    f.write(f"file '/tmp/claude-0/s/261352515832/nagr/{seq[-1][0]}'\n")
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','v2/lista.txt','-vf','fps=30,format=yuv420p','-c:v','libx264','-crf','18','-preset','slow','v2/obraz.mp4'],check=True)
pops=[];tt=0
for n,d,p in seq:
    if p: pops.append(tt)
    tt+=d
P='/tmp/claude-0/s/261352515832/scratchpad/film/'
a=['ffmpeg','-v','error','-y','-i','v2/obraz.mp4']
for i,_ in enumerate(pops): a+=['-i',P+f'p{i%5+1}.wav']
a+=['-f','lavfi','-t',str(tot),'-i','anullsrc=r=44100:cl=stereo']
fc=[];al=[]
for j,x in enumerate(pops):
    ms=int(x*1000); fc.append(f"[{j+1}:a]aresample=44100,aformat=channel_layouts=stereo,volume=-6dB,adelay={ms}|{ms}[a{j}]"); al.append(f'[a{j}]')
fc.append(f"[{len(pops)+1}:a]{''.join(al)}amix=inputs={len(al)+1}:normalize=0:duration=first[aout]")
a+=['-filter_complex',';'.join(fc),'-map','0:v','-map','[aout]','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','-t',str(tot),'v2/film-120-punktow-v2.mp4']
subprocess.run(a,check=True)
print(len(seq),round(tot,2))
