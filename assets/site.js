(()=>{
const nav=document.querySelector('.nav');
const on=()=>nav.classList.toggle('solid',scrollY>30);on();addEventListener('scroll',on,{passive:true});
const b=document.querySelector('.burger'),l=document.querySelector('.links');
if(b){b.addEventListener('click',()=>{const o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});l.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>l.classList.remove('open')))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const imgs=[...document.querySelectorAll('.screens img')],url=document.querySelector('.bar span');
if(imgs.length){let i=0;setInterval(()=>{imgs[i].classList.remove('on');i=(i+1)%imgs.length;imgs[i].classList.add('on');if(url)url.textContent='ftjackson2008-design.github.io/instant-front-previews/'+imgs[i].dataset.slug+'/'},3200)}
const br=document.querySelector('.browser');
if(br&&matchMedia('(hover:hover)').matches){const st=br.parentElement;st.addEventListener('mousemove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;br.style.transform=`rotateY(${-9+x*10}deg) rotateX(${4-y*8}deg)`});st.addEventListener('mouseleave',()=>br.style.transform='')}
})();
