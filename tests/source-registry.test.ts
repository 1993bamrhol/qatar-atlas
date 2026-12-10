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

import {projects} from "@/data/projects";
import {sourceHealthByUrl} from "@/data/source-health";

const wp07Supports = [
  {
    "slug": "doha-metro",
    "url": "https://visitqatar.com/intl-en/plan-your-trip/getting-around/doha-metro",
    "evidence": {
      "sourceKind": "SECONDARY_OFFICIAL",
      "sensitivity": "TIME_SENSITIVE"
    }
  },
  {
    "slug": "north-field-expansion",
    "url": "https://www.qatarenergy.qa/en/Sustainability/Pages/ClimateChangeAction.aspx",
    "evidence": {
      "sourceKind": "PRIMARY_OFFICIAL",
      "sensitivity": "TARGET",
      "reviewedOn": "2026-12-10"
    }
  },
  {
    "slug": "qatar-free-zones",
    "url": "https://qfz.gov.qa/authority/",
    "evidence": {
      "sourceKind": "PRIMARY_OFFICIAL",
      "sensitivity": "STABLE"
    }
  },
  {
    "slug": "digital-agenda-2030",
    "url": "https://qna.org.qa/en/news/news-details?date=27%2F02%2F2024&id=0088-ministry-of-communications-and-information-technology-launches-digital-agenda-2030",
    "evidence": {
      "sourceKind": "SECONDARY_OFFICIAL",
      "sensitivity": "TARGET"
    }
  },
  {
    "slug": "national-ai-initiatives",
    "url": "https://qna.org.qa/en/news/news-details?date=28%2F05%2F2025&id=qatars-knowledge-transformation-shaping-a-diversified-sustainable-economic-model",
    "evidence": {
      "sourceKind": "SECONDARY_OFFICIAL",
      "sensitivity": "HISTORICAL"
    }
  },
  {
    "slug": "national-ai-initiatives",
    "url": "https://www.mcit.gov.qa/-/media/mcit/documents/strategies/national_artificial_intelligence_strategy_for_qatar_2019_en.pdf",
    "evidence": {
      "sourceKind": "PRIMARY_OFFICIAL",
      "sensitivity": "HISTORICAL"
    }
  },
  {
    "slug": "national-ai-initiatives",
    "url": "https://qna.org.qa/en/news-bulletins-details?date=16%2F05%2F2024&id=0082-minister-of-communications-and-information-technology-highlights-arabic-ai-project-fanar",
    "evidence": {
      "sourceKind": "SECONDARY_OFFICIAL",
      "sensitivity": "HISTORICAL"
    }
  }
];

describe("WP07-A independent supporting evidence",()=>{
  it("preserves exactly seven supporting links with their independently scoped metadata",()=>{
    expect(projects.flatMap(project=>project.supportingSources??[])).toHaveLength(7);
    for(const {slug,url,evidence} of wp07Supports){
      const support=projects.find(project=>project.slug===slug)?.supportingSources?.find(source=>source.url===url);
      expect(support?.evidence).toStrictEqual(evidence);
      const entries=sourceRegistry.filter(entry=>entry.url===url);
      expect(entries).toHaveLength(1);
      expect(entries[0].roles).toContain("SUPPORTING_RECORD");
      expect(entries[0].records.find(record=>record.kind==="Project"&&record.id===slug)?.evidence).toStrictEqual(evidence);
      if(!("reviewedOn" in evidence)){
        expect(support?.evidence).not.toHaveProperty("reviewedOn");
        expect(entries[0].records.find(record=>record.kind==="Project"&&record.id===slug)?.evidence).not.toHaveProperty("reviewedOn");
      }
    }
  });
  it("keeps a shared QNA identity with separate primary and historical supporting metadata",()=>{
    const entries=sourceRegistry.filter(entry=>entry.url===replacement);
    expect(entries).toHaveLength(1);
    expect(entries[0].records.find(record=>record.id==="digital-agenda-2030")?.evidence).toStrictEqual({sourceKind:"SECONDARY_OFFICIAL",reviewedOn:"2026-12-06",sensitivity:"TARGET"});
    expect(entries[0].records.find(record=>record.id==="national-ai-initiatives")?.evidence).toStrictEqual({sourceKind:"SECONDARY_OFFICIAL",sensitivity:"HISTORICAL"});
    expect(entries[0].roles).toEqual(expect.arrayContaining(["PRIMARY_RECORD","SUPPORTING_RECORD"]));
  });
  it("keeps the 27 active source identities covered by unchanged health entries",()=>{
    const urls=sourceRegistry.map(entry=>entry.url);
    expect(urls).toHaveLength(27);
    expect(new Set(urls).size).toBe(27);
    expect([...urls].sort()).toEqual(Object.keys(sourceHealthByUrl).sort());
    for(const entry of sourceRegistry)expect(entry.access).toStrictEqual(sourceHealthByUrl[entry.url]);
  });
});
