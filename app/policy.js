import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "work.create": "operator",
 "work.move": "operator",
 "discussion.comment": "operator",
 "feed.read": "operator",
 "work.revise": "operator",
 "feed.replay": "operator"
}
const cols={
 "work": [
  "cards"
 ],
 "discussion": [
  "issues",
  "comments"
 ],
 "feed": [
  "events",
  "cursors"
 ]
}
import {requireValue} from '../core/access.js'
const owners={move:['cards','createdBy'],revise:['cards','createdBy']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
 if(["create"].includes(cmd.op))cmd.args.createdBy=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=record?.sharedSeed===true||!!owner&&record?.owner===user.name
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='feed')own('cursors','user')
 return data
}

const sharedOperations=new Set([
 "work.create",
 "discussion.comment",
 "feed.read",
 "feed.replay"
])
