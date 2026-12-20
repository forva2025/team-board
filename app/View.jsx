import React,{useState} from 'react'
function Dashboard({s,submit}){
return <><h2>Sprint board</h2><div className="grid">{['Backlog','Doing','Done'].map(l=><details key={l} open><summary>{l}</summary>{s.work.cards.filter(r=>r.lane===l).map(r=><article key={r.id}><small>#{r.id} · v{r.version}</small><h3>{r.title}</h3><select aria-label={'Move '+r.title} value={l} onChange={e=>submit({to:'work',op:'move',args:{id:r.id,lane:e.target.value,version:String(r.version),position:'1'}})}>{['Backlog','Doing','Done'].map(n=><option key={n}>{n}</option>)}</select></article>)}</details>)}</div></>
}

export default function View({s,submit}){return <><article><h2>Needs attention</h2>{s.work.cards.filter(r=>r.priority==='High'&&r.lane!=='Done').map(r=><p key={r.id}>{r.owner} · {r.title} · v{r.version}</p>)}<details><summary>Recent activity</summary>{s.feed.events.slice(-10).reverse().map(r=><p key={r.sequence}>{r.sequence} · {r.type} #{r.id} · {r.title||r.text}</p>)}</details></article><Dashboard s={s} submit={submit}/></>}
