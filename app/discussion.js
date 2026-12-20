import {check,find,qty} from '../core/db.js'
export default {seed:{issues:Array.from({length:30},(_,i)=>({id:String(i+1)})),comments:[]},view:s=>({comments:s.comments}),actions:{
 index(s,a){if(!s.issues.some(x=>x.id===a.id))s.issues.push(a)},
 comment(s,a,e){find(s.issues,a.id);const row={...a,mentions:a.text.match(/@\w+/g)||[]};s.comments.push(row);e('feed','append',{type:'comment',...row})}
}}
