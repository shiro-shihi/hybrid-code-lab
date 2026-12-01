const fs = require('node:fs'), assert = require('node:assert/strict');
const {generate, barcode, blocksFor, prefixBytes, rs, qrLayout} = require('./hybrid');
const cases = [
  {name:'code128',payload:'https://example.com/',type:'code128',barcode:'123456',height:14,level:'M'},
  {name:'ean13',payload:'https://example.com/',type:'ean13',barcode:'490123456789',height:16,level:'M'},
  {name:'code128_short',payload:'https://qiita.com/',type:'code128',barcode:'42',height:12,level:'M'},
  {name:'code128_long',payload:'https://example.com/products/0123456789',type:'code128',barcode:'012345678901',height:12,level:'M'},
  {name:'ean13_q',payload:'https://example.com/catalog',type:'ean13',barcode:'978123456789',height:12,level:'Q'},
  {name:'japanese',payload:'こんにちは、Qiita！',type:'code128',barcode:'1234',height:12,level:'M'},
  {name:'code128_h',payload:'https://example.com/test',type:'code128',barcode:'20261202',height:10,level:'H'},
];
assert.throws(()=>barcode('ean13','4901234567890'),/チェックデジット/);
assert.throws(()=>barcode('code128','123'),/偶数桁/);
for(const {name,...opts} of cases){
 const r=generate(opts), model=blocksFor(r.version,r.level);
 const blocks=model.blocks.map(b=>({data:new Uint8Array(b.k),ecc:new Uint8Array(b.e)}));
 for(let i=0;i<model.sequence.length;i++){const q=model.sequence[i];blocks[q.block][q.kind][q.byte]=r.codewords[i];}
 const data=Buffer.concat(blocks.map(b=>Buffer.from(b.data))),prefix=Buffer.from(prefixBytes(opts.payload,r.version));
 assert(data.subarray(0,prefix.length).equals(prefix),'payload and terminator must be unchanged');
 for(const b of blocks)assert.deepEqual(rs(b.data,b.ecc.length),b.ecc);
 const layout=qrLayout(r.version,r.level,r.mask);
 for(let y=0;y<r.n;y++)for(let x=0;x<r.n;x++)if(layout.fn[y][x])assert.equal(r.matrix[y][x],layout.cells[y][x]);
 const full='0'.repeat(r.bar.quietL)+r.bar.core+'0'.repeat(r.bar.quietR), {x,y,w,h}=r.region;
 for(let j=y;j<y+h;j++)assert.equal(r.matrix[j].slice(x,x+w).join(''),full);
 fs.writeFileSync(name+'.json',JSON.stringify(r));
 console.log(name, 'v'+r.version, r.level, 'mask '+r.mask, 'ms '+r.ms, 'constraints '+r.constraints, 'rank '+r.rank, 'pads '+r.changedPads);
}
