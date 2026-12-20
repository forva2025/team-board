import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
test('stale move rejected and lane positions compact',()=>{
 const {act,state}=lab(app);const move={id:'1',lane:'Done',version:1,position:2}
 act('work','move',move);assert.throws(()=>act('work','move',move))
 assert.deepEqual(state.work.cards.filter(r=>r.lane==='Done').map(r=>r.position),Array.from({length:11},(_,i)=>i+1))
})
test('feed replay after disconnected writes',()=>{
 const {run,drain,state}=lab(app)
 for(let i=0;i<5;i++)run('discussion','comment',{id:'1',text:'@Sam'})
 drain();assert.equal(state.feed.events[4].sequence,5);assert.deepEqual(state.feed.events[0].mentions,['@Sam'])
})

test('versioned edits and bounded feed recovery',()=>{
 const {act}=lab(app), draft={id:'3',title:'First',owner:'Lee',version:'1'}
 act('work','revise',draft)
 assert.throws(()=>act('work','revise',draft))
 assert.match(act('feed','replay',{after:'0',limit:'1'}),/card #3/)
 assert.equal(act('feed','replay',{after:'1',limit:'1'}),'Up to date')
})
