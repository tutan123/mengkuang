"""Original static freight consist based on the black open tops of 220957 38/50 s."""
start('46g · 货运编组｜高边敞车与转向架',legend+' 实拍可见多节高边敞车、浅色与蓝色内壁。未能读清车号，留作褪色标志位。')
def consist11():
 def place(stock,a,b,lane,color,loading,flat=False):
  x=(a+b)/2;y=(track(a,lane)+track(b,lane))*.5
  az=math.atan2(track(b,lane)-track(a,lane),b-a)
  def store(label,far):
   finish(label,far,gp(x,y),A+az,1)
  wall(x,y,13.26,3.254 if not flat else 3.078,az)
  box(0,0,1.412,12.694,2.838,.246,191)
  box(0,0,1.576,12.794,2.944,.115,190)
  for t in range(12):
   u=-5.79+t*1.05
   box(u,0,1.649,.946,2.869,.041,190 if t%4 else 8)
  if not flat:
   inside=[194,134,190,110,194][stock%5]
   for s in [-1,1]:
    box(0,s*1.422,2.751,12.72,.093,2.328,color)
    box(0,s*1.362,2.756,12.592,.025,2.275,inside)
    box(0,s*1.476,3.941,12.89,.182,.117,191)
    box(0,s*1.476,3.997,12.937,.186,.024,147)
    box(0,s*1.457,1.571,12.836,.209,.21,color)
    for j in range(13):
     u=-6.266+j*1.044
     box(u,s*1.517,2.772,.129,.124,2.16,191 if j in (0,12)else color)
     if j in [2,5,8,11]:
      for v in (2.081,3.474):box(u,s*1.576,v,.202,.079,.146,8)
     if j!=12:
      box(u+.521,s*1.478,1.996,.821,.051,.709,color)
      for t in [-1,1]:
       box(u+.521,s*1.539,1.996+t*.298,.821,.08,.043,191)
       box(u+.521+t*.391,s*1.527,1.996,.05,.064,.56,8)
    for t in [s]:
     box(t*6.31,0,2.719,.161,2.912,2.392,color)
     for j in range(5):box(t*6.406,0,1.71+.536*j,.101,2.965,.104,191)
    for j in [-5,-1,3]:
     u=j+.46
     for r in range(4):box(u+noise(-.09,.039),s*1.48,3.072-r*.07,.318-.026*r,.027,.029,71 if r>0 else 7)
   if loading:
    for i in range(10):
     x0=-5.681+i*1.264
     capsule(x0,noise(-.074,.074),3.118,1.978,2.813,noise(.88,1.742),193,6,11,.858)
    box(0,0,2.46,12.29,2.661,1.744,193)
  else:
   for i in range(15):box(-6.1+i*.88,0,1.651,.846,2.845,.086,31 if i%4 else 163)
  for e in [-1,1]:
   u=4.39*e
   box(e*6.514,0,1.302,.448,.388,.226,8)
   box(u,0,1.211,2.926,2.06,.213,191)
   for t in [-1,1]:
    k=u+t*.889
    segment((k,-1.232,.82),(k,1.232,.82),.105,8,9)
    for s in [-1,1]:
     segment((k,s*.682,.819),(k,s*.821,.819),.425,191,20)
     segment((k,s*.684,.82),(k,s*.826,.82),.411,147,22)
     segment((k,s*.813,.82),(k,s*.837,.82),.374,8,20)
     box(k,s*1.09,.893,.387,.169,.266,color)
     segment((k,s*1.006,.827),(k,s*1.264,.827),.138,191,9)
   for s in [-1,1]:
    box(u,s*1.054,.98,2.641,.204,.216,191)
    box(u,s*1.055,1.236,2.576,.179,.134,8)
    box(u,s*1.054,.747,1.361,.221,.111,8)
  store('车辆 %02d · '%stock+('平板车'if flat else '矿砂敞车'if loading else '空敞车'),303)
  for e in (-1,1):
   u=4.39*e
   for t in [-1,1]:
    for s in [-1,1]:
     segment((u+t*.889,s*1.223,.827),(u+t*.889,s*1.288,.827),.102,44,7)
     polybeam((u+t*.472,s*1.104,.683),(u+t*.93,s*1.103,1.233),.142,.153,8)
     for n in range(5):
      z=.758+.041*n
      segment((u+t*.213-.079,1.193*s,z),(u+t*.213+.079,1.193*s,z),.018,189,6)
   for n in range(6):
    if flat:continue
    box(e*5.891,e*1.596,1.354+n*.422,.367,.046,.042,147)
   if not flat:
    for v in [-1,1]:box(e*5.891+v*.174,e*1.595,2.462,.027,.044,2.424,8)
   line([(e*6.433,.287*e,1.377),(6.589*e,.294*e,.92),(6.617*e,.311*e,.654)],.032,41)
  store('车辆 %02d · 弹簧、扶手和软管'%stock,65)
 for j in range(10):
  x=-81.31+j*13.379
  place(j+1,x-6.619,x+6.619,1,pick((192,192,191,194)),j in [0,2,5])
 place(11,77.09,90.113,5,191,False,True)
consist11()
