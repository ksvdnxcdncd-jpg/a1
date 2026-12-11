(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var F={lin:['Linen','plain weave, flax','Cool, airy and relaxed; perfect for warm days.','#E9DCC3'],voi:['Cotton voile','plain weave, cotton','Sheer and featherlight for heat.','#F7F3EA'],pop:['Poplin','plain weave, cotton','Crisp and smooth; the classic shirt cloth.','#DDE4F0'],twi:['Cotton twill','twill, cotton','Sturdy, supple and easy to care for.','#9AA6BE'],gab:['Gabardine','tight twill, wool','Smart, dense and shower resistant.','#6E6A5A'],flan:['Flannel','brushed twill, wool','Soft, warm and gently fuzzy.','#8D8E95'],twd:['Tweed','twill, wool','Textured, warm and hard wearing.','#7A5E3E'],sat:['Silk satin','satin, silk','Fluid with a soft gleam.','#C9A46A'],crp:['Crepe','crinkled plain weave','Matte, drapey and crease resistant.','#3B3B48'],jer:['Jersey','knit, cotton or merino','Stretchy, soft and packable.','#B7C3B0'],vel:['Velvet','cut pile','Rich, deep and warm for evenings.','#5B1F2E'],cha:['Chambray','plain weave, cotton','Like soft denim, lighter and cooler.','#7F9BC2'],sea:['Seersucker','puckered plain weave','Stands away from skin; never needs ironing.','#C8DCEB'],mer:['Merino knit','knit, wool','Warm, breathable and soft.','#4E5A6E']};
var M={'0-0-0':['pop','cha','lin'],'0-0-1':['jer','cha','twi'],'0-0-2':['crp','sat','voi']};
var SEA=[['pop','cha','lin','jer','twi','crp'],['lin','voi','sea','cha','pop','sat'],['twi','flan','gab','mer','crp','jer'],['twd','flan','mer','gab','vel','twi']],OCC=[['jer','cha','twi','lin','mer'],['pop','gab','crp','twi','flan'],['sat','vel','crp','voi','sea'],['jer','crp','mer','twi','sea']],FEEL=[['pop','lin','gab','sea','twd','cha'],['jer','flan','mer','voi','vel'],['sat','crp','voi','jer']];
var a=0,b=0,c=0;function fd(){var sc={};Object.keys(F).forEach(function(k){sc[k]=0;if(SEA[a].indexOf(k)>=0)sc[k]+=3-SEA[a].indexOf(k)*.3;if(OCC[b].indexOf(k)>=0)sc[k]+=2.5-OCC[b].indexOf(k)*.3;if(FEEL[c].indexOf(k)>=0)sc[k]+=2-FEEL[c].indexOf(k)*.2;});
 var top=Object.keys(sc).sort(function(x,y){return sc[y]-sc[x];}).slice(0,3);$('fd-o').innerHTML=top.map(function(k){var f=F[k];return '<div class="lm-fc"><i style="background:repeating-linear-gradient(45deg,'+f[3]+' 0 4px,rgba(0,0,0,.08) 4px 6px),'+f[3]+'"></i><div><span>'+f[1]+'</span><b>'+f[0]+'</b><p>'+f[2]+'</p></div></div>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('fd-o')){grp('fd-a',function(v){a=+v;},fd);grp('fd-b',function(v){b=+v;},fd);grp('fd-c',function(v){c=+v;},fd);fd();}
var W='#1F2A44',E='#F3EDE2',T='plain',NM={plain:['Plain weave','An even check where both colours show equally, giving a fine, mixed tone like chambray.'],twill:['Twill weave','A diagonal line in the warp colour, as in denim: one colour leads, the other glints through.'],basket:['Basket weave','Pairs of threads cross together for a bold, chunky check with a soft, open texture.'],satin:['Satin weave','Long warp floats cover the face, so the warp colour dominates with a smooth sheen.']};
function on(r,cI){if(T==='plain')return (r+cI)%2===0;if(T==='twill')return ((cI-r)%4+4)%4<2;if(T==='basket')return (Math.floor(r/2)+Math.floor(cI/2))%2===0;return ((cI*2-r)%5+5)%5!==0;}
function wv(){var n=16,s=15,g='';for(var r=0;r<n;r++)for(var k=0;k<n;k++){var w=on(r,k);g+='<rect x="'+k*s+'" y="'+r*s+'" width="'+(s-1)+'" height="'+(s-1)+'" rx="'+(w?2:4)+'" fill="'+(w?W:E)+'"/>';}$('wv-svg').innerHTML='<rect width="240" height="240" fill="#00000022"/>'+g;$('wv-n').textContent=NM[T][0];$('wv-t').textContent=NM[T][1];}
if($('wv-svg')){grp('wv-a',function(v){W=v;},wv);grp('wv-b',function(v){E=v;},wv);grp('wv-c',function(v){T=v;},wv);wv();}
})();
