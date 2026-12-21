const years=document.querySelectorAll('.years button')
for(const btn of years)btn.onclick=()=>{
 for(const b of years)b.setAttribute('aria-pressed',b===btn)
 for(const event of document.querySelectorAll('.event'))event.hidden=!!btn.value&&event.dataset.year!==btn.value
}
const sheet=document.querySelector('.sheet')
if(sheet){
 const sections=[...sheet.querySelectorAll('section')]
 const aside=document.querySelector('aside')
 function update(){
 const height=document.documentElement.scrollHeight-innerHeight
 document.querySelector('progress').value=height>0?scrollY/height:1
 const current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).pop()||sections[0]
 for(const a of aside.querySelectorAll('a'))a.classList.toggle('active',a.hash==='#'+current.id)
 }
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update()
}
