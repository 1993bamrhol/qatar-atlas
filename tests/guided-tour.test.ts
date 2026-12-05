import {describe,expect,it} from "vitest";
import {TOUR_STEPS,tourStep,tourHref} from "@/lib/guided-tour";
import {getProject} from "@/data/projects";
import {graphEdges} from "@/data/connections";

describe("guided tour",()=>{
  it("contains four unique bilingual steps with existing destinations",()=>{
    expect(TOUR_STEPS.map(s=>s.id)).toEqual(["discover","metro","connections","sources"]);
    expect(TOUR_STEPS.map(s=>s.path)).toEqual(["/projects","/projects/doha-metro","/connections","/sources"]);
    expect(TOUR_STEPS.every(s=>[s.en,s.ar].every(t=>t.title&&t.body&&t.action))).toBe(true);
    expect(getProject("doha-metro")).toBeDefined();
    expect(graphEdges.filter(e=>e.to==="doha-metro"&&["qatar-rail","qnv2030"].includes(e.from)&&e.relationship==="DIRECT")).toHaveLength(2);
  });
  it("bounds step navigation without wrapping",()=>{
    expect(tourStep(0,-1)).toBe(0);
    expect(tourStep(0,1)).toBe(1);
    expect(tourStep(3,1)).toBe(3);
    expect(tourStep(3,-1)).toBe(2);
  });
  it("keeps the locale for every destination",()=>{
    for(const locale of ["en","ar"] as const){
      TOUR_STEPS.forEach((step,i)=>expect(tourHref(locale,i)).toBe("/"+locale+step.path));
    }
  });
});
