# Turns art/portrait-source.webp into the inked panels in public/art.
# Needs: pip install opencv-python-headless numpy pillow
import cv2,numpy as np
from PIL import Image
import os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
src=np.array(Image.open(P+'/art/portrait-source.webp').convert('L')).astype(np.float32)/255
def ink(g,W,pitch,name,gamma=.62,blk=.17,wht=.66,sig=1.1):
    h,w=g.shape;H=int(h*W/w)
    g=cv2.resize(g,(W,H),interpolation=cv2.INTER_CUBIC)
    s=W/w
    g=np.clip(g,0,1)
    smooth=cv2.bilateralFilter(g,0,.09,5*s)
    # XDoG lines
    a=cv2.GaussianBlur(g,(0,0),sig*s*.8);b=cv2.GaussianBlur(g,(0,0),sig*s*.8*1.6)
    d=a-.975*b
    lines=np.where(d>.0015,1,1+np.tanh(55*(d-.0015)*3))
    t=smooth
    lo,hi=np.percentile(t,2),np.percentile(t,98);t=np.clip((t-lo)/(hi-lo),0,1)**gamma
    # halftone at 45deg
    y,x=np.mgrid[0:H,0:W].astype(np.float32);k=np.pi/pitch*np.sqrt(2)/1
    u=(x+y)/np.sqrt(2);v=(x-y)/np.sqrt(2)
    scr=(np.cos(2*np.pi*u/pitch)*np.cos(2*np.pi*v/pitch)+1)/2
    cov=1-t
    r=np.where(t<blk+.12,0,np.where(t>wht,1,0.))
    mid=(t>=blk+.12)&(t<=wht)
    c=(1-(t-(blk+.12))/(wht-blk-.12))*.5+.08
    # soft threshold
    dots=np.clip((np.quantile(scr,1-np.linspace(0,1,101))[np.clip((c*100).astype(int),0,100)]-scr)*3+.5,0,1)
    r[mid]=dots[mid]
    out=np.minimum(r,np.clip(lines,0,1))
    im=Image.fromarray((out*255).astype(np.uint8))
    im=im.quantize(8).convert('L')
    im.save(name,lossless=True,method=6);return im
D=P+'/public/art/'
os.makedirs(D,exist_ok=True)
a=ink(src,1400,9,D+'zack-ink.webp')
b=ink(src,760,7,D+'zack-ink-sm.webp')
# Line-only version of the cover portrait, drawn first when the page opens
def cover_lines(W,name):
    h,w=src.shape;H=int(h*W/w);s=W/w
    big=np.clip(cv2.resize(src,(W,H),interpolation=cv2.INTER_CUBIC),0,1)
    a=cv2.GaussianBlur(big,(0,0),.88*s);b=cv2.GaussianBlur(big,(0,0),1.41*s);d=a-.975*b
    l=np.clip(np.where(d>.0015,1,1+np.tanh(165*(d-.0015))),0,1)
    Image.fromarray((l*255).astype(np.uint8)).quantize(4).convert('L').save(name,lossless=True,method=6)
cover_lines(900,D+'zack-lines.webp')
