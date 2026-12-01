"""Read complete PNG using ZXing-C++ C API (libZXing.so.3)."""
import ctypes as C, pathlib, json, sys
from PIL import Image
from ctypes.util import find_library
z=C.CDLL(find_library('ZXing') or 'libZXing.so.3')
P=C.c_void_p; I=C.c_int; S=C.c_char_p
def api(n,r,a):
    f=getattr(z,'ZXing_'+n); f.restype=r; f.argtypes=a;return f
ivnew=api('ImageView_new',P,[P,I,I,I,I,I]);ivfree=api('ImageView_delete',None,[P])
optsnew=api('ReaderOptions_new',P,[]);optsfree=api('ReaderOptions_delete',None,[P])
read=api('ReadBarcodes',P,[P,P]);nres=api('Barcodes_size',I,[P]);at=api('Barcodes_at',P,[P,I]);free_results=api('Barcodes_delete',None,[P])
fmt=api('Barcode_format',I,[P]);fmtname=api('BarcodeFormatToString',P,[I]);text=api('Barcode_text',P,[P]);free=api('free',None,[P])
valid=api('Barcode_isValid',C.c_bool,[P])
def ownstring(p):
    if not p:return ''
    try:return C.string_at(p).decode('utf-8','replace')
    finally:free(p)
def decode(img):
    img=img.convert('L');buf=C.create_string_buffer(img.tobytes());view=ivnew(C.cast(buf,P),*img.size,0x01000000,0,0);opts=optsnew();r=read(view,opts)
    try:
        if not r:raise RuntimeError('ZXing read failed')
        return [{'type':ownstring(fmtname(fmt(at(r,i)))),'data':ownstring(text(at(r,i))),'valid':bool(valid(at(r,i)))} for i in range(nres(r))]
    finally:
        if r:free_results(r)
        optsfree(opts);ivfree(view)
if __name__=='__main__':
    results=[]
    for f in sys.argv[1:]:
        p=pathlib.Path(f);out=decode(Image.open(p))
        expected=json.loads(p.with_suffix('.json').read_text())
        wanted='Code128' if expected['bar']['type']=='code128' else 'EAN-13'
        assert {'type':'QRCode','data':expected['payload'],'valid':True} in out, (p,out)
        assert {'type':wanted,'data':expected['bar']['value'],'valid':True} in out, (p,out)
        print(p.name,out); results.append({'name':p.stem,'decoded':out})
    pathlib.Path('verification_zxing.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
