import React, {useState} from 'react';
import {DeskIcon} from './Icons.jsx';
import {EvidencePlate, Intake, TrendChart, simulated} from './visuals.jsx';
import {QueuePreview} from './Workbench.jsx';

const batchSteps=[
  ['Register','Retain the scanner and acquisition timestamp.'],
  ['Verify','Reference the original scan and its version.'],
  ['Route','Send incomplete metadata to the intake owner.']
];

export function ProductFeature({index}) {
  const [detail,setDetail]=useState(0);
  if(index===0) return <div className="product-feature intake-feature">
    <div className="product-plate"><Intake/></div>
    <div className="step-rail" aria-label="Intake workflow">{batchSteps.map(([label,help],i)=><button key={label} aria-pressed={i===detail} onClick={()=>setDetail(i)}><DeskIcon name={['intake','map','queue'][i]}/><b>{label}</b></button>)}</div>
    <p className="feature-detail">{batchSteps[detail][1]}</p>
  </div>;
  if(index===1) return <div className="product-feature atlas-feature"><EvidencePlate/><div className="feature-strip"><div><DeskIcon name="map"/><b>Region R2</b><span>Same area in both views</span></div><div><DeskIcon name="resources"/><b>Original v1</b><span>Source version retained</span></div></div></div>;
  if(index===2) return <div className="product-feature queue-feature"><QueuePreview/><div className="feature-strip"><div><DeskIcon name="queue"/><b>One review owner</b><span>Source alerts remain linked</span></div><div><DeskIcon name="pilot"/><b>Decision and priority</b><span>Handoff stays traceable</span></div></div></div>;
  return <div className="product-feature trends-feature"><div className="product-plate"><TrendChart/></div><div className="trend-comparison" aria-label="Simulated flag counts for Batch 241"><div><span>Scanner A</span><b>5</b><small>Reviewed flags</small></div><div><span>Scanner B</span><b>2</b><small>Reviewed flags</small></div></div><p className="fineprint">{simulated} · Batch 241</p></div>;
}
