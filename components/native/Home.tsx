'use client'
import Shell from './Shell'
import {useState} from 'react'
import {HeroTool,ToolFrame,Fields,Field,Section,Points,Faq,PrimaryAction,Container,inline} from '../Layout'
import copy from '../../content/home.json'
import {split,initial} from '../../lib/split'
import styles from './Home.module.css'

const labels=['Canvas width (px)','Canvas height (px)','Gap (px)','Direction','Source fit','Clip A width (px)','Clip A height (px)','Clip B width (px)','Clip B height (px)']

function Clipboard({text}:{text:string}) {
 const [state,setState]=useState('idle')
 async function write(){
   setState('pending')
   try { await navigator.clipboard.writeText(text); setState('copied') }
   catch { setState('manual') }
 }
 return <div className={styles.clipboard}>
   <button type="button" onClick={write} disabled={state==='pending'}>{state==='pending'?'Copying…':'Copy coordinates'}</button>
   <span role="status">{state==='copied'?'Coordinates copied.':state==='manual'?'Clipboard access unavailable. Select the coordinates below and copy manually.':null}</span>
   {state==='manual'&&<textarea readOnly aria-label="Coordinates to copy" rows={6} value={text} onFocus={e=>e.currentTarget.select()} />}
 </div>
}

export default function Home(){
 const [v,set]=useState(initial),[submitted,setSubmitted]=useState(false)
 const r=split(v)
 const controls=Object.keys(initial).map((id,i)=>{
   const attrs={id,"data-tool-input":id,"data-input-id":id,"data-input":id,name:id,value:v[id],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{const value=e.currentTarget.value;set(prev=>({...prev,[id]:value}));setSubmitted(false)}}
   return <Field key={id} label={labels[i]} htmlFor={id}>{i===3||i===4?<select {...attrs}><option value="1">{i===3?'Side by side':'Fit (letterbox)'}</option><option value="2">{i===3?'Stacked':'Fill (crop)'}</option></select>:<input {...attrs} type="number" required min={id==='gap'?0:1} max={9999999} step={1} inputMode="numeric" aria-invalid={r.error===id} aria-describedby={r.error===id?"layout-error":undefined}/>}</Field>
 })
 const state=r.error?'error':submitted?'success':'result'
 const lines=r.panes?.map((p,i)=>({
   panel:`Clip ${i?'B':'A'} · ${p.w} × ${p.h} px`,
   origin:`x = ${p.x}, y = ${p.y}`,
   source:`${p.sw} × ${p.sh} at ${p.scale}× → ${p.scaled.join(' × ')} px (${r.fit?'fit':'fill'}, centered)`
 }))
 const text=lines?[`${r.W} × ${r.H} px · ${r.vertical?'Stacked':'Side by side'} · ${r.gap} px gap · top-left origin`,...lines.map(l=>`${l.panel} · ${l.origin}\n${l.source}`)].join('\n'):''
 return <Shell><HeroTool title={copy.h1} intro={copy.heroText}>
 <div data-operation="tool-spec" data-state={state} data-capability="split-layout-calc">
 <ToolFrame id="split-layout-calc" state={state} input={
   <form noValidate className={styles.form} onSubmit={e=>{e.preventDefault();if(!r.error)setSubmitted(true)}}>
     <Fields className={styles.rows} columns={3}>{controls.slice(0,3)}</Fields>
     <Fields className={styles.rows} columns={2}>{controls.slice(3)}</Fields>
     <PrimaryAction data-tool-action="calculate" data-jtbd-action="true" type={r.error?'button':'submit'} onClick={r.error?()=>document.getElementById(r.error)?.focus():undefined}>
       {r.error?`Edit ${labels[Object.keys(initial).indexOf(r.error)].toLowerCase()}`:submitted?'Layout calculated':copy.ctas[0].label}</PrimaryAction>
   </form>
 } result={<>
 <div className={styles.result} role="status" data-tool-output={r.panes?"true":undefined}>
 {!r.panes?<p id="layout-error">{r.space?'Reduce the gap to leave at least two pixels.':`Enter the ${labels[Object.keys(initial).indexOf(r.error)].toLowerCase()} as a whole number from ${r.error==='gap'?0:1} to 9999999.`}</p>:<>
   <strong>{submitted?'Panel coordinates':'Live preview'} · {r.W} × {r.H}</strong>
   <svg viewBox={`0 0 ${r.W} ${r.H}`} width="100%" height="160" aria-label="Panel positions and centered sources" role="img">
     {r.panes.map((p,i)=><svg key={i} x={p.x} y={p.y} width={p.w} height={p.h} overflow="hidden">
       <rect width={p.w} height={p.h} fill="#111827"/>
       <g transform={`translate(${(p.w-p.dw)/2} ${(p.h-p.dh)/2})`}>
         <rect width={p.dw} height={p.dh} fill={i?'#178478':'#243c61'}/>
         <path d={`M0 0L${p.dw} ${p.dh}M0 ${p.dh}L${p.dw} 0`} stroke="white" strokeOpacity=".45" vectorEffect="non-scaling-stroke"/>
       </g>
     </svg>)}
   </svg>
   <p>{r.total} − {r.gap} gap = {r.left} px · origin at top left, x right, y down</p>
   {lines?.map(l=><p key={l.panel}><strong>{l.panel}</strong> · {l.origin}<br/>{l.source}</p>)}
 </>}
 </div>
 {text&&<Clipboard key={text} text={text}/>}
 </>}/></div></HeroTool>
 {copy.sections.map(s=><Section key={s.id} title={s.title} id={s.id}><p>{inline(s.body)}</p>{s.steps&&<Points items={s.steps.map(t=>({title:t.title,text:t.body}))}/>}{s.table&&<div className="ss-scroll"><table className={styles.examples}><caption>{s.table.caption}</caption><thead><tr>{s.table.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{s.table.rows.map(row=><tr key={row.recordKey}>{row.cells.map((cell,i)=><td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}</Section>)}
 <Container><Faq items={copy.faq}/><p>Updated December 26, 2026</p></Container></Shell>
}
