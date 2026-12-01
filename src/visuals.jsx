import React, { useState } from 'react';
import { Aperture, ArrowsMerge, ChartBar, CheckCircle, CircleDashed, FileText, Graph, Scan, Stack, WarningCircle } from '@phosphor-icons/react';
import { DeskIcon } from './Icons.jsx';
import { modules, score } from './content.js';

export const simulated = 'DEMO · SIMULATED DATA';
export const images = {
  hero:'/assets/hero.webp',
  a:'/assets/tissue-a.webp',
  b:'/assets/tissue-b.webp',
  hospital:'/assets/hospital-lab.webp',
  network:'/assets/scanner-network.webp'
};

export const moduleIcons = [Stack, Scan, ArrowsMerge, ChartBar];

export function Tissue({sample='a', overlay=false, className='', caption, priority=false}) {
  return <figure className={'tissue '+className}>
    <div className="tissue-image">
      <img src={images[sample]} alt={sample==='a'?'Synthetic tissue crop from Scanner A':'Synthetic scan from Scanner B with incomplete coverage evidence'} loading={priority?'eager':'lazy'} />
      {overlay && <div className={'focus-region '+(sample==='b'?'coverage-region':'')} aria-hidden="true"><span>{sample==='a'?'R2':'R4'}</span></div>}
    </div>
    {caption&&<figcaption>{caption}</figcaption>}
  </figure>;
}

export function Intake({mini=false}) {
  return <div className={'intake '+(mini?'mini':'')} aria-label="Simulated scan intake records">
    <div className="visual-label"><Stack size={15}/> Batch DEMO-B241</div>
    <div className="intake-row"><span>Scan</span><span>Source</span><span>Status</span></div>
    <div className="intake-row"><strong>DEMO-S042</strong><span>Scanner A</span><span className="status good">Ready</span></div>
    <div className="intake-row"><strong>DEMO-S053</strong><span>Scanner B</span><span className="status pending">Gap</span></div>
  </div>;
}

export function DecisionVisual() {
  return <div className="decision-visual">
    <div className="visual-label"><ArrowsMerge size={16}/> Recorded disposition</div>
    <div className="decision-flow"><span>2 source alerts</span><ArrowsMerge size={21}/><b>1 request</b></div>
    <div className="decision-note"><CheckCircle size={17}/> Rescan requested</div>
  </div>;
}
export function TrendChart({mini=false}) {
  const values=[['Batch 236',4,2],['Batch 237',3,3],['Batch 238',5,2],['Batch 239',4,4],['Batch 240',6,3],['Batch 241',5,2]];
  return <figure className={'trend '+(mini?'mini':'')}>
    <div className="visual-label"><ChartBar size={16}/> Reviewed flags</div>
    <div className="chart-grid" role="img" aria-label="Simulated grouped chart of reviewed flags by scanner in six batches">
      {values.map(([label,a,b])=><div className="chart-col" key={label} title={label+': Scanner A '+a+', Scanner B '+b}><i style={{'--bar':a/6}}/><i style={{'--bar':b/6}}/>{!mini&&<span>{label.split(' ')[1]}</span>}</div>)}
    </div>
    <figcaption><span>Scanner A</span><span>Scanner B</span><span>Simulated</span></figcaption>
  </figure>;
}

export function ModuleVisual({index, mini=false}) {
  if(index===0) return <Intake mini={mini}/>;
  if(index===1) return <Tissue overlay caption="Scanner A · Focus region R2"/>;
  if(index===2) return <DecisionVisual/>;
  return <TrendChart mini={mini}/>;
}

export function ModuleCards({scrollLinked=false}) {
  const rail=React.useRef(null);
  function move(direction){
    const gallery=rail.current;
    const [first,second]=gallery.children;
    const step=second.offsetLeft-first.offsetLeft || first.offsetWidth;
    const event=new CustomEvent('rd:gallery-step',{detail:direction*step,cancelable:true});
    if(gallery.dispatchEvent(event)){
      gallery.scrollBy({left:direction*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  }
  return <div className="suite-wrap">
    <div className="rail-tools"><div className="eyebrow">Proposed products</div><div><button className="small-button" onClick={()=>move(-1)}>Previous</button> <button className="small-button" onClick={()=>move(1)}>Next</button></div></div>
    <div className="module-rail" ref={rail} data-lenis-prevent-horizontal tabIndex="0" role="region" aria-label="Product gallery" onKeyDown={event=>{if(scrollLinked&&event.target===rail.current&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();move(event.key==='ArrowLeft'?-1:1);}}}>
      {modules.map((m,i)=>{return <a className="module-card" key={m.slug} href={'/products/'+m.slug} data-reveal={scrollLinked?undefined:i%2?'up':'left'} onClick={()=>track('offer_view',{module:m.slug,surface:'gallery'})}>
        <div className={'module-visual mv-'+i}><ModuleVisual index={i} mini/></div>
        <div className="module-inner"><span className="card-icon"><DeskIcon name={['intake','map','queue','trends'][i]} size={23}/></span><h3>{m.name}</h3><p>{m.desc}</p><span className="underlink">{i===2?'First paid evaluation':'Explore module'}</span></div>
      </a>})}
    </div>
  </div>;
}

export function RoutingMap() {
  return <div className="routing-map" aria-label="Scanner A's two focus alerts go to one reviewer decision. Scanner B remains open awaiting an overview.">
    <div className="map-input"><div><Aperture size={19}/><b>Scanner A</b><small>Two focus alerts</small></div><div><CircleDashed size={19}/><b>Scanner B</b><small>Coverage flag</small></div></div>
    <div className="map-route"><i/><i/></div>
    <div className="map-review"><Scan size={23}/><b>Technical review</b><small>Match alert to source</small></div>
    <div className="map-route map-out"><i/><i/></div>
    <div className="map-input"><div><CheckCircle size={19}/><b>One rescan request</b><small>Scanner A</small></div><div><WarningCircle size={19}/><b>Awaiting overview</b><small>Scanner B · Open</small></div></div>
  </div>;
}

export function EvidencePlate(){
  const [mode,setMode]=useState('both');
  return <div className="atlas-plate">
    <div className="plate-meta"><b>Scanner A · DEMO-S042</b><span>18. 11. 2026</span></div>
    <div className="segmented" aria-label="Evidence comparison">{[['both','Compare'],['original','Original'],['overlay','Focus overlay']].map(([v, label])=><button type="button" key={v} aria-pressed={mode===v} onClick={()=>{setMode(v);track('reviewer_interaction',{action:'evidence_toggle',surface:'home'});}}>{label}</button>)}</div>
    <div className={'plate-images '+(mode==='both'?'':'plate-single')}>
      {mode!=='overlay'&&<Tissue caption="SRC-A042-01 · Original v1"/>}
      {mode!=='original'&&<Tissue overlay caption="SRC-A042-02 · Focus overlay"/>}
    </div>
    <p className="fineprint">{simulated} · Both sources reference region R2.</p>
  </div>;
}

export function Scorecard({full=false}){
  return <div className="table-frame">
    <div className="visual-label"><FileText size={16}/> Evaluation scorecard</div>
    <table><thead><tr><th scope="col">Measure</th>{full&&<th scope="col">Definition</th>}<th scope="col">Baseline</th><th scope="col">Pilot</th></tr></thead>
    <tbody>{score.map(([label,definition])=><tr key={label}><th scope="row">{label}</th>{full&&<td>{definition}</td>}<td>To agree</td><td>Pending</td></tr>)}</tbody></table>
  </div>;
}

export function track(name,fields={}){
  if (!['offer_view','demo_start','reviewer_interaction','pilot_cta_click','pilot_request_received'].includes(name)) return;
  const entry={name, ...Object.fromEntries(Object.entries(fields).filter(([key])=>['module','surface','action'].includes(key)))};
  window.dispatchEvent(new CustomEvent('rescandesk:event',{detail:entry}));
}
