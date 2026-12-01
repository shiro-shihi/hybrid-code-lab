"""Compare a naive barcode overlay to the generated Hybrid code at equal QR dimensions and mask."""
from reportlab.graphics.barcode.qrencoder import QRCode, QR8bitByte, QRRSBlock, QRErrorCorrectLevel
from pathlib import Path
import json, sys
from verify import render, decode
from verify_zxing import decode as zx
out=[]
for path in sys.argv[1:]:
    r=json.loads(Path(path).read_text());v=r['version'];level=getattr(QRErrorCorrectLevel,r['level'])
    q=QRCode(v,level);q.addData(QR8bitByte(r['payload']));q.makeImpl(False,r['mask'])
    m=[[int(p) for p in row] for row in q.modules]
    x,y,w,h=(r['region'][k] for k in ('x','y','w','h'))
    changed=[]
    for yy in range(y,y+h):
        for xx in range(x,x+w):
            if m[yy][xx]!=r['matrix'][yy][xx]:
                changed.append((xx,yy));m[yy][xx]=r['matrix'][yy][xx]
    blocks=QRRSBlock.getRSBlocks(v,level)
    interleaved=[]
    for j in range(max(b.dataCount for b in blocks)):
        for i,b in enumerate(blocks):
            if j<b.dataCount:interleaved.append(i)
    for j in range(max(b.totalCount-b.dataCount for b in blocks)):
        for i,b in enumerate(blocks):
            if j<b.totalCount-b.dataCount:interleaved.append(i)
    inv={tuple(p):i for i,p in enumerate(q.dataPosIterator())}
    cw={inv[p]//8 for p in changed}
    errors=[0]*len(blocks)
    for c in cw:errors[interleaved[c]]+=1
    limit=[(b.totalCount-b.dataCount)//2 for b in blocks]
    im=render(m)
    im.save(Path(path).stem+'_naive_overlay.png')
    record={'input':Path(path).stem,'changed_modules':len(changed),'changed_codewords':len(cw),'blocks_over_threshold':sum(e>l for e,l in zip(errors,limit)), 'blocks':len(blocks),'max_errors_in_block':max(errors),'max_correction_per_block':max(limit),'zbar_qr':decode(im,64),'zxing':zx(im)}
    out.append(record);print(record)
Path('baseline.json').write_text(json.dumps(out,indent=2,ensure_ascii=False))
