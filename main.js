import {assets} from './assets.js';

const H=Array.from({length:3},(_,i)=>assets['hero-'+i]);
const P=Array.from({length:16},(_,i)=>assets['product-'+i]);
import {defaultCampaigns, activeCampaignIndex} from './campaigns.js';
const campaigns=defaultCampaigns.map(c=>({...c}));
try {
 const saved=JSON.parse(localStorage.getItem('samridhhi-campaigns-v1') || 'null');
 if(Array.isArray(saved) && saved.length===campaigns.length) saved.forEach((c,i)=>Object.assign(campaigns[i],c));
} catch { /* Use defaults if storage is unavailable. */ }

const items=[
 ['Fresh Okra','Fresh produce','250g',2.49,0,0,true,['Fresh']],
 ['Basmati Rice','Rice & grains','5kg',12.99,15.99,1,true,['Sankranti','Offers']],
 ['Turmeric Powder','Spices','500g',2.49,0,2,true,['Pantry']],
 ['Indian Snack Mix','Snacks & sweets','250g',1.99,2.49,3,true,['Festive','Offers']],
 ['Jaggery Cubes','Snacks & sweets','500g',2.99,0,4,true,['Sankranti','Festive']],
 ['Sesame Seeds','Spices','250g',1.79,0,5,true,['Sankranti']],
 ['Green Mangoes','Fresh produce','1kg',3.49,0,6,false,['Fresh']],
 ['Ghee','Oils & ghee','500g',5.99,6.99,7,true,['Sankranti','Offers','Festive']],
 ['Toor Dal','Dal & pulses','1kg',3.49,0,8,true,['Pantry']],
 ['Brass Diya & Wicks','Pooja','1 set',4.99,0,9,true,['Festive']],
 ['Indian Tea Leaves','Tea & coffee','250g',3.29,0,10,true,['Pantry']],
 ['Mixed Nuts','Nuts & dried fruits','500g',6.49,7.49,11,true,['Festive','Offers']],
 ['Mango Pickle','Pickles','500g',3.99,0,12,true,['Pantry']],
 ['Wheat Atta','Flour','5kg',6.99,0,13,true,['Pantry']],
 ['Pearl Millet','Rice & grains','1kg',2.99,0,14,true,['Pantry']],
 ['Marigold Garland','Pooja','1 set',3.99,0,15,true,['Festive']]
];
const categories=['Fresh produce','Rice & grains','Dal & pulses','Spices','Snacks & sweets','Oils & ghee','Pooja','Tea & coffee','Nuts & dried fruits','Pickles','Flour'];
const categoryArt=[0,1,8,2,3,7,9,10,11,12,13];
let current=activeCampaignIndex(campaigns),selected='All',basket={},timer,paused=false;
const $=id=>document.getElementById(id);
function renderHero(){let c=campaigns[current];$('heroImg').src=H[c.image];$('heroTag').textContent=c.tag;$('heroTitle').textContent=c.title;$('heroText').textContent=c.text;$('heroCTA').textContent=c.cta+' →';$('dots').innerHTML='';campaigns.forEach((v,i)=>{let b=document.createElement('button');b.className=i===current?'on':'';b.setAttribute('aria-label',v.name);b.onclick=()=>{current=i;renderHero();restart()};$('dots').append(b)});$('seasonTitle').textContent=c.season;$('seasonDesc').textContent=c.desc}
function step(n){current=(current+n+campaigns.length)%campaigns.length;renderHero();restart()}
function restart(){clearInterval(timer);if(!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>{current=(current+1)%campaigns.length;renderHero()},9000)}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'Play carousel':'Pause carousel');restart()};
function go(cat){$('size').value='';$('maxPrice').value='';$('inStock').checked=true;selected=cat;$('search').value='';$('category').value=categories.includes(cat)?cat:'';$('sale').checked=false;render();$('shop').scrollIntoView({behavior:'smooth'})}
$('heroCTA').onclick=$('seasonBtn').onclick=()=>go(campaigns[current].collection);
function navigation(){ $('cats').innerHTML='';let nav=$('nav');nav.innerHTML='';['All',...categories,'Offers','Student essentials'].forEach(c=>{let b=document.createElement('button');b.textContent=c==='All'?'All products':c;b.className=c==='Offers'?'sale':'';b.onclick=()=>go(c);nav.append(b)});$('category').innerHTML='<option value="">All categories</option>';categories.forEach(c=>{let o=document.createElement('option');o.textContent=c;$('category').append(o)});
categories.forEach((c,i)=>{let b=document.createElement('button');b.className='cat';let art=categoryArt[i];let el=document.createElement(typeof art==='number'?'img':'span');if(typeof art==='number'){el.src=P[art];el.alt=''}else{el.className='symbol';el.textContent=art}b.append(el);let t=document.createElement('b');t.textContent=c;b.append(t);b.onclick=()=>go(c);$('cats').append(b)})}
function render(){let q=$('search').value.trim().toLowerCase(),cat=$('category').value,sz=$('size').value,max=$('maxPrice').value;let list=items.filter(a=>{let collection=selected==='All'||categories.includes(selected)||a[7].includes(selected)||(selected==='Student essentials'&&a[3]<4);return collection&&(!categories.includes(selected)||a[1]===selected)&&(!cat||a[1]===cat)&&(!q||(a[0]+' '+a[1]).toLowerCase().includes(q))&&(!$('inStock').checked||a[6])&&(!$('sale').checked||a[4]>0)&&(!sz||a[2]===sz)&&(max===''||a[3]<=Number(max))});
if($('sort').value==='low')list.sort((a,b)=>a[3]-b[3]);if($('sort').value==='high')list.sort((a,b)=>b[3]-a[3]);if($('sort').value==='new')list.reverse();
$('shopTitle').textContent=selected==='All'?'Offers & favourites':selected;$('count').textContent=list.length+' products shown';let grid=$('grid');grid.innerHTML='';list.forEach(a=>{let card=document.createElement('article');card.className='product';card.innerHTML='<img alt="" src="'+P[a[5]]+'">'+(a[4]?'<span class="badge offer">Save '+Math.round((1-a[3]/a[4])*100)+'%</span>':'')+'<div class="details"><h3>'+a[0]+'</h3><span class="muted">'+a[2]+'</span><div class="price">£'+a[3].toFixed(2)+(a[4]?'<del>£'+a[4].toFixed(2)+'</del>':'')+'</div><span class="stock" style="color:'+(a[6]?'#226544':'#994a27')+'">'+(a[6]?'● In stock':'● Out of stock')+'</span></div>';let b=document.createElement('button');b.className='add';b.disabled=!a[6];b.textContent=a[6]?'Add to basket': 'Unavailable';b.onclick=()=>{basket[a[0]]=(basket[a[0]]||0)+1;updateCart();b.textContent='Added ✓';setTimeout(()=>b.textContent='Add to basket',900)};card.lastChild.append(b);grid.append(card)});if(!list.length)grid.innerHTML='<p class="empty">No matching products. Clear filters to try again.</p>'}
function updateCart(){$('cart').textContent='Basket ('+Object.values(basket).reduce((a,b)=>a+b,0)+')'}
$('all').onclick=()=>go('All');$('filterBtn').onclick=()=>$('filters').classList.toggle('open');['inStock','sale','category','size','maxPrice','sort'].forEach(id=>$(id).oninput=()=>{if(id==='category'){selected='All'}render()});
$('reset').onclick=()=>{selected='All';$('category').value='';$('size').value='';$('maxPrice').value='';$('inStock').checked=true;$('sale').checked=false;$('search').value='';render()};
$('searchForm').onsubmit=e=>{e.preventDefault();selected='All';$('category').value='';render();$('shop').scrollIntoView({behavior:'smooth'})};
function modal(content){$('modal').innerHTML='<button class="close" aria-label="Close">×</button>'+content;$('overlay').classList.add('open');$('modal').querySelector('.close').onclick=()=> $('overlay').classList.remove('open')}
$('overlay').onclick=e=>{if(e.target===$('overlay'))$('overlay').classList.remove('open')};document.addEventListener('keydown',e=>{if(e.key==='Escape')$('overlay').classList.remove('open')});
function showCart(){let total=0;let lines=Object.entries(basket).filter(x=>x[1]>0).map(([name,n])=>{let a=items.find(i=>i[0]===name);total+=a[3]*n;return '<div class="basketline"><span>'+name+' × '+n+'</span><span><button data-name="'+name+'" data-d="-1">−</button> <button data-name="'+name+'" data-d="1">+</button></span></div>'}).join('');modal('<h2>Your basket</h2>'+(lines||'<p>Your basket is empty.</p>')+'<p><b>Subtotal £'+total.toFixed(2)+'</b></p><p class="notice">Preview only. Checkout is not connected.</p>');$('modal').querySelectorAll('[data-name]').forEach(b=>b.onclick=()=>{basket[b.dataset.name]=Math.max(0,basket[b.dataset.name]+Number(b.dataset.d));updateCart();showCart()})}
$('cart').onclick=showCart;
$('edit').onclick=()=>{paused=true;restart();$('pause').textContent='▶';modal('<h2>Campaign studio</h2><p class="notice">Edit a sample slide in this preview. Changes last for this session.</p><label>Campaign</label><select id="which">'+campaigns.map((c,i)=>'<option value="'+i+'" '+(i===current?'selected':'')+'>'+c.name+'</option>').join('')+'</select><div id="fields"></div><div class="modalrow"><button class="primary" id="save">Preview changes</button><button class="secondary" id="cancel">Close</button></div>');
function fields(){let c=campaigns[Number($('which').value)];$('fields').innerHTML='<label>Headline</label><input id="edTitle"><label>Banner message</label><textarea id="edText"></textarea><label>Button label</label><input id="edCTA"><label>Collection</label><select id="edCol">'+['Sankranti','Festive','Offers','All'].map(x=>'<option>'+x+'</option>').join('')+'</select><label>Banner image</label><select id="edImg"><option value="0">Christmas</option><option value="1">New Year</option><option value="2">Sankranti</option></select><label>Start date</label><input type="date" id="edStart"><label>End date</label><input type="date" id="edEnd">'; $('edStart').value=c.start||'';$('edEnd').value=c.end||'';$('edTitle').value=c.title;$('edText').value=c.text;$('edCTA').value=c.cta;$('edCol').value=c.collection;$('edImg').value=c.image}
fields();$('which').onchange=fields;$('cancel').onclick=()=>$('overlay').classList.remove('open');$('save').onclick=()=>{current=Number($('which').value);let c=campaigns[current];
if($('edStart') && $('edEnd')){
 if(($('edStart').value && !$('edEnd').value)||(!$('edStart').value && $('edEnd').value)||$('edStart').value>$('edEnd').value){alert('Enter a valid start and end date.');return}
 c.start=$('edStart').value;c.end=$('edEnd').value;
}
c.title=$('edTitle').value;c.text=$('edText').value;c.cta=$('edCTA').value;c.collection=$('edCol').value;c.image=Number($('edImg').value);try{localStorage.setItem('samridhhi-campaigns-v1',JSON.stringify(campaigns))}catch{}renderHero();$('overlay').classList.remove('open')}}
navigation();renderHero();render();restart();


// Storefront navigation and merchandising enhancements.
const shopGroups = [
 ['Fresh produce', ['Fresh produce'], 0],
 ['Rice & grains', ['Rice & grains'], 1],
 ['Dal & flour', ['Dal & pulses','Flour'], 8],
 ['Spices & pickles', ['Spices','Pickles'], 2],
 ['Snacks & sweets', ['Snacks & sweets'], 3],
 ['Pantry & drinks', ['Oils & ghee','Tea & coffee','Nuts & dried fruits'], 7],
 ['Pooja essentials', ['Pooja'], 9]
];
items.push(['Sankranti Celebration Bundle','Bundles','4 items',21.99,23.76,1,true,['Sankranti']]);
function makeButton(label, action, cls='') {
 const b=document.createElement('button'); b.type='button'; b.textContent=label; b.className=cls; b.onclick=action; return b;
}
function closeMenus() {
 document.querySelectorAll('.shop-group[open]').forEach(d=>d.open=false);
 document.querySelector('.nav-groups')?.classList.remove('expanded');
 document.querySelector('.menu-toggle')?.setAttribute('aria-expanded','false');
}
function browseCategory(c) {closeMenus(); go(c);}
const navRoot=$('nav');
navRoot.innerHTML='';
const menuToggle=makeButton('☰ Shop categories',()=>{
 const open=navGroups.classList.toggle('expanded'); menuToggle.setAttribute('aria-expanded',String(open));
},'menu-toggle');
menuToggle.setAttribute('aria-expanded','false');
const navGroups=document.createElement('div'); navGroups.className='nav-groups';
navRoot.append(menuToggle,navGroups);
navGroups.append(makeButton('All products',()=>browseCategory('All'),'nav-direct'));
shopGroups.forEach(([name,sub])=>{
 const d=document.createElement('details');d.className='shop-group';
 const s=document.createElement('summary');s.textContent=name+' ▾';d.append(s);
 const panel=document.createElement('div');panel.className='group-menu';
 sub.forEach(c=>panel.append(makeButton(c,()=>browseCategory(c))));
 d.append(panel);d.addEventListener('toggle',()=>{if(d.open) document.querySelectorAll('.shop-group').forEach(other=>{if(other!==d)other.open=false})});
 navGroups.append(d);
});
navGroups.append(makeButton('Offers',()=>browseCategory('Offers'),'nav-offers'));
navGroups.append(makeButton('Student specials',()=>browseCategory('Student essentials'),'nav-direct'));
document.addEventListener('click',e=>{if(!navRoot.contains(e.target))closeMenus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
const catRoot=$('cats');catRoot.innerHTML='';catRoot.classList.add('curated-cats');
const groupPanel=document.createElement('div');groupPanel.className='category-panel';groupPanel.hidden=true;catRoot.after(groupPanel);
shopGroups.forEach(([name,sub,art])=>{
 const b=makeButton('',()=>{
  if(sub.length===1){groupPanel.hidden=true;browseCategory(sub[0]);return}
  groupPanel.innerHTML='';groupPanel.hidden=false;
  const title=document.createElement('strong');title.textContent='Browse '+name;groupPanel.append(title);
  sub.forEach(c=>groupPanel.append(makeButton(c,()=>{groupPanel.hidden=true;browseCategory(c)},'category-chip')));
  groupPanel.append(makeButton('Close',()=>{groupPanel.hidden=true},'category-chip'));
 },'cat');
 const img=document.createElement('img');img.src=P[art];img.alt='';
 const label=document.createElement('b');label.textContent=name;b.append(img,label);catRoot.append(b);
});
const seasonalSection=document.querySelector('.campaign').closest('section');
const featureArea=document.createElement('section');featureArea.className='section bundle-feature';
featureArea.innerHTML='<div class="bundle-copy"><span class="pill">SEASONAL BUNDLE</span><h2>Sankranti Celebration Bundle</h2><p>Rice, jaggery, sesame and ghee in one four-item bundle.</p><p class="bundle-price"><strong>£21.99</strong> <del>£23.76</del> <span>Save £1.77</span></p></div>';
const bundleAction=makeButton('Add bundle to basket',()=>{basket['Sankranti Celebration Bundle']=(basket['Sankranti Celebration Bundle']||0)+1;updateCart()},'primary');
featureArea.querySelector('.bundle-copy').append(bundleAction);
const bundleImage=document.createElement('img');bundleImage.src=H[2];bundleImage.alt='Sankranti rice, jaggery and sesame food styling';featureArea.append(bundleImage);seasonalSection.after(featureArea);
function changeQty(name,delta){basket[name]=Math.max(0,(basket[name]||0)+delta);if(!basket[name])delete basket[name];updateCart()}
function quantityControl(a){
 const n=basket[a[0]]||0;
 if(!a[6]){const b=makeButton('Out of stock',()=>{},'add');b.disabled=true;return b}
 if(!n)return makeButton('Add to basket',()=>changeQty(a[0],1),'add');
 const wrap=document.createElement('div');wrap.className='qty-control';
 const minus=makeButton('−',()=>changeQty(a[0],-1));minus.setAttribute('aria-label','Remove one '+a[0]);
 const count=document.createElement('span');count.textContent=String(n);count.setAttribute('aria-live','polite');
 const plus=makeButton('+',()=>changeQty(a[0],1));plus.setAttribute('aria-label','Add one '+a[0]);wrap.append(minus,count,plus);return wrap;
}
function decorate(card,a){
 const old=card.querySelector('.add,.qty-control');if(old)old.replaceWith(quantityControl(a));
 const img=card.querySelector('img');if(img){img.alt=a[0];img.loading='lazy';if(a[1]==='Bundles')img.src=H[2]}
}
const originalRender=render;
render=function(){originalRender();$('grid').querySelectorAll('.product').forEach(card=>{const a=items.find(i=>i[0]===card.querySelector('h3')?.textContent);if(a)decorate(card,a)})};
function featuredCard(a){
 const card=document.createElement('article');card.className='product';
 const img=document.createElement('img');img.src=P[a[5]];img.alt=a[0];img.loading='lazy';card.append(img);
 if(a[4]){const badge=document.createElement('span');badge.className='badge offer';badge.textContent='Save '+Math.round((1-a[3]/a[4])*100)+'%';card.append(badge)}
 const d=document.createElement('div');d.className='details';
 const h=document.createElement('h3');h.textContent=a[0];
 const size=document.createElement('span');size.className='muted';size.textContent=a[2];
 const price=document.createElement('div');price.className='price';price.textContent='£'+a[3].toFixed(2);
 if(a[4]){const was=document.createElement('del');was.textContent='£'+a[4].toFixed(2);price.append(was)}
 const stock=document.createElement('span');stock.className='stock';stock.textContent='● In stock';
 d.append(h,size,price,stock,quantityControl(a));card.append(d);return card;
}
const featuredSections=[];
function addFeature(title,description,predicate,action){
 const sec=document.createElement('section');sec.className='section featured-section';
 const head=document.createElement('div');head.className='sectionhead';
 const copy=document.createElement('div');const h=document.createElement('h2');h.textContent=title;const p=document.createElement('p');p.className='muted';p.textContent=description;copy.append(h,p);
 head.append(copy,makeButton('View all →',action,'link'));
 const grid=document.createElement('div');grid.className='grid';sec.append(head,grid);$('shop').before(sec);featuredSections.push({grid,predicate});
}
addFeature('Special offers','Selected products with savings shown.',a=>a[4]>0&&a[1]!=='Bundles',()=>browseCategory('Offers'));
addFeature('Fresh produce','Explore fruit and vegetables when available.',a=>a[1]==='Fresh produce',()=>browseCategory('Fresh produce'));
function renderFeatured(){featuredSections.forEach(({grid,predicate})=>{grid.replaceChildren(...items.filter(a=>a[6]&&predicate(a)).slice(0,4).map(featuredCard))})}
const originalUpdateCart=updateCart;
updateCart=function(){originalUpdateCart();render();renderFeatured();updateBasketBar()};
const basketBar=document.createElement('div');basketBar.className='basket-summary';basketBar.hidden=true;
const basketText=document.createElement('strong');basketBar.append(basketText,makeButton('View basket',()=>showCart(),'primary'));document.body.append(basketBar);
function updateBasketBar(){let count=0,total=0;Object.entries(basket).forEach(([name,n])=>{count+=n;total+=(items.find(a=>a[0]===name)?.[3]||0)*n});basketBar.hidden=!count;basketText.textContent=count+' items · £'+total.toFixed(2)}
const mobileNav=document.createElement('nav');mobileNav.className='mobile-shortcuts';mobileNav.setAttribute('aria-label','Quick navigation');
mobileNav.append(makeButton('Home',()=>window.scrollTo({top:0,behavior:'smooth'})),makeButton('Categories',()=>catRoot.scrollIntoView({behavior:'smooth',block:'start'})),makeButton('Search',()=>{$('search').focus();window.scrollTo({top:0,behavior:'smooth'})}),makeButton('Basket',()=>showCart()));document.body.append(mobileNav);
const footer=document.querySelector('.foot .wrap');footer.innerHTML='<strong>Samridhhi Foods</strong><div class="footer-links"><a href="https://samridhhifoods.co.uk/shipping-information/">Shipping information</a><a href="https://samridhhifoods.co.uk/contact-us/">Contact us</a><a href="https://samridhhifoods.co.uk/privacy-policy/">Privacy policy</a></div><p>Storefront preview · Basket and prices are illustrative.</p>';
render();renderFeatured();updateBasketBar();
