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
})
modal.onclick=e=>{if(e.target===modal) modal.close()}
function filter(input,selector,empty){
 if(!input)return
 input.oninput=()=>{
 const items=all(selector)
 for(const el of items)el.hidden=!el.textContent.toLowerCase().includes(input.value.trim().toLowerCase())
 $(empty).hidden=items.some(el=>!el.hidden)
 }
}
filter($('#finder input'),'#finder a','#finder p')
filter($('#filter'),'.module','#none')
all('.tabs button').forEach((btn,i)=>btn.onclick=()=>{
 all('.tabs button').forEach(b=>b.classList.toggle('active',b===btn))
 all('.post').forEach((p,j)=>p.hidden=i!==0&&i!==j+1)
})
