const $=id=>document.getElementById(id);
let current='#38BDF8', shot=null;
function rgb(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function hsl(hex){let [r,g,b]=rgb(hex).map(x=>x/255),max=Math.max(r,g,b),min=Math.min(r,g,b),h,s,l=(max+min)/2;if(max===min)h=s=0;else{let d=max-min;s=l>.5?d/(2-max-min):d/(max+min);switch(max){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h*=60;}return[h,s*100,l*100]}
function toHex(h,s,l){h=((h%360)+360)%360;l/=100;s/=100;let a=s*Math.min(l,1-l),f=n=>{let k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return('#'+f(0)+f(8)+f(4)).toUpperCase()}
function palette(){let [h,s,l]=hsl(current),m=$('mode').value,c=[];if(m==='analogous')c=[-40,-20,0,20,40].map(d=>toHex(h+d,s,l));if(m==='monochromatic')c=[20,35,50,65,80].map(v=>toHex(h,s,v));if(m==='complementary')c=[toHex(h,s,Math.max(l-20,10)),current,toHex(h,s,Math.min(l+20,90)),toHex(h+180,s,l),toHex(h+180,s,Math.max(l-20,10))];if(m==='triadic')c=[current,toHex(h+120,s,l),toHex(h+240,s,l)];$('palette').innerHTML='';c.forEach(v=>{let d=document.createElement('div');d.className='tile';d.innerHTML=`<div class="chip" style="background:${v}"></div><div class="tileinfo">${v}</div>`;d.onclick=()=>copy(v);$('palette').append(d)})}
function setColor(v){current=v.toUpperCase();$('hex').value=current;$('native').value=current;$('swatch').style.background=current;$('rgb').textContent=`RGB(${rgb(current).join(', ')})`;palette()}
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1400)}
async function copy(v){try{await navigator.clipboard.writeText(v);toast(v+' kopyalandı')}catch{ $('hex').select();document.execCommand('copy');toast(v+' kopyalandı')}}
$('hex').addEventListener('change',e=>{if(/^#[0-9a-f]{6}$/i.test(e.target.value))setColor(e.target.value);else toast('HEX biçimi: #RRGGBB')});
$('native').oninput=e=>setColor(e.target.value);$('mode').onchange=palette;$('copyMain').onclick=()=>copy(current);
$('random').onclick=()=>setColor('#'+Math.floor(Math.random()*16777216).toString(16).padStart(6,'0'));
$('pick').onclick=async()=>{try{await window.desktopAPI.captureScreen()}catch(e){toast(e.message||'Ekran alınamadı')}};
window.desktopAPI.onColorPicked(hex=>{setColor(hex);copy(hex)});
setColor(current);