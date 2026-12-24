(()=>{
let dirty=false;onbeforeunload=e=>{if(dirty)e.preventDefault()};
document.head.insertAdjacentHTML('beforeend','<style id="edcss">#panel{position:fixed;z-index:5;top:0;right:0;bottom:0;width:min(340px,92vw);overflow:auto;background:#090911f5;border-left:1px solid var(--pink);padding:14px;text-align:left;font-size:13px}#panel label{display:block;margin-top:12px;color:var(--gold)}#panel textarea,#panel input:not([type=color]){width:100%;background:var(--navy);color:var(--white);border:1px solid var(--ice);border-radius:6px;padding:6px;font:inherit}#panel button{font-size:13px;padding:8px 12px}</style>');
const b=document.createElement('button');b.className='top';b.style.cssText='left:50%;transform:translateX(-50%)';b.textContent='Edit';
const p=document.createElement('aside');p.id='panel';p.hidden=true;document.body.append(b,p);
const redraw=()=>{dirty=true;N=CFG.name;P=pages();go(page)};
function field(label,el){const l=document.createElement('label');l.textContent=label;l.append(el);p.append(l);return el}
function text(label,val,set){const t=document.createElement('textarea');t.rows=2;t.value=val;t.onchange=()=>{set(t.value);redraw();build()};field(label,t)}
function input(label,type,set,attrs={}){const i=document.createElement('input');i.type=type;Object.assign(i,attrs);i.onchange=async()=>{await set(i);redraw()};field(label,i)}
function btn(label,fn){const x=document.createElement('button');x.textContent=label;x.onclick=fn;p.append(x)}
const read=f=>new Promise(r=>{const q=new FileReader();q.onload=()=>r(q.result);q.readAsDataURL(f)});
async function photo(f){const im=new Image();im.src=await read(f);try{await im.decode()}catch{alert('This photo format could not be opened. Use JPG or PNG.');return''}
 const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}
const file=(label,accept,set,multiple=false)=>input(label,'file',async i=>{if(i.files.length)await set([...i.files])},{accept,multiple});
const one=key=>async f=>{const v=await photo(f[0]);if(v)CFG[key]=v};
function build(){p.innerHTML='';btn('Close',()=>p.hidden=true);
 p.insertAdjacentHTML('beforeend',`<h3>Page ${page+1}</h3><p>Use Back and Next to edit other pages.</p>`);
 const letter=document.querySelector('.letter'),sets=[[document.querySelector('#m section'),page]];
 if(page===4&&!letter)p.insertAdjacentHTML('beforeend','<p>Tap the envelope to edit the letter.</p>');
 if(letter)sets.push([letter,'letter']);
 sets.forEach(([el,k])=>nodes(el).forEach((n,i)=>{if(k===page&&letter&&letter.contains(n))return;if(/[\p{L}\p{N}]/u.test(n.data))text('Text',n.data,v=>{v=v||'\u200b';CFG.t[k+':'+i]=v;n.data=v})}));
 if(page===1)file('Couple photo','image/*',one('welcomePhoto'));
 if(page===2){file('Add memory photos','image/*',async f=>{CFG.memories=CFG.memories.filter(Boolean);for(const x of f){const v=await photo(x);if(v)CFG.memories.push(v)}},true);
  CFG.memories.forEach((m,i)=>{if(!m)return;btn('Delete photo '+(i+1),()=>{CFG.memories.splice(i,1);redraw();build()});if(i)btn('Move photo '+(i+1)+' earlier',()=>{[CFG.memories[i-1],CFG.memories[i]]=[m,CFG.memories[i-1]];redraw();build()})})}
 if(page===5){file('Video (MP4, keep it small)','video/mp4',async f=>{CFG.video=await read(f[0])});file('Video cover picture','image/*',one('poster'))}
 if(page===6)file('Replace the couple illustration','image/*',one('funPhoto'));
 if(page===7)CFG.gifts.forEach((g,i)=>text('Gift '+(i+1),g,v=>CFG.gifts[i]=v));
 if(page===8)file('Future photo','image/*',one('futurePhoto'));
 if(page===11){text('Reply after Yes',CFG.yes,v=>CFG.yes=v);text('Reply after Maybe',CFG.maybe,v=>CFG.maybe=v)}
 file('Background for this page','image/*',async f=>{CFG.bg[page]=await photo(f[0])});
 btn('Remove background',()=>{delete CFG.bg[page];redraw()});
 p.insertAdjacentHTML('beforeend','<h3>Whole site</h3>');
 file('Music (MP3)','audio/*',async f=>{CFG.music=await read(f[0]);alert('Music added. Save a copy and reopen it to hear it.')});
 input('Music volume','range',i=>CFG.volume=+i.value,{min:0,max:1,step:.1,value:CFG.volume});
 for(const [v,n] of [['--pink','Pink'],['--red','Red'],['--gold','Gold'],['--navy','Navy']])input(n,'color',i=>{CFG.colors[v]=i.value;document.documentElement.style.setProperty(v,i.value)},{value:CFG.colors[v]||getComputedStyle(document.documentElement).getPropertyValue(v).trim()});
 input('Animations (applies to saved copies)','checkbox',i=>CFG.anim=i.checked,{checked:CFG.anim});
 btn('Save content.js',save)}
function save(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['window.CONTENT='+JSON.stringify(CFG,null,1)+';'],{type:'text/javascript'}));a.download='content.js';a.click();dirty=false}
b.onclick=()=>{p.hidden=!p.hidden;if(!p.hidden)build()};
for(const id of ['prev','next','home','m'])document.getElementById(id).addEventListener('click',()=>{if(!p.hidden)build()});
})();
