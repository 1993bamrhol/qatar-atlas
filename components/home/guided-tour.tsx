"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import type {Locale} from "@/types";
import {TOUR_STEPS,tourStep,tourHref} from "@/lib/guided-tour";

export function GuidedTour({locale,onOpen}:{locale:Locale;onOpen:()=>void}){
  const ar=locale==="ar";
  const [index,setIndex]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const entry=TOUR_STEPS[index][locale];
  const last=index===TOUR_STEPS.length-1;
  function open(){
    setIndex(0);onOpen();
    dialog.current?.showModal();
    heading.current?.focus();
  }
  function close(){dialog.current?.close()}
  useEffect(()=>{if(dialog.current?.open)heading.current?.focus()},[index]);
  return <>
    <button ref={trigger} type="button" className="qa-button qa-button--secondary qa-tour-trigger" data-tour="open" aria-haspopup="dialog" onClick={open}>
      <span aria-hidden="true">▷</span> {ar?"جولة تعريفية":"Guided Tour"}
    </button>
    <dialog ref={dialog} className="qa-tour-dialog" aria-labelledby="qa-tour-title" aria-describedby="qa-tour-intro"
      lang={locale} dir={ar?"rtl":"ltr"} onClose={()=>{setIndex(0);trigger.current?.focus()}}>
      <div className="qa-tour-header">
        <div>
          <p className="qa-tour-kicker">{ar?"كوفونيلي · جولة تعريفية":"KOVUNELI · GUIDED TOUR"}</p>
          <p id="qa-tour-intro">{ar?"جولة اختيارية من أربع خطوات، بوتيرتك الخاصة.":"Four optional steps, at your own pace."}</p>
        </div>
        <button type="button" className="qa-tour-close" data-tour="close" aria-label={ar?"إغلاق الجولة":"Close tour"} onClick={close}>×</button>
      </div>
      <div className="qa-tour-progress" aria-hidden="true">
        {TOUR_STEPS.map((step,i)=><span key={step.id} className={i<=index?"is-complete":""}/>)}
      </div>
      <div className="qa-tour-content" data-tour-step={index}>
        <p className="qa-tour-step">{ar?`الخطوة ${index+1} من ${TOUR_STEPS.length}`:`Step ${index+1} of ${TOUR_STEPS.length}`}</p>
        <h2 id="qa-tour-title" ref={heading} tabIndex={-1}>{entry.title}</h2>
        <p>{entry.body}</p>
        <Link className="qa-tour-link" data-tour="destination" href={tourHref(locale,index)} prefetch={false} onClick={close}>{entry.action} <span aria-hidden="true">{ar?"←":"→"}</span></Link>
        <small className="qa-tour-note">{ar?"فتح الصفحة ينهي الجولة ويمكنك بدؤها مجددًا من الرئيسية.":"Opening a page ends the tour. You can restart from the homepage."}</small>
      </div>
      <div className="qa-tour-footer">
        <button type="button" className="qa-tour-skip" data-tour="skip" onClick={close}>{ar?"تخطّ الجولة":"Skip tour"}</button>
        <div className="qa-tour-navigation">
          <button type="button" className="qa-tour-back" data-tour="back" disabled={index===0} onClick={()=>setIndex(i=>tourStep(i,-1))}>{ar?"السابق":"Back"}</button>
          <button type="button" className="qa-tour-next" data-tour="next" onClick={()=>last?close():setIndex(i=>tourStep(i,1))}>{last?(ar?"إنهاء":"Finish"):(ar?"التالي":"Next")}</button>
        </div>
      </div>
    </dialog>
  </>
}
