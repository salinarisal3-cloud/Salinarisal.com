const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// reveal + skill bars
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('.bar i',e.target).forEach(b=>b.style.width=b.dataset.w+'%');$$('.dots i',e.target).forEach((d,i)=>{if(d.dataset.on==='true')setTimeout(()=>d.classList.add('f'),i*180)});io.unobserve(e.target)}}),{threshold:.2});
$$('.pop').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
// dots
$$('.dots').forEach(d=>{for(let i=0;i<5;i++)d.append(document.createElement('i'))});
$$('.dots').forEach(d=>{[...d.children].forEach((x,i)=>x.dataset.on=i<(+d.dataset.n))});
// typing
const words=['Creative Designer','Graphic Designer','Social Media Content Creator','Aspiring Developer'];let w=0,c=0,del=false;const t=$('#typed');
(function tick(){const f=words[w];t.textContent=f.slice(0,c)+'▏';if(!del&&c<f.length)c++;else if(!del){del=true;return setTimeout(tick,1400)}else if(c>0)c--;else{del=false;w=(w+1)%words.length}setTimeout(tick,del?45:90)})();
// filter
$$('.tab').forEach(b=>b.onclick=()=>{$$('.tab').forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('#grid .proj').forEach(p=>p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f));const wn=$('#worknote');if(wn){if(!wn.dataset.d)wn.dataset.d=wn.innerHTML;wn.innerHTML=b.dataset.f==='rc'?'<b>Honors through hard work 🏆</b> Every plaque, trophy and certificate here came from late nights, steady effort and never giving up. Hard work really does pay off 💗':wn.dataset.d}});
// nav
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
const secs=$$('main section[id]'),la=$$('#links a');
addEventListener('scroll',()=>{let cur='';secs.forEach(s=>{if(scrollY>=s.offsetTop-140)cur=s.id});la.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));$('#top').classList.toggle('show',scrollY>600)},{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
// theme
const root=document.documentElement,tb=$('#theme');
tb.onclick=()=>{const d=getComputedStyle(root).getPropertyValue('--cream').trim()==='#2A1820';root.dataset.theme=d?'light':'dark';tb.textContent=d?'🌙':'☀️'};
// floating hearts / sparkles
function burst(x,y,n=1,set=['💗','✨','🌸','💖']){for(let i=0;i<n;i++){const s=document.createElement('span');s.className='fl';s.textContent=set[Math.random()*set.length|0];s.style.cssText=`left:${x}px;top:${y}px;--dx:${(Math.random()-.5)*120}px`;document.body.append(s);setTimeout(()=>s.remove(),1100)}}
let last=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&Date.now()-last>90){last=Date.now();burst(e.clientX,e.clientY,1,['✦','✧','·'])}});
addEventListener('click',e=>{if(!e.target.closest('input,textarea'))burst(e.clientX,e.clientY,5)});
// lightbox: tap an image to enlarge
const lb=document.getElementById('lb');
document.addEventListener('click',e=>{const z=e.target.closest('[data-zoom]');if(z){const im=z.tagName==='IMG'?z:z.querySelector('img');lb.querySelector('img').src=im.src;lb.querySelector('img').alt=im.alt;lb.hidden=false}else if(e.target===lb||e.target.closest('#lb button'))lb.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
