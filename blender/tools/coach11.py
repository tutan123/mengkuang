"""Original 8 m town bus for the three-stop playable section. X forward, Y left.
Separate clear coat, doors, wheel units, wipers and destination blinds. The route
sign supplies the service name, NOT an identification of make, livery or fleet.
"""
frame('13i','鹤岭 · 2 路车与站点')
def localbus11():
 A,B=1.98,-2.275
 D=.407
 W=1.123
 def emitpart(tag,label,p=(0,0,0)):
  asset('coach'+tag,'2 路 / '+label,(p[0]-7.,p[1]+12.,p[2]),scale=6111)
 def bar(a,b,r,k,n=8):line([a,b],r,k,n)
 def rail(pts,r=.017,k=15,n=9):line(pts,r,k,n)
 def strip(a,b,y,z,d,h,k):box((a+b)*.5,y,z,b-a,d,h,k)
 def plate(a,b,c,d,x,k):box(x,(a+b)/2,(c+d)/2,.03,b-a,d-c,k)
 def pill(x,y,z,w,d,h,k,q=.27):capsule(x,y,z,w,d,h,k,6,16,q)
 def window(x,z,w,h,e):
  a=x-w*.5;b=x+w*.5
  for t in [a,b]:box(t,W*e,z,.046,.074,h+.042,45)
  for zz in [z-h*.5,z+h*.5]:strip(a,b,W*e,zz,.069,.038,45)
  if w>1.1:
   strip(a,b,W*e,z+.261,.052,.029,7)
   box(x+.09,W*e,z+.428,.028,.048,.336,7)
   strip(x-.019,x+.102,(W-.039)*e,z+.221,.033,.041,93)
 def lit(x,y,z,k):
  pill(x,y,z,.086,.356,.185,45)
  pill(x+math.copysign(.016,x),y,z,.078,.307,.129,k)
 def label(word,x,y,z,w,h,k,side=0):
  c=bpy.data.curves.new('字模','FONT');c.body=word;c.font=font;c.resolution_u=2;c.fill_mode='BOTH'
  o=bpy.data.objects.new('票牌',c);sc.collection.objects.link(o);bpy.context.view_layer.update()
  m=o.to_mesh();m.calc_loop_triangles();pts=[p.co.copy()for p in m.vertices]
  u,V=zip(*[p[:2]for p in pts]);U=(max(u)+min(u))*.5;H=(max(V)+min(V))*.5
  def pt(i):
   a,b,_=pts[i];a=w*(a-U)/(max(u)-min(u));b=h*(b-H)/(max(V)-min(V))
   return x-a*sin(side),y+a*cos(side),z+b
  for tri in m.loop_triangles:face([pt(i)for i in tri.vertices],k)
  o.to_mesh_clear();bpy.data.objects.remove(o,do_unlink=True);bpy.data.curves.remove(c)
 font=bpy.data.fonts.load('C:/Windows/Fonts/simhei.ttf',check_existing=True)
 # Lower tub, texture seams and true wheel wells
 box(0,0,.381,7.764,1.434,.209,68)
 box(0,0,.49,7.719,2.183,.083,56)
 for j in range(14):box(-3.702+j*.563,0,.533,.007,2.137,.003,61)
 for x in [A,B]:
  box(x,0,D,.378,1.96,.172,69)
  for e in [-1,1]:
   box(x,e*.901,.697,1.016,.456,.36,89)
   pill(x,e*.886,.836,1.071,.449,.241,89)
   for r,k in [(.463,68),(.509,20)]:
    rail([(x+r*cos(t),e*1.128,D+r*sin(t))for t in np.linspace(-.148,pi+.148,24)],.029,k)
   box(x-.494,e*.959,.263,.04,.308,.352,68)
 for e in [-1,1]:
  for a,b in ([(-3.765,-2.794),(-1.75,1.458),(2.501,3.734)]if e>0 else[(-3.765,-2.794),(-1.75,-.963),(.192,1.458),(2.501,2.636),(3.7,3.782)]):
   strip(a,b,e*1.094,.636,.094,.655,20)
   strip(a,b,e*1.097,.384,.102,.091,95)
   strip(a,b,e*1.097,.756,.1,.063,30)
   strip(a,b,e*1.097,.821,.098,.023,25)
   if b-a>.53:
    for x in [a+.055,b-.055]:box(x,e*1.143,.62,.005,.008,.366,89)
    box(b-.158,e*1.151,.717,.113,.011,.034,45)
  for a,b in ([(-3.757,3.737)]if e>0 else[(-3.757,-.963),(.192,2.636),(3.7,3.771)]):
   strip(a,b,e*1.094,1.086,.099,.313,87)
   strip(a,b,e*1.094,.96,.103,.106,20)
   strip(a,b,e*1.094,1.169,.108,.022,20)
   strip(a,b,e*1.065,1.092,.07,.248,99)
   strip(a,b,e*1.073,1.241,.122,.051,7)
  for a,b in ([(-3.637,-2.20),(-2.196,-.953),(-.95,.316),(.318,1.533),(1.538,2.658),(2.665,3.73)] if e>0 else[(-3.637,-2.20),(-2.196,-.97),(.197,1.477),(1.483,2.632)]):
   window((a+b)/2,1.876,b-a,1.234,e)
  for x in [-3.249,-1.47,.505,3.792]:
   pill(x,e*1.146,.583,.105,.041,.049,74)
  strip(-3.784,3.754,e*1.093,2.59,.119,.203,45)
  strip(-3.769,3.746,e*1.089,2.716,.128,.062,20)
  for x in [-3.704,3.773]:box(x,e*1.096,1.893,.143,.127,1.606,45)
  # Passenger duct, continuous hand rail and rotating roof diffusers
  strip(-3.732,3.752,e*.877,2.551,.434,.197,99)
  strip(-3.75,3.751,e*.669,2.501,.058,.117,88)
  for x in np.arange(-3.57,3.688,.619):
   bar((x,e*.838,2.461),(x,e*.838,2.434),.063,39,12)
   for y in [-.024,0,.024]:box(x,e*.838+y,2.429,.098,.011,.012,93)
  rail([(-3.617,e*.413,2.635),(-3.617,e*.413,2.332),(-3.576,e*.413,2.291),(2.436,e*.413,2.291),(2.491,e*.413,2.339),(2.491,e*.413,2.632)])
  for x in np.arange(-3.334,2.303,.888):
   bar((x,e*.413,2.291),(x,e*.413,2.656),.015,77)
   box(x,e*.413,2.301,.063,.063,.044,73)
  for x in np.arange(-2.979,2.049,.441):
   if e<0 and -.99<x<.216:continue
   box(x,e*.413,2.243,.044,.026,.106,69)
   line([(x-.03,e*.413,2.195),(x+.03,e*.413,2.195),(x+.1,e*.413,2.067),(x+.084,e*.413,2.045),(x-.084,e*.413,2.045),(x-.10,e*.413,2.067)],.013,15,6,True)
  strip(-3.691,3.396,e*.54,2.604,.144,.066,89)
  for x in np.arange(-3.047,3.118,1.38):pill(x,e*.54,2.564,1.311,.125,.034,72)
 # Rounded roof and equipment locker
 pill(-.021,0,2.761,7.984,2.298,.281,88,.157)
 box(0,0,2.621,7.596,1.916,.056,17)
 for x in [-2.92,-1.236,.452,2.141]:
  box(x,0,2.586,.034,1.378,.021,62)
 pill(-.649,0,2.958,3.99,1.717,.258,87)
 for x in [-1.544,-.175]:
  bar((x,0,3.044),(x,0,3.095),.545,89,32)
  for y in range(-7,8):
   w=math.sqrt(.533**2-(y*.069)**2)
   box(x,y*.069,3.102,w*2,.025,.027,99)
 for x in [-3.261,2.501]:pill(x,0,2.933,.609,.713,.104,99)
 # Rounded end caps, stop lights, reflectors, destination recesses, bumpers
 for e in [-1,1]:
  x=e*3.839
  pill(x,0,.745,.371,2.268,.928,87,.24)
  pill(e*3.862,0,.464,.348,2.239,.357,20)
  pill(e*3.978,0,.741,.117,2.049,.239,45)
  pill(e*4.026,0,.502,.066,.483,.171,15)
  pill(e*3.821,0,2.583,.296,2.266,.363,45)
  for v1 in [-1,1]:
   lit(e*4.031,v1*.768,.746,72 if e==1 else 73)
   pill(e*4.044,v1*.987,.736,.071,.088,.14,74)
   pill(e*3.954,v1*.829,2.621,.066,.157,.059,73 if e<0 else 74)
   rail([(e*3.829,v1*1.056,1.068),(e*3.84,v1*1.056,1.349),(e*3.793,v1*1.056,2.557)],.104,45,10)
  for j in range(5):box(e*4.029,0,.664+.035*j,.027,1.043,.012,93)
  if e<0:
   for j in range(6):box(-4.011,0,.952+.039*j,.021,1.851,.021,39)
   box(-3.817,0,1.364,.236,2.057,.457,20)
   box(-3.878,0,1.58,.078,2.139,.063,45)
   label('2 路',-3.981,0,2.593,.43,.184,74,pi)
   for k in range(5):box(-3.919,0,1.756+k*.129,.012,1.982,.009,61)
  else:
   for k in [-1,1]:
    rail([(3.719,k*1.037,2.471),(3.991,k*1.255,2.494),(4.104,k*1.389,2.431),(4.121,k*1.417,2.152)],.039,7)
    pill(4.103,k*1.417,2.081,.132,.211,.397,7)
    pill(4.046,k*1.417,2.081,.036,.175,.345,78)
   label('2 路',3.993,0,2.584,.406,.178,74)
   pill(3.912,0,1.199,.192,2.16,.067,45)
   rail([(3.969,0,1.202),(3.854,0,2.472)],.023,7)
   box(3.819,0,2.441,.075,2.062,.051,7)
   bar((3.877,-.949,2.297),(3.877,.949,2.297),.012,69)
 # Entrance and exit door rails, accessible step wells
 for x,w in [(3.168,1.065),(-.385,1.151)]:
  strip(x-w/2,x+w/2,-1.092,.409,.162,.137,45)
  strip(x-w/2,x+w/2,-1.117,.491,.111,.034,15)
  for t in [-1,1]:
   box(x+t*w/2,-1.099,1.419,.058,.093,2.192,45)
  strip(x-w/2,x+w/2,-1.006,2.441,.217,.213,89)
 for x in [2.547,.269,-1.049]:
  rail([(x,-1.006,.578),(x,-1.007,1.183),(x,-.873,1.366),(x,-.48,1.366),(x,-.406,1.436),(x,-.406,2.416)])
  bar((x,-.398,.535),(x,-.398,1.431),.018,15)
  pill(x,-.397,1.539,.088,.073,.135,73)
  pill(x,-.357,1.548,.049,.022,.049,25)
 # Front deck, steering wheel and instruments
 pill(3.531,.508,1.088,.776,1.183,.363,89)
 pill(3.671,-.531,1.036,.422,.813,.269,69)
 pill(3.461,.579,1.29,.407,.67,.143,68)
 bar((3.322,.556,.785),(3.224,.556,1.32),.052,7,13)
 line([(3.23+.213*cos(a),.556+.213*sin(a),1.346+.075*cos(a))for a in np.linspace(0,tau,32,endpoint=False)],.019,7,8,True)
 for a in [0,2.264,4.02]:bar((3.232,.556,1.347),(3.23+.212*cos(a),.556+.212*sin(a),1.346+.075*cos(a)),.024,12)
 pill(3.23,.556,1.341,.169,.194,.042,7)
 for x in [3.247,3.29,3.336,3.389,3.44]:box(x,.121,1.259,.033,.064,.052,20 if x<3.31 else 73)
 # Fare box, reader, rubber mats and partition behind driver
 box(2.771,.038,.942,.309,.251,.826,20)
 pill(2.751,.035,1.315,.413,.273,.213,67)
 box(2.716,.036,1.421,.024,.192,.005,45)
 rail([(3.167,-.131,.587),(3.167,-.131,1.615)],.023,11)
 pill(3.163,-.126,1.45,.25,.174,.298,30)
 box(3.163,-.218,1.477,.18,.022,.111,90)
 for x in [2.241,-1.536]:
  for y in [.127,1.024]:bar((x,y,.535),(x,y,2.581),.018,77)
  box(x,.553,1.096,.05,.933,.953,89)
  rail([(x,.119,1.59),(x,1.023,1.59)])
 box(2.336,.57,.855,.274,.768,.591,93)
 # Interior destination display
 pill(3.489,.028,2.387,.133,1.365,.259,7)
 label('2 路　鹤 岭',3.411,.011,2.389,.871,.132,15,pi)
 emitpart('Shell','车身 · 扶手吊环及驾驶台')
 # Transparent faces drawn in their own depth-tested pass
 for e in (-1,1):
  for a,b in ([(-3.652,3.733)]if e==1 else[(-3.652,-.971),(.201,2.617)]):
   face([(a,W*e,1.247),(a,W*e,2.494),(b,W*e,2.494),(b,W*e,1.247)],70)
 for x,h in [(3.969,1.205),(-3.905,1.584)]:
  u=3.853 if x>0 else -3.888
  face([(x,-1.054,h),(x,1.054,h),(u,1.054,2.453),(u,-1.054,2.453)],70)
 emitpart('Glass','前后风挡与侧窗')
 # Front and rear doors share two separate leaves; scale to fit each pair
 for t in [-1,1]:
  box(t*.247,0,.939,.033,.063,1.871,45)
  box(-t*.247,0,.939,.033,.063,1.871,45)
  for z in [.022,.68,1.835]:box(0,0,z,.51,.057,.063,45)
  for z in [.898,1.183]:box(0,.053,z,.183,.032,.023,7)
  rail([(0,.033,.898),(0,.079,.898),(0,.079,1.183),(0,.033,1.183)],.014)
  box(0,0,.296,.482,.048,.556,20)
  box(0,-.027,.313,.472,.012,.089,30)
  box(0,-.026,.591,.474,.014,.079,87)
  box(0,.011,1.41,.458,.036,.029,15)
  if t<0:emitpart('Leaf','双开门扇',(2.905,-1.112,.491))
  else:
   v.clear();ix.clear();f.clear()
 face([(-.249,0,.631),(.249,0,.631),(.249,0,1.833),(-.249,0,1.833)],70)
 emitpart('DoorGlass','门窗玻璃',(2.905,-1.112,.491))
 # Create a small editable library, then place additional linked copies in the source scene
 def copies(n,points):
  for o in [a for a in group.objects if a.name.startswith('coach'+n+' · ')]:
   for x,y,z in points:
    q=o.copy();q.location=(x-7.,y+12.,z);group.objects.link(q)
 for n in ['Leaf','DoorGlass']:copies(n,[(3.431,-1.112,.491),(-.672,-1.112,.491),(-.098,-1.112,.491)])
 # One detailed moulded shell seat on a round pedestal; backs tilted at hip
 bar((.011,0,.014),(.011,0,.445),.053,93,9)
 box(0,0,.034,.236,.226,.048,89)
 pill(.015,0,.409,.418,.418,.128,47)
 pill(.063,0,.467,.407,.366,.056,57)
 pts=[(-.114,.406),(-.179,.496),(-.193,.611),(-.226,.812),(-.223,.969),(-.204,1.003)]
 for a,b in zip(pts,pts[1:]):
  x,z=a;u,h=b
  for s in [-1,1]:
   face([(x+s*.028,-.199,z),(x+s*.028,.199,z),(u+s*.028,.199,h),(u+s*.028,-.199,h)],47)
   bar((x,s*.202,z),(u,s*.202,h),.027,47,6)
 pill(-.167,0,.788,.084,.361,.374,57,.467)
 rail([(-.222,-.181,.933),(-.242,-.163,1.066),(-.246,-.128,1.088),(-.246,.128,1.088),(-.242,.163,1.066),(-.222,.181,.933)],.017)
 emitpart('Seat','注塑靠背与扶手',(2.782,.581,.539))
 seats=[]
 for x in [-3.379,-2.572,-1.791,-.986,-.183,.649,1.576]:
  for y in ([-.841,.821,.351]if x< -1.14 else[.821] if x<.301 else [.821,-.841]):
   seats.append((x,y,.539))
 copies('Seat',seats)
 # Hub dish, sidewalls and treads
 ys=[(-.13,.268),(-.135,.321),(-.119,.376),(-.086,D),(.077,D),(.119,.378),(.135,.318),(.135,.267)]
 def rim(y,r,n=36):return [(r*cos(tau*i/n),y,r*sin(tau*i/n))for i in range(n)]
 grid([rim(y,r) for y,r in ys],68,True)
 bar((0,-.114,0),(0,.114,0),.272,67,32)
 for d in [-1,1]:
  grid([rim(d*y,r) for y,r in [(.11,.261),(.143,.258),(.146,.229),(.113,.217)]],93,True)
  bar((0,.113*d,0),(0,.157*d,0),.112,93,23)
  for i in range(8):
   a=tau*i/8
   for r,R,k in [(.18,.032,69),(.089,.016,77)]:bar((r*cos(a),.114*d,r*sin(a)),(r*cos(a),d*(.124 if r>.11 else .17),r*sin(a)),R,k,7)
 emitpart('Wheel','充气轮与轮毂',(A,-.982,D))
 copies('Wheel',[(A,.982,D),(B,-.982,D),(B,.982,D)])
 line([(0,0,0),(.002,.169,.025),(.004,.362,.074),(.005,.492,.072)],.012,45,7)
 box(.006,.542,.078,.025,.711,.024,69)
 emitpart('Wiper','雨刷',(3.992,-.957,1.22))
 copies('Wiper',[(3.992,.064,1.22)])
 # Signs use actual stop names with no simulated adverts or invented timetables
 for idx,(s,nexts)in enumerate([('鹤岭大厦','运 输 部'),('鹤岭大厦','锰   矿'),('运输部','鹤岭大厦')]):
  for side in (-1,1):
   bar((0,.467*side,0),(0,.467*side,2.399),.033,77)
   bar((0,.467*side,0),(0,.467*side,.118),.064,93)
   box(0,side*.468,.019,.207,.171,.038,89)
  for z in [.957,1.689,2.084,2.416]:bar((0,-.465,z),(0,.465,z),.029,77)
  box(0,0,1.686,.068,.886,1.421,62)
  for e in [-1,1]:
   r=pi if e<0 else 0
   box(e*.046,0,2.243,.027,.874,.282,20)
   label(s,.065*e,0,2.242,.674,.164,25,r)
   box(e*.046,0,1.878,.025,.874,.337,87)
   box(e*.061,.283*e,1.875,.015,.253,.318,20)
   label('2路',e*.071,.283*e,1.881,.218,.127,25,r)
   label('下站',.068*e,-.127*e,1.967,.145,.057,20,r)
   label(nexts,e*.067,-.127*e,1.818,.481,.114,20,r)
   box(e*.044,0,1.31,.023,.865,.628,87)
   for k in range(3):
    z=1.111+k*.187
    bar((e*.06,.284*e,z),(e*.07,.284*e,z),.046,73 if (2-k)==idx//2+1 else 20,15)
    label(['锰矿','鹤岭大厦','运输部'][2-k],e*.071,-.066*e,z,.311 if k==2 else .471,.093,0,r)
   for zz in [1.202,1.389]:box(e*.064,.284*e,zz,.012,.016,.103,20)
  emitpart('Board'+str(idx),s+' · 站名牌',(-3+idx*2.32,3.42,0))
localbus11()
