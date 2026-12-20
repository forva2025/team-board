import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.discussion.comments
 const allowed=forms.some(f=>f[0]==="feed"&&f[1]==="read")
 return <article className="focus">
  <h2>Recent discussion</h2>
  {!records.length&&<p>Post a comment to an issue below.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{"Issue "+r.id+" · "+r.author}</strong><div>{r.text}</div></div>
   {allowed&&(s.feed.events.length>0)&&<button onClick={()=>submit({to:'feed',op:'read',args:{user:"Sam",sequence:String(s.feed.events.length)}})}>Mark all read</button>}
  </div>)}
 </article>
}
