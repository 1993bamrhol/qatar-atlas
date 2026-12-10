import {describe,expect,it} from "vitest";
import {readFileSync,readdirSync} from "node:fs";
import {createHash} from "node:crypto";
import {CINEMATIC_SCENES} from "@/lib/cinematic";
import manifest from "@/docs/cinematic-media-manifest.json";

describe("approved cinematic media",()=>{
  it("matches every approved image hash, byte count and WebP budget",()=>{
    const root="public/media/cinematic/";
    expect(manifest.assets).toHaveLength(10);
    expect(readdirSync(root).filter(file=>file.endsWith(".webp")).sort()).toEqual(manifest.assets.map(a=>a.file).sort());
    for(const scene of CINEMATIC_SCENES){
      for(const variant of ["desktop","mobile"]){
        const file=scene.id+"-"+variant+".webp";
        const asset=manifest.assets.find(a=>a.file===file);
        expect(asset).toBeDefined();
        if(!asset)throw Error("Missing asset manifest entry "+file);
        const data=readFileSync(root+file);
        expect(data.length).toBe(asset.bytes);
        expect(data.length).toBeLessThanOrEqual(variant==="desktop"?220000:100000);
        expect(data.toString("ascii",0,4)).toBe("RIFF");
        expect(data.toString("ascii",8,12)).toBe("WEBP");
        expect(createHash("sha256").update(data).digest("hex")).toBe(asset.sha256);
      }
    }
  });
});
