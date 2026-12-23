import json, os
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
D='/tmp/claude-0/s/261352515832/scratchpad/'
cm=[TTFont(D+'ph-latin.ttf').getBestCmap(),TTFont(D+'ph-latin-ext.ttf').getBestCmap(),TTFont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf').getBestCmap()]
DJ='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def fonts(sz): return [ImageFont.truetype(D+'ph-latin.ttf',sz),ImageFont.truetype(D+'ph-latin-ext.ttf',sz),ImageFont.truetype(DJ,int(sz*0.8))]
def pick(ch,fs):
    for c,f in zip(cm,fs):
        if ord(ch) in c: return f
    raise SystemExit('brak znaku '+repr(ch))
def tw(s,fs): return sum(pick(c,fs).getlength(c) for c in s)
def draw_t(d,xy,s,fs,fill):
    x,y=xy
    for c in s:
        f=pick(c,fs); dy=int(fs[0].size*0.12) if f is fs[-1] else 0
        d.text((x,y+dy),c,font=f,fill=fill); x+=f.getlength(c)
def wrap(s,fs,w):
    m=[]
    for word in s.split(' '):
        if m and len(m[-1].split(' ')[-1])==1 and m[-1][-1].isalpha(): m[-1]+=' '+word
        else: m.append(word)
    out=[];cur=''
    for word in m:
        t=(cur+' '+word).strip()
        if tw(t,fs)<=w: cur=t
        else: out.append(cur);cur=word
    out.append(cur);return out
INK=(26,26,26);PAPER=(255,253,245);BG=(253,246,227);GRID=(214,228,240)
S=1080/405
def base():
    im=Image.new('RGB',(1080,1920),BG); d=ImageDraw.Draw(im)
    for x in range(0,1080,54): d.line([(x,0),(x,1920)],fill=GRID,width=2)
    for y in range(0,1920,54): d.line([(0,y),(1080,y)],fill=GRID,width=2)
    return im
def bubble(im,text,top,size=68):
    d=ImageDraw.Draw(im); fs=fonts(size); lh=int(size*1.18)
    lines=wrap(text,fs,940); w=max(tw(l,fs) for l in lines)+80; h=lh*len(lines)+56
    x1=(1080-w)//2; y1=top
    d.rounded_rectangle((x1+8,y1+10,x1+w+8,y1+h+10),28,fill=INK)
    d.rounded_rectangle((x1,y1,x1+w,y1+h),28,fill=PAPER,outline=INK,width=6)
    for i,l in enumerate(lines): draw_t(d,(x1+40,y1+24+i*lh),l,fs,INK)
    return y1+h
shots=json.load(open('shots.json'))
REG={'sl':(764,1074),'sw':(1076,1272),'ch':(1282,1398)}
def region(tag):
    if tag in('start',) or tag.startswith('slide') or tag in('sl_done','mat_done'): return 'sl'
    if tag.startswith('sel'): return 'sw'
    return 'ch'
TAPS={'cel':'cel','pol':'pol','ang':'ang','mat':'mat','selmat':'selmat','wol':'wol'}
def frame(sh,napis):
    im=base(); bot=bubble(im,napis,90)
    sc=Image.open(sh['f']); r=sh['rects']
    a,b=REG[region(sh['tag'])]
    X0,X1=r['box'][0]-2,r['box'][0]+r['box'][2]+6
    crop=sc.crop((int(X0*S),int(a*S),int(X1*S),int(b*S)))
    pa=r['pts'];pd=r['ptsD']
    res=sc.crop((int(X0*S),int((pa[1]-8)*S),int(X1*S),int((pd[1]+pd[3]+10)*S)))
    tot=crop.height+28+res.height; y=max(bot+50,(bot+1500-tot)//2); x=(1080-crop.width)//2
    # karta
    d=ImageDraw.Draw(im)
    im.paste(crop,(x,y)); cy=y
    ry=y+crop.height+28
    im.paste(res,(x,ry))
    d.rectangle((x-3,y-3,x+crop.width+3,y+crop.height+3),outline=INK,width=5)
    d.rectangle((x-3,ry-3,x+res.width+3,ry+res.height+3),outline=INK,width=5)
    t=sh.get('tap')
    if t:
        e=r[t]; 
        if t in('pol','ang','mat'):
            # kciuk suwaka: pozycja wg wartości z tekstu
            pass
        cx=(e[0]+e[2]/2-X0)*S+x; cyy=(e[1]+e[3]/2-a)*S+y
        if t in('pol','ang','mat'): cx=None
        if cx:
            ov=Image.new('RGBA',im.size,(0,0,0,0)); od=ImageDraw.Draw(ov)
            od.ellipse((cx-46,cyy-46,cx+46,cyy+46),fill=(200,30,30,90),outline=(200,30,30,200),width=5)
            im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB')
    assert ry+res.height<1536, ('za nisko',ry+res.height)
    return im
def plansza(text,size=96,extra=None):
    im=base(); fs=fonts(size); lh=int(size*1.2); d=ImageDraw.Draw(im)
    lines=wrap(text,fs,900); h=lh*len(lines)
    y=(1920-h)//2-200 if extra else (1920-h)//2-150
    for i,l in enumerate(lines): draw_t(d,((1080-tw(l,fs))//2,y+i*lh),l,fs,INK)
    if extra: extra(im,y+h+80)
    return im
os.makedirs('kl',exist_ok=True)
seq=[]  # (obraz, czas, pop)
def add(im,t,pop=False):
    n=f'kl/k{len(seq):03d}.png'; im.save(n); seq.append((n,t,pop))
add(plansza('120 punktów to dużo?',110),2.0,True)
N={'start':'Start: 50% z egzaminu i same czwórki.','cel':'Zależy od jednej liczby: progu szkoły.','sl':'Wynik z próbnego: 60 / 50 / 70%.','sel':'Z czwórki na piątkę z matmy: +3','wol':'121,5. Dużo? Do tej szkoły brakuje 18,5.','mat':'Matma na egzaminie z 50 na 70%: +7'}
first={}
for sh in shots:
    t=sh['tag']
    if t=='start': add(frame(sh,N['start']),3.0)
    elif t=='cel': add(frame(sh,N['cel']),0.35,'cel' not in first); first['cel']=1
    elif t=='cel_done': add(frame(sh,N['cel']),2.6)
    elif t in('slide_pol','slide_ang'): add(frame(sh,N['sl']),0.07,t not in first); first[t]=1
    elif t=='sl_done': add(frame(sh,N['sl']),2.6)
    elif t=='sel_tap': add(frame(sh,N['sel']),0.5,True)
    elif t=='sel_done': add(frame(sh,N['sel']),2.4)
    elif t=='wol_tap': add(frame(sh,N['wol']),0.5,True)
    elif t=='wol_done': add(frame(sh,N['wol']),3.2)
    elif t=='slide_mat': add(frame(sh,N['mat']),0.07,t not in first); first[t]=1
    elif t=='mat_done': add(frame(sh,N['mat']),2.8)
add(plansza('Progi z zeszłego roku często są w internecie. Wpisz: progi punktowe + nazwa szkoły.',84),3.8,True)
def logo(im,y):
    sc=Image.open('/tmp/claude-0/s/261352515832/scratchpad/film/prz.png')
    l=sc.crop((0,245,1170,850)); l=l.resize((int(l.width*0.75),int(l.height*0.75)))
    dd=ImageDraw.Draw(im); dd.rectangle(((1080-l.width)//2-3,y-3,(1080+l.width)//2+3,y+l.height+3),outline=INK,width=5)
    im.paste(l,((1080-l.width)//2,y))
add(plansza('Policz swoje: gra101.app – zakładka Przyszłość',96,logo),2.8,True)
json.dump(seq,open('seq.json','w'))
print(len(seq), round(sum(s[1] for s in seq),2))
