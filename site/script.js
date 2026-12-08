(function(){
var r=document.body.dataset.root||'',p=document.body.dataset.page||'';
var items=[['index','Home','index.html'],['about','About Me','about.html'],['skills','Skills','skills.html'],['projects','Projects','projects.html'],['experience','Experience','experience.html'],['creative','Creative Work','creative.html'],['docs','Documentation','documentation.html'],['contact','Contact','contact.html']];
var nav=items.map(function(i){return '<a href="'+r+i[2]+'"'+(i[0]===p?' aria-current="page"':'')+'>'+i[1]+'</a>'}).join('');
document.body.insertAdjacentHTML('afterbegin','<header><div class="bar"><a class="logo" href="'+r+'index.html" aria-label="Bigira Josue home">BJ</a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">'+nav+'</nav></div></header>');
document.body.insertAdjacentHTML('beforeend','<footer>&copy; '+new Date().getFullYear()+' Bigira Josue &middot; Kigali, Rwanda</footer>');
var b=document.getElementById('menu');b.onclick=function(){var o=document.getElementById('nav').classList.toggle('open');b.setAttribute('aria-expanded',o)};
var f=document.getElementById('cf');if(f)f.onsubmit=function(e){e.preventDefault();var ok=true,d={};['name','email','message'].forEach(function(k){var el=f[k],v=el.value.trim(),m='';if(!v)m='Enter your '+k+'.';else if(k==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))m='Enter a valid email address.';else if(k==='message'&&v.length<10)m='Write at least 10 characters.';document.getElementById('e-'+k).textContent=m;if(m)ok=false;d[k]=v});
if(ok){location.href='mailto:josuebigira@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.name)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+' ('+d.email+')');document.getElementById('sent').textContent='Opening your email app to send the message.'}};
var s=document.getElementById('sf');if(s){var L=document.getElementById('sessions'),K='bj-sessions';
function draw(){var a=JSON.parse(localStorage.getItem(K)||'[]');L.innerHTML=a.map(function(x){return '<article class="card k"><h3>'+esc(x.topic)+'</h3><p><b>'+esc(x.date)+'</b> &middot; Role: '+esc(x.role)+'</p><p><b>Activities:</b> '+esc(x.act)+'</p><p><b>Feedback:</b> '+esc(x.fb)+'</p><p><b>Lessons:</b> '+esc(x.less)+'</p><p><b>Practise next:</b> '+esc(x.next)+'</p></article>'}).join('')}
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
s.onsubmit=function(e){e.preventDefault();var a=JSON.parse(localStorage.getItem(K)||'[]'),o={};['date','topic','role','act','fb','less','next'].forEach(function(k){o[k]=s[k].value.trim()});a.unshift(o);localStorage.setItem(K,JSON.stringify(a));s.reset();draw()};draw()}
})();
