"""At the turn from 81. The two frontages align with 576-569 and EAB-XT-169146.
Other sheds and all trees are measured by sight. They are independent objects.
"""
note82='《雨天闲逛》68–114 秒。红旗社区 82 栋点在 HL-48D4ACB9F 附近。沿主楼分五段降坡，前两单元黄蓝挂箱、窗笼、外机、白下水管、桌板、春联和斜树按录像推演。沿坡后段被遮挡，楼号和层高待核。'
key82='HL-48D4ACB9F';shedkey82='HL-C0BF32C30'
lev82=[20.173,19.736,19.391,18.808,18.237]
def estate82():
 start('48d · 红旗村｜台阶式住宅、挂箱与厨窗',note82)
 loc=(X82,Y82,0.);a=ang82;span=74.53;bay=span/5;storey=2.977;depth=9.762
 def w(u,q):return list(coords11(-u,q,loc,a))
 ring=[w(u,q)for u,q in [(0,0),(span,0),(span,-depth),(0,-depth)]]
 splits11[key82]=[ring];solids.append(ring)
 for j,z in enumerate(lev82):
  end=z+8*storey+.239
  box(-(j+.5)*bay,-depth*.5,(end+z)/2-1.056,bay,depth,end-z+2.112,242 if j!=3 else 227)
  box(-(j+.5)*bay,-depth*.5,z-.783,bay,depth+.066,2.227,243)
  for layer in range(8):
   h=z+.222+storey*layer
   for e in [.018,-depth-.018]:
    box(-(j+.5)*bay,e,h,bay,.089,.078,228)
 finish('随坡降台 · 五单元基座',1320,loc,a)
 commonFront82(loc,a,span,8,-1,5,lev82,1)
 rowReturn82(loc,a,span,depth,lev82,8,-1,storey)
 top82(loc,a,span,depth,lev82,8,-1,storey)
 rng=random.Random(821314)
 for j,z in enumerate(lev82):
  x=-j*bay
  for u in [.082,2.786,7.756,13.601]:
   for k in range(4):
    mark=x-u+(.14 if k%2 else 0)
    t=z+2.996+storey*k
    line([(mark,.194,t-.026),(mark-.088,.153,t-.281),(mark-.541,.143,t-.347),(mark-.58,.142,t-.507),(mark-.58,.119,t-1.123)],.034,128,6)
    segment((mark-.56,.123,t-.647),(mark-.59,.143,t-.573),.042,7,6)
  # Actually projected past the grille, not painted on the wall.
  for u in ([3.913,6.814,9.186] if j<3 else [3.922,11.258]):
   m=x-u
   engine11(m,.237,z+3.591,1)
   for t in [m-.276,m+.276]:
    line([(t,.09,z+3.021),(t,.647,z+3.183),(t,.037,z+3.152)],.021,8,5)
   for k in [0,1]:
    t=z+3.691+k*.151
    line([(m+.44,.258,t),(m+.548,.218,t+.037),(m+.599,.123,t+.681),(m+.497,.088,t+1.246),(m+.351,.038,t+1.437)],.038,7 if k else 244,7)
  if j==0:
   for k in [1,2]:
    u=-1.732
    for t in [-.574,.559]:
     box(u+t,.491,z+storey*k+.761,1.023,.057,1.049,127)
     line([(u+t,.344,z+storey*k+.237),(u+t,.301,z+storey*k-.110),(u+t*.591,.241,z+storey*k-.159),(u+t*.217,.085,z+storey*k-.096)],.036,7,7)
   coil82(-.224,.38,z+4.958,.269)
   box(-.224,.336,z+4.944,.074,.439,.087,8)
   line([(-.291,.291,z+4.682),(-.537,.277,z+3.532),(-.672,.306,z+3.143),(-.474,.396,z+2.956),(-.069,.534,z+2.86)],.02,244)
  for u in [1.168,9.08,8.5,12.956]:
   m=x-u
   for k in range(2):
    r=rng.uniform(.14,.488)
    spliced82((m,.114,z+4.878),(m+r,.497,z+2.741),r,244,.012)
  finish('盘线、回水弯、雨水立管与外机 · '+str(1+j),117,loc,a)
 refs[key82]=['rain-79','红旗村 · 沿坡宿舍',note82]
def path82(y):return X82-.049469*(y-Y82)
def bed82(x,y):
 t=y-Y82
 h=ground(x,y)
 z=curve([(-14,20.37),(-3,20.218),(0,20.147),(5,19.991),(15,19.769),(21,19.523),(30,19.388),(39,19.212),(50,18.916),(63,18.441),(74,17.661),(78,17.354),(86,16.951)],t)
 crown=(.022-.013*abs(x-path82(y)-4.733))
 return max(z+crown,h+.064)
def patch82(x,y,w,d,hfun,k=246,n=27,offset=.012,rot=0):
 # Edge of a patch of gravel or puddle follows the crossfall of the ground.
 def p82(i,t):
  a=t*tau/n
  r=1.+.081*sin(7*a+.73*x)+.104*sin(4*a+.214*x)+.066*sin(3*a+1.271*y)
  u=r*cos(a)*i*w*.5;b=r*sin(a)*i*d*.5
  m=x+cos(rot)*u-sin(rot)*b;l=y+cos(rot)*b+sin(rot)*u
  return m,l,hfun(m,l)+offset
 for i in range(n):
  face([p82(0,0),p82(.515,i),p82(.515,i+1)],k)
  face([p82(.515,i),p82(1,i),p82(1,i+1),p82(.515,i+1)],k)
def flats82():
 start('48e · 红旗村｜砂砾、雨洼与墙边苔',note82)
 rng=random.Random(812826)
 def p(y,t):
  x=path82(y)+t
  z=bed82(x,y)
  if y<-917.8:z=max(z,passageHeight81(x)-.016*abs(y+923.69)+.017)
  if t>7.63 and -907.6<y<-900.7:z=max(z,courtyardFloor11(y+904.16,x-166.27)[2]+.012)
  if y> -835:z-=min(1.,(y+835)*.41)*(z-ground(x,y)+.012)
  return(x,y,z)
 def coord(a,y):return p(y,a-path82(y))[2]
 def lines(y,j):
  if j==0:return -.041
  if j==1:return .936
  if j==2:return 1.853+.196*cos(.963*y)
  if j==3:return 3.361+.244*sin(.866*y)
  if j==4:return 4.825+.313*sin(y*.386)
  if j==5:return 6.583+.109*cos(y*.417)
  if j==6:return 7.311+.251*sin(y*.732)
  return 8.936+.169*sin(y*.666)
 for j in range(129):
  y0=-920.583+j*.684;y1=y0+.684
  for i in range(7):
   mat=239
   if i==1 or i==5:mat=238
   if (i==2 and -911<y0<-890)or (i==3 and -913<y0<-894):mat=245
   floor([p(y,lines(y,s))for y,s in [(y0,i),(y0,i+1),(y1,i+1),(y1,i)]],mat)
  if -907.575<y0<-901.283:
   floor([p(y,lines(y,idx) if idx==7 else 144.571-path82(y)) for y,idx in [(y0,7),(y0,8),(y1,8),(y1,7)]],239)
  for side in [0,7]:
   xa,ya,za=p(y0,lines(y0,side));xb,yb,zb=p(y1,lines(y1,side))
   if side==0 and y0>Y82 and y0<-841:continue
   if side==7 and -907.575<y0<-901.283:continue
   s=-1.16 if side==0 else 1.34
   floor([(xa,ya,za),(xb,yb,zb),(xb+s,yb,ground(xb+s,yb)-.044),(xa+s,ya,ground(xa+s,ya)-.044)],238)
 finish('起伏的巷面 · 五个单元的横坡',389)
 for x,y,w,d in [(136.502,-909.819,2.637,4.296),(136.019,-907.916,2.162,3.187),(135.48,-911.813,2.286,3.219),(135.169,-910.106,1.491,2.327),(136.074,-908.63,.761,2.053),(134.456,-903.872,2.128,1.114),(132.258,-900.153,1.525,.825),(135.29,-896.506,2.218,1.295),(132.389,-892.99,1.381,1.938),(132.943,-890.047,.611,2.953),(132.991,-881.772,1.739,1.271)]:
  patch82(x,y,w,d,coord)
 for j in range(183):
  y=rng.uniform(-913.,-842.8);d=rng.choice([rng.uniform(.51,2.783),rng.uniform(6.638,7.977)]);x=path82(y)+d
  if j%3==0:patch82(x,y,U(.19,.689),U(.413,1.541),coord,240,13,.011)
  if j%7==0:patch82(x,y,U(.511,.911),U(.391,.861),coord,246,16,.018)
  if not j%19:
   line([(x+.08*sin(t*.21),y+t*.031,coord(x+.08*sin(t*.21),y+t*.031)+.014)for t in range(23)],.008,8,4)
  if d>6.638 or .82<d<1.31:
   for k in range(3):
    a=x+U(-.111,.227);b=y+U(-.269,.328)
    if abs(b+904.16)>2.87:plant11(a,b,U(.086,.247),coord(a,b)-.025)
 finish('碎苔驳边、浅水窝与砂带',73)
 for j in range(439):
  y=rng.uniform(-912.1,-889.3);d=rng.uniform(2.61,4.473)
  x=path82(y)+d
  h=coord(x,y)
  a=rng.uniform(.016,.048);b=rng.uniform(.009,.033)
  face([(x+a,y+b*.214,h+.014),(x,y+b,h+.019),(x-a,y,h+.017),(x+.007,y-b,h+.011)],rng.choice([71,228,123,243]))
 finish('填洼的碎石粒',32)
 # The raised approach is continuous at the left facade and fans out just before the blind shed.
 def apron(x,y):
  return max(passageHeight81(x)-.016*abs(y+923.7),ground(x,y)+.064)
 for j in range(19):
  a=164.741+.596*j;b=a+.596
  end=-926.119 if a<170.883 else -926.618
  floor([(x,y,apron(x,y)+.009) for x,y in [(a,-926.428),(a,-924.89),(b,-924.89),(b,end)]],239)
 for x,y,w,d in [(167.66,-925.347,5.771,1.846),(170.79,-923.412,2.15,1.334),(169.28,-923.376,1.878,.615),(161.84,-923.39,3.416,.952),(159.341,-923.107,2.201,.565),(155.224,-923.642,1.871,.489),(149.276,-923.311,2.422,.946),(142.819,-923.476,2.508,1.116),(177.881,-924.104,3.719,2.781),(182.898,-922.811,1.936,1.763)]:
  patch82(x,y,w,d,apron,246,29,.022)
 finish('巷口水泥地与积水',111)
estate82()
flats82()
