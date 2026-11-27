# Draws the app icon (navy square, white open book, red dot) as PNGs with only the standard library.
import struct, zlib, os, sys
NAVY=(20,33,61); WHITE=(255,255,255); RED=(200,16,46)
def color(x,y):  # x,y in 0..1
    # red dot (maple accent)
    if (x-0.5)**2+(y-0.27)**2 < 0.075**2: return RED
    # open book: two pages meeting at centre spine, slight V shape
    if 0.18<=x<=0.82:
        t=abs(x-0.5)/0.32          # 0 at spine, 1 at edge
        top=0.44-0.05*t; bot=0.76-0.05*t
        if abs(x-0.5)>0.012 and top<=y<=bot: return WHITE
    return NAVY
def png(size,path,ss=3):
    rows=[]
    for j in range(size):
        row=bytearray([0])
        for i in range(size):
            r=g=b=0
            for a in range(ss):
                for c in range(ss):
                    p=color((i+(a+.5)/ss)/size,(j+(c+.5)/ss)/size); r+=p[0]; g+=p[1]; b+=p[2]
            n=ss*ss; row+=bytes((r//n,g//n,b//n))
        rows.append(bytes(row))
    raw=b"".join(rows)
    def chunk(t,d): return struct.pack(">I",len(d))+t+d+struct.pack(">I",zlib.crc32(t+d)&0xffffffff)
    data=b"\x89PNG\r\n\x1a\n"+chunk(b"IHDR",struct.pack(">IIBBBBB",size,size,8,2,0,0,0))+chunk(b"IDAT",zlib.compress(raw,9))+chunk(b"IEND",b"")
    open(path,"wb").write(data)
out=sys.argv[1]
png(192,os.path.join(out,"icon-192.png")); png(180,os.path.join(out,"apple-touch-icon.png")); png(512,os.path.join(out,"icon-512.png"),ss=2)
