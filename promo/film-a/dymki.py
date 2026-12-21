from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
import os, zipfile
D='/tmp/claude-0/s/261352515832/scratchpad/'
OUT='/home/user/Gra-101/promo/film-a/dymki/'
os.makedirs(OUT,exist_ok=True)
cm=[TTFont(D+'ph-latin.ttf').getBestCmap(),TTFont(D+'ph-latin-ext.ttf').getBestCmap()]
def fonts(sz): return [ImageFont.truetype(D+'ph-latin.ttf',sz),ImageFont.truetype(D+'ph-latin-ext.ttf',sz)]
def pick(ch,fs):
    for c,f in zip(cm,fs):
        if ord(ch) in c: return f
    raise SystemExit('brak znaku '+ch)
def tw(s,fs): return sum(pick(c,fs).getlength(c) for c in s)
def draw_t(d,xy,s,fs,fill):
    x,y=xy
    for c in s:
        f=pick(c,fs); d.text((x,y),c,font=f,fill=fill); x+=f.getlength(c)
def wrap(s,fs,w):
    out=[];cur=''
    ws=s.split(' '); merged=[]
    for word in ws:  # jednoliterowe spójniki i przyimki nie zostają na końcu linii
        if merged and len(merged[-1].split(' ')[-1])==1 and merged[-1][-1].isalpha(): merged[-1]+=' '+word
        else: merged.append(word)
    for word in merged:
        t=(cur+' '+word).strip()
        if tw(t,fs)<=w: cur=t
        else: out.append(cur);cur=word
    out.append(cur);return out
INK=(26,26,26,255); PAPER=(255,253,245,255); RED=(200,30,30,255)
def bubble(who,text,top,tail,big=False):
    img=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(img)
    fs=fonts(76 if big else 64); fl=fonts(44); lh=88 if big else 74
    lines=wrap(text,fs,730 if who=='ty:' else 860)
    head=80 if who else 30
    h=head+lh*len(lines)+34
    wmax=max(tw(l,fs) for l in lines)
    if who: wmax=max(wmax,tw(who,fl))
    bw=max(380,int(wmax)+80)
    if who=='ty:': x1,x2=880-bw,880
    else: x1,x2=70,70+bw
    y1,y2=top,top+h
    if not who: x1,x2=(1080-bw)//2,(1080+bw)//2
    tx=min(300,x2-90) if who!='ty:' else max(min(700,x2-90),x1+90)
    def tri(dx,dy):
        if tail=='up': return [(tx-40+dx,y1+3+dy),(tx+40+dx,y1+3+dy),(tx+10+dx,y1-55+dy)]
        return [(tx-40+dx,y2-3+dy),(tx+40+dx,y2-3+dy),(tx+10+dx,y2+55+dy)]
    # cień
    if tail: d.polygon(tri(8,10),fill=INK)
    d.rounded_rectangle((x1+8,y1+10,x2+8,y2+10),28,fill=INK)
    if tail:
        d.polygon(tri(0,0),fill=PAPER,outline=INK); d.line(tri(0,0)[2:]+tri(0,0)[:1],fill=INK,width=6)
        p=tri(0,0); d.line([p[0],p[2]],fill=INK,width=6); d.line([p[1],p[2]],fill=INK,width=6)
    d.rounded_rectangle((x1,y1,x2,y2),28,fill=PAPER,outline=INK,width=6)
    if tail:  # zamaluj szew między ogonkiem a ramką
        p=tri(0,0); yy=y1+3 if tail=='up' else y2-3
        d.line([(p[0][0]+8,yy),(p[1][0]-8,yy)],fill=PAPER,width=8)
    if who: draw_t(d,(x1+40,y1+22),who,fl,RED if who!='ty:' else INK)
    for i,l in enumerate(lines): draw_t(d,(x1+40,y1+head+i*lh),l,fs,INK)
    return img
K,T=('kuzynka:',620,'up'),('ty:',1150,'down')
K1=('kuzynka z technikum:',620,'up')
L=[(K1,'Gdzie idziesz po podstawówce?'),
   (T,'Tam, gdzie wszyscy. Do tej w mieście, blisko mam.'),
   (K,'Wiesz, że tam nie biorą z rejonu?'),
   (T,'…a jak?'),
   (K,'Za punkty. Jak chętnych jest więcej niż miejsc.'),
   (T,'Jakie punkty? Z egzaminu?'),
   (K,'Połowa z egzaminu. Połowa ze świadectwa.'),
   (T,'Czekaj. Czyli moja trója z matmy…'),
   (K,'…to 8 punktów. Czwórka – 14.'),
   (T,'…'),
   (K,'Spokojnie. Jest grudzień. Świadectwo masz w czerwcu.'),
   (T,'Dobra. To najpierw ciasto.')]
files=[]
for i,((who,top,tail),txt) in enumerate(L,1):
    n=f'{i:02d}_{"ty" if who=="ty:" else "kuzynka"}.png'
    bubble(who,txt,top,tail).save(OUT+n); files.append(n)
bubble(None,'Ile masz punktów? gra101.app',1150,None,big=True).save(OUT+'13_plansza.png'); files.append('13_plansza.png')
bubble(None,'POV: wigilia',250,None,big=True).save(OUT+'00_pov.png'); files.insert(0,'00_pov.png')
with zipfile.ZipFile(OUT+'../dymki-film-a.zip','w') as z:
    for n in files: z.write(OUT+n,'dymki/'+n)
# podgląd
bg=Image.open(D+'mock/kadr-9x16.jpg').convert('RGBA').resize((1080,1920))
sheet=Image.new('RGB',(6*360,2*640),'white')
for j,n in enumerate(files[1:13]):
    im=Image.alpha_composite(bg,Image.open(OUT+n)).convert('RGB').resize((360,640))
    sheet.paste(im,((j%6)*360,(j//6)*640))
sheet.save(D+'mock/arkusz.jpg',quality=85)
print(files)
