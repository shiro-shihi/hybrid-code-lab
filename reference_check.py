"""Cross-check parity and matrix against ReportLab's independent QR implementation."""
from reportlab.graphics.barcode.qrencoder import QRCode, QRRSBlock, QRBitBuffer, QRErrorCorrectLevel
from pathlib import Path
import json, sys
for f in sys.argv[1:]:
    r=json.loads(Path(f).read_text());v=r['version'];level=getattr(QRErrorCorrectLevel,r['level'])
    blocks=QRRSBlock.getRSBlocks(v,level)
    data=[[0]*b.dataCount for b in blocks]
    p=0
    for i in range(max(b.dataCount for b in blocks)):
        for j,b in enumerate(blocks):
            if i<b.dataCount:data[j][i]=r['codewords'][p];p+=1
    buffer=QRBitBuffer()
    for b in data:
        for x in b:buffer.put(x,8)
    assert QRCode.createBytes(buffer,blocks)==r['codewords'], 'parity mismatch'
    q=QRCode(v,level);q.dataCache=r['codewords'];q.makeImpl(False,r['mask'])
    assert [[int(x) for x in row] for row in q.modules]==r['matrix'], 'matrix mismatch'
    print(f,'RS codewords and matrix independently verified')
