(function(){
"use strict";
var d=document,de=d.documentElement,w=window;
var reduce=w.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=w.matchMedia('(pointer: fine)').matches && !('ontouchstart' in w && navigator.maxTouchPoints>0 && !w.matchMedia('(hover:hover)').matches);
var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* logo: reload + top */
var logo=$('.logo');
logo.addEventListener('click',function(e){e.preventDefault();try{history.replaceState(null,'',location.pathname)}catch(_){}w.scrollTo(0,0);location.reload();});

/* nav solid */
var nav=$('#top-nav');
function onScrollNav(){nav.classList.toggle('solid',w.scrollY>30)}
w.addEventListener('scroll',onScrollNav,{passive:true});onScrollNav();

/* mobile menu */
var burger=$('.burger'),menu=$('#menu');
function setMenu(open){d.body.classList.toggle('menu-open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close menu':'Open menu');menu.setAttribute('aria-hidden',!open);if(lenis){open?lenis.stop():lenis.start()}}
burger.addEventListener('click',function(){setMenu(!d.body.classList.contains('menu-open'))});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
w.addEventListener('resize',function(){if(w.innerWidth>980)setMenu(false)});

/* desktop tab ink + active */
var tabLinks=$$('.tabs a'),ink=$('.tab-ink');
function moveInk(a){if(!a){ink.style.opacity=0;return}var p=a.parentNode.parentNode.getBoundingClientRect(),r=a.getBoundingClientRect();ink.style.width=r.width+'px';ink.style.transform='translateX('+(r.left-p.left)+'px)';ink.style.opacity=1}
var secMap={};tabLinks.forEach(function(a){secMap[a.getAttribute('href').slice(1)]=a});
var current=null;
function setActive(id){var a=secMap[id]||null;if(a===current)return;current=a;tabLinks.forEach(function(x){x.classList.toggle('on',x===a)});moveInk(a)}
var watch=['hero','range','finder','grains','about','standards','contact'].map(function(id){return d.getElementById(id)});
function spy(){var y=w.innerHeight*0.4,act='hero';watch.forEach(function(s){if(s&&s.getBoundingClientRect().top<y)act=s.id});setActive(act)}
w.addEventListener('scroll',spy,{passive:true});w.addEventListener('resize',function(){moveInk(current)});spy();

/* range tabs active */
var rLinks=$$('.rtabs a'),chapters=$$('.chapter'),rUl=$('.rtabs');
var rCur=-1;
function rspy(){var y=w.innerHeight*0.5,act=-1;chapters.forEach(function(c,i){if(c.getBoundingClientRect().top<y)act=i});
  if(act!==rCur){rCur=act;rLinks.forEach(function(a,i){a.classList.toggle('on',i===act)});
    if(act>=0){var a=rLinks[act];var target=a.offsetLeft-(rUl.clientWidth-a.offsetWidth)/2;rUl.scrollTo({left:target,behavior:reduce?'auto':'smooth'})}}}
w.addEventListener('scroll',rspy,{passive:true});rspy();

/* size finder */
var inp=$('#dia'),out=$('#dia-out'),wc=$('.wheel-c'),rows=$$('.f-row'),cnt=$('#fit-count');
function fits(spec,v){if(spec.length===2&&!(spec[0]===150||spec[0]===300)){return v>=spec[0]&&v<=spec[1]}return spec.indexOf(v)>-1}
var specs=rows.map(function(r){return JSON.parse(r.getAttribute('data-dia'))});
// discrete lists: plain [150,200,250], swing [300,400]; ranges otherwise
specs=specs.map(function(s){return {list:s.length!==2||s[0]===300?s:null,range:(s.length===2&&s[0]!==300)?s:null}});
function upd(){var v=+inp.value;out.textContent=v;out.value=v;inp.style.setProperty('--p',((v-25)/475*100)+'%');
  wc.setAttribute('r',Math.max(8,v/500*104));var n=0;
  rows.forEach(function(r,i){var s=specs[i];var ok=s.range?(v>=s.range[0]&&v<=s.range[1]):(s.list.indexOf(v)>-1);r.classList.toggle('fit',ok);if(ok)n++});
  cnt.textContent=n;}
if(inp){inp.addEventListener('input',upd);upd();}

/* hero wheel spin + sparks */
var hero=$('#hero'),disc=$('.hero-wheel .disc'),ring=$('.ring'),wheelBox=$('.hero-wheel');
var canvas=$('.sparks'),ctx=canvas.getContext('2d');
var angle=0,ringA=0,vel=0,lastY=w.scrollY,heroOn=true,dpr=Math.min(w.devicePixelRatio||1,2),sparks=[],mobile=w.innerWidth<700;
function size(){var r=hero.getBoundingClientRect();canvas.width=r.width*dpr;canvas.height=r.height*dpr;mobile=w.innerWidth<700}
size();w.addEventListener('resize',size);
if('IntersectionObserver' in w){new IntersectionObserver(function(e){heroOn=e[0].isIntersecting},{threshold:0}).observe(hero)}
var mouseBoost=0;hero.addEventListener('pointermove',function(){mouseBoost=Math.min(mouseBoost+0.6,4)},{passive:true});
function emit(){var hr=hero.getBoundingClientRect(),wr=wheelBox.getBoundingClientRect();
  var cx=wr.left-hr.left+wr.width/2,cy=wr.top-hr.top+wr.height/2,R=wr.width*0.39;
  var n=(mobile?2:4)+Math.floor(mouseBoost+Math.min(Math.abs(vel)*0.4,5));
  for(var i=0;i<n;i++){var a=(mobile?(165+Math.random()*30):(70+Math.random()*40))*Math.PI/180; // rim point: bottom (desktop) / left (mobile)
    var px=cx+Math.cos(a)*R,py=cy+Math.sin(a)*R;
    var t=a+Math.PI/2; // clockwise tangent -> sparks fly left
    var sp=(5+Math.random()*8)*(mobile?0.75:1),spread=(Math.random()-.5)*0.55;
    sparks.push({x:px,y:py,px:px,py:py,vx:Math.cos(t+spread)*sp,vy:Math.sin(t+spread)*sp,life:1,decay:0.012+Math.random()*0.02,hue:30+Math.random()*25});}
}
function frame(){
  var y=w.scrollY;vel=vel*0.88+(y-lastY)*0.12;lastY=y;
  if(heroOn){angle+=1.4+Math.abs(vel)*0.6;ringA-=0.12+Math.abs(vel)*0.03;disc.style.transform='rotate('+angle+'deg)';ring.style.transform='rotate('+ringA+'deg)';
    mouseBoost*=0.95;emit();
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
    for(var i=sparks.length-1;i>=0;i--){var s=sparks[i];s.px=s.x;s.py=s.y;s.vy+=0.22;s.vx*=0.985;s.vy*=0.985;s.x+=s.vx;s.y+=s.vy;s.life-=s.decay;
      if(s.life<=0){sparks.splice(i,1);continue}
      ctx.strokeStyle='hsla('+s.hue+',100%,'+(55+s.life*25)+'%,'+s.life+')';ctx.lineWidth=1.2+s.life*1.2;
      ctx.beginPath();ctx.moveTo(s.px-s.vx*1.4,s.py-s.vy*1.4);ctx.lineTo(s.x,s.y);ctx.stroke();}
    if(sparks.length>700)sparks.splice(0,sparks.length-700);
  }
  requestAnimationFrame(frame);
}
if(!reduce){requestAnimationFrame(frame)}

/* marquee (rAF, scroll-velocity aware) */
var tracks=$$('.mq-track');var mqx=[0,0],mqDir=1;
function mq(){var v=vel;if(Math.abs(v)>0.5)mqDir=v>0?1:-1;
  tracks.forEach(function(t,i){var half=t.scrollWidth/2;var sp=(i?0.45:0.7)+Math.min(Math.abs(v)*0.25,8);mqx[i]-=sp*mqDir*(i?-1:1);
    if(mqx[i]<=-half)mqx[i]+=half;if(mqx[i]>0)mqx[i]-=half;t.style.transform='translate3d('+mqx[i]+'px,0,0)'});
  requestAnimationFrame(mq)}
if(!reduce){requestAnimationFrame(mq)}

/* GSAP layer */
var lenis=null;
function initGsap(){
  if(reduce||!w.gsap||!w.ScrollTrigger)return;
  var gsap=w.gsap,ST=w.ScrollTrigger;gsap.registerPlugin(ST);
  de.classList.add('anim');
  if(fine&&w.Lenis){
    lenis=new w.Lenis({lerp:0.09,smoothWheel:true});
    lenis.on('scroll',ST.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2)return;var el=$(id);if(!el)return;e.preventDefault();
      var off=el.classList.contains('chapter')?-140:-72;lenis.scrollTo(el,{offset:off,duration:1.4});});});
  }
  /* intro */
  var tl=gsap.timeline({defaults:{ease:'expo.out'}});
  tl.from('.h1 .ln>span',{yPercent:110,duration:1.2,stagger:.1})
    .from('.eyebrow',{y:16,opacity:0,duration:.9},0.1)
    .from('.lead,.hero .cta-row',{y:24,opacity:0,duration:1,stagger:.08},0.35)
    .from('.hero-wheel',{scale:.6,rotation:-140,opacity:0,duration:1.8},0)
    .from('.hero-strip li',{y:20,opacity:0,duration:.9,stagger:.07},0.5);
  if(w.innerWidth>980){gsap.to('.hero-wheel',{yPercent:18,scale:.86,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-copy',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});}

  /* split headings into words */
  $$('.split').forEach(function(h){
    var walk=function(node){Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){var frag=d.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){frag.appendChild(d.createTextNode(p))}else{var o=d.createElement('span');o.className='wo';var i=d.createElement('span');i.className='wi';i.textContent=p;o.appendChild(i);frag.appendChild(o)}});node.replaceChild(frag,n)}
      else if(n.nodeType===1)walk(n)})};
    walk(h);
    gsap.from($$('.wi',h),{yPercent:105,duration:1.1,ease:'expo.out',stagger:.045,scrollTrigger:{trigger:h,start:'top 88%',once:true}});
  });
  $$('.sec-lead,.sec-no').forEach(function(el){gsap.from(el,{y:22,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}})});

  /* chapters */
  chapters.forEach(function(c){
    var flip=c.classList.contains('flip')&&w.innerWidth>980;
    $$('.w.spin',c).forEach(function(im,i){
      var out=(flip?1:-1)*(w.innerWidth>980?70:45);gsap.fromTo(im,{xPercent:out,rotation:out*5},{xPercent:0,rotation:0,ease:'none',scrollTrigger:{trigger:c,start:'top 100%',end:'top 35%',scrub:1.2}});
    });
    $$('.w.still',c).forEach(function(im,i){gsap.fromTo(im,{yPercent:14+i*8},{yPercent:-10-i*6,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:true}})});
    gsap.fromTo($('.stage-num',c),{yPercent:40},{yPercent:-40,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:true}});
    gsap.from($$('.kicker,.ch-title,.aka,.desc,.feats li',c),{y:30,opacity:0,duration:1,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:$('.copy',c),start:'top 82%',once:true}});
    var g=$('.gauges',c);
    gsap.from($$('.seg',g),{scaleX:0,duration:1.3,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:g,start:'top 88%',once:true}});
    gsap.from($$('.tick',g),{scaleY:0,opacity:0,duration:.8,ease:'back.out(3)',stagger:.06,scrollTrigger:{trigger:g,start:'top 88%',once:true}});
    gsap.from($$('.apps li',c),{y:14,opacity:0,duration:.7,ease:'power2.out',stagger:.04,scrollTrigger:{trigger:$('.apps',c),start:'top 92%',once:true}});
  });
  /* finder */
  gsap.from('.dial',{y:60,rotation:-3,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.finder-grid',start:'top 85%',once:true}});
  gsap.from('.f-row',{x:40,opacity:0,duration:.9,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:'.f-list',start:'top 85%',once:true}});
  /* grains */
  gsap.from('.grain',{y:50,opacity:0,duration:1,ease:'power3.out',stagger:.1,scrollTrigger:{trigger:'.grain-list',start:'top 85%',once:true}});
  $$('.g-swatch').forEach(function(s){gsap.fromTo(s,{rotation:-90},{rotation:120,ease:'none',scrollTrigger:{trigger:s.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
  /* about */
  var big=$('.about-big');
  if(big){var txt=big.textContent;big.textContent='';txt.split(/(\s+)/).forEach(function(p){if(/^\s+$/.test(p))big.appendChild(d.createTextNode(p));else if(p){var s=d.createElement('span');s.className='wd';s.textContent=p;big.appendChild(s)}});
    gsap.fromTo($$('.wd',big),{opacity:.16},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:big,start:'top 80%',end:'bottom 45%',scrub:true}});}
  gsap.fromTo('.about-photo img',{scale:1.25,yPercent:-6},{scale:1.04,yPercent:6,ease:'none',scrollTrigger:{trigger:'.about',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.from('.about-photo',{clipPath:'inset(30% 30% 30% 30% round 200px)',duration:1.6,ease:'expo.out',scrollTrigger:{trigger:'.about-photo',start:'top 85%',once:true}});
  gsap.from('.about-p,.about-facts li',{y:26,opacity:0,duration:1,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.about-p',start:'top 88%',once:true}});
  /* industries */
  var inds=$$('.ind-words span');
  ST.create({trigger:'.ind-words',start:'top 85%',end:'bottom 45%',onUpdate:function(s){var n=Math.round(s.progress*inds.length);inds.forEach(function(e,i){e.classList.toggle('lit',i<n)})},onLeave:function(){inds.forEach(function(e){e.classList.add('lit')})}});
  /* standards */
  $$('.std').forEach(function(s,i){gsap.from(s,{y:60,opacity:0,duration:1.1,delay:i*.1,ease:'expo.out',scrollTrigger:{trigger:'.std-grid',start:'top 85%',once:true}});
    gsap.fromTo($('.std-ring circle',s),{strokeDashoffset:340},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:s,start:'top 90%',end:'bottom 50%',scrub:true}})});
  gsap.from('.std-notes li',{x:30,opacity:0,duration:.9,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.std-notes',start:'top 88%',once:true}});
  /* contact */
  gsap.from('.c-card',{y:40,opacity:0,duration:1,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.c-grid',start:'top 90%',once:true}});
  gsap.from('.contact .cta-row .btn',{y:20,opacity:0,duration:.9,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.contact .cta-row',start:'top 92%',once:true}});
  gsap.fromTo('.foot-big',{yPercent:35},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.foot',start:'top bottom',end:'bottom bottom',scrub:true}});
  w.addEventListener('load',function(){ST.refresh()});
}
if(d.readyState==='complete'||d.readyState==='interactive'){initGsap()}else{d.addEventListener('DOMContentLoaded',initGsap)}
})();
