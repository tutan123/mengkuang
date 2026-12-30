"""Georeferenced factories. The existing OSM/GBA footprint and the visible blue strips
on the 2022 TCI are separate levels of evidence. Only grade a subsurface cut under the
three inferred sheds, retaining original terrain samples in the game data for inspection.
"""
from terrain11 import G
import re
foot=(R.parent/'v7/map/footprints.js').read_text(encoding='utf8')
extract11=lambda key:json.JSONDecoder().raw_decode(foot.partition(key+'=')[2])[0]
ring11=dict(zip(extract11('KEYS9'),extract11('BOUNDS7')))
survey11={o['id']:o for o in map(json.loads,(R.parent/'v3/review/original-houses.jsonl').open(encoding='utf8'))}
hide11=set(re.findall(r'HL-[\dA-F]+',(R.parent/'v4/map/slivers.js').read_text(encoding='utf8')))
hide11.update(json.JSONDecoder().raw_decode((R.parent/'v7/map/geod-data.js').read_text(encoding='utf8').partition('=')[2])[0]['roadMask'])
def ring_edges(ring):
 cw=sum(a[0]*b[1]-a[1]*b[0]for a,b in zip(ring,ring[1:]+ring[:1]))<0
 r=ring if cw else list(reversed(ring))
 for a,b in zip(r,r[1:]+r[:1]):
  w=math.dist(a,b);az=math.atan2(b[1]-a[1],b[0]-a[0])
  if w>.02:yield (w,az,((a[0]+b[0])*.5,(a[1]+b[1])*.5,0))
def coords11(x,y,loc,az):return transform(x,y,0,loc,az)[:2]
def to_site11(ix0,loc,az):
 a,b=cos(az),sin(az)
 for j in range(ix0,len(v)):
  x,y,z=v[j]
  v[j]=(x*a-y*b+loc[0],y*a+x*b+loc[1],z+loc[2])
def plant11(x,y,h,z=None):
 if z is None:z=ground(x,y)
 sprouts.append([round(float(a),3)for a in [x,y,z-.038,h]])
def foundation(a,b,c,d,base):
 # Preserve the lane buffers. Source terrain is accessible through the untouched survey in 05.
 for j in range(math.floor((b+3350)/25),math.ceil((d+3350)/25)+1):
  for i in range(math.floor((a+10200)/25),math.ceil((c+10200)/25)+1):
   x=i*25-10200;y=j*25-3350
   q=max(0,a-x,x-c,b-y,y-d)
   h=min(G[j,i],base+.04*q)
   if G[j,i]-h>.012:
    adjust.append([j*937+i,round(float(h),4),round(float(G[j,i]),4)])
    G[j,i]=h
def factory_front(name,ring,z,roof,kind,accent):
 for n,(w,a,p)in enumerate(ring_edges(ring)):
  if w<.18:continue
  mark=len(v)
  box(0,.155,(z+roof)*.5-.47,w+.018,.352,roof-z+.96,90 if kind!='lab' else 14)
  box(0,.22,roof+.293,w+.348,.512,.671,accent)
  box(0,.37,roof-.258,w+.255,.323,.135,90)
  levels=max(1,round((roof-z)/3.85))
  if kind=='mill':levels=2
  pitch=(roof-z)/levels
  if w>4.1:
   bays=max(1,round(w/(6 if kind=='mill' else 4.32)))
   bw=w/bays
   for j in range(bays):
    x=bw*(j+.5)-w*.5
    gx,gy=coords11(x,.62,p,a);base=ground(gx,gy)
    loading=kind=='mill'and j%6==2 and bw>4 and roof-base>4.6
    if loading:
     h=min(4.21,roof-base-1.35)
     box(x,.491,base+h*.47,bw*.816,.302,h*1.11,8)
     box(x,.675,base+h*.484,bw*.77,.141,h,6 if (j+n)%3 else 60)
     for t in range(8):box(x,.757,base+h*(.1+t*.121),bw*.777,.034,.044,8)
     box(x,1.542,base+h*1.067,bw*.931,3.67,.176,91)
     for s in [-1,1]:
      xx=x+s*bw*.4
      segment((xx,.43,base+h*1.25),(xx,2.52,base+h*1.083),.039,8,4)
      box(xx,.95,base+.336,.138,.129,.939,79)
    for t in range(levels):
     if loading and t==0:continue
     y=z+(t+.555)*pitch
     if y<base+.53:continue
     wid=bw*(.903 if kind=='mill' else .848)
     h=min(2.04,pitch*(.37 if kind=='mill' else .581))
     if loading and y-h*.5<base+4.66:continue
     box(x,.384,y,wid,.201,h,pick([77,93,93,12])if kind!='lab'else 77)
     box(x,.538,y-h*.5,wid+.162,.41,.084,10)
     for j0 in [-.245,0,.245]:
      box(x+j0*wid,.506,y,.056,.048,h+.02,9)
     if kind!='mill':
      box(x,.515,y+h*.238,wid,.065,.045,10)
    if j%3==0:
     box(x-bw*.456,.473,(roof+z)*.5,.162,.218,roof-z+.037,14)
     if w>14:box(x-bw*.451,.606,(roof+z)*.5,.131,.108,roof-z,6)
   for t in range(1,levels):
    box(0,.421,z+t*pitch,w+.057,.235,.148,accent if t==levels-1 and kind!='mill' else 90)
   if kind=='lab':
    for s in [-1,1]:box(s*(w*.5-.677),.64,(z+roof)*.5,.88,.813,roof-z+1.09,90)
  to_site11(mark,p,a)
 finish(name+' · 护墙板、通窗、装卸门雨棚与落水管',582)
def cover11(A,B,C,D,E,F,H,I,ht,k=91,pv=False):
 # Four measured station pairs define one ruled shallow-gable roof. PV stays pitched to the roofs.
 p0=np.array([A,B,ht]);p1=np.array([C,D,ht]);p2=np.array([E,F,ht]);p3=np.array([H,I,ht])
 span=math.dist(p0,p1);length=math.dist(p0,p3)
 def point(u,t):
  q=(p0*(1-u)+p1*u)*(1-t)+(p3*(1-u)+p2*u)*t
  q[2]+=min(1.51,.031*span)*(1-2*abs(u-.5))
  return q
 def rect(a,b,c,d,x,k):
  points=[tuple(point(u,t)+[0,0,x])for u,t in [(a,b),(c,b),(c,d),(a,d)]]
  face(points,k)
 for f0 in [0,.5]:
  rect(f0,0,f0+.5,1,0,k)
  for d in [0,1]:
   a,b=point(f0,d),point(f0+.5,d)
   face([(*a[:2],ht-.631),(*b[:2],ht-.631),b,a],90)
 for a in [0,1]:
  x,y=point(a,0),point(a,1)
  face([(*x[:2],ht-.816),(*y[:2],ht-.816),y,x],91)
 for i in range(max(1,int(span/1.75))+1):
  u=i/max(1,int(span/1.75))
  p=point(u,0);q=point(u,1)
  segment(p,q,.041 if u!=.5 else .133,99 if pv else 93,4)
 for j in [1,2,3,4]:
  t=j/5
  for u in [.064,.89]:
   rect(u,t-.0156,u+.046,t+.0156,.117,90)
 for j in range(max(2,round(length/18))):
  t=(j+.5)/max(2,round(length/18))
  for u in [.464,.531]:
   x,y,z=point(u,t)
   box(x,y,z+.34,.676,1.344,.674,90);box(x,y,z+.714,.827,1.45,.108,6)
 if pv:
  cols=max(1,round((span*.5-1.43)/4))
  for b in [.071,.546]:
   for i in range(cols):
    u=b+i*.39/cols
    n=max(2,round(length/7.1))
    for j in range(n):
     d=.044+j*.92/n
     rect(u,d,u+.384/cols,d+.911/n,.142,92 if (i+j)%7 else 93)
def factory11(id,kind='mill',accent=91):
 key='HL-'+id;o=survey11[key];r=ring11[key][0]
 H=o['loc'][2]+o['h']
 roofcol=91 if kind=='mill' else 14
 for fs11,k in zip(o['fs'],o['mats']):
  if k==1:
   face([(o['vs'][t][0]+o['loc'][0],o['vs'][t][1]+o['loc'][1],H+.09)for t in fs11],roofcol)
 if id=='6489FC501':
  cover11(719.35,-1079.07,765,-1081.86,759,-1158,712.82,-1154,H+.651,pv=True)
  cover11(773,-1081,819,-1081,818,-1160,774,-1160,H+.661,pv=True)
  cover11(822,-1084,869,-1084,863,-1163,822,-1159,H+.671,pv=True)
 if id=='965494B1A':cover11(678,-1076,710,-1078,703,-1154,672,-1150,H+.654)
 if id=='0B1218F12':
  cover11(773,-1176,814,-1176,809,-1269,767,-1262,H+.661)
  cover11(820,-1176,863,-1176,857,-1272,824,-1272,H+.661)
 if id=='7272669B3':cover11(711,-1171,763,-1173,757,-1269,709,-1265,H+.67)
 if id=='C415EAD7B':
  for j in range(4):cover11(533+49*j,-1297,580+49*j,-1297,579+49*j,-1390,532+49*j,-1390,H+.71,90,pv=j%2==0)
 if id=='E568AB380':cover11(672,-1168,704,-1170,697,-1263,670,-1260,H+.685)
 if id=='E4C3ABE60':
  cover11(1032,-849,1074,-849,1075,-946,1037,-947,H+.673,90,pv=True)
  cover11(1081,-851,1132,-851,1135,-923,1082,-946,H+.682,90,pv=True)
 if kind=='lab':
  x,y,_=o['loc']
  box(x,y,H+1.117,7.8,6.611,2.129,90)
  box(x,y,H+2.217,8.24,6.96,.14,3)
  for j in range(3):
   box(x+5.927,y+2.37*(j-1),H+.833,1.12,1.403,1.381,7)
   box(x+5.927,y+2.37*(j-1),H+1.56,1.01,1.176,.103,8)
 finish(key+' · 屋顶与排气构件',728)
 factory_front(key,r,o['loc'][2],H,kind,accent)
 refs[key]=['220957-59','工业区 · '+('生产厂房'if kind=='mill' else '配套楼'),'沿用原建筑轮廓。蓝白屋面、采光窗、光伏排布与装卸口由 220957 和 221006 同片区航拍推演，功能和立面未经逐栋实测。']
start('38d · 春兰路｜已有厂房轮廓','原图 GBA 轮廓。2022-10-19 Sentinel-2 屋面色带与 220957 第 59 秒、221006 第 26、44 秒的厂房形制。朝向和开间推演。')
for k in ['6489FC501','965494B1A','0B1218F12','7272669B3','C415EAD7B','E568AB380']:factory11(k)
for k in ['52E86D895','7A9A891CF','2CE3B5A2F','673D1D230']:factory11(k,'lab',14 if k[0]in'27'else 91)
start('38e · 春兰路｜S2 屋面补绘（推定）','2022 年 Sentinel-2 49RFL、49RFM TCI 蓝色色带，与 220957 第 59、61 秒厂房组。三处无可靠图源面，仅显示区块推测，未生成测绘楼号，位置误差可达数十米。')
def additional_shed(n,a,b,c,d,z,h):
 key='S2暂拟厂房 '+str(n)
 foundation(a,b,c,d,z)
 ring=[(a,b),(a,d),(c,d),(c,b)]
 coll((a+c)*.5,(b+d)*.5,c-a,d-b)
 box((a+c)*.5,(b+d)*.5,z+h*.5-4,c-a,d-b,h+8,90)
 cover11(a,d,c,d,c,b,a,b,z+h+.692,91,n==2)
 finish(key+' · 蓝顶',688)
 factory_front(key,ring,z,z+h,'mill',91)
 inferred11.append([key,ring])
additional_shed(1,901,-1181,938,-1097,45.9,11.3)
additional_shed(2,951,-1181,979,-1097,46.15,11.4)
additional_shed(3,908,-1253,975,-1216,47.75,11.7)
