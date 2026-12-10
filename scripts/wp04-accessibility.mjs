// WP04: measure actual browser-rendered foreground/background pairs, not token presence.
export async function auditCorrectiveAccessibility(page, mode, base, outDir, fail, measurements) {
  const record = (route, message) => fail(mode.name, route, message);
  const visit = async route => {
    const path = "/" + mode.locale + route;
    const response = await page.goto(base + path, {waitUntil:"networkidle"});
    if (!response || response.status() !== 200) throw Error("WP04 navigation failed: " + path);
    return path;
  };
  const inspect = async (route, selector, label, minCount=1, focus=false) => {
    const locator = page.locator(selector);
    const rows = await locator.evaluateAll((elements, {label,focus}) => {
      const rgba = s => {
        const a = s.match(/[\d.]+/g)?.map(Number);
        if (!a || a.length < 3 || !/^rgba?\(/.test(s)) throw Error("Unsupported computed color: "+s);
        return [a[0],a[1],a[2],a[3]??1];
      };
      const over = (fg,bg) => {
        const a = fg[3]+bg[3]*(1-fg[3]);
        return a===0?[0,0,0,0]:[0,1,2].map(i=>(fg[i]*fg[3]+bg[i]*bg[3]*(1-fg[3]))/a).concat(a);
      };
      const background = el => {
        let color=[0,0,0,0];
        for(let node=el;node;node=node.parentElement){
          const style=getComputedStyle(node);
          if(style.backgroundImage!=="none") throw Error("Non-solid background in targeted measurement: "+label);
          color=over(color,rgba(style.backgroundColor));
          if(color[3]>=0.999999)return color;
        }
        return over(color,[255,255,255,1]);
      };
      const luminance = c => c.slice(0,3).map(v=>{const s=v/255;return s<=0.04045?s/12.92:((s+0.055)/1.055)**2.4;}).reduce((sum,v,i)=>sum+v*[0.2126,0.7152,0.0722][i],0);
      const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
      return elements.filter(el=>el.getClientRects().length&&getComputedStyle(el).visibility==="visible").map(el=>{
        const style=getComputedStyle(el), bg=background(focus?el.parentElement:el);
        const fg=over(rgba(focus?style.outlineColor:style.color),bg);
        const size=parseFloat(style.fontSize), weight=parseInt(style.fontWeight,10);
        const threshold=focus?3:(size>=24||(size>=18.6667&&weight>=700)?3:4.5);
        return {label,text:el.textContent.trim().slice(0,80),foreground:fg.slice(0,3),background:bg.slice(0,3),ratio:ratio(fg,bg),threshold,focusVisible:focus?el.matches(":focus-visible")&&style.outlineStyle!=="none"&&parseFloat(style.outlineWidth)>=2:undefined};
      });
    },{label,focus});
    if(rows.length<minCount)record(route,"Missing measurable "+label+": "+rows.length);
    for(const row of rows){
      measurements.push({mode:mode.name,route,...row});
      if(row.ratio<row.threshold||row.focusVisible===false)record(route,label+" contrast/focus failed: "+JSON.stringify(row));
    }
  };

  let path=await visit("");
  await inspect(path,".qa-hero .qa-badge--relationship","relationship / cinematic dark");
  await inspect(path,".qa-hero .qa-badge--verified","verification / verified dark");
  await inspect(path,".qa-connections .qa-badge--relationship","relationship / dark connections");
  await inspect(path,".qa-methodology .qa-card-label","muted / dark footer");
  path=await visit("/methodology");
  await inspect(path,".qa-evidence-grid .qa-badge--relationship","relationship / light",3);
  for(const status of ["verified","review_required","archived"]){
    await inspect(path,".qa-evidence-grid .qa-badge--"+status,"verification / "+status);
  }
  await inspect(path,".qa-evidence-grid article .qa-card-label","muted / warm and soft surfaces",2);
  await inspect(path,".qa-section--soft .qa-evidence-grid article p","muted / soft content",2);
  await inspect(path,".qa-evidence-grid aside p","muted / white cards",2);
  await page.screenshot({path:outDir+"/"+mode.name+"-wp04-methodology.png",fullPage:true});
  const contact=page.locator(".qa-institutional-contact");
  const links=contact.locator("a");
  if(await links.count()!==2)record(path,"contact link count must be 2");
  const expected=["contact@kovuneli.com","privacy@kovuneli.com"];
  for(let i=0;i<await links.count();i++){
    const link=links.nth(i);
    const state=await link.evaluate(el=>{
      const css=getComputedStyle(el),p=el.parentElement,pr=p.getBoundingClientRect();
      const rects=[...el.getClientRects()];
      return {href:el.getAttribute("href"),text:el.textContent,dir:el.querySelector("bdi")?.dir,marginTop:parseFloat(css.marginTop),display:css.display,decoration:css.textDecorationLine,contained:rects.length>0&&rects.every(r=>r.left>=pr.left-2&&r.right<=pr.right+2),paragraphWidth:p.scrollWidth-p.clientWidth};
    });
    if(state.href!=="mailto:"+expected[i]||state.text!==expected[i]||state.dir!=="ltr"||state.marginTop!==0||state.display!=="inline"||!state.decoration.includes("underline")||!state.contained||state.paragraphWidth>2)record(path,"Contact layout/semantics failed: "+JSON.stringify(state));
  }
  if(await contact.locator('a[href^="mailto:"]').count()!==2)record(path,"unexpected contact links");
  await inspect(path,".qa-institutional-contact .qa-contact-link","contact text",2);
  const nav=page.locator(".qa-evidence-grid .qa-text-link").last();
  if(await nav.count()!==1||await nav.evaluate(el=>parseFloat(getComputedStyle(el).marginTop))!==28)record(path,"navigation link spacing regressed");
  if(await links.count()===2){
    // Tab from the preceding actual navigation link, not synthetic focus on the tested link.
    await nav.focus();
    await page.keyboard.press("Tab");
    if(!(await links.nth(0).evaluate(el=>document.activeElement===el)))record(path,"Tab did not reach first contact link");
    await inspect(path,".qa-contact-link:focus-visible","contact keyboard focus",1,true);
    await page.keyboard.press("Tab");
    if(!(await links.nth(1).evaluate(el=>document.activeElement===el)))record(path,"Tab did not reach privacy link");
    await inspect(path,".qa-contact-link:focus-visible","privacy keyboard focus",1,true);
    await contact.scrollIntoViewIfNeeded();
    await page.screenshot({path:outDir+"/"+mode.name+"-wp04-contact.png"});
  }
  path=await visit("/connections");
  await inspect(path,".qa-graph-evidence .qa-badge--relationship","relationship / graph white");
  await inspect(path,".qa-graph-evidence article small","muted / graph white");
  path=await visit("/projects/north-field-expansion");
  await inspect(path,".qa-connection-grid .qa-badge--relationship","relationship / project white");
  path=await visit("/leadership/tamim-bin-hamad-al-thani");
  await inspect(path,".qa-connection-grid .qa-badge--relationship","relationship / leadership white");
  // Record exact computed ratios in CI logs as well as report.json; no token-only assertions.
  const grouped = new Map();
  for(const row of measurements.filter(m=>m.mode===mode.name)){
    const key=row.label+" | "+row.foreground.join(",") +" / "+row.background.join(",");
    const prev=grouped.get(key);
    if(!prev||row.ratio<prev.ratio)grouped.set(key,row);
  }
  for(const [key,row] of grouped)console.log("WP04 CONTRAST "+mode.name+" | "+key+" | "+row.ratio.toFixed(3)+":1 | minimum "+row.threshold+":1");
  console.log("WP04 measured "+measurements.filter(m=>m.mode===mode.name).length+" rendered samples in "+mode.name);
  // The previous assertions cover the affected text and actual contact controls, not full-site WCAG certification.
}
