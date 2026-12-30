"""Small earthwork alongside the incline. The 25 m DEM beneath is unmodified.
Cross-sections are inferred from views 221006-44, 220957-59/61, not ground control.
The return footpath follows the west flank. Keep the ground below the stair nosings.
"""
def pg(x,y):
 z=ground(*park_point(x,y)[:2])
 if abs(x)>46 or y<=47 or y>=153:return z
 peak=np.interp(y,[47,56,64,71,79,84,90,98,105,112,116.84,122,136,153],
  [52.1,60.5,67.04,72.34,76.092,76.21,74.28,71.27,68.779,66.78,65.61,64.28,61.74,57.43])
 dx=x-2.423*sin(y*.061)
 t=max(.0,min(1.,(abs(dx)-3.6)/42.4))
 a=((1-t)**2*(1+2*t))**1.44
 t=max(.0,min(1.,(153-y)/18))
 grain=(.576*sin(dx*1.044+y*.387)+.69*cos(dx*.713-y*.279)+.876*sin(dx*.409+y*.713))
 jitter=grain*min(.52,max(.0,(abs(x)-4)*.041))*min(.91,1.-a+.29)
 return float(z+max(.0,peak-z+jitter)*a*t*t*(3-2*t))
def earthworks11():
 start('38b0 · 斜架山体｜视频相对标高','地表叠加而非写回高程源，范围约 92 × 106 米。依 221006 第 44 秒平台上沿和 220957 第 61 秒罐顶相对灯座投影调整。山脊和坡度为推演。')
 for i in range(-31,31):
  for j in range(71):
   u=i*1.49;b=47+j*1.494
   pts=[];amount=0
   for x,y in [(u,b),(u+1.49,b),(u+1.49,b+1.494),(u,b+1.494)]:
    h=pg(x,y);D=h-ground(*park_point(x,y)[:2])
    amount=max(amount,D);pts.append((x,y,h-max(0,.185-.934*D)))
   if amount>.031:
    pf(pts,94 if amount>8.465 and u<0 else 96)
 make11('独立山脊地表 · 林下土坡',635)
earthworks11()
