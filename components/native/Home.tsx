'use client'
import Shell from './Shell'
import {useState} from 'react'
import {HeroTool,ToolFrame,Fields,Field,Section,Points,Faq,PrimaryAction,Container} from '../Layout'
import copy from '../../content/home.json'
import {split,initial} from '../../lib/split'
const labels=['Canvas width (px)','Canvas height (px)','Gap (px)','Direction','Source fit','Clip A width (px)','Clip A height (px)','Clip B width (px)','Clip B height (px)']
export default function Home(){
 const [v,set]=useState(initial),[done,finish]=useState(false)
 const r=split(v)
 const controls=Object.keys(initial).map((id,i)=>{
 const attrs={id,"data-tool-input":id,"data-input-id":id,"data-input":id,name:id,value:v[id],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{set({...v,[id]:e.target.value});finish(false)}}
 return <Field key={id} label={labels[i]} htmlFor={id}>{i===3||i===4?<select {...attrs}><option value="1">{i===3?'Side by side':'Fit (letterbox)'}</option><option value="2">{i===3?'Stacked':'Fill (crop)'}</option></select>:<input {...attrs} inputMode="numeric"/>}</Field>
 })
 return <Shell><HeroTool title={copy.h1} intro={copy.heroText}><div data-operation="tool-spec" data-state={r.error?'error':done?'success':'idle'} data-capability="split-layout-calc"><ToolFrame id="split-layout-calc" state={r.error?'error':done?'success':'idle'} input={<form onSubmit={e=>{e.preventDefault();finish(true)}}><Fields>{controls}</Fields><PrimaryAction data-jtbd-action="true" type="submit" disabled={Object.values(v).some(x=>!x)}>{done?'Layout calculated':copy.ctas[0].label}</PrimaryAction></form>} result={<div role="status" data-tool-output="true">{!r.panes?<p>{r.space?'Reduce the gap to leave at least two pixels.':`Enter the ${labels[Object.keys(initial).indexOf(r.error)].toLowerCase()} as a whole number from ${r.error==='gap'?0:1} to 9999999.`}</p>:<><strong>{done?'Panel coordinates':'Live preview'} · {r.W} × {r.H}</strong><svg viewBox={`0 0 ${r.W} ${r.H}`} width="100%" height="160" aria-label="Panel positions" role="img">{r.panes.map((p,i)=><rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill={i?'#178478':'#243c61'}/>)}</svg><p>{r.total} − {r.gap} gap = {r.left} px · origin at top left, x right, y down</p>{r.panes.map((p,i)=><p key={i}><strong>Clip {i?'B':'A'} · {p.w} × {p.h} px</strong> · x = {p.x}, y = {p.y}<br/>{p.sw} × {p.sh} at {p.scale}× → {p.scaled.join(' × ')} px ({r.fit?'fit':'fill'})</p>)}</>}</div>}/></div></HeroTool>
 {copy.sections.map(s=><Section key={s.id} title={s.title} id={s.id}><p>{s.body}</p>{s.steps&&<Points items={s.steps.map(t=>({title:t.title,text:t.body}))}/>}{s.table&&<div className="ss-scroll"><table><caption>{s.table.caption}</caption><thead><tr>{s.table.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{s.table.rows.map(row=><tr key={row.recordKey}>{row.cells.map((cell,i)=><td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}</Section>)}<Container><Faq items={copy.faq}/></Container></Shell>
}
