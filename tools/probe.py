"""Evaluate local scene geometry assertions without modifying the live user's view."""
from lab import *
if __name__=='__main__':
 with sync_playwright()as pw:
  b=chrome(pw);pg=start(b,880,550,0)
  setup(pg,False)
  try:
   f=sys.argv[1]
   src=(R/'tools'/(f+'.js')).read_text(encoding='utf-8-sig')
   value=pg.evaluate('async()=>{last7=Infinity;'+src+'\n}')
   (D/(f+'.json')).write_text(json.dumps(value,ensure_ascii=False),encoding='utf8')
   print('saved',len(str(value)),'chars',str(value)[:800],pg.errors_lab)
  finally:b.close()
