import React from 'react';
import { DeskIcon } from './Icons.jsx';
import { images, simulated, Tissue } from './visuals.jsx';

const steps = [
  {title:'Register the scan.', icon:'intake', label:'Scan received', text:'Scanner A submits slide DEMO-S042. RescanDesk keeps the original scan and its version with the batch.'},
  {title:'Inspect the flagged region.', icon:'map', label:'Evidence compared', text:'The scanner alert and simulated AI evidence both point to focus region R2. The reviewer compares the source with the overlay.'},
  {title:'Record the lab’s decision.', icon:'queue', label:'Rescan requested', text:'The reviewer merges the duplicate and records a high-priority request. Scanner B stays open while its overview image is missing.'}
];

export function HomeStory(){
  return <section className="scan-story" id="scan-story" aria-labelledby="scan-story-title">
    <div className="container">
      <div className="story-heading" data-reveal="up">
        <p className="eyebrow">How it works</p>
        <h2 id="scan-story-title">From scan to rescan decision.</h2>
        <a href="#evidence" className="text-link">Jump to the evidence viewer</a>
      </div>
      <div className="story-layout">
        <div className="story-copy">
          {steps.map((step,index)=><article className="story-step" data-story-step key={step.icon}>
            <div className="story-step-inner" data-reveal={index===1?'up':'left'}>
              <div className="story-kicker"><DeskIcon name={step.icon} size={19}/><span>{step.label}</span></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {index===1&&<div className="story-mobile-image"><Tissue overlay caption="Scanner A · Focus region R2"/></div>}
            </div>
          </article>)}
        </div>
        <div className="story-instrument" aria-hidden="true">
          <div className="story-instrument-top"><span><DeskIcon name="map" size={17}/> DEMO-S042 · Scanner A</span><span>{simulated}</span></div>
          <div className="story-screen">
            <img className="story-slide" src={images.hero} alt="" loading="lazy"/>
            <img className="story-micro" src={images.a} alt="" loading="lazy"/>
            <div className="story-reticle"><span>R2</span></div>
            <div className="story-line"/>
            <div className="story-record">
              <div><DeskIcon name="queue"/><b>Rescan requested</b><span>High priority</span></div>
              <div><DeskIcon name="map"/><b>Scanner B</b><span>Awaiting overview</span></div>
            </div>
          </div>
          <div className="story-indicators">
            <div className="story-progress"><span/></div>
            {steps.map(step=><span key={step.icon}>{step.label}</span>)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
