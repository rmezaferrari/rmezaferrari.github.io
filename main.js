// Dibuja las secciones con los datos de content.js. Normalmente no necesitas tocar este archivo.
{
const esc=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById("tl").innerHTML=jobs.map(j=>`<div class="job${j.now?" now":""}"><div class="when">${esc(j.w)}</div><h3>${esc(j.t)}</h3><div class="org">${esc(j.o)}</div>${j.p.length?`<ul>${j.p.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div>`).join("");
document.getElementById("cards").innerHTML=cards.map(([h,p])=>`<div class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("");
document.getElementById("chips").innerHTML=tools.map(t=>`<span class="chip">${esc(t)}</span>`).join("");
}
