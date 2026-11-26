import {useLayoutEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

function createScanStory(){
  const layout=document.querySelector('.story-layout');
  if(!layout)return ()=>{};
  const instrument=layout.querySelector('.story-instrument');
  const steps=Array.from(layout.querySelectorAll('[data-story-step]'));
  let active=-1;
  function setStage(stage){
    if(stage===active)return;
    active=stage;
    instrument.dataset.stage=String(stage);
    steps.forEach((step,index)=>step.classList.toggle('is-current',index===stage));
  }
  setStage(0);
  const story=gsap.timeline({
    defaults:{ease:'none'},
    scrollTrigger:{trigger:layout,start:'top 34%',end:'bottom 78%',scrub:0.65,invalidateOnRefresh:true},
    onUpdate(){
      const progress=story.progress();
      setStage(progress<0.31?0:progress<0.72?1:2);
    }
  });
  story.to('.story-progress span',{scaleX:1,duration:1},0)
    .fromTo('.story-slide',{scale:1},{scale:1.78,duration:0.48},0)
    .fromTo('.story-micro',{opacity:0,clipPath:'inset(31% 29% 31% 53%)'},{opacity:1,clipPath:'inset(0% 0% 0% 0%)',duration:0.27},0.23)
    .to('.story-reticle',{xPercent:-74,scale:1.22,duration:0.25},0.28)
    .fromTo('.story-line',{scaleX:0,opacity:0},{scaleX:1,opacity:0.8,duration:0.13},0.43)
    .to('.story-line',{opacity:0,duration:0.13},0.57)
    .to('.story-micro',{filter:'brightness(0.62)',duration:0.21},0.68)
    .to('.story-reticle',{opacity:0.38,duration:0.18},0.69)
    .fromTo('.story-record',{opacity:0,y:20},{opacity:1,y:0,duration:0.19},0.72);
  return ()=>{
    delete instrument.dataset.stage;
    steps.forEach(step=>step.classList.remove('is-current'));
  };
}

function createProductScroll(lenis){
  const section=document.querySelector('#products');
  if(!section)return ()=>{};
  const stage=section.querySelector('.products-stage');
  const rail=stage.querySelector('.module-rail');
  const fits=matchMedia('(min-height: 650px)');
  let trigger;
  const travel=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
  const inset=()=>Math.round(document.querySelector('.site-header').getBoundingClientRect().height+12);
  const distance=()=>Math.max(480,travel());
  const render=self=>{rail.scrollLeft=self.progress*travel();};

  function stop(){
    trigger?.kill();
    trigger=undefined;
    delete section.dataset.scrollLinked;
  }

  function layout(){
    stop();
    if(!fits.matches||travel()<1||stage.offsetHeight+inset()>innerHeight)return;
    section.dataset.scrollLinked='';
    trigger=ScrollTrigger.create({
      trigger:stage,
      start:()=>`top top+=${inset()}`,
      end:()=>`+=${distance()}`,
      pin:true,
      invalidateOnRefresh:true,
      onUpdate:render,
      onRefresh:render
    });
  }

  function jumpTo(left){
    if(!trigger||travel()<1)return;
    const fraction=Math.max(0,Math.min(1,left/travel()));
    lenis.scrollTo(trigger.start+fraction*(trigger.end-trigger.start));
  }

  function step(event){
    if(!trigger)return;
    event.preventDefault();
    jumpTo(rail.scrollLeft+event.detail);
  }

  function followFocus(event){
    if(!trigger||!event.target.matches('.module-card:focus-visible'))return;
    const card=event.target.getBoundingClientRect();
    const frame=rail.getBoundingClientRect();
    if(card.left<frame.left||card.right>frame.right){
      jumpTo(rail.scrollLeft+card.left-frame.left);
    }
  }

  layout();
  addEventListener('resize',layout);
  rail.addEventListener('rd:gallery-step',step);
  rail.addEventListener('focusin',followFocus);
  return ()=>{
    removeEventListener('resize',layout);
    rail.removeEventListener('rd:gallery-step',step);
    rail.removeEventListener('focusin',followFocus);
    stop();
  };
}

export function useMotion(path){
  useLayoutEffect(()=>{
    const media=gsap.matchMedia();
    media.add({animate:'(prefers-reduced-motion: no-preference)', wide:'(min-width: 760px)'},context=>{
      if(!context.conditions.animate)return;
      const lenis=new Lenis({autoRaf:false,smoothWheel:true,lerp:0.12,anchors:{offset:-74}});
      const tick=seconds=>lenis.raf(seconds*1000);
      const updateScroll=()=>ScrollTrigger.update();
      lenis.on('scroll',updateScroll);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const clearProducts=path==='/'?createProductScroll(lenis):undefined;
      const focusCleanups=[];
      const elements=gsap.utils.toArray('[data-reveal]');
      elements.forEach(element=>{
        if(element.getBoundingClientRect().top < innerHeight*0.92)return;
        const direction=element.dataset.reveal;
        const x=context.conditions.wide?(direction==='left'?-40:direction==='right'?40:0):0;
        const y=direction==='down'?-30:x?0:28;
        const tween=gsap.from(element,{
          x,y,opacity:0.15,duration:0.85,ease:'power3.out',clearProps:'opacity,transform',
          scrollTrigger:{trigger:element,start:'top 96%',once:true}
        });
        const showOnFocus=()=>tween.progress(1);
        element.addEventListener('focusin',showOnFocus,{once:true});
        focusCleanups.push(()=>element.removeEventListener('focusin',showOnFocus));
      });
      const hero=document.querySelector('.hero');
      let intro;
      let toggle;
      let clearStory;
      if(hero){
        const send=state=>dispatchEvent(new CustomEvent('rd:hero-state',{detail:state}));
        intro=gsap.timeline({onComplete:()=>send('Replay')});
        intro.fromTo('.hero-visual',{scale:1.15,xPercent:2,filter:'brightness(0.74)'},{scale:1,xPercent:0,filter:'brightness(1)',duration:3.1,ease:'power2.out'},0)
          .from('[data-hero-copy]',{y:9,duration:0.68,stagger:0.08,ease:'power3.out',clearProps:'transform'},0)
          .fromTo('.optical-sweep',{xPercent:-90,opacity:0},{xPercent:82,opacity:0.65,duration:1.16,ease:'power2.inOut'},0.17)
          .to('.optical-sweep',{opacity:0,duration:0.36},1.23)
          .fromTo('.hero-scan-beam',{y:-24,opacity:0,scaleX:0.45},{y:52,opacity:0.72,scaleX:1,duration:0.76,ease:'power2.out'},0.51)
          .to('.hero-scan-beam',{y:104,opacity:0,duration:0.48,ease:'power2.in'},1.15)
          .fromTo('.hero-frame:not(.hero-frame-duplicate)',{opacity:0,x:-20,y:11},{opacity:1,x:0,y:0,duration:0.72,ease:'power3.out'},0.86)
          .fromTo('.hero-frame-duplicate',{opacity:0,x:48,y:-27,scale:0.88},{opacity:0.74,x:22,y:-13,scale:1,duration:0.4,ease:'power2.out'},0.91)
          .to('.hero-frame-duplicate',{x:0,y:0,opacity:0,duration:0.52,ease:'power2.inOut'},1.34)
          .fromTo('.hero-region-label',{opacity:0,y:6},{opacity:1,y:0,duration:0.38},1.67)
          .fromTo('.hero-trace',{scaleY:0,opacity:0},{scaleY:1,opacity:0.68,duration:0.95,ease:'power2.inOut'},1.79)
          .fromTo('.hero-follow span',{y:0},{y:4,yoyo:true,repeat:1,duration:0.24,ease:'sine.inOut'},2.62);
        send('Pause');
        toggle=()=>{
          if(intro.progress()===1){intro.restart();send('Pause');return;}
          if(intro.paused()){intro.resume();send('Pause');}else{intro.pause();send('Play');}
        };
        addEventListener('rd:hero-toggle',toggle);
        ScrollTrigger.create({trigger:hero,end:'bottom top',onLeave:()=>{if(intro.progress()<1){intro.progress(1);send('Replay');}}});
        if(context.conditions.wide){
          clearStory=createScanStory();
          gsap.to('.hero-optics',{y:-32,opacity:0.25,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom 25%',scrub:0.55}});
        }
      }
      const stories=[
        {trigger:'.queue-preview', targets:'.queue-preview-row', start:'top 87%', x:18, stagger:0.14},
        {trigger:'.routing-map', targets:'.map-route', start:'top 87%', scaleX:0, stagger:0.2},
        {trigger:'.chart-grid', targets:'.chart-col i', start:'top 90%', scaleY:0, stagger:0.035},
        {trigger:'.pilot-section .table-frame', targets:'tbody tr', start:'top 88%', x:14, opacity:0.25, stagger:0.09}
      ];
      for(const {trigger,targets,start,...tween} of stories){
        document.querySelectorAll(trigger).forEach(section=>{
          gsap.from(section.querySelectorAll(targets),{
            ...tween,duration:0.65,transformOrigin:'left bottom',ease:'power2.out',
            scrollTrigger:{trigger:section,start,once:true}
          });
        });
      }
      return ()=>{
        clearStory?.();
        clearProducts?.();
        focusCleanups.forEach(remove=>remove());
        if(toggle)removeEventListener('rd:hero-toggle',toggle);
        lenis.off('scroll',updateScroll);
        gsap.ticker.remove(tick);
        lenis.destroy();
        gsap.ticker.lagSmoothing(500,33);
      };
    });
    document.fonts?.ready.then(()=>ScrollTrigger.refresh());
    return ()=>media.revert();
  },[path]);
}
