# Cut each customisable part out of its 8 colour renders -> one sprite sheet per hero and part.
from PIL import Image, ImageChops, ImageFilter
import numpy as np, os
D={'noa':dict(hair=5,vest=0,overalls=4,boots=2),'adam':dict(hair=3,vest=5,overalls=1,boots=6)}
W,H=490,560
for h,d in D.items():
    for p,i0 in d.items():
        im=[np.asarray(Image.open(f'board/shots/cu_{h}_{p}_{i}.png').convert('RGBA')).astype(int) for i in range(8)]
        m=np.zeros(im[0].shape[:2],bool)
        for a in im: m|=np.abs(a-im[i0]).max(2)>10
        mask=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(3))
        sh=Image.new('RGBA',(W*8,H))
        for i,a in enumerate(im):
            q=Image.fromarray(a.astype('uint8'));q.putalpha(ImageChops.multiply(q.getchannel('A'),mask));sh.paste(q.resize((W,H),Image.LANCZOS),(W*i,0))
        sh.save(f'board/web/cu_{h}_{p}.webp',quality=84,method=5)
    Image.open(f'board/shots/cu_{h}_hair_{d["hair"]}.png').resize((W,H),Image.LANCZOS).save(f'board/web/cu_{h}_base.webp',quality=86)
# composite test
t=Image.open('board/web/cu_noa_base.webp').convert('RGBA');u=Image.open('board/web/cu_adam_base.webp').convert('RGBA')
for p,i in dict(hair=6,vest=2,overalls=6,boots=0).items():
    for z,h in((t,'noa'),(u,'adam')): z.alpha_composite(Image.open(f'board/web/cu_{h}_{p}.webp').convert('RGBA').crop((W*i,0,W*i+W,H)))
o=Image.new('RGBA',(W*2,H),'#ffe9c2');o.alpha_composite(t);o.alpha_composite(u,(W,0));o.save('/tmp/cu.png')
