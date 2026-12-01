"""Independent pixel-level validation using system libzbar (no Python wrapper required)."""
import ctypes as C, json, sys, pathlib
from PIL import Image
from ctypes.util import find_library

z=C.CDLL(find_library('zbar') or 'libzbar.so.0')
def api(name,ret,args):
    f=getattr(z,name); f.restype=ret;f.argtypes=args;return f
P=C.c_void_p; I=C.c_int; U=C.c_uint; UL=C.c_ulong; S=C.c_char_p
scan_new=api('zbar_image_scanner_create',P,[])
scan_free=api('zbar_image_scanner_destroy',None,[P])
config=api('zbar_image_scanner_set_config',I,[P,I,I,I])
im_new=api('zbar_image_create',P,[])
im_free=api('zbar_image_destroy',None,[P])
im_fmt=api('zbar_image_set_format',None,[P,UL])
im_size=api('zbar_image_set_size',None,[P,U,U])
im_data=api('zbar_image_set_data',None,[P,P,UL,P])
scan=api('zbar_scan_image',I,[P,P])
first=api('zbar_image_first_symbol',P,[P])
next_symbol=api('zbar_symbol_next',P,[P])
sym_data=api('zbar_symbol_get_data',S,[P])
sym_type=api('zbar_symbol_get_type',I,[P])
sym_name=api('zbar_get_symbol_name',S,[I])
def decode(img,symbol=0):
    img=img.convert('L'); buf=C.create_string_buffer(img.tobytes())
    sc=scan_new(); im=im_new()
    try:
        config(sc,0,0,0)
        config(sc,symbol,0,1)
        im_fmt(im,int.from_bytes(b'Y800','little'));im_size(im,*img.size);im_data(im,C.cast(buf,P),len(buf)-1,None)
        count=scan(sc,im);out=[]
        if count<0: raise RuntimeError('zbar error')
        s=first(im)
        while s:
            out.append({'type':sym_name(sym_type(s)).decode(),'data':sym_data(s).decode('utf-8','replace')});s=next_symbol(s)
        return out
    finally:
        im_free(im);scan_free(sc)
def render(m,scale=8):
    n=len(m);im=Image.new('L',(n+8,n+8),255)
    for y,row in enumerate(m):
        for x,v in enumerate(row):
            if v:im.putpixel((x+4,y+4),0)
    return im.resize(((n+8)*scale,(n+8)*scale),Image.Resampling.NEAREST)
def run(path):
    r=json.loads(path.read_text());img=render(r['matrix']);img.save(path.with_suffix('.png'))
    code=128 if r['bar']['type']=='code128' else 13
    qr=decode(img,64);bar=decode(img,code);both=decode(img)
    assert any(i['data']==r['payload'] for i in qr),(path,qr)
    assert any(i['data']==r['bar']['value'] for i in bar),(path,bar)
    print(path.name,img.size,'QR:',qr,'BAR:',bar,'AUTO:',both)
    return {'name':path.stem,'qr':qr,'barcode':bar,'auto':both,'size':img.size}
if __name__=='__main__':
    results=[run(pathlib.Path(i)) for i in sys.argv[1:]]
    pathlib.Path('verification.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
