import React, {useEffect,useRef,useState} from 'react';
import { Aperture, ArrowUpRight, Buildings, CheckCircle, ClipboardText, FileText, GitBranch, ShieldCheck } from '@phosphor-icons/react';
import {modules,scenarios,questions,sources} from './content.js';
import {EvidencePlate, images, ModuleCards, RoutingMap, Scorecard, simulated, Tissue, track} from './visuals.jsx';
import {DemoLanding, QueuePreview, Workbench} from './Workbench.jsx';
import {useMotion} from './motion.js';
import {DeskIcon,iconFor} from './Icons.jsx';
import {ProductFeature} from './ProductPanels.jsx';
import {HomeStory} from './HomeStory.jsx';

import {annualPrice, CompanyAddress, FundingArticle, FundingNotice, fundingPath} from './CompanyNews.jsx';

const productLinks=modules.map(m=>[m.name,'/products/'+m.slug]);
const useLinks=scenarios.map(s=>[s.name,'/use-cases/'+s.slug]);
const resources=[['Evaluation scorecard','/resources/evaluation-scorecard'],['Market sources','/resources/sources'],['Data and review governance','/trust']];
const company=[['Company news',fundingPath],['About','/about'],['Contact','/contact'],['Privacy','/privacy'],['Terms','/terms'],['Sign in','/sign-in']];
const pilotAction='Request a paid evaluation';
const mainNav=[['Product','/platform',productLinks],['Use cases','/use-cases',useLinks],['Resources','/resources',resources],['Pricing','/pricing'],['Demo','/demo']];

function Logo({dark = false}) {
  return (
    <a className="wordmark" href="/" aria-label="RescanDesk home">
      <img
        src={dark ? '/assets/brand/logo-reverse.svg' : '/assets/brand/logo.svg'}
        width="744"
        height="180"
        alt=""
      />
    </a>
  );
}

function PilotLink({theme='primary',label=pilotAction,surface='page'}){
  return <a className={'button '+theme} href="/pilot" onClick={()=>track('pilot_cta_click',{surface})}><DeskIcon name="pilot" size={17}/>{label}</a>;
}

function SiteHeader({dark=false}){
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(null);
  const header=useRef(null);
  const trigger=useRef(null);
  const mobileTrigger=useRef(null);
  const path=location.pathname.replace(/\/$/,'')||'/';
  useEffect(()=>{
    function outside(event){if(!header.current?.contains(event.target)){setOpen(false);setActive(null);}}
    function escape(event){
      if(event.key!=='Escape')return;
      if(active!==null){setActive(null);trigger.current?.focus();}
      else if(open){setOpen(false);mobileTrigger.current?.focus();}
    }
    document.addEventListener('pointerdown',outside);
    document.addEventListener('keydown',escape);
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
  },[active,open]);
  const descriptions={
    '/platform':'See how the four modules connect.',
    '/products/scan-intake':'Trace incoming batches to their source.',
    '/products/artifact-map':'Inspect the original and proposed overlay.',
    '/products/rescan-queue':'Reconcile alerts and record decisions.',
    '/products/scanner-trends':'Compare reviewed flags across scanners.',
    ...Object.fromEntries(scenarios.map(m=>['/use-cases/'+m.slug,m.desc])),
    '/resources/evaluation-scorecard':'Plan a comparison against your lab’s baseline.',
    '/resources/sources':'Explore technical image-quality references.',
    '/trust':'Review the lab’s decision and data responsibilities.'
  };
  return <header ref={header} className={'site-header refined-nav '+(dark?'header-dark':'')} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget)){setOpen(false);setActive(null);}}}>
    <div className="nav-inner container"><Logo dark={dark}/>
      <nav className={open?'nav-links mobile-open':'nav-links'} id="main-menu" aria-label="Main navigation">
        {mainNav.map(([label,href,items],index)=><div className="nav-group" key={label}>
          {items?<><button type="button" className="nav-trigger" aria-expanded={active===index} aria-controls={'nav-panel-'+index} onClick={event=>{trigger.current=event.currentTarget;setActive(active===index?null:index);}}><DeskIcon name={iconFor(href)} size={17}/>{label}<span className="nav-chevron" aria-hidden="true"/></button>
            {active===index&&<div className="nav-panel nav-mega" id={'nav-panel-'+index}>
              <div className="nav-panel-list">
                {[[index===0?'Platform overview':index===1?'Use case overview':'Resource library',href],...items].map(([name,url])=><a className="menu-entry" key={url} href={url} aria-current={path===url?'page':undefined}><span className="menu-icon"><DeskIcon name={iconFor(url)}/></span><span><b>{name}</b>{descriptions[url]&&<small>{descriptions[url]}</small>}</span></a>)}
              </div>
              {index===0&&<a href="/demo/rescan-queue" className="nav-feature"><img src={images.a} alt="" /><span><b>Explore a fictional case</b><small>Compare the sources and record a decision.</small></span></a>}
            </div>}</>:<a className="nav-trigger" href={href} aria-current={path===href?'page':undefined}><DeskIcon name={iconFor(href)} size={17}/>{label}</a>}
        </div>)}
        <a className="mobile-signin" href="/sign-in">Sign in</a>
        <a className="mobile-pilot button primary" href="/pilot"><DeskIcon name="pilot" size={17}/>{pilotAction}</a>
      </nav>
      <div className="nav-actions"><a href="/sign-in" className="sign-link">Sign in</a><PilotLink theme={dark?'nav-bone':'primary'} surface="navigation"/><button ref={mobileTrigger} className="menu-button" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-controls="main-menu" aria-expanded={open} onClick={()=>{setOpen(!open);setActive(null);}}><DeskIcon name={open?'close':'menu'} size={23}/></button></div>
    </div>
  </header>;
}

function Footer(){
  const columns=[['Products',[['Platform','/platform'],...productLinks]],['Explore',[['Demo','/demo'],['Pricing','/pricing'],['Paid evaluation','/pilot'],...useLinks]],['Resources',resources],['Company',company]];
  return <footer className="footer dark"><div className="container"><div className="footer-grid"><div className="footer-main"><Logo dark/><p>Technical slide quality review for digital pathology operations.</p><CompanyAddress/></div>
  {columns.map(([title, links])=><div key={title} className="footer-group"><h2>{title}</h2>{links.map(([label,href])=><a key={href} href={href}><DeskIcon name={iconFor(href)} size={15}/>{label}</a>)}</div>)}</div>
  <div className="footer-end"><span>© 2026 RescanDesk</span><span>Research-stage concept</span></div></div></footer>;
}

function Intro({label,title,children,align='left'}){
  return <div className={'section-intro '+(align==='center'?'center':'')} data-reveal="up">{label&&<p className="eyebrow">{label}</p>}<h2>{title}</h2>{children}</div>;
}

function Hero(){
  const [motion,setMotion]=useState('Pause');
  useEffect(()=>{const next=e=>setMotion(e.detail);addEventListener('rd:hero-state',next);return()=>removeEventListener('rd:hero-state',next);},[]);
  return <section className="hero dark" aria-labelledby="hero-heading">
    <img className="hero-visual" src={images.hero} alt="" width="1672" height="941" fetchPriority="high" />
    <div className="hero-shade"/>
    <div className="hero-optics" aria-hidden="true">
      <div className="optical-sweep"/>
      <div className="hero-scan-beam"/>
      <div className="hero-frame hero-frame-duplicate"><i/><i/><i/><i/></div>
      <div className="hero-frame"><i/><i/><i/><i/></div>
      <span className="hero-region-label">SCANNER A · R2</span>
      <div className="hero-trace"/>
    </div>
    <div className="container hero-content"><FundingNotice/>
      <p className="eyebrow hero-category" data-hero-copy>Digital pathology operations</p>
      <h1 id="hero-heading" data-hero-copy>Give a <span className="nowrap">mixed-scanner</span> lab one queue for deciding what needs a rescan.</h1>
      <p className="hero-intro" data-hero-copy>Compare slide quality alerts, inspect the evidence, and record the lab’s decision.</p>
      <div className="row-actions" data-hero-copy><PilotLink theme="bone" surface="hero"/><a href="/demo" className="text-link with-icon" onClick={()=>track('demo_start',{surface:'hero'})}><DeskIcon name="demo" size={18}/>Explore the demo</a></div>
    </div>
    <div className="container hero-caption"><span>{simulated}</span><a className="hero-follow" href="#scan-story"><span aria-hidden="true"/>Follow the scan</a><button className="motion-button" type="button" onClick={()=>dispatchEvent(new Event('rd:hero-toggle'))}>{motion} hero motion</button></div>
  </section>;
}

function Scenarios({detail=false}){
  return <div className="scenario-grid">{scenarios.map((s,i)=><article className="scenario" key={s.slug} data-reveal={['left','up','right'][i]}>
    {s.photo?<img src={images[s.photo]} alt={s.alt} width="1254" height="625" loading="lazy"/>:<div className="integration-thumb" aria-label="Three systems connect to technical review"><Aperture size={34}/><GitBranch size={44}/><ClipboardText size={34}/></div>}
    <div><h3><a href={'/use-cases/'+s.slug}><DeskIcon name={i===2?'diagram':'use'} size={20}/>{s.name} <ArrowUpRight size={17} aria-hidden="true"/></a></h3><p>{detail?s.detail:s.desc}</p></div>
  </article>)}</div>;
}

function PricingCards(){
  return <div className="pricing-grid"><article className="price-card price-dark" data-reveal="left"><div className="price-icon"><ClipboardText size={24}/></div><span className="eyebrow">Rescan Queue · First evaluation</span><h3>Paid retrospective</h3><div className="price">Scoped quote in CZK</div><p>One workflow. Two scanners. Up to 1,000 authorized historical scans reviewed against the lab baseline.</p><PilotLink theme="bone" label="Discuss pilot scope" surface="pricing"/></article>
  <article className="price-card" data-reveal="down"><div className="price-icon"><Buildings size={24}/></div><span className="eyebrow">Proposed annual lab license</span><h3>Annual rollout</h3><div className="price">{annualPrice} <small>/ year</small></div><p>Pricing hypothesis for discovery. Scope depends on scanner count or image volume. Each additional module is scoped separately.</p><a href="/pricing" className="text-link">See commercial scope</a></article></div>;
}

function FAQs(){return <div className="faq">{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;}

function CloseCTA(){
  return <section className="close-cta dark"><img src={images.hero} alt="" loading="lazy"/><div className="container" data-reveal="up"><p className="eyebrow">Paid evaluation</p><h2>Bring one mixed-scanner workflow to the table.</h2><p>Show us how alerts arrive, who decides on rescans, and where the handoff gets stuck.</p><div className="row-actions"><PilotLink theme="bone" surface="closing"/><a className="text-link" href="/demo">Try the fictional demo</a></div></div></section>;
}

export function Home(){
  return <>
    <Hero/>
    <HomeStory/>
    <section className="atlas section" id="evidence"><div className="container split atlas-grid">
      <div data-reveal="left"><p className="eyebrow">Artifact evidence</p><h2>See the evidence<br className="desktop-break"/> behind the flag.</h2><p>Two sources point to the same focus region. The reviewer can compare the original scan and the proposed overlay before deciding.</p><a className="text-link" href="/products/artifact-map">Explore Artifact Map</a></div>
      <div data-reveal="right"><EvidencePlate/></div>
    </div></section>
    <section className="queue-section section"><div className="container">
      <Intro label="Rescan Queue" title="Two alerts. One reviewer decision."><p>In this fictional batch, one focus issue gets a prioritized rescan. A separate coverage issue stays open until the overview image is available.</p></Intro>
      <div data-reveal="up"><QueuePreview/></div><div className="queue-actions" data-reveal="up"><a className="button primary" href="/demo/rescan-queue" onClick={()=>track('demo_start',{surface:'preview'})}><DeskIcon name="demo" size={18}/>Open the walkthrough</a><a className="text-link" href="/assets/sample-export.json" download>Download example record</a></div>
    </div></section>
    <section className="problem section" id="how-it-works"><div className="container split">
      <div data-reveal="left"><p className="eyebrow">The workflow</p><h2>One slide can arrive as two jobs.</h2><p>A scanner alert, a lab queue, and a shift note can all point to the same work. Finding that out late can mean retrieving and rescanning a slide after the batch has moved downstream.</p><p>RescanDesk brings the source, proposed finding, and reviewer ownership into view. Lab staff decide technical acceptance and rescans.</p></div>
      <div data-reveal="right"><RoutingMap/><p className="fineprint">Technical image-quality review. The workflow makes no clinical assessment or diagnosis.</p></div>
    </div></section>
    <section className="suite section" id="products"><div className="container products-stage">
      <Intro label="The platform" title="Four ways to support technical slide review."><p>Trace where an alert came from, inspect the flagged region, record the decision, and review where issues repeat.</p></Intro><ModuleCards scrollLinked/>
    </div></section>
    <section className="section use-cases" id="use-cases"><div className="container">
      <Intro label="Use cases" title="For the teams that own the rescan decision."/><Scenarios/>
    </div></section>
    <section className="section pilot-section dark"><div className="container split">
      <div data-reveal="left"><p className="eyebrow">Paid evaluation</p><h2>Compare the queue with the process your lab uses today.</h2><p>Start with a retrospective on 1,000 authorized scans across two scanners. Agree who reviews dispositions and which outcomes warrant a next step.</p><div className="row-actions"><PilotLink theme="bone" surface="scorecard"/><a href="/resources/evaluation-scorecard" className="text-link">View the full scorecard</a></div></div>
      <div data-reveal="right"><Scorecard/></div>
    </div></section>
    <section className="section price-section"><div className="container"><Intro label="Pricing" title="Scope the evaluation before pricing a rollout."/><PricingCards/></div></section>
    <section className="section feedback-section"><div className="container split">
      <div data-reveal="left"><p className="eyebrow">Reviewer feedback</p><h2>Help us test the workflow.</h2><p>Can a reviewer see why two alerts overlap? Is the handoff owner clear? What evidence should keep a case open?</p><a className="text-link" href="/contact?topic=Workflow%20feedback">Share workflow feedback</a></div>
      <div className="feedback-notes" data-reveal="down">{[['Evidence','Can the reviewer link each suggestion to a source?'],['Handoff','Can the next technician pick up the work?'],['Uncertainty','Is the missing information identified clearly?']].map(([label,body])=><div key={label}><DeskIcon name={{Evidence:'map',Handoff:'queue',Uncertainty:'aperture'}[label]}/><b>{label}</b><p>{body}</p></div>)}</div>
    </div></section>
    <section className="section trust-section"><div className="container split"><div data-reveal="left"><ShieldCheck size={31} weight="light"/><p className="eyebrow">Data and review governance</p><h2>Built around the lab’s review procedure.</h2><p>The public preview uses fictional records. Before an evaluation, agree on authorized inputs, access, handling and reviewer responsibilities.</p><div className="row-actions"><a className="text-link" href="/trust">Review governance</a><a className="text-link" href="/resources/sources">Sources</a></div></div><div data-reveal="right"><FAQs/></div></div></section>
    <CloseCTA/>
  </>;
}

function SubHero({label,title,desc,visual,children,dark=false}){
  return <section className={'subhero '+(dark?'dark':'')}><div className={'container '+(visual?'split':'narrow')}>
    <div data-reveal="left"><FundingNotice/><p className="eyebrow">{label}</p><h1>{title}</h1><p>{desc}</p>{children}</div>{visual&&<div data-reveal="right">{visual}</div>}
  </div></section>;
}

function ProductPage({product}){
  const index=modules.indexOf(product);
  useEffect(()=>{track('offer_view',{module:product.slug,surface:'product'});},[product.slug]);
  return <><SubHero label={product.name} title={product.title} desc={product.desc} visual={<ProductFeature index={index}/>}><div className="row-actions"><a className="button primary" href={index===3?'/pilot':'/demo/rescan-queue'}><DeskIcon name={index===3?'pilot':'demo'} size={17}/>{product.action}</a><a className="text-link" href="/platform">See the platform</a></div></SubHero>
  <section className="section product-workflow"><div className="container split"><div data-reveal="left"><p className="eyebrow">How it works</p><h2>{product.name} in the lab.</h2><p>{product.detail}</p></div><div className="feedback-notes" data-reveal="right">{product.checks.map((c,i)=><div key={c}><DeskIcon name={[['intake','map','queue'],['map','aperture','resources'],['queue','pilot','resources'],['trends','map','pilot']][index][i]}/><b>{c}</b></div>)}</div></div></section><CloseCTA/></>;
}

function Platform(){return <><SubHero label="Platform" title="From scan intake to a recorded decision." desc="Four connected modules give lab staff the source information they need when technical image quality is uncertain." visual={<RoutingMap/>}><PilotLink/></SubHero><section className="section suite"><div className="container"><ModuleCards/></div></section><CloseCTA/></>;}

function UseCases({scenario}){
  if(!scenario)return <><SubHero label="Use cases" title="Where does a rescan decision get stuck?" desc="Start with the process your team uses today. Trace one example from the first alert to an assigned decision." visual={<RoutingMap/>}/><section className="section container"><Scenarios detail/></section><CloseCTA/></>;
  return <><SubHero label={scenario.name} title={scenario.title} desc={scenario.desc} visual={scenario.photo?<img className="product-photo" src={images[scenario.photo]} alt={scenario.alt}/>:<RoutingMap/>}><PilotLink label="Discuss your workflow"/></SubHero><section className="section container"><div className="split"><div><h2>What we would compare.</h2><p>{scenario.detail}</p></div><Scorecard/></div></section><CloseCTA/></>;
}

function IntakeForm({kind='pilot'}){
  const [success,setSuccess]=useState(false);
  const isPilot=kind==='pilot';
  const sign=kind==='signin';
  return <form className="intake-form" onSubmit={e=>{e.preventDefault();setSuccess(true);if(isPilot)track('pilot_request_received',{surface:'local_preview'});}}>
    <div className="visual-label"><ClipboardText size={18}/>{sign?'Workspace access':isPilot?'Evaluation intake':'Contact'}</div>
    {success?<div className="form-success" role="status"><CheckCircle size={30}/><h2>Preview complete.</h2><p>This form is a local simulation. Your information has not been sent.</p><button type="button" className="button outline" onClick={()=>setSuccess(false)}>Start over</button></div>:<>
      <div className="field-grid">
        <label>Work email<input name="email" type="email" autoComplete="email" required placeholder="you@yourlab.org"/></label>
        <label>Organization<input name="organization" autoComplete="organization" required/></label>
        {!sign&&<label>Role<input name="role" autoComplete="organization-title" required/></label>}
        {isPilot&&<>
          <label>Lab type<select name="lab-type" required defaultValue=""><option value="" disabled>Select lab type</option><option>Hospital lab</option><option>Contract scanner network</option><option>Integrator</option><option>Other</option></select></label>
          <label>Number of scanners<input name="scanners" type="number" min="1" required/></label>
          <label>Monthly scan volume<input name="volume" type="number" min="1"/></label>
          <label>Pilot interest<select name="interest"><option>Paid retrospective</option><option>Evaluation updates</option><option>Discuss scope</option></select></label>
          <label>Historical data access<select name="permission"><option>Unknown</option><option>Approval needed</option><option>Authorized for scoping discussion</option></select></label>
        </>}
        {!isPilot&&!sign&&<label>Topic<select name="topic" defaultValue={new URLSearchParams(location.search).get('topic')==='Workflow feedback'?'Workflow feedback':'Evaluation'}><option>Evaluation</option><option>Workflow feedback</option><option>Integration</option></select></label>}
      </div>
      {!sign&&<label>{isPilot?'Current queue or review workflow':'Message'}<textarea rows="3" name="workflow" placeholder="Please leave out patient information and slide identifiers."/></label>}
      <label className="checkbox"><input type="checkbox" name="followup"/> I’m open to follow-up about this request.</label>
      <p className="fineprint">Local concept preview. Entries stay in this page.</p>
      <button className="button primary" type="submit">{sign?'Request access':isPilot?'Preview evaluation request':'Preview inquiry'}</button>
    </>}
  </form>;
}

const info={
  '/about':['Company','Help lab teams see what needs another scan.','RescanDesk proposes a workspace for reviewing technical slide-quality concerns before the downstream handoff. Histology technicians compare the proposed finding and its source, while supervisors define the queue, scanner profiles and review procedure.'],
  '/trust':['Governance','Keep technical review authority with the lab.','Before an evaluation, agree which records are authorized, who may review them, and how they will be transferred and retained. The public preview uses only fictional images and records.'],
  '/privacy':['Privacy','Privacy notice','This preview uses fictional workbench data. Local form inputs remain in the page, and sample review decisions are stored in the current browser session. Preview interaction events carry only a limited event name and context.'],
  '/terms':['Terms','Website and preview terms','The concept walkthrough uses fictional records for technical workflow evaluation. An actual evaluation would require separately agreed scope, authorized records and lab review procedures.'],
};
function InfoPage({path}){const [label,title,desc]=info[path];return <><SubHero label={label} title={title} desc={desc} visual={path==='/about'?<img className="product-photo" src={images.hospital} alt="Laboratory slide at an optical bench"/>:undefined}/><section className="section container"><div className="split"><div><h2>Technical review. Lab-owned decisions.</h2><p>Lab staff decide technical acceptance and rescans. The workflow makes no clinical assessment or diagnosis.</p><a className="text-link" href="/contact">Contact RescanDesk</a></div><div className="feedback-notes"><div><ShieldCheck size={24}/><b>Authorized inputs</b><p>Scope access, handling and review before sharing any records.</p></div><div><FileText size={24}/><b>Traceable sources</b><p>Keep the input and the reviewed decision with the case.</p></div></div></div></section></>;}

function CommercialPage({path}){
  if(path==='/pricing')return <><SubHero label="Pricing" title="A paid evaluation with a defined scope." desc="Start with Rescan Queue on one mixed-scanner retrospective. Agree on the evidence, scope and fee before work begins."><PilotLink label="Discuss pilot scope"/></SubHero><section className="section container"><PricingCards/><div className="section-narrow"><FAQs/></div></section></>;
  return <SubHero label={path==='/pilot'?'Paid evaluation':path==='/sign-in'?'Workspace':'Contact'} title={path==='/pilot'?'Compare Rescan Queue with the process your lab uses today.':path==='/sign-in'?'Sign in to your lab workspace.':'Tell us how your lab reviews scans today.'} desc={path==='/pilot'?'Bring two scanners, a workflow owner, a data owner, and a technical reviewer. The pilot is quoted separately in CZK. The proposed annual license is '+annualPrice+'.':path==='/sign-in'?'Workspace access is by invitation. Explore the public demo or preview an access request.':'Ask about the evaluation, share feedback, or discuss a possible integration.'} visual={<IntakeForm kind={path==='/pilot'?'pilot':path==='/sign-in'?'signin':'contact'}/>}><a className="text-link" href={path==='/pilot'?'/resources/evaluation-scorecard':'/demo'}>{path==='/pilot'?'Review the scorecard':'Explore the public demo'}</a>{path==='/contact'&&<CompanyAddress/>}</SubHero>;
}

function ResourcePage({path}){
  if(path==='/resources/evaluation-scorecard')return <><SubHero label="Evaluation scorecard" title="Agree on the comparison before looking at results." desc="Name the reviewer, define each disposition, and set the threshold for proceeding. Use matched cases where practical." visual={<Scorecard/>}><PilotLink label="Discuss this protocol"/></SubHero><section className="section container"><Scorecard full/></section></>;
  return <><SubHero label="Resources" title="Digital slide quality and rescan workflows." desc="Read market sources, review the scorecard, and compare what the lab’s current tools already handle."/><section className="section container"><div className="source-cards">{sources.map(([label,description,url])=><article key={url}><FileText size={22}/><h3><a href={url}>{label}</a></h3><p>{description}</p></article>)}</div><div className="row-actions"><a className="button outline" href="/resources/evaluation-scorecard">Evaluation scorecard</a><a className="text-link" href="/trust">Review governance</a></div></section></>;
}

function BuyerAccount(){
  const rows=[['Buyer','Mina Vale · Digital pathology operations manager'],['Reviewer','Riley Sen · Histology technician'],['Integration owner','Imaging systems lead'],['Data permission','Pending data-owner approval'],['Baseline','Scanner consoles, lab queue, shift notes'],['Proposed scope','Two scanners · 1,000 historical scans · Rescan Queue'],['Commercial status','Pilot fee to quote · scope unsigned'],['Next action','Confirm budget owner and data authority']];
  return <SubHero label={simulated} title="Marrowglass Imaging Lab" desc="A fictional buyer account showing what the operations team would gather before a paid evaluation." visual={<div className="table-frame"><div className="visual-label">{simulated}</div><table><tbody>{rows.map(([k,v])=><tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>}><a className="button primary" href="/demo/rescan-queue">Open the fictional workbench</a></SubHero>;
}

export function App(){
  const path=location.pathname.replace(/\/$/,'')||'/';
  const product=modules.find(m=>path==='/products/'+m.slug);
  const scenario=scenarios.find(s=>path==='/use-cases/'+s.slug);
  const home=path==='/';
  useMotion(path);
  useEffect(()=>{document.title=(home?'RescanDesk · Technical slide quality review':(product?.name||({'/demo/rescan-queue':'Rescan Queue','/demo/buyer-account':'Demo buyer account',[fundingPath]:'RedQueen Fund investment','/pilot':'Paid evaluation','/demo':'Fictional demo'}[path])||path.split('/').pop().replaceAll('-',' ').replace(/^./,x=>x.toUpperCase()))+' · RescanDesk');},[path,home,product?.name]);
  let page;
  if(home)page=<Home/>;
  else if(path===fundingPath)page=<FundingArticle/>;
  else if(product)page=<ProductPage product={product}/>;
  else if(path==='/platform')page=<Platform/>;
  else if(scenario||path==='/use-cases')page=<UseCases scenario={scenario}/>;
  else if(path==='/demo')page=<DemoLanding/>;
  else if(path==='/demo/rescan-queue')page=<Workbench/>;
  else if(path==='/demo/buyer-account')page=<BuyerAccount/>;
  else if(['/pricing','/pilot','/contact','/sign-in'].includes(path))page=<CommercialPage path={path}/>;
  else if(['/resources','/resources/evaluation-scorecard','/resources/sources'].includes(path))page=<ResourcePage path={path}/>;
  else if(info[path])page=<InfoPage path={path}/>;
  else page=<SubHero label="Page unavailable" title="Find your way back." desc="This page is unavailable."><a className="button primary" href="/">Return home</a></SubHero>;
  return <><a className="skip-link" href="#main">Skip to content</a><SiteHeader dark={home||path==='/demo'}/><main id="main">{page}</main><Footer/></>;
}
