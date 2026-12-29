function enhance(){
  document.querySelectorAll('.katex-src').forEach(function(e){ if(e.dataset.done) return; e.dataset.done=1; var t=e.textContent,d=t.startsWith('\\['); try{ katex.render(t.slice(2,-2),e,{displayMode:d,throwOnError:false}); }catch(x){} });
  document.querySelectorAll('.md-typeset pre[style]').forEach(function(p){ if(p.querySelector('.copy')) return; var b=document.createElement('button'); b.className='copy'; b.type='button'; b.textContent='Copy'; b.onclick=function(){ navigator.clipboard.writeText(p.querySelector('code').innerText).then(function(){ b.textContent='Copied'; setTimeout(function(){b.textContent='Copy'},1200); }); }; p.appendChild(b); });
}
if(window.document$) document$.subscribe(enhance); else document.addEventListener('DOMContentLoaded',enhance);
