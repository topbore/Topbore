
const collections = {
  'Volleyballs': [
    ['Velocity Pink','volleyball-01.webp','VOLLEYBALL'],
    ['Shadow Teal','volleyball-02.webp','VOLLEYBALL'],
    ['Blue Impact','volleyball-03.webp','VOLLEYBALL'],
    ['Volt Strike','volleyball-04.webp','VOLLEYBALL'],
    ['Net Series','volleyball-05.webp','VOLLEYBALL'],
    ['Pulse Red','volleyball-06.webp','VOLLEYBALL'],
    ['Thermo Motion','volleyball-07.webp','VOLLEYBALL'],
    ['Skyline','volleyball-08.webp','VOLLEYBALL'],
    ['Neon Edge','volleyball-09.webp','VOLLEYBALL'],
    ['Volleyball Design 10','volleyball-10.web.png','VOLLEYBALL']
  ],

  'Futsal Balls': [
    ['Futsal Design 01','futsal-01.web.png','FUTSAL'],
    ['Futsal Design 02','futsal-02.web.png','FUTSAL'],
    ['Futsal Design 03','futsal-03.web.png','FUTSAL'],
    ['Futsal Design 04','futsal-04.web.png','FUTSAL'],
    ['Futsal Design 05','futsal-05.web.png','FUTSAL'],
    ['Futsal Design 06','futsal-06.web.png','FUTSAL']
  ],

  'Match Balls': [
    ['Match Ball Design 01','match-01.png','MATCH BALL'],
    ['Match Ball Design 02','match-02.png','MATCH BALL'],
    ['Match Ball Design 03','match-03.png','MATCH BALL'],
    ['Match Ball Design 04','match-04.png','MATCH BALL'],
    ['Match Ball Design 05','match-05.png','MATCH BALL'],
    ['Match Ball Design 06','match-06.png','MATCH BALL'],
    ['Match Ball Design 07','match-07.png','MATCH BALL'],
    ['Match Ball Design 08','match-08.png','MATCH BALL'],
    ['Match Ball Design 09','match-09.png','MATCH BALL'],
    ['Match Ball Design 10','match-10.png','MATCH BALL'],
    ['Match Ball Design 11','match-11.png','MATCH BALL']
  ],

  'Training Balls': [
    ['Training Ball Design 01','training-01.png','TRAINING BALL'],
    ['Training Ball Design 02','training-02.png','TRAINING BALL'],
    ['Training Ball Design 03','training-03.png','TRAINING BALL'],
    ['Training Ball Design 04','training-04.png','TRAINING BALL'],
    ['Training Ball Design 05','training-05.png','TRAINING BALL'],
    ['Training Ball Design 06','training-06.png','TRAINING BALL']
  ],

  '12-Panel Footballs': [
    ['12-Panel Football Design 01','12panel-01.png','12-PANEL FOOTBALL'],
    ['12-Panel Football Design 02','12panel-02.png','12-PANEL FOOTBALL'],
    ['12-Panel Football Design 03','12panel-03.png','12-PANEL FOOTBALL'],
    ['12-Panel Football Design 04','12panel-04.png','12-PANEL FOOTBALL'],
    ['12-Panel Football Design 05','12panel-05.png','12-PANEL FOOTBALL'],
    ['12-Panel Football Design 06','12panel-06.png','12-PANEL FOOTBALL'],
    ['12-Panel Football Design 07','12panel-07.png','12-PANEL FOOTBALL'],
    ['12-Panel Football Design 08','12panel-08.png','12-PANEL FOOTBALL']
  ],
  'Basketballs': [
    ['Basketball Design 01','basketball-01.png','BASKETBALL'],
    ['Basketball Design 02','basketball-02.png','BASKETBALL'],
    ['Basketball Design 03','basketball-03.png','BASKETBALL'],
    ['Basketball Design 04','basketball-04.png','BASKETBALL'],
    ['Basketball Design 05','basketball-05.png','BASKETBALL'],
    ['Basketball Design 06','basketball-06.png','BASKETBALL'],
    ['Basketball Design 07','basketball-07.png','BASKETBALL']
  ],
  'Mini Balls': [
    ['Mini Ball Design 01','miniball-01.png','MINI BALL'],
    ['Mini Ball Design 02','miniball-02.png','MINI BALL'],
    ['Mini Ball Design 03','miniball-03.png','MINI BALL']
  ],
  'American Footballs': [
    ['American Football Design 01','american-01.png','AMERICAN FOOTBALL'],
    ['American Football Design 02','american-02.png','AMERICAN FOOTBALL'],
    ['American Football Design 03','american-03.png','AMERICAN FOOTBALL'],
    ['American Football Design 04','american-04.png','AMERICAN FOOTBALL'],
    ['American Football Design 05','american-05.png','AMERICAN FOOTBALL'],
    ['American Football Design 06','american-06.png','AMERICAN FOOTBALL'],
    ['American Football Design 07','american-07.png','AMERICAN FOOTBALL'],
    ['American Football Design 08','american-8.png','AMERICAN FOOTBALL'],
    ['American Football Design 09','american-9.png','AMERICAN FOOTBALL'],
    ['American Football Design 10','american-10.png','AMERICAN FOOTBALL'],
    ['American Football Design 11','american-11.png','AMERICAN FOOTBALL'],
    ['American Football Design 12','american-12.png','AMERICAN FOOTBALL'],
    ['American Football Design 13','american-13.png','AMERICAN FOOTBALL']
  ]
};

const heroSlides=[1,2,3,4];

let items=collections['Volleyballs'];
let cart=[],current=0,activeCategory='Volleyballs',slide=0;

const $=s=>document.querySelector(s);
const grid=$('#productsGrid'),panel=$('#collectionPanel');

const heroBannerImage=document.querySelector('.hero-slide-image');
if(heroBannerImage)heroBannerImage.addEventListener('error',()=>{heroBannerImage.hidden=true;});

function notify(t){
  const el=$('#toast');
  el.textContent=t;
  el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),2100);
}

function renderProducts(){
  grid.innerHTML=items.map((p,i)=>`
    <article class="product-card">
      <button class="photo" data-view="${i}">
        ${p[1] ? `<img src="${p[1]}" alt="TOPBORE ${p[0]} ${p[2]}" loading="lazy" decoding="async">` : '<span class="photo-placeholder">PHOTO COMING SOON</span>'}
        <span>VIEW PRODUCT ↗</span>
      </button>
      <div class="product-info">
        <div>
          <small>${p[2]} / ${String(i+1).padStart(2,'0')}</small>
          <h3>${p[0]}</h3>
        </div>
        <button class="plus" data-add="${i}" aria-label="Add ${p[0]}">+</button>
      </div>
    </article>
  `).join('');
}

function openCategory(name){
  activeCategory=name;
  items=collections[name] || [];

  panel.hidden=false;
  $('#collectionTitle').textContent=name.toUpperCase();
  $('#collectionEyebrow').textContent=name.toUpperCase()+' / TOPBORE COLLECTION';

  const hasProducts=items.length>0;
  grid.hidden=!hasProducts;
  $('#emptyCategory').hidden=hasProducts;

  if(hasProducts)renderProducts();
  

  panel.scrollIntoView({behavior:'smooth',block:'start'});
}

document.querySelectorAll('[data-category]').forEach(b=>
  b.addEventListener('click',()=>openCategory(b.dataset.category))
);

$('#backCategories').onclick=()=>{
  panel.hidden=true;
  $('#products').scrollIntoView({behavior:'smooth'});
};

function drawCart(){
  $('#count').textContent=cart.length;

  $('#cartItems').innerHTML=cart.length
    ?cart.map((p,i)=>`
      <div class="cart-row">
        ${p[1] ? `<img src="${p[1]}" alt="" loading="lazy" decoding="async">` : '<span class="cart-photo-placeholder">TOPBORE</span>'}
        <div>
          <strong>${p[0]}</strong>
          <small>${p[2]} / TOPBORE</small>
        </div>
        <button class="remove" data-remove="${i}">×</button>
      </div>
    `).join('')
    :'<p class="note">Your enquiry list is empty. Add products to get started.</p>';
}

function openDrawer(){
  $('#drawer').classList.add('open');
  $('#scrim').classList.add('open');
}

function closeDrawer(){
  $('#drawer').classList.remove('open');
  $('#scrim').classList.remove('open');
}

function add(i){
  cart.push(items[i]);
  drawCart();
  openDrawer();
  notify(items[i][0]+' added to enquiry');
}

function show(i){
  current=i;
  $('#modalImg').hidden=!items[i][1];
  if(items[i][1]) $('#modalImg').src=items[i][1];
  $('#modalName').textContent=items[i][0];
  $('#modalCode').textContent=items[i][2]+' / '+String(i+1).padStart(2,'0');
  $('#modal').classList.add('open');
}

grid.addEventListener('click',e=>{
  const v=e.target.closest('[data-view]');
  const a=e.target.closest('[data-add]');

  if(v)show(+v.dataset.view);
  if(a)add(+a.dataset.add);
});

$('#modalAdd').onclick=()=>{
  $('#modal').classList.remove('open');
  add(current);
};

document.querySelectorAll('[data-close]').forEach(x=>
  x.onclick=()=>$('#modal').classList.remove('open')
);

$('#openCart').onclick=openDrawer;
$('#closeDrawer').onclick=closeDrawer;
$('#scrim').onclick=closeDrawer;

$('#cartItems').onclick=e=>{
  const b=e.target.closest('[data-remove]');
  if(b){
    cart.splice(+b.dataset.remove,1);
    drawCart();
  }
};

function buildEnquiryMessage(){
  const list=cart.map((p,i)=>`${i+1}. ${p[0]} (${p[2]})`).join('\\n');
  const note=$('#notes').value.trim();
  return `Hello TOPBORE, I would like to enquire about:\\n\\n${list}\\n\\n${note?'Requirements: '+note+'\\n\\n':''}Please share pricing, specifications and order details.`;
}

$('#emailOrder').onclick=()=>{
  if(!cart.length){notify('Add a product to your enquiry first');return;}
  const subject=encodeURIComponent('TOPBORE Product Enquiry');
  const body=encodeURIComponent(buildEnquiryMessage());
  window.location.href='mailto:hamidgoundal91@gmail.com?subject='+subject+'&body='+body;
};

$('#sendOrder').onclick=()=>{
  if(!cart.length){
    notify('Add a product to your enquiry first');
    return;
  }

  const list=cart.map((p,i)=>`${i+1}. ${p[0]} (${p[2]})`).join('\n');
  const note=$('#notes').value.trim();

  const msg=`Hello TOPBORE, I would like to enquire about:\n\n${list}\n\n${note?'Requirements: '+note+'\n\n':''}Please share pricing, specifications and order details.`;

  window.open('https://wa.me/923066890831?text='+encodeURIComponent(msg),'_blank','noopener');
};

$('.menu').onclick=()=>$('#nav').classList.toggle('open');

$('#nav').querySelectorAll('a').forEach(a=>
  a.onclick=()=>$('#nav').classList.remove('open')
);

$('#year').textContent=new Date().getFullYear();

function nextHero(){
  const slides=document.querySelectorAll('.hero-slide');
  if(slides.length<2)return;
  slides[slide].classList.remove('active');
  slide=(slide+1)%slides.length;
  slides[slide].classList.add('active');
}
setInterval(nextHero,4200);

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    $('#modal').classList.remove('open');
    closeDrawer();
    $('#nav').classList.remove('open');
  }
});
