/* Executes the actual offline HTML scripts in a lightweight DOM/canvas test double.
 * This verifies UI wiring and canvas pixel data, but is NOT a real browser layout test.
 */
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
class Element{
 constructor(id){this.id=id;this.value='';this.style={};this.events={};this.textContent='';this.className='';this.attrs={};this.checked=false;this.pixels=null;}
 addEventListener(k,f){this.events[k]=f;}
 setAttribute(k,v){this.attrs[k]=String(v);}
 getContext(){const el=this;return {fillStyle:'',fillRect(x,y,w,h){if(!el.pixels||el.pixels.length!==el.width*el.height)el.pixels=new Uint8Array(el.width*el.height);for(let r=y;r<y+h;r++)el.pixels.fill(this.fillStyle==='white'?255:0,r*el.width+x,r*el.width+x+w);}}}
}
const elems=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element(m[1])]));
Object.assign(elems.payload,{value:'https://example.com/'});elems.type.value='code128';elems.digits.value='123456';elems.height.value='14';elems.level.value='M';
const ctx=vm.createContext({document:{getElementById:id=>elems[id]},TextEncoder,performance,console,setTimeout:fn=>fn(),Blob,URL});
for(const src of script)vm.runInContext(src,ctx);
function compare(name){
 const r=JSON.parse(fs.readFileSync(name+'.json','utf8')),el=elems.code,S=8,N=r.n+8;
 assert.equal(el.width,N*S);assert.equal(el.height,N*S);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const expected=(r.matrix[y-4]?.[x-4]||0)?0:255; for(let dy=0;dy<S;dy++)for(let dx=0;dx<S;dx++)assert.equal(el.pixels[(y*S+dy)*el.width+x*S+dx],expected);}
 assert.equal(elems.bartext.textContent,r.bar.value);
 assert.equal(elems.qrtext.textContent,r.payload);
 assert.match(elems.state.textContent,/生成完了/);
}
compare('code128');
elems.presetEAN.onclick();compare('ean13');
elems.digits.value='4901234567890';elems.form.events.submit({preventDefault(){}});assert.equal(elems.state.className,'error');
elems.preset128.onclick();compare('code128');
elems.show.checked=true;elems.show.onchange();assert.equal(elems.overlay.style.display,'block');
console.log('HTML test double: script startup, both presets, canvas pixel equality, invalid input, region toggle passed');
