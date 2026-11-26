import React from 'react';
import { Aperture, Buildings, ChartBar, ClipboardText, FileText, GitBranch, List, PlayCircle, ShieldCheck, X } from '@phosphor-icons/react';

const marks = {
  intake: <><rect x="3.5" y="5" width="17" height="11" rx="2"/><path d="M7 12h3m4-3h3m-10 9v1h10v-1"/><circle cx="8" cy="9" r=".8" fill="currentColor" stroke="none"/></>,
  map: <><path d="M8 4H4v4m12-4h4v4m-16 8v4h4m12-4v4h-4"/><path d="M8 11c.3-2.5 5-4 7-1s-1 7-4 6-4-3-3-5Z"/></>,
  queue: <><path d="M4 6h5l4 6h7m-16 6h5l4-6m4-3 3 3-3 3"/><circle cx="4" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.4" fill="currentColor" stroke="none"/></>,
  trends: <><path d="M4 4v15h16M7 14l4-4 3 2 5-6"/><circle cx="19" cy="6" r="1.2" fill="currentColor" stroke="none"/></>,
  pilot: <><rect x="5" y="5" width="14" height="15" rx="2"/><path d="M9 5V3.5h6V5m-6 7 2 2 4-4m-6 7h6"/></>
};
const fallback = {demo:PlayCircle,pricing:ChartBar,use:Buildings,resources:FileText,trust:ShieldCheck,diagram:GitBranch,interview:ClipboardText,menu:List,close:X,aperture:Aperture};

export function DeskIcon({name='platform',size=20,className=''}) {
  const Standard=fallback[name];
  if (Standard) return <Standard size={size} className={className} aria-hidden="true"/>;
  const mark = marks[name];
  if (!mark) {
    return <span className={'brand-nav-icon ' + className} style={{width: size, height: size}} aria-hidden="true"/>;
  }
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{mark}</svg>;
}
const routes={
  '/platform':'platform','/use-cases':'use','/resources':'resources','/pricing':'pricing','/demo':'demo','/pilot':'pilot','/trust':'trust','/contact':'interview',
  '/products/scan-intake':'intake','/products/artifact-map':'map','/products/rescan-queue':'queue','/products/scanner-trends':'trends'
};
export function iconFor(href) {
  return routes[href] || (href.startsWith('/use-cases/')?'use':'resources');
}
