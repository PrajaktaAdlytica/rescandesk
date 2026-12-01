import React, { useState } from 'react';
import { ArrowsMerge, CheckCircle, Clock, DownloadSimple, ListBullets, Scan, WarningCircle } from '@phosphor-icons/react';
import { DeskIcon } from './Icons.jsx';
import { EvidencePlate, simulated, Tissue, track } from './visuals.jsx';
import {FundingNotice} from './CompanyNews.jsx';
import fixture from './sample-export.json';

const initial = [
  {outcome:null, priority:'Normal', merged:false, history:[]},
  {outcome:null, priority:'Normal', merged:false, history:[]}
];
const DateLabel = 'Batch DEMO-B241 · 18. 11. 2026';

export function QueuePreview(){
  return <div className="queue-preview">
    <aside><DeskIcon size={23}/><h3>Rescan<br/>Queue</h3><small>{simulated}</small><p><ListBullets size={16}/> Queue</p><p><Scan size={16}/> Review</p></aside>
    <div className="queue-body">
      <div className="queue-head"><b>Technical review</b><span>{DateLabel}</span></div>
      <div className="queue-preview-row">
        <div><strong>Scanner A · Focus</strong><span>Two overlapping alerts</span></div>
        <Tissue overlay/>
        <div><span className="status good"><CheckCircle size={15}/> Rescan requested</span><span>High priority · Riley Sen</span></div>
      </div>
      <div className="queue-preview-row">
        <div><strong>Scanner B · Coverage</strong><span>Expected overview missing</span></div>
        <Tissue sample="b"/>
        <div><span className="status pending"><Clock size={15}/> Awaiting overview</span><span>Open · Scanner B intake</span></div>
      </div>
    </div>
  </div>;
}

function loadDecisions(){
  try {
    const stored = JSON.parse(sessionStorage.getItem('rescandesk-review') || 'null');
    if(Array.isArray(stored)&&stored.length===2) return stored;
  } catch { /* The walkthrough can operate in memory. */ }
  return initial;
}

function fileFor(index,state){
  const base=fixture.records[index];
  const reviewing=state.outcome;
  const lastDisposition=state.history.findLast(event=>event.action!=='Duplicate alerts merged');
  const record={
    ...base,
    reviewed_decision:{
      status:reviewing&&reviewing!=='Left open'?'Recorded':'Open',
      outcome:reviewing==='Left open'?null:reviewing,
      priority:reviewing==='Rescan requested'?state.priority:null,
      reason:index===1?'Awaiting overview image for a technical decision.':state.merged?'The reviewer linked both alerts for the same focus region.':'The reviewer has not merged the original alerts.',
      recorded_at:lastDisposition?.at??null,
      handoff_owner:reviewing==='Rescan requested'?'Scanner A operator':index===1?'Scanner B intake':null,
      rescan_status:reviewing==='Rescan requested'?'Awaiting lab follow-through':null
    },
    decision_history:state.history,
    export_status:'Exported as fictional example'
  };
  const {records, ...context}=fixture;
  return {...context,exported_at:new Date().toISOString(),records:[record]};
}

export function Workbench(){
  const [selected,setSelected]=useState(0);
  const [mode,setMode]=useState('Original');
  const [decisions,setDecisions]=useState(loadDecisions);
  const [notice,setNotice]=useState('');
  const [filter,setFilter]=useState('All cases');
  const record=fixture.records[selected];
  const state=decisions[selected];
  const isFocus=selected===0;
  const filtered=fixture.records.map((item,index)=>({item,index})).filter(({index})=>filter==='All cases'||!decisions[index].outcome||decisions[index].outcome==='Left open');
  function update(patch,action){
    const history=action?[...state.history,{action,at:new Date().toISOString(),actor:'Riley Sen',...(action==='Duplicate alerts merged'?{retained_source_ids:record.sources.map(s=>s.source_id)}:{})}]:state.history;
    const next=decisions.map((d,i)=>i===selected?{...d,...patch,history}:d);
    setDecisions(next);
    if(patch.outcome&&patch.outcome!=='Left open')setFilter('All cases');
    try {sessionStorage.setItem('rescandesk-review',JSON.stringify(next));} catch {}
    if(action){setNotice(action);track('reviewer_interaction',{action,surface:'workbench'});}
  }
  function choose(index){setSelected(index);setMode('Original');setNotice('');}
  function download(){
    const url=URL.createObjectURL(new Blob([JSON.stringify(fileFor(selected,state),null,2)+'\n'],{type:'application/json'}));
    const link=document.createElement('a');link.href=url;link.download=record.record_id.toLowerCase()+'-simulated.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    setNotice('Fictional record exported');track('reviewer_interaction',{action:'export',surface:'workbench'});
  }
  function reset(){
    setDecisions(initial);try{sessionStorage.removeItem('rescandesk-review');}catch{}
    choose(0);setFilter('All cases');setNotice('Fictional batch reset');
  }
  return <div className="workbench">
    <div className="workbench-head"><div><FundingNotice/><span className="eyebrow">{simulated}</span><h1>Rescan Queue</h1><p>{DateLabel}</p></div><div className="row-actions"><button className="button outline" type="button" onClick={reset}>Reset demo</button><button className="button primary" type="button" onClick={download}><DownloadSimple size={17}/> Export case</button></div></div>
    <div className="workbench-grid">
      <aside className="case-list">
        <label htmlFor="case-filter">Review cases</label>
        <select id="case-filter" value={filter} onChange={e=>{const next=e.target.value;setFilter(next);if(next==='Open cases'&&state.outcome&&state.outcome!=='Left open')choose(1);}}><option>All cases</option><option>Open cases</option></select>
        {filtered.map(({item,index})=><button key={item.record_id} className={'case-item '+(index===selected?'selected':'')} aria-pressed={index===selected} onClick={()=>choose(index)}><b>{item.slide_id}</b><span>{item.scanner} · {index?'Coverage':'Focus'}</span><small>{decisions[index].outcome|| (index?'Awaiting overview':'Awaiting review')}</small></button>)}
      </aside>
      <section className="case-evidence" aria-label="Case evidence">
        <div className="visual-label"><Scan size={18}/> {record.scanner} · {record.slide_id} · Original v1</div>
        <div className="segmented">{['Original',isFocus?'Focus overlay':'Coverage overlay','Compare'].map(label=><button key={label} aria-pressed={mode===label} onClick={()=>{setMode(label);track('reviewer_interaction',{action:'evidence_toggle',surface:'workbench'});}}>{label}</button>)}</div>
        <div className={'workbench-evidence '+(mode==='Compare'?'side-by-side':'')}>
          <Tissue sample={isFocus?'a':'b'} overlay={mode.includes('overlay')} priority/>
          {mode==='Compare'&&<Tissue sample={isFocus?'a':'b'} overlay priority/>}
        </div>
        <h3>Source records</h3>
        <ul className="source-list">{record.sources.map(s=><li key={s.source_id}><b>{s.source_id}</b><span>{s.origin}</span><small>{s.source_at?new Date(s.source_at).toLocaleString('cs-CZ', {timeZone:'Europe/Prague',dateStyle:'short',timeStyle:'short'})+' (Praha)':'Missing'}</small></li>)}</ul>
      </section>
      <section className="case-decision" aria-label="Reviewer decision">
        <div className="visual-label"><ListBullets size={17}/> Reviewer decision</div>
        <p><b>Riley Sen</b><br/>Histology technician</p>
        <div className={'decision-box '+(isFocus?'':'pending')}>{isFocus?<ArrowsMerge size={20}/>:<WarningCircle size={20}/>}<div><b>{state.outcome || (isFocus?'Review focus region R2':'Open · Awaiting overview')}</b><span>{isFocus?(state.merged?'Both source alerts retained.':'Two sources share the same scan version and region.'):'The overview image needed to confirm coverage is unavailable.'}</span></div></div>
        {isFocus&&<><button className="button outline" disabled={state.merged} onClick={()=>update({merged:true},'Duplicate alerts merged')}>{state.merged?'Duplicate merged':'Merge duplicate'}</button>
          <label htmlFor="rescan-priority">Rescan priority</label><select id="rescan-priority" disabled={state.outcome==='Rescan requested'} value={state.priority} onChange={e=>update({priority:e.target.value})}><option>Normal</option><option>High</option></select>
          <button className="button primary" disabled={!state.merged||state.outcome==='Rescan requested'} onClick={()=>update({outcome:'Rescan requested'},'Rescan request recorded')}>Record rescan request</button>
          <button className="button outline" onClick={()=>update({outcome:'Accepted for technical quality'},'Technical acceptance recorded')}>Accept technical quality</button></>}
        <button className="button outline" disabled={state.outcome==='Left open'} onClick={()=>update({outcome:'Left open'},'Case left open')}>Leave open</button>
        {state.outcome==='Rescan requested'&&<p className="status good">Assigned to Scanner A operator</p>}
        <p className="live-note" role="status">{notice}</p>
        <h3>Decision history</h3>
        {state.history.length?<ol className="history">{state.history.map((event,i)=><li key={i}>{event.action}</li>)}</ol>:<p className="fineprint">Awaiting reviewer action.</p>}
      </section>
    </div>
    <p className="fineprint">Lab staff decide technical acceptance and rescans. The workflow makes no clinical assessment or diagnosis.</p>
  </div>;
}

export function DemoLanding(){
  return <><section className="subhero dark"><div className="container split"><div data-reveal="left"><FundingNotice/><span className="eyebrow">{simulated}</span><h1>Work through a fictional rescan decision.</h1><p>Two scanners, two slides and three alerts. Inspect the sources, reconcile a duplicate, and see what stays open.</p><div className="row-actions"><a className="button bone" href="/demo/rescan-queue" onClick={()=>track('demo_start',{surface:'demo'})}>Start the walkthrough</a><a className="text-link" href="/demo/buyer-account">Simulated buyer account</a></div></div><div data-reveal="right"><EvidencePlate/></div></div></section>
  <section className="section container"><div className="split"><div><h2>Inspect the recorded outcome.</h2><p>Both the merged focus case and the unresolved coverage case are documented in the example export.</p><a className="button outline" href="/assets/sample-export.json" download>Download sample export</a></div><QueuePreview/></div></section></>;
}
