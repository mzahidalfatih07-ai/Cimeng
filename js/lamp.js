// Konfigurator 360° – silinder PVC dirender di Canvas 2D (tanpa library)
const cfg={color:'#18181b',pattern:'bintang',mode:'bor',dia:'mix',density:6,rot:135};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('lumina-cfg')||'{}'))}catch(e){}
const $=id=>document.getElementById(id);
const cv=$('lamp'),g=cv.getContext('2d'),W=cv.width,R=70,cx=W/2,T=50,B=320,TAU=Math.PI*2;
const COLORS={'Hitam Doff':'#18181b','Putih':'#f4f4f5','Navy':'#1e3a8a','Mint Pastel':'#a7f3d0','Emas Modern':'#d97706'};
const shade=(h,p)=>'#'+[1,3,5].map(i=>{let v=parseInt(h.substr(i,2),16);v=p<0?v*(1+p):v+(255-v)*p;return Math.round(v).toString(16).padStart(2,'0')}).join('');
function shape(x,y,r,sx,star){g.beginPath();if(!star){g.ellipse(x,y,r*sx,r,0,0,TAU);return}
 for(let k=0;k<10;k++){const an=-Math.PI/2+k*Math.PI/5,d=k%2?r*.45:r;g[k?'lineTo':'moveTo'](x+Math.cos(an)*d*sx,y+Math.sin(an)*d)}g.closePath()}
function draw(){g.clearRect(0,0,W,cv.height);const c=cfg.color,mid=(T+B)/2;
 let gr=g.createRadialGradient(cx,mid,10,cx,mid,220);gr.addColorStop(0,'rgba(245,158,11,.35)');gr.addColorStop(1,'rgba(245,158,11,0)');g.fillStyle=gr;g.fillRect(0,0,W,cv.height);
 let gb=g.createLinearGradient(cx-R,0,cx+R,0);[[0,-.4],[.35,0],[.6,.15],[1,-.5]].forEach(([s,p])=>gb.addColorStop(s,shade(c,p)));
 g.fillStyle=gb;g.fillRect(cx-R,T,2*R,B-T);
 g.beginPath();g.ellipse(cx,B,R,14,0,0,Math.PI);g.fill();
 g.beginPath();g.ellipse(cx,T,R,14,0,0,TAU);g.fillStyle=shade(c,-.3);g.fill();g.strokeStyle='#fbbf24';g.lineWidth=1;g.stroke();
 g.fillStyle='#92400e';g.beginPath();g.roundRect(cx-R-14,B+10,2*R+28,24,6);g.fill();
 const a=cfg.rot*Math.PI/180,bor=cfg.mode==='bor';
 for(const h of holes(cfg)){const p=h.t+a,co=Math.cos(p),x=cx+R*Math.sin(p),y=T+16+h.y*(B-T-32);
  shape(x,y,h.r*(h.s?.9:.55),Math.max(.12,Math.abs(co)),h.s);
  if(co>0){if(bor){g.fillStyle='#fde68a';g.shadowColor='#fbbf24';g.shadowBlur=14}else{g.fillStyle=shade(c,-.55);g.strokeStyle=shade(c,.3);g.lineWidth=.8}}
  else{if(!bor)continue;g.fillStyle='rgba(251,191,36,.15)'}
  g.fill();if(co>0&&!bor)g.stroke();g.shadowBlur=0}
 $('rv').textContent=Math.round(cfg.rot);$('rot').value=cfg.rot;$('dv').textContent=cfg.density;$('density').value=cfg.density;
 document.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('active',cfg[b.dataset.k]==b.dataset.v));
 document.querySelectorAll('.sw').forEach(s=>s.classList.toggle('active',s.dataset.c===cfg.color));
 if(window.drawParts)drawParts()}
$('sw').innerHTML=Object.entries(COLORS).map(([n,c])=>`<div class="sw" title="${n}" data-c="${c}" style="background:${c}"></div>`).join('');
$('sw').onclick=e=>{if(e.target.dataset.c){cfg.color=e.target.dataset.c;draw()}};
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{cfg[b.dataset.k]=b.dataset.v;draw()});
$('density').oninput=e=>{cfg.density=+e.target.value;draw()};
$('rot').oninput=e=>{cfg.rot=+e.target.value;draw()};
let drag=null;cv.onpointerdown=e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag!==null){cfg.rot=(cfg.rot-(e.clientX-drag)*.8+360)%360;drag=e.clientX;draw()}};
cv.onpointerup=()=>drag=null;
(function loop(){if($('auto').checked&&drag===null){cfg.rot=(cfg.rot+.6)%360;draw()}requestAnimationFrame(loop)})();
$('save').onclick=()=>{try{localStorage.setItem('lumina-cfg',JSON.stringify(cfg));$('saved').textContent='✓ Tersimpan'}catch(e){$('saved').textContent='Gagal menyimpan'}};
draw();
