import {describe,expect,it} from "vitest";
import {CINEMATIC_SCENES,SCENE_INTERVAL_MS,stepScene} from "@/lib/cinematic";
describe("cinematic scene engine",()=>{
  it("defines five uniquely identified bilingual scenes",()=>{
    expect(CINEMATIC_SCENES).toHaveLength(5);
    expect(new Set(CINEMATIC_SCENES.map(s=>s.id)).size).toBe(5);
    expect(CINEMATIC_SCENES.every(s=>s.en.length>0&&s.ar.length>0)).toBe(true);
    expect(SCENE_INTERVAL_MS*CINEMATIC_SCENES.length).toBe(30000);
  });
  it("wraps forward and backward without an invalid index",()=>{
    expect(stepScene(4,1)).toBe(0);
    expect(stepScene(0,-1)).toBe(4);
    expect(stepScene(2,1)).toBe(3);
  });
});
