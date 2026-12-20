import {check,find,qty} from '../core/db.js'
export default {seed:{events:[],cursors:[]},actions:{
 replay(s,a){
  check(/^\d+$/.test(a.after)&&qty(a.limit)<=100)
  const rows=s.events.filter(x=>x.sequence>+a.after).slice(0,+a.limit)
  return rows.map(x=>x.sequence+' '+x.type+' #'+x.id).join(' · ')||'Up to date'
 },
 append(s,a){s.events.push({sequence:s.events.length+1,...a})},
 read(s,a){const sequence=qty(a.sequence);check(sequence<=s.events.length);const r=s.cursors.find(x=>x.user===a.user);if(r)r.sequence=Math.max(sequence,r.sequence);else s.cursors.push({user:a.user,sequence})}
}}
