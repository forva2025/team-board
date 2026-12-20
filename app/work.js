import {check,find,qty} from '../core/db.js'
export default {seed:{cards:Array.from({length:30},(_,i)=>({id:String(i+1),sharedSeed:true,title:'Task '+(i+1),lane:['Backlog','Doing','Done'][i%3],position:1+Math.floor(i/3),version:1}))},actions:{
 revise(s,a,e){
  const r=find(s.cards,a.id)
  check(+a.version===r.version,'Refresh the card before applying your draft')
  check(a.title.length<=160&&a.owner.length<=80)
  Object.assign(r,{title:a.title,owner:a.owner,priority:a.priority,version:r.version+1})
  publish(r,e)
 },
 create(s,a,e){const card={id:String(s.cards.length+1),createdBy:a.createdBy,title:a.title,lane:'Backlog',position:s.cards.filter(r=>r.lane==='Backlog').length+1,version:1};s.cards.push(card);publish(card,e)},
 move(s,a,e){
  const r=find(s.cards,a.id);check(r.version===+a.version,'Conflict. Current lane is '+r.lane+' v'+r.version)
  const old=r.lane;r.lane=a.lane;r.version++
  for(const lane of new Set([old,a.lane])){
   const rows=s.cards.filter(x=>x!==r&&x.lane===lane).sort((x,y)=>x.position-y.position)
   if(lane===a.lane)rows.splice(qty(a.position)-1,0,r)
   rows.forEach((x,i)=>x.position=i+1)
  }
  s.cards.sort((x,y)=>x.lane.localeCompare(y.lane)||x.position-y.position)
  publish(r,e)
 }
}}
function publish(r,e){e('feed','append',{type:'card',...r});e('discussion','index',{id:r.id})}
