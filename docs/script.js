(function(){
"use strict";
var root=document.body.dataset.root||"",page=document.body.dataset.page||"";
var items=[["index","Home","index.html"],["about","About Me","about.html"],["docs","Documentation","documentation.html"],["speaking","Public Speaking","public-speaking.html"],["contact","Contact","contact.html"]];
var nav=items.map(function(i){var active=i[0]===page;return '<a href="'+root+i[2]+'"'+(active?' aria-current="page"':'')+'>'+i[1]+'</a>';}).join("");
document.body.insertAdjacentHTML("afterbegin",'<header><div class="bar"><a class="logo" href="'+root+'index.html" aria-label="Bigira Josue home">BJ</a><button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main navigation">'+nav+'</nav></div></header>');
document.body.insertAdjacentHTML("beforeend",'<footer><p>© <span id="year">'+new Date().getFullYear()+'</span> Bigira Josue · Kigali, Rwanda</p><p>Computer &amp; Software Engineering · Creative practice</p></footer>');
var button=document.getElementById("menu"),navigation=document.getElementById("nav");
button.addEventListener("click",function(){var open=navigation.classList.toggle("open");button.setAttribute("aria-expanded",String(open));button.textContent=open?"Close":"Menu";});
var form=document.getElementById("cf");
if(form)form.addEventListener("submit",function(e){e.preventDefault();var valid=true,data={};["name","email","message"].forEach(function(k){var el=form.elements[k],value=el.value.trim(),error="";if(!value)error="Please enter your "+k+".";else if(k==="email"&&!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(value))error="Please enter a valid email address.";else if(k==="message"&&value.length<10)error="Please write at least 10 characters.";document.getElementById("e-"+k).textContent=error;if(error)valid=false;data[k]=value;});if(valid){document.getElementById("sent").textContent="Opening your email app to send your message.";location.href="mailto:josuebigira@gmail.com?subject="+encodeURIComponent("Portfolio message from "+data.name)+"&body="+encodeURIComponent(data.message+"\\n\\n"+data.name+" ("+data.email+")");}});
var sessionForm=document.getElementById("sf");
if(sessionForm){var list=document.getElementById("sessions"),key="bj-sessions";
function escapeHTML(value){var node=document.createElement("div");node.textContent=value;return node.innerHTML;}
function render(){var entries=JSON.parse(localStorage.getItem(key)||"[]");list.innerHTML=entries.map(function(x){return '<article class="card"><h3>'+escapeHTML(x.topic)+'</h3><p><b>'+escapeHTML(x.date)+'</b> · Role: '+escapeHTML(x.role)+'</p><p><b>Activities:</b> '+escapeHTML(x.act)+'</p><p><b>Feedback:</b> '+escapeHTML(x.fb)+'</p><p><b>Lessons:</b> '+escapeHTML(x.less)+'</p><p><b>Practise next:</b> '+escapeHTML(x.next)+'</p></article>';}).join("");}
sessionForm.addEventListener("submit",function(e){e.preventDefault();var entries=JSON.parse(localStorage.getItem(key)||"[]"),entry={};["date","topic","role","act","fb","less","next"].forEach(function(k){entry[k]=sessionForm.elements[k].value.trim();});entries.unshift(entry);localStorage.setItem(key,JSON.stringify(entries));sessionForm.reset();render();});render();}
})();