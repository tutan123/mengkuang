"""Relative registration of the two views of the park in 221006. Local control
network only. These are clicks on a phone video, not survey control points."""
from register_frame11 import *
from scipy.optimize import least_squares
A=[(381,334),(461,320),(533,310),(597,300),(658,290)]
B=[(431,381),(521,366),(604,352),(680,341),(749,331)]
a=[(514,299),(593,298),(666,295),(737,294),(810,293)]
b=[(514,352),(602,352),(691,351),(779,350),(864,348)]
pix41=np.array(A+B)
pix44=np.array(a+b)
pit41=np.array([(505,517),(455,570),(398,640),(630,539),(596,596),(550,672),(766,559),(746,627),(720,709),(909,582),(910,653)])
pit44=np.array([(452,477),(370,509),(273,553),(537,518),(455,561),(357,609),(635,569),(559,618),(471,687),(756,629),(681,693)])
fixture41=np.array([(597,253),(911,386),(150,381),(160,403),(226,396),(214,375)])
fixture44=np.array([(786,257),(982,429),(300,316),(299,335),(350,338),(360,316)])
plaza=55.35
def intersect(pixels,c,h=plaza):
 x,y,z,a,b,l=c
 u,v=pixels.T
 p=(u-640)/(l*1280/36);q=(360-v)/(l*1280/36)
 r=(h-z)/(-math.sin(b)+q*math.cos(b))
 t=(math.cos(b)+q*math.sin(b))*r
 return np.column_stack([x+t*math.cos(a)+p*r*math.sin(a),y+t*math.sin(a)-p*r*math.cos(a)])
lamps=np.array([[s*10.464,18.12-11.42*j,plaza]for s in [1,-1]for j in range(5)])
init=np.array([-91,36,93,-.51,.374,22,-100,12,94,-.11,.418,22])
def reconstruct():
 def controls(st):
  W,Y,D=st
  return np.array([[s*(W+j*D)+(.5*2-j)*Y,18.12-11.42*j,plaza]for s in [1,-1]for j in range(5)])
 def fun(v):
  c=v[:12];lamps=controls(v[12:])
  F,T=c[:6],c[6:]
  return np.concatenate([((project(lamps,F)-pix41)/3).ravel(),((project(lamps,T)-pix44)/3).ravel(),
   ((intersect(pit41,F)-intersect(pit44,T))/.55).ravel(),
   ((intersect(fixture41,F)-intersect(fixture44,T))/.8).ravel(),
   [(F[5]-T[5])/.35],(v[12:]-[10.46,0,0])/[1.12,.4,.125],(c-init)/([25,25,13,.45,.157,3]*2)])
 r=least_squares(fun,np.r_[init,10.46,.22,0],loss='soft_l1',f_scale=1.38)
 F,T=r.x[:6],r.x[6:12]
 lamps=controls(r.x[12:]);print('lamps',lamps[:,:2].round(2).tolist())
 outline=np.array([(454,355),(422,384),(362,423),(226,478),(113,523),(260,620),(334,680),(538,464),(495,513),(630,469),(592,533),(857,488),(844,606),(955,487),(974,640),(1084,469),(1107,535),(1171,719)])
 report=dict(pixels41=pix41,pixels44=pix44,local_lamps=lamps,pose41=F,pose44=T,pit41=pit41,pit44=pit44,local_pits=.5*(intersect(pit41,F)+intersect(pit44,T)),pit_delta=intersect(pit41,F)-intersect(pit44,T),fixtures=(intersect(fixture41,F)+intersect(fixture44,T))*.5,outline44=outline,outline=intersect(outline,T),residual41=project(lamps,F)-pix41,residual44=project(lamps,T)-pix44)
 return report
if __name__=='__main__':
 r=reconstruct()
 for key,value in r.items():
  if key.startswith(('local_pits','pose','pit_delta','outline','fixtures','residual')):print(key,np.round(value,4 if key.startswith('pose')else 1).tolist())
 for key in ['residual41','residual44']:print(key,'median',round(np.median(np.linalg.norm(r[key],axis=1)),2))
 (Path(__file__).resolve().parents[1]/'review/register-park11.json').write_text(json.dumps({k:v.tolist()for k,v in r.items()},indent=1),encoding='utf8')
