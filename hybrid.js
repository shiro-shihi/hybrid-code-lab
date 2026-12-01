/* QR block/alignment and Code 128 pattern table values sourced from ReportLab 4.4.9;
#####################################################################################
#
#	Copyright (c) 2000-2024, ReportLab Inc.
#	All rights reserved.
#
#	Redistribution and use in source and binary forms, with or without modification,
#	are permitted provided that the following conditions are met:
#
#		*	Redistributions of source code must retain the above copyright notice,
#			this list of conditions and the following disclaimer. 
#		*	Redistributions in binary form must reproduce the above copyright notice,
#			this list of conditions and the following disclaimer in the documentation
#			and/or other materials provided with the distribution. 
#		*	Neither the name of the company nor the names of its contributors may be
#			used to endorse or promote products derived from this software without
#			specific prior written permission. 
#
#	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
#	ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
#	WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
#	IN NO EVENT SHALL THE OFFICERS OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT,
#	INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED
#	TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS;
#	OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER
#	IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING
#	IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
#	SUCH DAMAGE.
#
#####################################################################################

*/
// QR RS block dimensions and alignment coordinates (ISO/IEC 18004 tables)
const BLOCKS=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]];
const ALIGN=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]];
const C128=["212222","222122","222221","121223","121322","131222","122213","122312","132212","221213","221312","231212","112232","122132","122231","113222","123122","123221","223211","221132","221231","213212","223112","312131","311222","321122","321221","312212","322112","322211","212123","212321","232121","111323","131123","131321","112313","132113","132311","211313","231113","231311","112133","112331","132131","113123","113321","133121","313121","211331","231131","213113","213311","213131","311123","311321","331121","312113","312311","332111","314111","221411","431111","111224","111422","121124","121421","141122","141221","112214","112412","122114","122411","142112","142211","241211","221114","413111","241112","134111","111242","121142","121241","114212","124112","124211","411212","421112","421211","212141","214121","412121","111143","111341","131141","114113","114311","411113","411311","113141","114131","311141","411131","211412","211214","211232","2331112"];
/* Hybrid QR / linear barcode generator: no external runtime dependencies.
 * Noncanonical QR pad codewords used deliberately; payload, RS parity and all function patterns are preserved.
 */
const LEVEL = {L:1,M:0,Q:3,H:2}, ORDER={L:0,M:1,Q:2,H:3};
const EXP=new Uint8Array(512), LOG=new Uint8Array(256);
for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d;}
for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
const generators=new Map(), influences=new Map();
function generator(n){
 if(generators.has(n))return generators.get(n);
 let p=[1];for(let i=0;i<n;i++){const q=new Uint8Array(p.length+1);for(let j=0;j<p.length;j++){q[j]^=p[j];q[j+1]^=mul(p[j],EXP[i]);}p=Array.from(q);}
 generators.set(n,p);return p;
}
function rs(data,n){
 const p=generator(n),r=new Uint8Array(n);
 for(const b of data){const factor=b^r[0];r.copyWithin(0,1);r[n-1]=0;for(let j=0;j<n;j++)r[j]^=mul(p[j+1],factor);}
 return r;
}
function coefficient(k,n){
 const key=k+':'+n;if(influences.has(key))return influences.get(key);
 const result=[]; for(let i=0;i<k;i++){const a=new Uint8Array(k);a[i]=1;result.push(rs(a,n));}
 influences.set(key,result);return result;
}
function barcode(type,value){
 if(type==='code128'){
  if(!/^\d{2,16}$/.test(value)||value.length%2)throw Error('Code 128-Cは2〜16桁の偶数桁の数字を入力してください。');
  let codes=[105];for(let i=0;i<value.length;i+=2)codes.push(Number(value.slice(i,i+2)));
  let sum=codes[0];for(let i=1;i<codes.length;i++)sum+=i*codes[i];codes.push(sum%103,106);
  let bits='';for(const c of codes){const pat=C128[c];for(let i=0;i<pat.length;i++)bits+=(i%2?'0':'1').repeat(Number(pat[i]));}
  return {type,value,core:bits,quietL:10,quietR:10,codes};
 }
 if(type==='ean13'){
  if(!/^\d{12,13}$/.test(value))throw Error('EAN-13は12桁（チェックデジット自動計算）または13桁の数字を入力してください。');
  const base=value.slice(0,12);let s=0;for(let i=0;i<12;i++)s+=Number(base[i])*(i%2?3:1);const ck=(10-s%10)%10;
  if(value.length===13&&Number(value[12])!==ck)throw Error('EAN-13のチェックデジットが一致しません。正しくは '+base+ck+' です。');
  value=base+ck;
  const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
  const parity=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
  const invert=s=>s.replace(/[01]/g,c=>c==='1'?'0':'1');
  let bits='101';for(let i=1;i<=6;i++){const d=L[Number(value[i])];bits+=parity[Number(value[0])][i-1]==='L'?d:invert(d).split('').reverse().join('');}
  bits+='01010';for(let i=7;i<=12;i++)bits+=invert(L[Number(value[i])]);bits+='101';
  return {type,value,core:bits,quietL:11,quietR:7,codes:null};
 }
 throw Error('未対応のバーコード形式です。');
}
function maskbit(m,y,x){switch(m){case 0:return (x+y)%2===0;case 1:return y%2===0;case 2:return x%3===0;case 3:return (x+y)%3===0;case 4:return (Math.floor(y/2)+Math.floor(x/3))%2===0;case 5:return x*y%2+x*y%3===0;case 6:return (x*y%2+x*y%3)%2===0;case 7:return (x*y%3+(x+y)%2)%2===0;}}
function qrLayout(version,level,mask){
 const n=version*4+17;
 const cells=Array.from({length:n},()=>new Uint8Array(n)), fn=Array.from({length:n},()=>new Uint8Array(n));
 const set=(x,y,b)=>{if(x>=0&&x<n&&y>=0&&y<n){cells[y][x]=+!!b;fn[y][x]=1;}};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
 for(const [cx,cy] of [[3,3],[n-4,3],[3,n-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const r=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,r!==2&&r!==4);}
 const p=ALIGN[version-1];
 for(let i=0;i<p.length;i++)for(let j=0;j<p.length;j++){if((i===0&&j===0)||(i===0&&j===p.length-1)||(i===p.length-1&&j===0))continue;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(p[j]+dx,p[i]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
 }
 const f=(LEVEL[level]<<3)|mask;let rem=f;
 for(let i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*0x537);const fmt=((f<<10)|rem)^0x5412;
 const b=i=>(fmt>>>i)&1;
 for(let i=0;i<=5;i++)set(8,i,b(i));set(8,7,b(6));set(8,8,b(7));set(7,8,b(8));for(let i=9;i<15;i++)set(14-i,8,b(i));
 for(let i=0;i<8;i++)set(n-1-i,8,b(i));for(let i=8;i<15;i++)set(8,n-15+i,b(i));set(8,n-8,1);
 if(version>=7){let r=version;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25);const bits=(version<<12)|r;for(let i=0;i<18;i++){const a=n-11+i%3,b=Math.floor(i/3);set(a,b,(bits>>>i)&1);set(b,a,(bits>>>i)&1);}}
 const coords=[], index=Array.from({length:n},()=>new Int32Array(n).fill(-1));
 for(let right=n-1;right>=1;right-=2){if(right===6)right=5;const up=((right+1)&2)===0;for(let v=0;v<n;v++){const y=up?n-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(!fn[y][x]){index[y][x]=coords.length;coords.push([x,y]);}}}}
 return {n,cells,fn,coords,index};
}
function blocksFor(version,level){
 const t=BLOCKS[(version-1)*4+ORDER[level]],blocks=[];
 for(let i=0;i<t.length;i+=3)for(let j=0;j<t[i];j++)blocks.push({k:t[i+2],e:t[i+1]-t[i+2]});
 let p=0;for(const b of blocks){b.offset=p;p+=b.k;}
 const sequence=[];
 for(let i=0;i<Math.max(...blocks.map(b=>b.k));i++)for(let j=0;j<blocks.length;j++)if(i<blocks[j].k)sequence.push({block:j,kind:'data',byte:i});
 for(let i=0;i<Math.max(...blocks.map(b=>b.e));i++)for(let j=0;j<blocks.length;j++)if(i<blocks[j].e)sequence.push({block:j,kind:'ecc',byte:i});
 return {blocks,sequence,capacity:p};
}
function prefixBytes(payload,version){
 const bytes=new TextEncoder().encode(payload),bits=[];
 const put=(v,k)=>{for(let i=k-1;i>=0;i--)bits.push((v>>>i)&1);};
 put(4,4);put(bytes.length,version>=10?16:8);for(const b of bytes)put(b,8);put(0,4);while(bits.length%8)bits.push(0);
 return Uint8Array.from({length:bits.length/8},(_,i)=>bits.slice(i*8,i*8+8).reduce((a,b)=>a*2+b,0));
}
function maskPenalty(c){
 const n=c.length;let s=0,black=0;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){black+=c[y][x];if(x&&y&&c[y][x]===c[y-1][x]&&c[y][x]===c[y][x-1]&&c[y][x]===c[y-1][x-1])s+=3;}
 for(let axis=0;axis<2;axis++)for(let i=0;i<n;i++){let run=0,last=-1,pattern=0;for(let j=0;j<n;j++){const b=axis?c[j][i]:c[i][j];if(last!==b){if(run>=5)s+=run-2;run=1;last=b;}else run++;pattern=((pattern<<1)|b)&2047;if(j>=10&&(pattern===0x05d||pattern===0x5d0))s+=40;}if(run>=5)s+=run-2;}
 s+=Math.floor(Math.abs(black*20-n*n*10)/(n*n))*10;return s;
}
// Solve a bit-linear system with a high-pivot Gaussian basis. Free variables stay zero.
function solve(rows){
 const basis=new Map();
 for(let {a,b} of rows){while(a){const p=a.toString(2).length-1;const old=basis.get(p);if(!old){basis.set(p,{a,b});break;}a^=old.a;b^=old.b;}if(a===0n&&b)return null;}
 let solution=0n;
 for(let [p,{a,b}] of [...basis].sort((x,y)=>x[0]-y[0])){let v=a&solution;while(v){b^=1;v&=v-1n;}if(b)solution|=1n<<BigInt(p);}
 return {solution,rank:basis.size};
}
function buildBlock(b,requests,prefix){
 const data=new Uint8Array(b.k),pinned=new Uint8Array(b.k);
 for(let i=0;i<b.k;i++){
  const offset=b.offset+i;
  // Start with the canonical alternation; solver changes only pad bytes.
  data[i]=offset<prefix.length?prefix[offset]:(offset-prefix.length)%2===0?0xec:0x11;
  if(offset<prefix.length)pinned[i]=255;
 }
 const eccReq=[];let direct=0;
 for(const q of requests){if(q.kind==='ecc'){eccReq.push(q);continue;}const bit=1<<q.bit;
  if((pinned[q.byte]&bit)&&((data[q.byte]>>>q.bit)&1)!==q.need)return null;
  pinned[q.byte]|=bit;data[q.byte]=(data[q.byte]&~bit)|(q.need<<q.bit);direct++;
 }
 let parity=rs(data,b.e),rank=0;
 const vars=[];for(let i=0;i<b.k;i++)for(let k=0;k<8;k++)if(!(pinned[i]&(1<<k)))vars.push([i,k]);
 if(eccReq.length){
  const rows=eccReq.map(q=>({a:0n,b:((parity[q.byte]>>>q.bit)&1)^q.need}));
  const coeff=coefficient(b.k,b.e);
  for(let t=0;t<vars.length;t++){const [i,k]=vars[t],bit=1n<<BigInt(t);for(let j=0;j<eccReq.length;j++){const q=eccReq[j];if((mul(coeff[i][q.byte],1<<k)>>>q.bit)&1)rows[j].a|=bit;}}
  const result=solve(rows);if(!result)return null;rank=result.rank;
  for(let t=0;t<vars.length;t++)if((result.solution>>BigInt(t))&1n){const [i,k]=vars[t];data[i]^=1<<k;}
  parity=rs(data,b.e);
 }
 for(const q of eccReq)if(((parity[q.byte]>>>q.bit)&1)!==q.need)throw Error('internal parity constraint error');
 let changed=0;for(let i=0;i<b.k;i++){const offset=b.offset+i;if(offset>=prefix.length&&data[i]!==((offset-prefix.length)%2===0?0xec:0x11))changed++;}
 return {data,parity,changed,rank,direct,eccConstraints:eccReq.length};
}
function generate(opts){
 const start=typeof performance!=='undefined'?performance.now():Date.now();
 const payload=String(opts.payload||''),type=opts.type||'code128',level=opts.level||'M',height=Number(opts.height||14);
 if(!payload||new TextEncoder().encode(payload).length>200)throw Error('QRデータは1〜200 UTF-8バイトで指定してください。');
 if(!ORDER.hasOwnProperty(level)||!Number.isInteger(height)||height<6||height>20)throw Error('不正なパラメータです。');
 const bar=barcode(type,String(opts.barcode)),stripe='0'.repeat(bar.quietL)+bar.core+'0'.repeat(bar.quietR),w=stripe.length;
 const min=Math.max(10,Math.ceil((w+9-17)/4));
 let tried=0;
 for(let version=min;version<=40;version++){
  const model=blocksFor(version,level),prefix=prefixBytes(payload,version);if(prefix.length>model.capacity)continue;
  const init=qrLayout(version,level,0),n=init.n,geoms=[];
  // Barcode quiet zones must be part of the constrained stripe; QR functions untouched.
  for(let y=10;y+height<=n-9;y++){for(let x=8;x+w<=n;x++){
   let ok=true;for(let dy=0;dy<height&&ok;dy++)for(let dx=0;dx<w;dx++){const bit=init.index[y+dy][x+dx];if(bit<0||bit>=model.sequence.length*8){ok=false;break;}}
   if(ok)geoms.push({x,y,d:Math.abs(y+height/2-n/2)+Math.abs(x+w/2-n/2)*0.7});
  }}
  geoms.sort((a,b)=>a.d-b.d);
  for(const {x,y} of geoms.slice(0,90)){
   const geometry=[];
   for(let dy=0;dy<height;dy++)for(let dx=0;dx<w;dx++){
    const yy=y+dy,xx=x+dx,i=init.index[yy][xx],ref=model.sequence[i>>3];
    geometry.push({...ref,bit:7-(i&7),xx,yy,target:Number(stripe[dx])});
   }
   const candidates=[];
   for(let mask=0;mask<8;mask++){
    tried++;
    const req=Array.from({length:model.blocks.length},()=>[]);let ok=true;
    for(const q of geometry){const need=q.target^+maskbit(mask,q.yy,q.xx);const block=model.blocks[q.block],offset=block.offset+q.byte;
     if(q.kind==='data'&&offset<prefix.length&&((prefix[offset]>>>q.bit)&1)!==need){ok=false;break;}
     req[q.block].push({kind:q.kind,byte:q.byte,bit:q.bit,need});
    }
    if(!ok)continue;
    const blocks=[];
    for(let j=0;j<model.blocks.length;j++){const b=buildBlock(model.blocks[j],req[j],prefix);if(!b){ok=false;break;}blocks.push(b);}
    if(!ok)continue;
    const cw=model.sequence.map(q=>q.kind==='data'?blocks[q.block].data[q.byte]:blocks[q.block].parity[q.byte]);
    const layout=qrLayout(version,level,mask);
    for(let i=0;i<layout.coords.length;i++){const [xx,yy]=layout.coords[i];layout.cells[yy][xx]=(i<cw.length*8?(cw[i>>3]>>>(7-(i&7)))&1:0)^+maskbit(mask,yy,xx);}
    for(let dy=0;dy<height;dy++)for(let dx=0;dx<w;dx++)if(layout.cells[y+dy][x+dx]!==Number(stripe[dx]))throw Error('stripe invariant failed');
    const rank=blocks.reduce((s,b)=>s+b.rank,0),direct=blocks.reduce((s,b)=>s+b.direct,0),eccConstraints=blocks.reduce((s,b)=>s+b.eccConstraints,0);
    candidates.push({matrix:layout.cells.map(a=>Array.from(a)),version,n,mask,level,payload,bar,region:{x,y,w,h:height,barStart:x+bar.quietL,barWidth:bar.core.length},constraints:w*height,rank,direct,eccConstraints,changedPads:blocks.reduce((s,b)=>s+b.changed,0),dataCodewords:model.capacity,rsBlocks:model.blocks.length,totalCodewords:cw.length,score:maskPenalty(layout.cells),codewords:cw});
   }
   if(candidates.length){candidates.sort((a,b)=>a.score-b.score);const r=candidates[0];r.ms=Math.round(((typeof performance!=='undefined'?performance.now():Date.now())-start)*10)/10;r.tried=tried;return r;}
  }
 }
 throw Error('制約を満たす組み合わせが見つかりません。バーコードを短くする／高さや誤り訂正レベルを変更してください。');
}
if(typeof module!=='undefined')module.exports={generate,barcode,rs,qrLayout,blocksFor,prefixBytes};
