
(function(){var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;
document.addEventListener('click',function(e){if(e.target.id==='themeToggle'){var d=document.documentElement;var n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;localStorage.setItem('theme',n);}});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
var f=document.getElementById('contactForm');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;b.textContent='Sending…';
fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))})
.then(function(r){return r.json();}).then(function(j){var m=document.getElementById('formMsg');if(j.ok){f.reset();m.textContent='Thank you — your message is on its way. I reply personally, usually within one business day.';}else{m.textContent=j.error||'Something went wrong. Please email christian@skillzversity.com instead.';}b.disabled=false;b.textContent='Send message';})
.catch(function(){document.getElementById('formMsg').textContent='Something went wrong. Please email christian@skillzversity.com instead.';b.disabled=false;b.textContent='Send message';});});}
})();
