import {describe,expect,it} from "vitest";
import {resolveSourceUrlAlias} from "@/data/source-health";
import {sourceRegistry} from "@/data/source-registry";

const legacy="https://www.mcit.gov.qa/en/nda";
const canonical="https://www.mcit.gov.qa/en/about-us/digital-agenda-2030";
const unrelated="https://www.mcit.gov.qa/en/artificial-intelligence-committee/";
const replacement="https://qna.org.qa/en/news/news-details?date=28%2F05%2F2025&id=qatars-knowledge-transformation-shaping-a-diversified-sustainable-economic-model";
const launch="https://qna.org.qa/en/news/news-details?date=27%2F02%2F2024&id=0088-ministry-of-communications-and-information-technology-launches-digital-agenda-2030";

describe("source URL identity",()=>{
  it("resolves only the explicit Digital Agenda legacy alias",()=>{
    expect(resolveSourceUrlAlias(legacy)).toBe(canonical);
    expect(resolveSourceUrlAlias(canonical)).toBe(canonical);
    expect(resolveSourceUrlAlias(unrelated)).toBe(unrelated);
  });

  it("keeps distinct reviewed QNA sources and retires the unavailable MCIT identity",()=>{
    expect(sourceRegistry.filter(entry=>entry.url===replacement)).toHaveLength(1);
    expect(sourceRegistry.filter(entry=>entry.url===launch)).toHaveLength(1);
    expect(sourceRegistry.some(entry=>entry.url===canonical||entry.url===legacy)).toBe(false);
    expect(resolveSourceUrlAlias(replacement)).toBe(replacement);
    expect(resolveSourceUrlAlias(launch)).toBe(launch);
  });

  it("collapses legacy and canonical URLs before identity aggregation",()=>{
    const identities=new Map<string,number>();
    for(const url of [legacy,canonical]){
      const identity=resolveSourceUrlAlias(url);
      identities.set(identity,(identities.get(identity)??0)+1);
    }
    expect([...identities.keys()]).toEqual([canonical]);
    expect(identities.get(canonical)).toBe(2);
  });
});
