"use client";
import {useEffect,useRef,useState} from "react";
import {Container} from "@/components/layout/container";
import {Button} from "@/components/ui/button";
import {RelationshipBadge,VerificationBadge} from "@/components/ui/badge";
import {useLocale} from "@/components/i18n/locale-context";
import {getDictionary} from "@/lib/dictionary";
import {GuidedTour} from "@/components/home/guided-tour";
import Link from "next/link";
import {CINEMATIC_SCENES,SCENE_INTERVAL_MS,stepScene} from "@/lib/cinematic";

export function Hero(){
  const locale=useLocale(),d=getDictionary(locale).hero,ar=locale==="ar";
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const [reduced,setReduced]=useState(true);
  const [hidden,setHidden]=useState(false);
  const [hovered,setHovered]=useState(false);
  const [requested,setRequested]=useState<number[]>([0]);
  const [ready,setReady]=useState<number[]>([]);
  const media=useRef<HTMLDivElement>(null);
  function markReady(index:number){setReady(items=>items.includes(index)?items:[...items,index])}
  useEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion=()=>setReduced(motion.matches);
    const syncVisibility=()=>setHidden(document.hidden);
    syncMotion();syncVisibility();
    motion.addEventListener("change",syncMotion);
    document.addEventListener("visibilitychange",syncVisibility);
    return ()=>{
      motion.removeEventListener("change",syncMotion);
      document.removeEventListener("visibilitychange",syncVisibility);
    };
  },[]);
  const playing=!paused&&!reduced&&!hidden&&!hovered;
  useEffect(()=>{
    if(!playing)return;
    const timer=window.setTimeout(()=>setActive(i=>stepScene(i,1)),SCENE_INTERVAL_MS);
    return ()=>window.clearTimeout(timer);
  },[active,playing]);
  // Keep visited layers mounted for crossfades. Only request the active scene
  // and, during autoplay, the next scene once the current image has loaded.
  useEffect(()=>{
    setRequested(items=>items.includes(active)?items:[...items,active]);
    const img=media.current?.querySelector<HTMLImageElement>(`[data-media-index="${active}"] img`);
    if(img?.complete&&img.naturalWidth>0)setReady(items=>items.includes(active)?items:[...items,active]);
  },[active]);
  useEffect(()=>{
    if(!playing||!ready.includes(active))return;
    const next=stepScene(active,1);
    setRequested(items=>items.includes(next)?items:[...items,next]);
  },[active,playing,ready]);
  function select(index:number){setPaused(true);setActive(index)}
  const scene=CINEMATIC_SCENES[active];
  return <section className="qa-hero qa-cinematic" aria-label={d.eyebrow}
    data-active-scene={active} data-playing={playing}
    onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
    onFocusCapture={event=>{if(event.target.matches(":focus-visible"))setPaused(true)}}>
    <div ref={media} className="qa-cinematic-media" aria-hidden="true">
      {CINEMATIC_SCENES.map((item,index)=><div key={item.id}
        data-media-index={index}
        className={"qa-cinematic-scene qa-cinematic-scene--"+item.id+(index===active?" is-active":"")}>
        {(index===active||requested.includes(index))&&<picture>
          <source media="(max-width: 800px)" srcSet={`/media/cinematic/${item.id}-mobile.webp`}/>
          {/* Native picture selects the exact approved local derivative without a second optimization pass. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/media/cinematic/${item.id}-desktop.webp`} alt="" width={1672} height={941}
            fetchPriority={index===0?"high":"low"} decoding="async"
            onLoad={event=>{event.currentTarget.style.visibility="visible";markReady(index)}}
            onError={event=>{event.currentTarget.style.visibility="hidden"}}/>
        </picture>}
      </div>)}
    </div>
    <Container>
      <div className="qa-cinematic-copy">
        <p className="qa-eyebrow">{d.eyebrow}</p>
        <h1>{d.title}</h1>
        <p className="qa-hero-ar" lang={ar?"en":"ar"} dir={ar?"ltr":"rtl"}>{d.arabic}</p>
        <p className="qa-tagline">{d.tagline}</p>
        <p className="qa-lead">{d.lead}</p>
        <div className="qa-actions"><Button href={`/${locale}/projects`}>{d.primary}</Button><GuidedTour locale={locale} onOpen={()=>setPaused(true)}/></div>
        <Link className="qa-hero-timeline" href={`/${locale}/timeline`}>{d.secondary} <span aria-hidden="true">{ar?"←":"→"}</span></Link>
        <div className="qa-trust"><VerificationBadge status="VERIFIED" locale={locale}/><RelationshipBadge type="DIRECT" locale={locale}/></div>
      </div>
      <div className="qa-cinematic-controls" role="group" aria-label={ar?"التحكم بالمشاهد":"Scene controls"}>
        <div className="qa-cinematic-status">
          <span className="qa-cinematic-count" dir="ltr">{String(active+1).padStart(2,"0")} / 05</span>
          <span aria-live={playing?"off":"polite"}>{scene[locale]}</span>
          <small className="qa-cinematic-disclosure">{ar?"مشاهد فنية مولّدة بالذكاء الاصطناعي، وليست صورًا توثيقية.":"AI-generated artistic illustrations, not documentary photographs."}</small>
        </div>
        <div className="qa-cinematic-buttons">
          <button type="button" data-scene-control="previous" aria-label={ar?"المشهد السابق":"Previous scene"} onClick={()=>select(stepScene(active,-1))}><span aria-hidden="true">{ar?"→":"←"}</span></button>
          <button type="button" data-scene-control="play" disabled={reduced}
            aria-label={reduced?(ar?"العرض التلقائي متوقف لتقليل الحركة":"Autoplay disabled for reduced motion"):paused?(ar?"استئناف العرض التلقائي":"Resume autoplay"):(ar?"إيقاف العرض التلقائي":"Pause autoplay")}
            onClick={()=>setPaused(value=>!value)}><span aria-hidden="true">{paused||reduced?"▶":"Ⅱ"}</span></button>
          <button type="button" data-scene-control="next" aria-label={ar?"المشهد التالي":"Next scene"} onClick={()=>select(stepScene(active,1))}><span aria-hidden="true">{ar?"←":"→"}</span></button>
        </div>
        <div className="qa-cinematic-indicators">
          {CINEMATIC_SCENES.map((item,index)=><button key={item.id} type="button" data-scene-index={index}
            aria-label={(ar?"انتقل إلى المشهد: ":"Go to scene: ")+item[locale]}
            aria-current={active===index?"true":undefined} onClick={()=>select(index)}><span/></button>)}
        </div>
      </div>
    </Container>
  </section>
}
