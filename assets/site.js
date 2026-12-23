const state={sport:'Alle',day:'Alle',who:'Alle'};
function apply(){
  document.querySelectorAll('[data-filter]').forEach(b=>{const on=state[b.dataset.filter]===b.dataset.value;
    b.style.background=on?'#C8102E':'#FFFFFF';b.style.color=on?'#FFFFFF':'#1A1A1A';b.style.borderColor=on?'#C8102E':'#8A857C';b.setAttribute('aria-pressed',on)});
  document.querySelectorAll('[data-who]').forEach(a=>a.hidden=state.who!=='Alle'&&!a.dataset.who.split(' ').includes(state.who));
  const groups=document.querySelectorAll('[data-group]');let any=false;
  groups.forEach(g=>{let n=0;g.querySelectorAll('[data-sport]').forEach(r=>{r.hidden=state.sport!=='Alle'&&r.dataset.sport!==state.sport;if(!r.hidden)n++});
    g.hidden=!n||(state.day!=='Alle'&&g.dataset.group!==state.day);if(!g.hidden)any=true});
  const e=document.querySelector('[data-empty]');if(e)e.hidden=any;
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{state[b.dataset.filter]=b.dataset.value;apply()}));
apply();
const hinweis=()=>alert('Das ist nur ein Entwurf. Es wird nichts gesendet oder gespeichert.');
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();hinweis()}));
document.querySelectorAll('button:not([data-filter])').forEach(b=>b.addEventListener('click',hinweis));
