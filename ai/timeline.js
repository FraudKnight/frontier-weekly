{
 const root=document.querySelector('#milestones')
 const box=root.querySelector('.timeline')
 const events=Array.from(box.children)
 const topic=root.querySelector('#topic'), year=root.querySelector('#year')
 const order=root.querySelector('#order')
 let oldest=false
 function filter(){
  let count=0
  for(const node of events){
   node.hidden=!!((topic.value && topic.value!==node.dataset.topic)||(year.value && year.value!==node.dataset.year))
   if(!node.hidden)count++
  }
  root.querySelector('output').textContent=count?count+' 个节点':'暂无匹配，请更换年份或主题'
 }
 topic.onchange=year.onchange=filter
 order.onclick=()=>{
  oldest=!oldest
  box.append(...(oldest?[...events].reverse():events))
  order.textContent=oldest?'最新优先 ↓':'最早优先 ↑'
 }
 for(const a of root.querySelectorAll('.guide a')) a.onclick=()=>{
  topic.value=year.value=''
  filter()
 }
 filter()
}
