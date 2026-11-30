(function(){
var css=".lb{position:fixed;inset:0;z-index:999;background:#0f0a07;display:none;flex-direction:column}.lb.on{display:flex}"+
".lb .sc{flex:1;overflow:auto;display:flex;align-items:center;justify-content:center;-webkit-overflow-scrolling:touch}"+
".lb img{width:96vw;height:calc(100vh - 90px);object-fit:contain;cursor:zoom-in}"+
".lb.z .sc{display:block}.lb.z img{height:auto;display:block;margin:0 auto;cursor:zoom-out}"+
".lb .bar{display:flex;gap:10px;align-items:center;padding:8px 12px;color:#f3e3cb;font:14px/1.3 Figtree,sans-serif}"+
".lb .bar span{flex:1}.lb button{background:#c4612c;color:#17120e;border:0;border-radius:4px;font:800 16px Figtree,sans-serif;min-width:44px;min-height:40px;cursor:pointer}"+
"main img,.gal img,.pair img,.row3 img,.vph,.cph{cursor:zoom-in}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<div class="bar"><button data-a="p" aria-label="Önceki">‹</button><span></span><button data-a="n" aria-label="Sonraki">›</button><button data-a="x" aria-label="Kapat">✕</button></div><div class="sc"><img alt=""></div>';
document.body.appendChild(lb);
var im=lb.querySelector('img'),cap=lb.querySelector('span'),list=[],i=0;
function capOf(el){var f=el.closest('figure');if(f){var c=f.querySelector('figcaption');if(c)return [].map.call(c.childNodes,function(n){return n.textContent.trim()}).filter(Boolean).join(' · ')}return el.alt||''}
function show(k){i=(k+list.length)%list.length;var el=list[i],lo=el.getAttribute('src');im.src=lo;if(/^img\//.test(lo)){var k=i,hd=new Image();hd.onload=function(){if(k===i)im.src=hd.src};hd.src=lo.replace(/^img\//,'img/hd/')}cap.textContent=capOf(el);unzoom()}
function unzoom(){lb.classList.remove('z');im.style.width='';im.style.marginTop=''}
function zoom(e){var b=im.getBoundingClientRect(),ar=(im.naturalWidth||1)/(im.naturalHeight||1),cw=Math.min(b.width,b.height*ar),ch=cw/ar,cl=b.left+(b.width-cw)/2,ct=b.top+(b.height-ch)/2;
var fx=Math.min(1,Math.max(0,(e.clientX-cl)/cw)),fy=Math.min(1,Math.max(0,(e.clientY-ct)/ch)),sc=lb.querySelector('.sc');
var w=cw*2.5,h=w/ar;lb.classList.add('z');im.style.width=w+'px';im.style.marginTop=Math.max(0,(sc.clientHeight-h)/2)+'px';sc.scrollLeft=fx*w-sc.clientWidth/2;sc.scrollTop=fy*h-sc.clientHeight/2}
function close(){unzoom();lb.classList.remove('on');document.body.style.overflow=''}
document.addEventListener('click',function(e){var t=e.target;
 if(t.tagName==='IMG'&&!lb.contains(t)&&t.closest('.gal,.pair,.row3,.vases,.cols')){list=[].slice.call(document.querySelectorAll('.gal img,.pair img,.row3 img,.vph,.cph'));show(list.indexOf(t));lb.classList.add('on');document.body.style.overflow='hidden';return}
 if(!lb.contains(t))return;var a=t.getAttribute&&t.getAttribute('data-a');
 if(a==='x')close();else if(a==='p')show(i-1);else if(a==='n')show(i+1);else if(t===im){if(lb.classList.contains('z'))unzoom();else zoom(e)}else if(t.classList.contains('sc'))close();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
