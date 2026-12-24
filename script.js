const CFG=window.CONTENT;
let N=CFG.name; const L='<div class="lights">'+'<i></i>'.repeat(10)+'</div>';
const pol=(src,cap,r)=>`<figure class="pol" style="--r:${r}deg"><div ${src?`style="background-image:url('${src}')"`:''}>${src?'':'Your photo'}</div><figcaption class="s">${cap}</figcaption></figure>`;
const seq=a=>'<div class="seq">'+a.map((t,i)=>`<p style="--i:${i}">${t}</p>`).join('')+'</div>';
// each page: [particle effect, html]
const pages=()=>[
['snow',`${L}<div class="row"><span class="big float">🎄</span><span class="big float">⛄</span><span class="big float">🏡</span></div><h1>Merry Christmas<br><span class="p">${N} ♥</span></h1><p>A special Christmas message just for you...</p><button data-go="1">Open your gift</button>`],
['hearts',`${L}<div class="row">${pol(CFG.welcomePhoto,'🎅 us',-5)}<div><h2>To my dearest<br><span class="p">${N} ♡</span></h2>${seq(['In this special Christmas season,','I just want you to know...','You mean the world to me. ❤️'])}<p class="s p">Merry Christmas,<br>My Love ♡</p></div></div>`],
['snow',`<h2>Our Beautiful Memories ♡</h2>${L}<div class="row">${CFG.memories.map((s,i)=>pol(s,'♡',i%2?5:-5)).join('')}</div><p>Every moment with you... is a treasure ❤️</p>`],
['gold',`<h2 class="p">Our Love Story... ♡</h2><div id="globe" role="button" tabindex="0" aria-label="Shake the snow globe">👫🎄</div><div id="base"></div><p>Tap the globe to shake it</p><p>From the day we met, to today, and forever... You made my life brighter, happier and more special. ❤️</p><div class="row seq">${['♡<br>We Met','💬<br>We Talked','🎁<br>We Fell in Love','∞<br>Forever'].map((t,i)=>`<span style="--i:${i}">${t}</span>`).join('')}</div>`],
['gold',`<h2>A Christmas wish</h2><div class="env" id="env" role="button" tabindex="0"><span class="big float">💌</span><p>Tap to open your letter</p></div>`],
['bokeh',`<h2>A Special Video Message</h2>${CFG.video?`<video src="${CFG.video}" controls playsinline preload="metadata" poster="${CFG.poster}"></video>`:'<span class="big float">🎬</span><p>Your video goes here</p>'}<p class="s">I made this little video just for you...<br>Because you mean <span class="p">everything</span> to me. ❤️</p>`],
['hearts',`<h2>A Little Fun With You ♡</h2>${CFG.funPhoto?pol(CFG.funPhoto,"♡",-3):'<div class="big float">🧑‍🎄💞🤶</div>'}${seq(['❤️ Watch a Christmas movie together','❤️ Travel the world together','❤️ Grow old together','❤️ Keep loving each other forever','<span class="s p">You + Me = Always ♡</span>'])}`],
['gold',`${L}<h2>Let's Play a Little Game! ♡</h2><p>Guess the Christmas gift for your love. Tap a box.</p><div class="row">${CFG.gifts.map((g,i)=>`<button class="gift" data-gift="${i}" aria-label="Gift ${i+1}">🎁</button>`).join('')}</div><p id="won" class="s" aria-live="polite">It's something you'll really love... ♡</p><button data-go="7">Play again</button>`],
['lanterns',`<div class="row"><div><h2>Our Future... ♡</h2>${seq(['More travels...','More memories...','A lifetime together... ❤️'])}</div>${pol(CFG.futurePhoto,'Together ♡',5)}</div>`],
['snow',`<div class="moon">♥</div><div class="big">👫</div><h2>Merry Christmas, ${N} ❤️</h2>${seq(['Thank you for being you...','I hope this card brings a smile to your face, just like you bring happiness to my life.','I may have made mistakes, but my love for you has never changed.','I genuinely wish you happiness, peace, and beautiful moments.',"Let's create more beautiful memories together. ♡",'<span class="s p">I Love You ❤️</span>'])}`],
['fire',`<div class="heart"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 90C20 68 4 50 4 31 4 6 38 2 50 24 62 2 96 6 96 31 96 50 80 68 50 90Z"/></svg><h2>I Love You<br><span class="p">${N} ♥</span></h2></div><div class="row"><span class="big float">🎁</span><span class="big float">🎄</span><span class="big float">🎁</span></div><p class="s">Merry Christmas &amp; Happy Holidays! ♡</p>`],
['hearts',`<div class="big float">⛄💗</div><h2>Will you forgive me? ❤️</h2><button data-ans="yes">Yes ♡</button><button data-ans="maybe">Maybe... ♡</button><p id="ans" class="s" aria-live="polite"></p><p>No matter what... I genuinely wish you happiness. ❤️<br>— ${CFG.from}</p><button data-go="0">Replay</button><p><small>You don't have to answer. It's okay to just enjoy the story.</small></p>`]
];
let P=pages();
const $=id=>document.getElementById(id);let page=0,fx='snow';
function nodes(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())if(w.currentNode.data.trim())a.push(w.currentNode);return a}
function words(el,k){nodes(el).forEach((n,i)=>{const v=CFG.t[k+':'+i];if(v!==undefined)n.data=v})}
function go(i){page=Math.max(0,Math.min(11,i));fx=P[page][0];parts=[];$('m').innerHTML='<section>'+P[page][1]+'</section>';$('m').scrollTop=0;words($('m'),page);
 document.body.style.background=CFG.bg[page]?`#080D20 linear-gradient(#080d20aa,#090911cc),url('${CFG.bg[page]}') center/cover`.replace('#080D20 ',''):'';
 $('dots').textContent=(page+1)+' of 12';$('prev').style.visibility=page?'visible':'hidden';$('next').style.visibility=page<11?'visible':'hidden'}
$('prev').onclick=()=>go(page-1);$('next').onclick=()=>go(page+1);$('home').onclick=()=>go(0);
$('m').onclick=e=>{const t=e.target.closest('button,#globe,#env');if(!t)return;const d=t.dataset;
 if(d.go){go(+d.go);if(d.go==='1'&&!on)toggle()}
 if(t.id==='globe'){t.classList.remove('shake');t.offsetWidth;t.classList.add('shake');for(let i=0;i<90;i++)add('snow',true)}
 if(t.id==='env')t.outerHTML=`<div class="letter"><p class="s">My Dearest ${N},</p><p>This Christmas, I wish you...</p>${seq(['Endless Happiness','Good Health','Success in Everything','A Life Full of Love'])}<p>Most importantly, I wish to be by your side. Always. ❤️</p><p class="s">Merry Christmas, My Love ♡</p></div>`;if($('m').querySelector('.letter'))words($('m').querySelector('.letter'),'letter');
 if(d.gift){t.textContent=['🧸','🍿','🎡'][d.gift];t.classList.add('pop');$('won').textContent=CFG.gifts[d.gift];for(let i=0;i<60;i++)add('hearts',true)}
 if(d.ans)$('ans').textContent=CFG[d.ans]};
$('m').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('#globe,#env')){e.preventDefault();e.target.click()}};
/* music: your MP3, or a soft built-in Jingle Bells */
let on=false,ac,timer,n=0;const au=CFG.music&&new Audio(CFG.music);if(au){au.loop=true;au.volume=CFG.volume}
const tune=[659,659,659,0,659,659,659,0,659,784,523,587,659,0,0,0];
function toggle(){on=!on;$('music').textContent=on?'❚❚':'♫';
 if(au){on?au.play():au.pause();return}
 ac=ac||new AudioContext();ac.resume();clearInterval(timer);
 if(on)timer=setInterval(()=>{const f=tune[n++%16];if(!f)return;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.001+.14*CFG.volume,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.5);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.5)},320)}
$('music').onclick=toggle;
/* particles */
const c=$('c'),x=c.getContext('2d');let W,H,parts=[],sparks=[];
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};onresize=size;size();
const R=(a,b)=>a+Math.random()*(b-a);
function add(type,burst){const up=type!=='snow';parts.push({type,x:R(0,W),y:burst?R(H*.2,H*.7):up?H+20:-10,v:(up?-1:1)*R(.4,1.6),s:type==='bokeh'?R(12,34):type==='lanterns'?R(9,15):R(2,5),a:R(0,7),burst})}
const still=!CFG.anim||matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!CFG.anim)document.head.insertAdjacentHTML('beforeend','<style>*{animation:none!important}</style>');
for(const k in CFG.colors)document.documentElement.style.setProperty(k,CFG.colors[k]);
function frame(){x.clearRect(0,0,W,H);const kind=fx==='fire'?'lanterns':fx;
 if(parts.length<(kind==='snow'?110:kind==='lanterns'?14:35)&&Math.random()<.4)add(kind);
 parts=parts.filter(p=>p.y>-40&&p.y<H+40);
 for(const p of parts){p.y+=p.v;p.a+=.02;p.x+=Math.sin(p.a)*.5;x.globalAlpha=p.type==='bokeh'?.14:.8;x.shadowBlur=12;
  x.fillStyle=x.shadowColor={snow:'#F8FAFF',hearts:'#FF4D8D',gold:'#E9BC73',bokeh:'#FF76AD',lanterns:'#E9BC73'}[p.type];
  if(p.type==='hearts'){x.font=p.s*5+'px serif';x.fillText('♥',p.x,p.y)}
  else if(p.type==='lanterns'){x.fillRect(p.x,p.y,p.s,p.s*1.4)}
  else{x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()}}
 if(fx==='fire'&&Math.random()<.025){const fx0=R(W*.1,W*.9),fy=R(H*.1,H*.45),col=['#FF4D8D','#E9BC73','#A9C9F5','#D91F3D'][R(0,4)|0];for(let i=0;i<50;i++){const a=i/50*6.28,v=R(1,3.5);sparks.push({x:fx0,y:fy,dx:Math.cos(a)*v,dy:Math.sin(a)*v,l:1,col})}}
 sparks=sparks.filter(s=>s.l>0);for(const s of sparks){s.x+=s.dx;s.y+=s.dy;s.dy+=.03;s.l-=.014;x.globalAlpha=Math.max(s.l,0);x.fillStyle=x.shadowColor=s.col;x.fillRect(s.x,s.y,3,3)}
 if(!still)requestAnimationFrame(frame)}
go(0);frame();
