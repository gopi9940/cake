const F=[
 ['Strawberry Cake','Fresh, pink and creamy','₹450','#f7b6cc','#8d1740','#e8486f','🍓'],
 ['Mango Cake','A slice of sunshine','₹500','#ffd97a','#7a3b00','#f59b0b','🥭'],
 ['Blueberry Cake','Deep berry sweetness','₹550','#b9a4e8','#31155e','#7a4bb8','🫐'],
 ['Chocolate Cake','Dark, rich and soft','₹600','#2a1710','#f6dcc0','#7b4a2d','🍫']];

// ADD HERE: image file names, same order as the flavours ('' = drawing)
const P=['strawberry.png','mango.png','blueberry.png','chocolate.png'];

// ADD HERE: icon images, same order as the flavours
const ICONS=['icon-strawberry.png','icon-mango.png','icon-blueberry.png','icon-chocolate.png'];
const img=n=>'<img src="'+ICONS[n]+'" alt="">';

const $=id=>document.getElementById(id),h=$('hero');let i=0,x=0;
F.forEach((f,n)=>{const b=document.createElement('button');b.innerHTML=img(n);b.setAttribute('aria-label',f[0]);b.onclick=()=>show(n);$('dots').append(b)});
function show(n){i=(n+F.length)%F.length;const [a,t,p,bg,ink,d,e]=F[i];$('name').textContent=a;$('tag').textContent=t;$('price').textContent=p;
 h.style.setProperty('--bg',bg);h.style.setProperty('--ink',ink);h.style.setProperty('--drink',d);$('topping').textContent=e;pic();
 h.querySelectorAll('.fruit').forEach(s=>s.innerHTML=img(i));[...$('dots').children].forEach((b,k)=>b.setAttribute('aria-current',k==i))}
function showCake(on){h.querySelector('.cake').style.visibility=on?'visible':'hidden';$('photo').style.display=on?'none':'block'}
function pic(){const u=P[i];if(!u)return showCake(true);$('photo').src=u;showCake(false)}
$('photo').onerror=()=>showCake(true);
$('prev').onclick=()=>show(i-1);$('next').onclick=()=>show(i+1);
h.ontouchstart=e=>x=e.touches[0].clientX;
h.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(i+(d<0?1:-1))};
$('file').onchange=e=>{const f=e.target.files[0];if(f){P[i]=URL.createObjectURL(f);pic()}e.target.value=''};
show(0);
/* ===== FALLING / EXPLODING ICONS ON MOUSE MOVE ===== */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function drop(px, py, count) {
  if (reduceMotion) return;
  for (let k = 0; k < count; k++) {
    if (document.querySelectorAll('.drop').length > 80) return; // keep the page fast

    const s = document.createElement('img');
    s.src = ICONS[i];            // icon of the flavour currently shown
    s.alt = '';
    s.className = 'drop';

    const size = 24 + Math.random() * 28;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = (px - size / 2) + 'px';
    s.style.top = (py - size / 2) + 'px';
    document.body.append(s);

    const dx   = (Math.random() - 0.5) * 180;   // sideways spread
    const up   = -(20 + Math.random() * 60);    // small "pop" upward
    const fall = 250 + Math.random() * 350;     // how far it drops
    const rot  = (Math.random() - 0.5) * 720;   // spin

    const anim = s.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.6}px,${up}px) rotate(${rot * 0.4}deg)`, opacity: 1, offset: 0.25 },
      { transform: `translate(${dx}px,${fall}px) rotate(${rot}deg)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 700, easing: 'ease-in' });

    anim.onfinish = () => s.remove();
  }
}

let lastX = 0, lastY = 0;

// Mouse move: small burst every ~35px of movement
document.addEventListener('mousemove', e => {
  if (Math.hypot(e.clientX - lastX, e.clientY - lastY) > 35) {
    lastX = e.clientX; lastY = e.clientY;
    drop(e.clientX, e.clientY, 2);
  }
});

// Click: big explosion
document.addEventListener('click', e => drop(e.clientX, e.clientY, 14));

// Phone: finger drag also drops icons
document.addEventListener('touchmove', e => {
  const t = e.touches[0];
  if (Math.hypot(t.clientX - lastX, t.clientY - lastY) > 35) {
    lastX = t.clientX; lastY = t.clientY;
    drop(t.clientX, t.clientY, 2);
  }
}, { passive: true });
