"""Generate the cartographic shaded relief below the town vectors, at WorldCover 10 m sampling.
No satellite photography in this layer. Array rows go from highest X (north) down.
"""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter,zoom
from terrain11 import G
from PIL import Image
import io,base64
R=Path(__file__).resolve().parents[1]
def build():
 shape=(2341,1776)
 field=np.load(R.parent/'v3/field/cover.npy')[::-1]
 assert field.shape==shape
 classes={0:'1a2b30',10:'214037',30:'2b463b',40:'3b493c',50:'23383e',60:'46483f',80:'245060'}
 colors=np.zeros((81,3),'f4')
 for m,c in classes.items():colors[m]=list(bytes.fromhex(c))
 rgb=gaussian_filter(colors[field],(.79,.79,0))
 h=zoom(G.T[::-1,::-1].astype('f4'),(2341/937,1776/711),order=2)
 south,east=np.gradient(h/10.)
 incidence=(.76+south*.58+east*.347)/np.sqrt(1+south**2+east**2)
 tint=np.maximum(.621,np.minimum(1.47,1+1.579*(incidence-.76)+np.minimum(.18,h/671)))
 rgb*=tint[...,None]
 m=Image.fromarray(np.clip(np.rint(rgb),0,255).astype('uint8'))
 f=io.BytesIO();m.save(f,format='WEBP',quality=91,method=5)
 (R/'assets/relief.js').write_text('const reliefSource11="data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()+'";','ascii')
 print(field.shape,len(f.getvalue()))
if __name__=='__main__':build()
