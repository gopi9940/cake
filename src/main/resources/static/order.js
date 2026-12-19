// CHANGE YOUR SHOP DETAILS HERE
const SHOP = {
  name: 'Sachin Place',
  phone: '919940771815',   // 91 + your 10-digit number, no spaces (add later)
  email: 'ngopi8378@gmail.com',               // your Gmail (add later)
  logo: 'logo.png',
  deal: 'Free candles with every cake'   // your real offer, or '' for none
};

// Extra food items on the order page. Change names and prices here.
const ADDONS = [
  {n:'Extra candles pack', p:30},
  {n:'Cold drink 750ml',   p:45},
  {n:'Brownie box (4)',    p:120},
  {n:'Chocolate topper',   p:60}
];

(function () {
  const nav = document.querySelector('.hero nav');
  if (!nav) return;   // the rest is only for the home page

  const style = document.createElement('style');
  style.textContent = `
    .brand{display:flex;align-items:center;gap:10px}
    .brand img{width:42px;height:42px;border-radius:50%;object-fit:cover}
    .side button,.stage{touch-action:manipulation;user-select:none}
    .stage,.fruit{cursor:pointer;user-select:none}
  `;
  document.head.append(style);

  // shop logo, name and number on the top bar
  nav.firstElementChild.className = 'brand';
  nav.firstElementChild.innerHTML =
    '<img src="' + SHOP.logo + '" alt="" onerror="this.remove()">' + SHOP.name;
  if (/^\d{12}$/.test(SHOP.phone)) {
    nav.lastElementChild.textContent = 'Bus Stand, +91 ' + SHOP.phone.slice(2);
  }

  // double-click opens the order page with the flavour on screen
  function openPage() {
    location.href = 'blank.html?f=' + i;
  }

  // flavour buttons, the cake and the floating icons
  [...document.getElementById('dots').children,
   document.querySelector('.stage')].forEach(el =>
    el.addEventListener('dblclick', openPage));
})();