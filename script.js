const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
// cursor + spotlight
const cur=$('.cursor'),dot=$('.cursor-dot');let tx=0,ty=0,cx=0,cy=0;
addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;dot.style.transform=`translate(${tx}px,${ty}px)`;document.body.style.setProperty('--mx',tx+'px');document.body.style.setProperty('--my',ty+'px')});
(function loop(){cx+=(tx-cx)*.15;cy+=(ty-cy)*.15;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
$$('a,button,.bug,.chips span').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
// progress bar + menu
addEventListener('scroll',()=>{$('.progress').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'});
const nav=$('.nav nav');$('.burger').onclick=()=>nav.classList.toggle('open');$$('a',nav).forEach(a=>a.onclick=()=>nav.classList.remove('open'));
// typewriter
const words=["I break things so users don't have to.","I hunt bugs for breakfast.","I automate the boring, test the critical.","Quality is a feature. I ship it."];
let w=0,c=0,del=false;const t=$('#typed');
(function type(){const s=words[w];t.textContent=s.slice(0,c);
 if(!del&&c++===s.length){del=true;return setTimeout(type,1800)}
 if(del&&--c<0){del=false;c=0;w=(w+1)%words.length}
 setTimeout(type,del?25:55)})();
// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
 const n=$('b[data-count]',e.target);if(n)count(n)}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
function count(n){const to=+n.dataset.count,d=+n.dataset.dec||0,s=n.dataset.suf||'',t0=performance.now();
 (function f(t){const p=Math.min((t-t0)/1400,1),v=to*(1-Math.pow(1-p,3));n.textContent=v.toFixed(d)+(p===1?s:'');if(p<1)requestAnimationFrame(f)})(t0)}
// 3D tilt
$$('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 el.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-4px)`});
 el.addEventListener('mouseleave',()=>el.style.transform='')});
// bug hunt game
const hero=$('.hero'),score=$('#score'),toast=$('#toast');let n=0;
function say(m){toast.textContent=m;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)}
function roam(b){b.style.left=Math.random()*(hero.clientWidth-50)+'px';b.style.top=Math.random()*(hero.clientHeight-80)+40+'px'}
function spawn(){const b=document.createElement('span');b.className='bug';b.textContent='🐞';b.title='Squash me!';hero.appendChild(b);roam(b);
 const iv=setInterval(()=>roam(b),2800+Math.random()*1500);
 b.onclick=()=>{clearInterval(iv);b.classList.add('dead');score.textContent=++n;
  const m={1:'Bug #1 squashed. Reproducible. Logged. ✔',5:'5 bugs! Regression suite is shaking 😎',10:'10 bugs — Senior Bug Hunter unlocked 🏆',20:'20?! Please hire me before I find more 😂'};if(m[n])say(m[n]);
  setTimeout(()=>{b.remove();spawn()},1500)}}
for(let i=0;i<5;i++)setTimeout(spawn,i*400);
