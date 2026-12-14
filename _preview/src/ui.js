const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
$('#theme').onclick=()=>{
 const root=document.documentElement
 const theme=root.dataset.theme==='dark'?'light':'dark'
 root.dataset.theme=theme
 try{localStorage.setItem('starlight-theme',theme)}catch{}
}
const modal=$('#finder')
$('#search').onclick=()=>{modal.showModal();modal.querySelector('input').focus()}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').click()}
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!modal.open&&document.activeElement?.tagName!=='INPUT'&&document.activeElement?.tagName!=='TEXTAREA'){
  const f=$('#filter')
  if(f){e.preventDefault();f.focus()}
 }
})
modal.onclick=e=>{if(e.target===modal) modal.close()}
function filterFinder(){
 const input=$('#finder input')
 if(!input)return
 input.oninput=()=>{
  const q=input.value.trim().toLowerCase()
  const items=all('#finder a')
  for(const el of items)el.hidden=!el.textContent.toLowerCase().includes(q)
  $('#finder p').hidden=items.some(el=>!el.hidden)
 }
}
filterFinder()

const stdInput=$('#filter')
const stdTabs=all('.std-filters button')
let activeTier='all'
function applyStdFilter(){
 if(!stdInput&&!stdTabs.length)return
 const q=(stdInput?.value||'').trim().toLowerCase()
 const items=all('.std-mod')
 for(const el of items){
  const tierMatch=activeTier==='all'||el.dataset.tier===activeTier
  const textMatch=!q||el.textContent.toLowerCase().includes(q)||(el.dataset.symbols||'').toLowerCase().includes(q)
  el.hidden=!(tierMatch&&textMatch)
 }
 for(const group of all('.std-group')){
  const rows=Array.from(group.querySelectorAll('.std-mod'))
  const visible=rows.filter(el=>!el.hidden).length
  group.hidden=visible===0
  const gCount=group.querySelector('.std-group-count')
  if(gCount)gCount.textContent=String(visible)
 }
 const countEl=$('#std-count')
 if(countEl){
  const visibleCount=items.filter(el=>!el.hidden).length
  countEl.textContent=String(visibleCount)
 }
 const none=$('#none')
 if(none)none.hidden=items.some(el=>!el.hidden)
}
if(stdInput)stdInput.oninput=applyStdFilter
stdTabs.forEach(btn=>btn.onclick=()=>{
 stdTabs.forEach(b=>b.classList.toggle('active',b===btn))
 activeTier=btn.dataset.tier||'all'
 applyStdFilter()
})

all('.tabs button').forEach((btn,i)=>btn.onclick=()=>{
 all('.tabs button').forEach(b=>b.classList.toggle('active',b===btn))
 all('.post-row').forEach((p,j)=>p.hidden=i!==0&&i!==j+1)
})
