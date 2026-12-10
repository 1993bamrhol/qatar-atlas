import {chromium} from "playwright";
import fs from "node:fs";
import {auditCorrectiveAccessibility} from "./wp04-accessibility.mjs";

const base=process.env.RC_BASE_URL||"http://127.0.0.1:3000";
const outDir=process.env.RC_SCREENSHOT_DIR||"artifacts/rc-visual";
fs.mkdirSync(outDir,{recursive:true});

const modes=[
  {name:"desktop-en",locale:"en",dir:"ltr",viewport:{width:1440,height:900},mobile:false},
  {name:"desktop-ar",locale:"ar",dir:"rtl",viewport:{width:1440,height:900},mobile:false},
  {name:"mobile-en",locale:"en",dir:"ltr",viewport:{width:390,height:844},mobile:true},
  {name:"mobile-ar",locale:"ar",dir:"rtl",viewport:{width:390,height:844},mobile:true},
];

const detailLeader="tamim-bin-hamad-al-thani";
const detailProject="north-field-expansion";
const routes=["","/leadership",`/leadership/${detailLeader}`,"/projects",`/projects/${detailProject}`,"/timeline","/connections","/map","/methodology","/sources"];
const screenshotRoutes=[["home",""],["connections","/connections"],["sources","/sources"]];
const errors=[];
const accessibilityMeasurements=[];

function fail(mode,route,message){errors.push(`${mode} ${route||"/"}: ${message}`)}

const browser=await chromium.launch({headless:true});
try{
  for(const mode of modes){
    const context=await browser.newContext({viewport:mode.viewport,deviceScaleFactor:1,isMobile:mode.mobile});
    const page=await context.newPage();
    let currentPath="";
    page.on("pageerror",err=>fail(mode.name,currentPath||"[pageerror]",err.message));
    page.on("console",msg=>{if(msg.type()==="error"&&!/Failed to load resource: the server responded with a status of 404/i.test(msg.text())) fail(mode.name,currentPath||"[console]",msg.text())});
    page.on("response",response=>{const status=response.status();if(status<400)return;const resourceType=response.request().resourceType();const url=response.url();const expectedDocument404=resourceType==="document"&&url.includes("/release-candidate-missing-route");if(!expectedDocument404)fail(mode.name,currentPath||"[response]",`${resourceType} HTTP ${status} · ${url}`)});

    for(const route of routes){
      const path=`/${mode.locale}${route}`;
      currentPath=path;
      const response=await page.goto(base+path,{waitUntil:"networkidle",timeout:30000});
      if(!response){fail(mode.name,path,"no navigation response");continue}
      if(response.status()>=400) fail(mode.name,path,`unexpected HTTP ${response.status()}`);

      const state=await page.evaluate(()=>{
        const html=document.documentElement;
        const bodyText=document.body.innerText;
        const main=document.querySelector("#main-content");
        return {
          lang:html.lang,
          dir:html.dir,
          overflow:html.scrollWidth-html.clientWidth,
          hasMain:Boolean(main),
          rightsPlaceholder:/RIGHTS REVIEW|قيد مراجعة الحقوق/.test(bodyText),
        };
      });
      if(state.lang!==mode.locale) fail(mode.name,path,`html lang=${state.lang}, expected ${mode.locale}`);
      if(state.dir!==mode.dir) fail(mode.name,path,`html dir=${state.dir}, expected ${mode.dir}`);
      if(state.overflow>2) fail(mode.name,path,`horizontal overflow ${state.overflow}px`);
      if(!state.hasMain) fail(mode.name,path,"missing #main-content");
      if(state.rightsPlaceholder) fail(mode.name,path,"temporary portrait-rights placeholder is visible");
    }

    // Language switch must preserve the current route.
    currentPath=`/${mode.locale}/sources`;
    await page.goto(base+currentPath,{waitUntil:"networkidle"});
    const switchHref=await page.locator(".qa-language a").getAttribute("href");
    const other=mode.locale==="en"?"ar":"en";
    if(switchHref!==`/${other}/sources`) fail(mode.name,"/sources",`language switch href=${switchHref}`);

    // Core interactive surfaces.
    if(await page.locator(".qa-source-toolbar").count()!==1) fail(mode.name,"/sources","source toolbar missing");
    if(await page.locator(".qa-source-list .qa-source-card").count()<20) fail(mode.name,"/sources","source registry rendered fewer than 20 source cards");

    currentPath=`/${mode.locale}/connections`;
    await page.goto(base+currentPath,{waitUntil:"networkidle"});
    if(await page.locator(".qa-graph-canvas").count()!==1) fail(mode.name,"/connections","graph canvas missing");
    if(await page.locator(".qa-connections-controls input").count()!==1) fail(mode.name,"/connections","connections search missing");

    if(mode.mobile){
      currentPath=`/${mode.locale}`;
      await page.goto(base+currentPath,{waitUntil:"networkidle"});
      const toggle=page.locator(".qa-menu-toggle");
      if(!(await toggle.isVisible())) fail(mode.name,"/","mobile menu toggle not visible");
      else{
        await toggle.click();
        const nav=page.locator("#qa-primary-nav");
        if(!(await nav.isVisible())) fail(mode.name,"/","mobile navigation did not open");
        const expanded=await toggle.getAttribute("aria-expanded");
        if(expanded!=="true") fail(mode.name,"/","mobile menu aria-expanded did not update");
        await toggle.click();
      }
    }


    // Cinematic hero behavior, including manual controls and motion preferences.
    currentPath=`/${mode.locale}`;
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.goto(base+currentPath,{waitUntil:"networkidle"});
    const hero=page.locator(".qa-cinematic");
    if(await hero.count()!==1) fail(mode.name,"/","cinematic hero missing");
    else{
      const heading=await hero.locator("h1").innerText();
      await hero.locator('[data-scene-index="0"]').click();
      await hero.locator('[data-scene-control="previous"]').click();
      if(await hero.getAttribute("data-active-scene")!=="4") fail(mode.name,"/","previous scene did not wrap");
      await hero.locator('[data-scene-control="next"]').click();
      if(await hero.getAttribute("data-active-scene")!=="0") fail(mode.name,"/","next scene did not wrap");
      await hero.locator('[data-scene-index="2"]').click();
      if(await hero.getAttribute("data-active-scene")!=="2") fail(mode.name,"/","scene indicator failed");
      if(await hero.getAttribute("data-playing")!=="false") fail(mode.name,"/","manual selection did not pause");
      if(await hero.locator("h1").innerText()!==heading) fail(mode.name,"/","fixed headline changed with scene");
      if(!mode.mobile&&mode.locale==="en"){
        await hero.locator('[data-scene-control="play"]').click();
        await page.mouse.move(1,1);
        await page.waitForFunction(()=>document.querySelector(".qa-cinematic")?.getAttribute("data-playing")==="true",{},{timeout:3000});
        await page.waitForFunction(()=>document.querySelector(".qa-cinematic")?.getAttribute("data-active-scene")==="3",{},{timeout:8000});
      }
      await page.emulateMedia({reducedMotion:"reduce"});
      await page.waitForFunction(()=>document.querySelector('[data-scene-control="play"]')?.disabled===true,{},{timeout:3000});
      if(await hero.getAttribute("data-playing")!=="false") fail(mode.name,"/","reduced motion did not stop autoplay");
      await hero.locator('[data-scene-index="4"]').click();
      if(await hero.getAttribute("data-active-scene")!=="4") fail(mode.name,"/","manual navigation unavailable under reduced motion");
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
      if(overflow>2)fail(mode.name,"/","hero overflow "+overflow+"px");
      await page.emulateMedia({reducedMotion:"no-preference"});
    }



    // Actual media rendering: under reduced motion only the opening scene loads initially.
    currentPath=`/${mode.locale}`;
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto(base+currentPath,{waitUntil:"networkidle"});
    const mediaHero=page.locator(".qa-cinematic");
    const disclosure=mediaHero.locator(".qa-cinematic-disclosure");
    const expectedDisclosure=mode.locale==="ar"?"مشاهد فنية مولّدة بالذكاء الاصطناعي، وليست صورًا توثيقية.":"AI-generated artistic illustrations, not documentary photographs.";
    if(!(await disclosure.isVisible())||await disclosure.innerText()!==expectedDisclosure)fail(mode.name,"/","missing localized AI-media disclosure");
    const initial=await page.evaluate(()=>performance.getEntriesByType("resource").map(e=>new URL(e.name).pathname).filter(p=>p.startsWith("/media/cinematic/")&&p.endsWith(".webp")));
    const variant=mode.mobile?"mobile":"desktop";
    if(initial.some(p=>p!=="/media/cinematic/qatar-"+variant+".webp"))fail(mode.name,"/","unexpected initial cinematic image request: "+initial.join(", "));
    if(await mediaHero.locator(".qa-cinematic-media picture").count()!==1)fail(mode.name,"/","reduced-motion initial scene should mount only one picture");
    // Assert the controls and full disclosure are inside the opening viewport.
    await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
    const fold=await mediaHero.locator(".qa-cinematic-controls").evaluate(el=>{
      const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom,height:innerHeight};
    });
    if(fold.top<0||fold.bottom>fold.height+1)fail(mode.name,"/","cinematic controls below opening viewport: "+JSON.stringify(fold));
    const headlineTop=await mediaHero.locator("h1").evaluate(el=>el.getBoundingClientRect().top);
    const sceneIds=["qatar","infrastructure","energy","development","knowledge"];
    for(let i=0;i<sceneIds.length;i++){
      await mediaHero.locator('[data-scene-index="'+i+'"]').click();
      await page.waitForFunction(({index,variant,id})=>{
        const img=document.querySelector('[data-media-index="'+index+'"] img');
        return img instanceof HTMLImageElement&&img.complete&&img.naturalWidth>0&&img.currentSrc.endsWith("/"+id+"-"+variant+".webp");
      },{index:i,variant,id:sceneIds[i]},{timeout:10000});
      const layer=mediaHero.locator('[data-media-index="'+i+'"]');
      await layer.locator("img").evaluate(img=>img.decode());
      await page.waitForFunction(index=>{
        const hero=document.querySelector(".qa-cinematic");
        const layer=hero?.querySelector('[data-media-index="'+index+'"]');
        const img=layer?.querySelector("img");
        return hero?.getAttribute("data-visible-scene")===String(index)&&layer?.getAttribute("data-media-ready")==="true"&&img instanceof HTMLImageElement&&getComputedStyle(img).visibility==="visible"&&Number(getComputedStyle(layer).opacity)===1;
      },i,{timeout:10000});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const result=await layer.locator("img").evaluate(img=>({w:img.naturalWidth,h:img.naturalHeight,src:img.currentSrc}));
      if(result.w!==(mode.mobile?960:1672)||result.h!==(mode.mobile?540:941))fail(mode.name,"/","incorrect scene dimensions "+JSON.stringify(result));
      if(await mediaHero.getAttribute("data-active-scene")!==String(i))fail(mode.name,"/","wrong visible scene "+i);
      await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const currentTop=await mediaHero.locator("h1").evaluate(el=>el.getBoundingClientRect().top);
      if(Math.abs(currentTop-headlineTop)>2)fail(mode.name,"/","headline position changed between scenes: "+Math.abs(currentTop-headlineTop)+"px");
      await page.screenshot({path:`${outDir}/${mode.name}-cinematic-${sceneIds[i]}.png`});
    }
    // Simulate a slow scene request and ensure the already decoded opening art stays visible.
    if(!mode.mobile&&mode.locale==="en"){
      let release;
      const gate=new Promise(resolve=>{release=resolve});
      const routePattern="**/media/cinematic/energy-desktop.webp";
      await page.route(routePattern,async route=>{await gate;await route.continue()});
      try{
        await page.goto(base+currentPath,{waitUntil:"networkidle"});
        await page.waitForFunction(()=>document.querySelector('[data-media-index="0"]')?.getAttribute("data-media-ready")==="true");
        const incoming=page.waitForRequest(routePattern);
        await mediaHero.locator('[data-scene-index="2"]').click();
        await incoming;
        if(await mediaHero.getAttribute("data-visible-scene")!=="0")fail(mode.name,"/","previous art replaced before next scene decoded");
        release();
        await page.waitForFunction(()=>document.querySelector(".qa-cinematic")?.getAttribute("data-visible-scene")==="2",{},{timeout:10000});
      }finally{
        release();
        await page.unroute(routePattern);
      }
    }
    await page.emulateMedia({reducedMotion:"no-preference"});

    // Guided tour: actual native modal, keyboard dismissal, localized route contracts.
    currentPath=`/${mode.locale}`;
    await page.goto(base+currentPath,{waitUntil:"networkidle"});
    const launch=page.locator('[data-tour="open"]');
    const tour=page.locator(".qa-tour-dialog");
    if(await launch.count()!==1||await tour.count()!==1)fail(mode.name,"/","guided tour missing");
    else{
      if(await tour.isVisible())fail(mode.name,"/","tour must be opt-in");
      await launch.click();
      if(!(await tour.isVisible()))fail(mode.name,"/","tour did not open");
      if(await page.locator(".qa-cinematic").getAttribute("data-playing")!=="false")fail(mode.name,"/","cinematic motion did not pause on tour opening");
      const destinations=["/projects","/projects/doha-metro","/connections","/sources"];
      for(let i=0;i<destinations.length;i++){
        if(await tour.locator("[data-tour-step]").getAttribute("data-tour-step")!==String(i))fail(mode.name,"/","wrong tour step");
        if(await tour.locator('[data-tour="destination"]').getAttribute("href")!=="/"+mode.locale+destinations[i])fail(mode.name,"/","incorrect tour locale or destination");
        if(i===0&&!(await tour.locator('[data-tour="back"]').isDisabled()))fail(mode.name,"/","first step back not disabled");
        const fits=await tour.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1&&el.scrollWidth-el.clientWidth<=2});
        if(!fits)fail(mode.name,"/","guided tour viewport overflow");
        const offset=await tour.evaluate(el=>{const r=el.getBoundingClientRect();return {x:Math.abs(r.left+r.width/2-innerWidth/2),y:Math.abs(r.top+r.height/2-innerHeight/2)}});
        if(offset.x>2||offset.y>2)fail(mode.name,"/","guided tour not centered: "+JSON.stringify(offset));
        const shadow=await tour.locator("h2").evaluate(el=>getComputedStyle(el).textShadow);
        if(shadow!=="none")fail(mode.name,"/","guided tour text inherits hero shadow");
        if(i===1){
          await tour.locator('[data-tour="back"]').click();
          if(await tour.locator("[data-tour-step]").getAttribute("data-tour-step")!=="0")fail(mode.name,"/","tour back failed");
          await tour.locator('[data-tour="next"]').click();
        }
        await tour.locator('[data-tour="next"]').click();
      }
      if(await tour.isVisible())fail(mode.name,"/","finish did not close tour");
      if(!(await launch.evaluate(el=>document.activeElement===el)))fail(mode.name,"/","tour focus not restored");
      await launch.click();
      if(await tour.locator("[data-tour-step]").getAttribute("data-tour-step")!=="0")fail(mode.name,"/","tour did not reset");
      await page.keyboard.press("Escape");
      if(await tour.isVisible())fail(mode.name,"/","Escape did not dismiss");
      await launch.click();
      await tour.locator('[data-tour="skip"]').click();
      if(await tour.isVisible())fail(mode.name,"/","skip did not close");
      await launch.click();
      await page.screenshot({path:`${outDir}/${mode.name}-guided-tour.png`});
      await tour.locator('[data-tour="next"]').click();
      await Promise.all([page.waitForURL("**/"+mode.locale+"/projects/doha-metro"),tour.locator('[data-tour="destination"]').click()]);
      if(await page.locator("main h1").count()!==1)fail(mode.name,"/projects/doha-metro","guided destination missing");
    }

    // Expected 404.
    currentPath=`/${mode.locale}/release-candidate-missing-route`;
    const missing=await page.goto(base+currentPath,{waitUntil:"networkidle"});
    if(!missing||missing.status()!==404) fail(mode.name,"/404",`expected HTTP 404, got ${missing?.status()??"none"}`);

    // Release evidence screenshots.
    for(const [label,route] of screenshotRoutes){
      currentPath=`/${mode.locale}${route}`;
      await page.goto(base+currentPath,{waitUntil:"networkidle"});
      await page.screenshot({path:`${outDir}/${mode.name}-${label}.png`,fullPage:true});
    }

    await auditCorrectiveAccessibility(page,mode,base,outDir,fail,accessibilityMeasurements);
    await context.close();
  }
}finally{
  await browser.close();
}

const report={
  base,
  generatedAt:new Date().toISOString(),
  modes:modes.map(x=>({name:x.name,viewport:x.viewport})),
  screenshots:fs.readdirSync(outDir).filter(x=>x.endsWith(".png")).sort(),
  errors,
  accessibilityMeasurements,
};
fs.writeFileSync(`${outDir}/report.json`,JSON.stringify(report,null,2));

if(errors.length){
  console.error("RC browser/device QA failed:\n"+errors.map(x=>" - "+x).join("\n"));
  process.exit(1);
}
console.log(`RC browser/device QA passed: ${modes.length} modes, ${routes.length} critical routes each, ${report.screenshots.length} screenshots captured.`);
