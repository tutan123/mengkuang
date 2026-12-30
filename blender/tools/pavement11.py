"""Rebuild fixed walkable street links in the same engine as the player."""
import gzip,base64,hashlib
from lab import *
with sync_playwright()as pw:
 b=chrome(pw)
 try:
  pg=start(b,840,564,0); setup(pg,False)
  op=(R/'tools/pavement11.js').read_text(encoding='utf8')
  data=pg.evaluate('async()=>{last7=Infinity;'+op+'\n}')
  mask=bytes(data.pop('mask'))
  assert len(mask)==data['n'] and not pg.errors_lab
  s=base64.b64encode(gzip.compress(mask,compresslevel=9,mtime=0)).decode()
  data['asset']=(R/'assets/district.js').stat().st_size
  (R/'assets/pavement.js').write_text('const WALKABLE11='+json.dumps(dict(mask=s,**data))+';\n',encoding='utf8')
  (D/'pavement11.json').write_text(json.dumps(data),encoding='utf8')
  print(data,len(s))
 finally:b.close()
