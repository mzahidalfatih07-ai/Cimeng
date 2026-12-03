// Menghasilkan figma/Lumina-PVC-Figma.html (statis, siap diimpor ke Figma). Jalankan: node figma/build-figma.js
const {holes}=require('../js/patterns.js'),fs=require('fs');
function lamp(p,id,k=1,color='#18181b'){const R=60,cx=110,T=40,B=270,o=[];
 for(const h of holes({pattern:p,dia:'mix',density:6})){const co=Math.cos(h.t);if(co<=.05)continue;
  const x=cx+R*Math.sin(h.t),y=T+14+h.y*(B-T-28),sx=Math.max(.12,co),r=h.r*(h.s?.9:.55)*R/70;
  if(h.s){const pts=[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,d=i%2?r*.45:r;return (x+Math.cos(a)*d*sx).toFixed(1)+','+(y+Math.sin(a)*d).toFixed(1)}).join(' ');o.push(`<polygon points="${pts}" fill="#fde68a"/>`)}
  else o.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(r*sx).toFixed(1)}" ry="${r.toFixed(1)}" fill="#fde68a"/>`)}
 return `<svg width="${220*k}" height="${320*k}" viewBox="0 0 220 320"><defs><radialGradient id="g${id}"><stop offset="0" stop-color="#f59e0b" stop-opacity=".4"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient><linearGradient id="b${id}"><stop offset="0" stop-color="#0b0b0d"/><stop offset=".4" stop-color="${color}"/><stop offset=".65" stop-color="#2a2a30"/><stop offset="1" stop-color="#09090b"/></linearGradient></defs>
<circle cx="110" cy="155" r="120" fill="url(#g${id})"/><rect x="${cx-R}" y="${T}" width="${2*R}" height="${B-T}" fill="url(#b${id})"/><ellipse cx="110" cy="${B}" rx="${R}" ry="12" fill="#09090b"/><ellipse cx="110" cy="${T}" rx="${R}" ry="12" fill="#0f0f12" stroke="#fbbf24"/><rect x="${cx-R-12}" y="${B+8}" width="${2*R+24}" height="22" rx="6" fill="#92400e"/>${o.join('')}</svg>`}
const P=[['bintang','Bintang'],['polkadot','Polkadot'],['spiral','Spiral'],['gradasi','Gradasi']];
const chip=(t,a)=>`<div class="chip${a?' on':''}">${t}</div>`;
fs.writeFileSync(__dirname+'/Lumina-PVC-Figma.html',`<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Lumina PVC – Figma Konfigurator</title><style>
*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,sans-serif}body{background:#0e0f12;color:#f4f4f5;padding:60px;display:flex;flex-direction:column;gap:80px}
.title{font-size:24px;font-weight:700;color:#fbbf24;margin-bottom:24px}.row{display:flex;gap:32px}
.pattern-frame{width:300px;background:#141519;border:1px solid #27272a;border-radius:28px;padding:20px;display:flex;flex-direction:column;align-items:center;gap:8px}.pattern-frame b{font-size:16px}
.desktop-frame{width:1440px;background:#121317;border:1px solid #27272a;border-radius:24px;padding:48px 64px;display:flex;flex-direction:column;gap:40px}
.navbar{display:flex;justify-content:space-between;align-items:center;padding-bottom:24px;border-bottom:1px solid #23242a}.menu{display:flex;gap:32px;font-size:14px;color:#a1a1aa}
.btn{background:#f59e0b;color:#09090b;font-weight:700;padding:12px 22px;border-radius:12px;font-size:14px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:32px}
.stage{background:#17181c;border:1px solid #26272e;border-radius:24px;display:flex;justify-content:center;padding:16px}.card{background:#1c1d22;border:1px solid #2a2b32;border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:12px}
.lbl{font-size:12px;color:#a1a1aa;font-weight:600}.chips{display:flex;gap:8px}.chip{background:#27272a;border-radius:10px;padding:8px 14px;font-size:13px}.chip.on{background:rgba(245,158,11,.2);color:#fbbf24;border:1px solid #f59e0b}
.sw{width:34px;height:34px;border-radius:50%;border:2px solid #3f3f46}.sw.on{border-color:#fbbf24}.track{height:8px;background:#27272a;border-radius:9px}.fill{height:8px;background:#f59e0b;border-radius:9px}
</style></head><body>
<div><div class="title">01. Variasi Pola Lampu (tampak depan)</div><div class="row">${P.map(([k,n],i)=>`<div class="pattern-frame">${lamp(k,i)}<b>${n}</b></div>`).join('')}</div></div>
<div><div class="title">02. Desktop – Konfigurator 360° (1440 px)</div><div class="desktop-frame">
<div class="navbar"><b style="color:#fbbf24;font-size:18px">LUMINA<span style="color:#fff">PVC</span></b><div class="menu"><span>Konfigurator 360°</span><span>Komponen 3D</span><span>Panduan DIY &amp; K3</span><span>Kalkulator HPP</span></div><div class="btn">Coba Prototype</div></div>
<div class="grid"><div class="stage">${lamp('bintang','d',1.5)}</div><div class="card">
<div class="lbl">Warna Cat Semprot PVC</div><div class="chips"><div class="sw on" style="background:#18181b"></div><div class="sw" style="background:#f4f4f5"></div><div class="sw" style="background:#1e3a8a"></div><div class="sw" style="background:#a7f3d0"></div><div class="sw" style="background:#d97706"></div></div>
<div class="lbl">Pola Ukir &amp; Bor</div><div class="chips">${chip('Bintang',1)}${chip('Polkadot')}${chip('Spiral')}${chip('Gradasi')}</div>
<div class="lbl">Mode</div><div class="chips">${chip('Bor tembus (LED menyala)',1)}${chip('Ukir (tidak tembus)')}</div>
<div class="lbl">Diameter mata bor</div><div class="chips">${chip('3 mm')}${chip('5 mm')}${chip('8 mm')}${chip('Campur',1)}</div>
<div class="lbl">Kerapatan pola: 6</div><div class="track"><div class="fill" style="width:40%"></div></div>
<div class="lbl">Rotasi: 135°</div><div class="track"><div class="fill" style="width:37%"></div></div>
<div class="btn" style="text-align:center;margin-top:8px">Simpan Konfigurasi</div></div></div></div></div>
</body></html>`);
