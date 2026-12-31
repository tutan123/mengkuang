"""Street return beside Heling Tower. Local +u = left, +v = street.
Dimensions in metres. The rear wall remains in placards11.side11.
Only the glazed sheets are rendered in the colour-only transparent pass.
"""
def arcade14():
 az=pi*.5+.014304
 loc=transform(29.40,10.84,0,(-335.940506,-509.600392,0),.014304)
 def done(label,far):finish(label,far,loc,az)
 def sign(label,x,y,z,w,h,k=19,d=.024,far=155):
  line_sign(label,x,y,z,w,h,k,loc,az,d,far)
 def light(x,y,z,r,green=.85,blue=.62):
  lightmap.append([*transform(x,y,z,loc,az),.96,green,blue,r])
 def sill(x):
  # Sampled on the playable pavement at the original footprint, not the bare DEM.
  return float(np.interp(x,[-9,-4,-3,-1,0,1,2,3,5,6,7,8,9],
   [5.54,5.54,5.625,5.738,5.832,5.928,6.053,6.122,6.260,6.36,6.568,6.639,6.71]))
 bays=[(-7.5,5.635),(-4.5,5.675),(-1.5,5.882),(1.5,6.173),(4.5,6.399),(7.5,6.754)]
 start('49a · 回角｜柱网与分段地坪','221006-2、220954-54 航拍，沿用大厦北翼轴线。地坪按游戏现有路面取样，开间、标高推算。')
 coll(*transform(0,-1.19,0,loc,az)[:2],18.9,3.23,az)
 box(0,-1.504,13.216,18.136,2.46,7.735,63)
 box(0,-1.25,17.122,18.36,3.035,.154,128)
 for e in [-1,1]:
  box(e*9.024,-1.321,11.217,.215,2.781,11.706,107)
  for j in range(3):
   box(e*9.14,-1.306,10.594+j*2.453,.059,1.802,1.912,112)
   for t in [-1,0,1]:box(e*9.178,-1.306+.878*t,10.594+j*2.453,.05,.053,1.94,9)
 for j in range(7):
  x=-9+3*j
  z=sill(x)-.32
  box(x,-.157,(z+17.12)*.5,.351,.914,17.12-z,106 if j in (2,6) else 63)
  box(x,.309,13.271,.371,.069,7.517,127)
  box(x,.319,z+.515,.388,.093,1.03,82)
  for k in range(1,13):
   box(x,.351,9.457+k*.594,.372,.015,.012,137)
  box(x,.209,17.049,.429,.344,.191,126)
 for i,(x,z) in enumerate(bays):
  box(x,-2.566,(z+9.474)*.5,2.77,.282,9.474-z,109 if i in (3,4) else 15)
  box(x,-1.159,z-.476,2.79,3.07,.952,81)
  box(x,-1.035,9.293,2.895,3.277,.21,128)
  for e in [-1,1]:
   box(x+e*1.392,-1.106,(z+9.281)*.5,.104,2.853,9.281-z,126 if i>2 else 103)
  for j in range(4):
   h=z+.004;u=x+(j-1.5)*.69
   box(u,-1.021,h,.683,2.766,.021,81 if (i+j)%4 else 126)
  # Graduated treads stop before the parking line. The top surfaces are walkable.
  for j in range(6):
   u=x+(j-2.5)*.47
   rise=max(.045,z-sill(x-1.183)+.045)
   steps=max(1,math.ceil(rise/.139))
   for k in range(steps):
    h=z-k*(rise/steps)
    a=.348+k*.244;b=a+.244
    box(u,(a+b)*.5,h-.251,.469,.244,.49,82)
    box(u,(a+b)*.5,h-.014,.468,.244,.031,81)
    box(u,b-.022,h+.003,.462,.018,.004,3)
    points=[(u-.235,a,h),(u+.235,a,h),(u+.235,b,h),(u-.235,b,h)]
    for tri in ((0,1,2),(0,2,3)):tops.append([list(transform(*points[m],loc,az))for m in tri])
 done('连续柱网、内退空间、踏步及铺装',254)
 start('49b · 楼层｜深窗与窗间墙','航拍可见上层深蓝色玻璃与浅色竖向分隔。窗扇、帘与冷凝管按同街形制推演。')
 for row,(h,height) in enumerate([(10.808,2.283),(13.434,2.244),(15.977,1.915)]):
  box(0,-.049,h-height*.5-.12,18.09,.604,.265,63)
  for i,(x,z) in enumerate(bays):
   box(x,-.119,h,2.702,.332,height,51)
   count=2 if row==2 else 3
   for j in range(count):
    u=x-1.319+(j+.5)*2.638/count
    box(u,.054,h,2.638/count-.036,.031,height-.073,pick([112,112,12,77,78]))
    if j and (i+j+2*row)%4==1:
     blind=.28+.165*((2*i+row)%4)
     box(u,.083,h+height*.5-blind*.5-.04,2.638/count-.074,.019,blind,110 if i%2 else 109)
     box(u,.104,h+height*.5-blind-.049,2.638/count-.06,.022,.026,7)
   for j in range(count+1):box(x-1.319+j*2.638/count,.111,h,.037,.096,height,9)
   for t in [-.492,.235,.492]:box(x,.116,h+t*height,2.66,.097,.038,9)
   box(x,.132,h-height*.5-.039,2.649,.389,.063,128)
   box(x,.296,h-height*.5-.084,2.632,.048,.036,6)
 done('六开间｜内退的深色玻璃、内帘和滴水边',218)
 for x,h in [(7.674,9.84),(.826,10.112),(-8.3,12.96)]:
  engine11(x,.201,h)
  line([(x+.23,.48,h-.13),(x+.51,.396,h-.39),(x+.64,.33,h-.61),(x+.64,.281,9.232)],.023,116)
 for x in [-8.715,8.692]:
  segment((x,.36,6.913),(x,.36,17.19),.049,128,9)
  for z in (9.438,11.607,13.766,15.875):segment((x,.36,z),(x,.36,z+.086),.061,6)
 done('外挂空调、外墙雨水管及卡箍',89)
 refs['corner11']=['221006-2','惠民大药房 · 百姓鞋园','两段航拍可辨店面次序和竖招。沿用原楼址，地坪取自游戏路面，货架、商品与窗后陈设为推演。']
 start('49c · 店招｜竖招、侧招与支架','221006-2、220954-54 两个方向。药房与鞋园字可辨，服饰及楼顶部分文字为据画面补读，广告小字省略。')
 # The awning steps up with the pavement. Leave at least 2.2m clear under the fascia.
 for x,w,bottom,k in [(-5.99,5.94,8.22,56),(.012,6.02,8.318,16),(4.526,3.02,8.835,18),(7.582,3.046,9.068,16)]:
  box(x,.588,bottom+.054,w,.993,.102,8)
  box(x,.578,bottom-.013,w-.018,.908,.042,126)
  box(x,1.044,bottom+.021,w,.116,.146,k)
  for s in [-1,1]:
   u=x+s*w*.385
   line([(u,.361,bottom+.855),(u,1.022,bottom+.12),(u,.325,bottom+.12)],.022,6,6)
   box(u,.827,bottom-.049,.328,.089,.022,22)
  light(x,.695,bottom-.17,2.17,.9 if k==18 else .71,.64)
  for u in np.arange(x-w*.5+.126,x+w*.5,.212):box(u,.642,bottom+.122,.011,.82,.021,6)
 for x,z,w,h,k,t in [(-5.961,8.903,5.901,1.116,56,'三福青春服饰'),(.019,8.983,5.895,1.138,16,'百 姓 鞋 园'),(7.572,9.39,3.066,.429,16,'通 讯')]:
  board_sign(t,x,.826,z,w,h,k,19,loc,az,corner=134)
  for m in [-1,1]:box(x+m*w*.433,.514,z,.088,.508,h*.92,8)
 x=4.502
 for h in (9.168,10.763,12.597):
  for s in [-1,1]:
   box(x+s*1.422,.655,h,.052,.832,.06,8)
   segment((x+s*1.42,.289,h+.337),(x+s*1.42,.999,h),.022,6,5)
 box(x,.973,10.831,3.303,.239,4.158,6)
 box(x,1.113,10.831,3.196,.064,4.059,18)
 for s in [-1,1]:
  box(x+s*1.568,1.156,10.831,.027,.02,3.99,46)
  box(x,1.156,10.831+s*1.982,3.134,.02,.034,46)
 sign('惠 民',x,1.214,11.512,2.097,.855,19,.067)
 sign('大药房',x,1.214,10.162,2.509,.726,19,.067)
 # Profiled LED rail, turned-off display and a spot wired to the upstand.
 box(x,1.003,8.925,3.357,.385,.121,139)
 box(x,1.192,8.961,.04,.471,.042,8)
 box(x,1.412,9.014,.19,.131,.133,9)
 box(x,1.403,9.082,.153,.078,.011,23)
 box(0,.387,13.439,17.971,.11,.191,9)
 box(x,.52,13.41,3.12,.237,.526,145)
 for j in range(6):
  if j!=4:box((j-2.5)*3,.452,13.432,2.557,.018,.028,138)
 for x,w,t,k in [(5.646,6.526,'蓝 宇',8),(-.881,6.412,'派美星期8',51)]:
  box(x,.11,16.86,w,.179,1.63,k)
  for s in [-1,1]:
   box(x,.216,16.86+s*.762,w-.044,.07,.039,138)
   box(x+s*(w*.5-.058),.217,16.859,.042,.068,1.497,6)
   segment((x+s*w*.4,.039,17.554),(x+s*w*.4,-1.049,17.159),.034,8,5)
  sign(t,x-.09,.254,17.014,w*(.368 if k==8 else .725),.731,19,.043)
  for i in range(5):
   box(x+(i-2)*w*.171,.238,16.423,w*.15,.032,.034,138)
 for j,t in enumerate('富友大厦'):
  x=4.781-j*2.571
  sign(t,x,-.261,18.411,1.199,1.29,20,.107,255)
  for s in [-1,1]:
   line([(x+s*.42,-.314,17.207),(x+s*.42,-.314,18.839),(x+s*.42,-1.795,17.147)],.035,6,5)
 for h in (17.846,18.913):box(.961,-.354,h,9.14,.071,.071,8)
 done('店面雨棚、背撑、屋架与灯具',224)
 start('49d · 门面｜分扇、门斗、把手和照明','玻璃扇、金属包边、照明与陈列为按同类商铺推演的近景构件。')
 glass=[]
 for i,(x,z) in enumerate(bays):
  top=[8.17,8.17,8.25,8.25,8.78,9.019][i]
  y=.183 if i in (0,2,4) else .324
  tone=[138,8,138,138,7,7][i]
  door=i in (1,2,4,5)
  posts=[-1.313,-.875,0,.875,1.313] if door else [-1.313,-.438,.438,1.313]
  h=top-z
  cross=top-.273
  box(x,0,top+.052,2.73,.787,.174,8)
  for t in posts:box(x+t,y,(z+top)*.5,.046,.089,h,tone)
  for t in [z+.06,cross,top-.035]:box(x,y,t,2.652,.09,.074,tone)
  for a,b in zip(posts,posts[1:]):
   u=x+(a+b)*.5
   glass.append((u,y,cross-(cross-z-.071)*.5,b-a-.035,cross-z-.092,11))
   glass.append((u,y,(top+cross)*.5,b-a-.034,top-cross-.062,11))
   if door and abs(u-x)<.81:
    e=1 if u>x else -1
    m=x+e*.112
    line([(m,y+.027,z+.784),(m,y+.107,z+.784),(m,y+.131,z+.823),(m,y+.131,z+1.46),(m,y+.113,z+1.494),(m,y+.03,z+1.494)],.015,148,8)
    for hh in [.784,1.494]:segment((m,y+.027,z+hh),(m,y+.063,z+hh),.026,tone,7)
    for hh in [z+.131,cross-.072]:box(x+e*.799,y+.019,hh,.12,.077,.075,6)
    box(u,y+.021,z+.904,b-a-.026,.013,.057,46 if i==4 else 45)
    box(u,y+.021,z+.854,b-a-.026,.013,.012,10)
   else:
    box(u,y-.016,z+.159,b-a-.032,.125,.23,82)
  for j in range(5):
   box(x+(j-2)*.527,-1.053,top-.018,.518,2.458,.021,128 if i in (4,5) else 106)
  for k in [-1,1]:
   box(x+k*.733,-1.098,top-.049,.149,1.061,.042,7)
   box(x+k*.733,-1.098,top-.075,.102,.992,.015,23 if i>2 else 22)
  if door:box(x,-.147,z+.022,1.627,.512,.012,45 if i!=4 else 139)
  for k in [-1,1]:box(x+k*1.256,.128,z+.041,.112,.462,.04,3)
  if i in (4,5):
   for u in [-1.098,1.098]:
    box(x+u,y+.014,z+1.213,.334,.019,.758,46 if i==4 else 37)
    for j in range(5):box(x+u,y+.028,z+1.446-j*.058,.232-(j%2)*.07,.009,.021,40 if i==4 else 56)
 done('内凹门头、拉手、金属收边与防撞线',108)
 start('49e · 橱窗｜药架、鞋架与衣杆','陈列位置、鞋样、纸盒、衣饰为示意，不标商品品牌。')
 # Separate near silhouettes from the large-window structure for distance culling.
 for i,(x,z) in enumerate(bays):
  if i in (0,1):
   for e in [-1,1]:
    segment((x+e*1.116,-.803,z+.037),(x+e*1.116,-.803,z+1.856),.018,148)
    box(x+e*1.116,-.803,z+.053,.06,.66,.061,8)
   segment((x-1.138,-.803,z+1.811),(x+1.138,-.803,z+1.811),.021,148)
   for j in range(9):
    u=x-1.008+.239*j
    c=pick([27,56,144,55,117,40,111,13,64]);h=U(.548,.926)
    segment((u,-.803,z+1.81),(u,-.803,z+1.657),.008,6,4)
    capsule(u,-.803,z+1.689-h*.5,.229,.499,h,c,4,9)
    for e in [-1,1]:
     segment((u,-.8+e*.134,z+1.612),(u,-.811+e*.305,z+1.33),.079,c,6)
  elif i in (2,3,4,5):
   for e in [-1,1]:box(x+e*1.14,-2.126,z+1.072,.06,.469,2.082,126 if i==4 else 31)
   for j in range(5):
    h=z+.253+j*.344
    box(x,-2.126,h,2.282,.447,.047,127 if i>=4 else 30)
    box(x,-1.897,h+.036,2.27,.021,.028,46 if i==4 else 138)
    for b in range(9 if i==4 else 6):
     if U(0,1)<.085:continue
     w=2.183/(9 if i==4 else 6)
     u=x-1.085+w*(b+.5)
     c=pick([141,40,46,143,142,141,40,27]if i==4 else[31,45,8,27,124,7,144])
     q=U(.121,.268) if i==4 else .146
     box(u,-2.102,h+.025+q*.5,w*.896,.286,q,c)
     plate11(u,-1.957,h+.07,w*(.848 if i==4 else .25),.036,139 if c==141 else 141)
  if i in (3,5):
   y=-.217
   box(x,y,z+.245,2.363,.527,.371,31 if i==3 else 63)
   for j in range(3):
    box(x,y,z+.43+.328*j,2.327,.496,.036,127)
    box(x,y+.225,z+.405+.328*j,2.328,.021,.019,22)
   for e in [-1,1]:box(x+e*1.146,y,z+.778,.028,.427,.691,7)
 done('陈列｜衣杆、吊挂与多层柜台',58)
 # A pinched midsole and open shoe collar give each article a distinct silhouette.
 def shoe(x,y,h,angle,k,sole):
  def point(l,b,z):
   return (x+l*cos(angle)-b*sin(angle),y+l*sin(angle)+b*cos(angle),h+z)
  shape=[(-.135,.032,.109),(-.081,.041,.115),(-.027,.04,.126),(.024,.049,.078),(.079,.054,.058),(.129,.035,.057),(.141,.019,.041)]
  shell=[]
  for l,w,z in shape:
   b=.018+max(0,l-.074)*.132
   shell.append([point(l,w*s,q)for s,q in [(-1,b),(-.91,.6*z),(-.592,z),(.592,z),(.91,.6*z),(1,b),(1,b-.017),(-1,b-.017)]])
  grid(shell,lambda i,j:k if j<5 else sole,True)
  face(shell[0],k);face(shell[-1],k)
  face([point(-.081+.039*cos(t),.022*sin(t),.12+.0075*cos(t))for t in np.arange(0,tau-.01,pi/5)],51)
  for j in range(3):
   l=-.015+j*.014;z=.117-.896*l
   face([point(l,-.024,z),point(l,.024,z),point(l+.005,.024,z-.004),point(l+.005,-.024,z-.004)],sole)
 for j in range(3):
  for t in range(6):
   shoe(1.5+(t-2.5)*.36,-.191,6.173+.454+.328*j,U(.046,.638),pick([24,9,31,40,62,48,144]),pick([40,27,41,10]))
 for y,z,x in [(-.549,5.882,-2.59),(-.596,6.399,3.39),(-.668,6.399,5.59)]:
  for j in range(4):
   h=z+.206+j*.365
   box(x,y,h,.386,.791,.047,10)
   for e in [-1,1]:box(x+e*.176,y-.365,h+.196,.024,.033,.397,6)
   if x<0:shoe(x,y+.179,h+.026,.56,pick([9,31,40,146]),27)
   else:
    for b in range(4):
     u=x+(b-1.5)*.079;q=U(.11,.194)
     box(u,y+.232,h+.024+q*.5,.076,.125,q,141)
     plate11(u,y+.299,h+.038+q*.341,.069,.045, [139,142,143,24][j])
 for j in range(3):
  for i in range(5):
   x=7.5+(i-2)*.414
   box(x,-.206,6.754+.521+j*.328,.093,.036,.15,148)
   box(x,-.18,6.754+.521+j*.328,.086,.019,.139,pick([144,112,145]))
 done('近看陈列｜鞋履、包装与柜面',35)
 start('49z · 沿街玻璃｜透明面','独立单层玻璃，网络版在实体之后混合。')
 for p in glass:plate11(*p)
 done('沿街玻璃｜无重叠的透明面',123)
 # A dedicated thin pane BSDF keeps the native Blender and web material libraries separate.
 pane=M[11].copy();pane.name='沿街清玻璃 · 夹层'
 nt=pane.node_tree
 clear=nt.nodes.new('ShaderNodeBsdfTransparent')
 coat=nt.nodes.new('ShaderNodeBsdfPrincipled')
 coat.inputs['Base Color'].default_value=(.14,.225,.25,1)
 coat.inputs['Roughness'].default_value=.102
 mix=nt.nodes.new('ShaderNodeMixShader');mix.inputs[0].default_value=.146
 clear.location=(-90,370);coat.location=(-90,130);mix.location=(174,303)
 out=next(n for n in nt.nodes if n.type=='OUTPUT_MATERIAL')
 out.location=(423,301)
 nt.links.new(clear.outputs[0],mix.inputs[1]);nt.links.new(coat.outputs[0],mix.inputs[2]);nt.links.new(mix.outputs[0],out.inputs['Surface'])
 objects[-1].data.materials[11]=pane
arcade14()

def verge15():
 # Inferred amenities on the paved side of Heling Tower. Do not change
 # the photographed building envelope, shop entrances or parking centreline.
 start('49e · 鹤岭大厦｜人行道休息点','家具为适配曼哈顿开源模型的生活化布置，非实测点位。')
 x,y,a=-327.26,-490.74,pi
 z=zroad(x,y)
 install15(x,y,z,a,1.934,'fair',[89,30,89,31,89,31,89,89,30])
 coll(x,y,1.94,.578,a);chairs11.append([x,y,z,a])
 for j,kind in enumerate(['blue','green']):
  X,Y=-329.772+j*.609,y
  fixture15(kind,(X,Y,zroad(X,Y)-.017),a,(.84,.84,1.))
  coll(X,Y,.562,.562,a)
 finish('街角小憩｜铸铁木椅与分类桶',85)
exec((R/'tools/furniture15.py').read_text(encoding='utf-8'))
verge15()
