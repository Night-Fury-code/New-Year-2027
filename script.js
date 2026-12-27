const BASE='';
const $=id=>document.getElementById(id);
const W=[['Heartfelt','May this New Year bring you endless happiness, beautiful memories, and countless reasons to smile. May every day be filled with love, success, and new opportunities. Happy New Year!'],['Inspirational','A new year means new beginnings, new dreams, and new possibilities. May you have the courage to chase your dreams and the strength to achieve everything you wish for. Happy New Year 2027!'],['Short & Sweet','Wishing you 365 days of happiness, 12 months of success, and countless beautiful moments. Happy New Year!'],['Special','May all your wishes turn into reality, your worries turn into happiness, and your dreams become achievements. Here’s to an amazing year ahead!']];
$('wishes').innerHTML=W.map((w,i)=>`<label><input type="radio" name="w" value="${i}" ${i?'':'checked'}><div><b>${w[0]}</b>${w[1]}</div></label>`).join('');
const enc=d=>'w-'+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(d)))).replace(/=/g,'').replace(/-/g,'-a').replace(/\+/g,'-p').replace(/\//g,'-s');
const dec=h=>{try{const s=h.slice(2).replace(/-([aps])/g,(m,c)=>({a:'-',p:'+',s:'/'})[c]);const d=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))));if(typeof d[1]==='number')d[1]=W[d[1]]?.[1];return d.length===3&&d.every(x=>typeof x==='string')&&d[0]&&d[1]?d:null}catch{return null}};
const sign=n=>n?'With love,\n'+n:'With love';
let data,url;
function fill(p,d){$(p+'To').textContent='Dear '+d[0]+',';$(p+'Msg').textContent=d[1];$(p+'From').textContent=sign(d[2]);$(p+'From').style.whiteSpace='pre-line'}
function route(){
  const q=new URLSearchParams(location.search).get('w'),h=location.hash.slice(1)||(q?'w-'+q:''),g=h.startsWith('w-');
  $('home').hidden=g;$('greet').hidden=!g;scrollTo(0,0);
  if(!g)return;
  const d=dec(h);
  $('letter').hidden=true;$('open').hidden=false;
  $('lead').textContent='Someone has a special wish for you…';
  if(!d){$('lead').textContent='This wish link is incomplete. Ask the sender to share it again, or make your own.';$('open').textContent='✨ Make Yours';$('open').onclick=home;return}
  data=d;fill('g',d);$('open').textContent='Open your wish';
  $('open').onclick=()=>{$('open').hidden=true;$('letter').hidden=false;$('words').classList.add('reveal');burst(12);$('letter').scrollIntoView()};
  burst(5);
}
function home(){location.hash='create';route();$('maker').hidden=false;$('form').hidden=false;$('share').hidden=true;$('maker').scrollIntoView()}
document.querySelectorAll('.make').forEach(b=>b.onclick=home);
$('start').onclick=()=>{$('maker').hidden=false;$('maker').scrollIntoView()};
$('form').onsubmit=e=>{
  e.preventDefault();
  const to=$('to').value.trim(),own=$('own').value;
  if(!to){$('err').textContent='Add the recipient’s name to continue.';$('to').focus();return}
  $('err').textContent='';
  data=[to,own.trim()?own:W[document.querySelector('[name=w]:checked').value][1],$('from').value.trim()];
  const i=W.findIndex(v=>v[1]===data[1]),code=enc([data[0],i<0?data[1]:i,data[2]]);
  url=/claude/.test(location.hostname)?BASE+'#'+code:location.href.split(/[?#]/)[0]+'?w='+code.slice(2);
  fill('p',data);$('link').value=url;$('status').textContent='';
  $('form').hidden=true;$('share').hidden=false;$('maker').scrollIntoView();
  fetch('https://script.google.com/macros/s/AKfycbyIq25AKrwWK0ywEN3pZrUFpA5uzu6403-8yu_l5yUgY8NFwGXgr3W8QAB8bfSNVM3P_Q/exec', {
  method: 'POST',
  mode: 'no-cors',
  body: JSON.stringify({
    from: data[2],
    to: data[0],
    message: data[1]
  })
}).catch(() => {});
};
async function copy(){
  let ok=false;
  try{await navigator.clipboard.writeText(url);ok=true}catch{$('link').select();try{ok=document.execCommand('copy')}catch{}}
  $('status').textContent=ok?'Link copied ✓':'Press and hold the link above to copy it.';
  if(ok)burst(3);
}
$('copy').onclick=copy;
$('send').onclick=async()=>{
  if(!navigator.share)return copy();
  try{await navigator.share({title:'A New Year wish for you',url})}catch(e){if(e.name!=='AbortError')copy()}
};
$('see').onclick=()=>{location.hash=enc(data)};
$('edit').onclick=()=>{$('share').hidden=true;$('form').hidden=false};
addEventListener('hashchange',route);

const c=$('sky'),x=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let P=[],w,h;
function size(){const r=Math.min(devicePixelRatio,2);w=innerWidth;h=innerHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0)}
addEventListener('resize',size);size();
const dust=Array.from({length:innerWidth<600?35:80},()=>[Math.random(),Math.random(),Math.random()*1.8+.4,Math.random()*6]);
function boom(px=w*(.1+Math.random()*.8),py=h*(.1+Math.random()*.5)){
  if(calm||P.length>600)return;
  const n=w<600?45:80,R=Math.min(w,h)/130;
  for(let i=0;i<n;i++){const a=i/n*6.283,s=R*(.35+Math.random()*.75);P.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1})}
}
function burst(n){for(let i=0;i<n;i++)setTimeout(boom,i*280)}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!calm&&P.length<600)P.push({x:e.clientX,y:e.clientY,vx:Math.random()-.5,vy:Math.random(),l:.5})});
function draw(t){
  x.clearRect(0,0,w,h);
  for(const [a,b,r,p] of dust){x.fillStyle=`rgba(255,212,110,${.25+.25*Math.sin(t/900+p)})`;x.beginPath();x.arc(a*w,(b*h-(calm?0:t/90*r)%h+h)%h,r,0,7);x.fill()}
  x.lineCap='round';x.lineWidth=1.8;
  P=P.filter(p=>(p.l-=.012)>0);
  for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy=p.vy*.975+.025;x.strokeStyle=`hsla(${34+p.l*18},100%,${55+p.l*25}%,${p.l})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*4,p.y-p.vy*4);x.stroke()}
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
setInterval(()=>{if(!document.hidden)boom()},2600);

let ac,timer;
$('sound').onclick=()=>{
  const on=!timer,b=$('sound');b.textContent=on?'Music on':'Music off';b.setAttribute('aria-pressed',on);
  if(!on){clearInterval(timer);timer=0;return}
  ac=ac||new AudioContext();ac.resume();
  const notes=[523,659,784,1047,880,784,659,587];let i=0;
  timer=setInterval(()=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=notes[i++%8];g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.5)},520);
};
route();boom(w/2,h*.3);
