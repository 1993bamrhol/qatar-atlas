import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {describe,expect,it} from "vitest";
import {EvidenceMetadata} from "@/components/ui/evidence-metadata";

describe("EvidenceMetadata",()=>{
  it("does not invent a review-date row when reviewedOn is absent",()=>{
    const html=renderToStaticMarkup(createElement(EvidenceMetadata,{
      evidence:{sourceKind:"PRIMARY_OFFICIAL",sensitivity:"STABLE"},
      locale:"en",
      showSourceKind:true
    }));
    expect(html).toContain("Source type");
    expect(html).toContain("PRIMARY OFFICIAL");
    expect(html).toContain("Time sensitivity");
    expect(html).not.toContain("Evidence review date");
    expect(html).not.toContain("<time");
  });

  it("shows reviewedOn but hides source kind when showSourceKind is false",()=>{
    const html=renderToStaticMarkup(createElement(EvidenceMetadata,{
      evidence:{sourceKind:"PRIMARY_OFFICIAL",reviewedOn:"2026-09-28",sensitivity:"HISTORICAL"},
      locale:"en"
    }));
    expect(html).toContain("Evidence review date");
    expect(html).toContain('dateTime="2026-09-28"');
    expect(html).toContain("HISTORICAL");
    expect(html).not.toContain("Source type");
  });

  it("renders Arabic evidence labels without changing semantics",()=>{
    const html=renderToStaticMarkup(createElement(EvidenceMetadata,{
      evidence:{sourceKind:"PRIMARY_OFFICIAL",reviewedOn:"2026-09-28",sensitivity:"STABLE"},
      locale:"ar",
      showSourceKind:true
    }));
    expect(html).toContain("بيانات مراجعة الدليل");
    expect(html).toContain("نوع المصدر");
    expect(html).toContain("مصدر رسمي أولي");
    expect(html).toContain("تاريخ مراجعة الدليل");
    expect(html).toContain("الحساسية الزمنية");
    expect(html).toContain("مستقر");
    expect(html).toContain('dateTime="2026-09-28"');
  });
});

import {projects} from "@/data/projects";
import {projectsAr} from "@/data/projects-ar";
import {mapRecords} from "@/data/map";
import {mapRecordAr} from "@/data/map-ar";
import {graphEdges} from "@/data/connections";

const wp07Map = [
  {
    "id": "hia",
    "en": "QFZ identifies Ras Bufontas as the airport free zone connected to Hamad International Airport. This establishes geographic context, not an exact public coordinate.",
    "ar": "تحدد هيئة المناطق الحرة راس بوفنطاس باعتبارها منطقة المطار الحرة المرتبطة بمطار حمد الدولي. ويثبت ذلك سياقًا جغرافيًا، وليس إحداثية عامة دقيقة."
  },
  {
    "id": "ras-bufontas",
    "en": "QFZ describes Ras Bufontas as a 4 km² airport free zone adjacent to Hamad International Airport. The area figure describes the free zone and does not establish its precise boundaries or a verified public coordinate.",
    "ar": "تصف هيئة المناطق الحرة راس بوفنطاس بأنها منطقة حرة بمساحة 4 كم² بجوار مطار حمد الدولي. ويخص رقم المساحة المنطقة الحرة، ولا يثبت حدودها الدقيقة أو إحداثية عامة موثقة."
  }
];
const wp07Relations = [
  {
    "label": "Ministry of Communications and Information Technology",
    "en": "QNA’s December 2025 report describes MCIT’s leadership of national AI efforts and the government AI adoption programme.",
    "ar": "يصف تقرير قنا الصادر في ديسمبر 2025 دور الوزارة في قيادة الجهود الوطنية للذكاء الاصطناعي وبرنامج تبنيه على مستوى الحكومة."
  },
  {
    "label": "Digital Agenda 2030",
    "en": "QNA’s December 2025 report documents MCIT’s stated alignment of GovAI with Digital Agenda 2030.",
    "ar": "يوثق تقرير قنا الصادر في ديسمبر 2025 تأكيد الوزارة توافق برنامج GovAI مع الأجندة الرقمية 2030."
  },
  {
    "label": "Qatar National Vision 2030",
    "en": "QNA’s December 2025 report describes national AI adoption in support of Digital Agenda 2030 and Qatar National Vision 2030.",
    "ar": "يصف تقرير قنا الصادر في ديسمبر 2025 جهود تبني الذكاء الاصطناعي الوطنية في إطار دعم الأجندة الرقمية 2030 ورؤية قطر الوطنية 2030."
  }
];
const wp07Express = [
  {
    "old": "Programme scale",
    "label": "Published expected road scope",
    "value": "About 800 km",
    "arLabel": "نطاق الطرق المتوقع وفق المصدر",
    "arValue": "نحو 800 كم"
  },
  {
    "old": "Projects",
    "label": "Projects in published scope",
    "value": "30+",
    "arLabel": "المشاريع ضمن النطاق المنشور",
    "arValue": "أكثر من 30"
  },
  {
    "old": "Contracts",
    "label": "Contracts in published scope",
    "value": "46",
    "arLabel": "العقود ضمن النطاق المنشور",
    "arValue": "46"
  }
];
const project=(slug:string)=>projects.find(item=>item.slug===slug)!;

describe("WP07-A exact released values and preservation",()=>{
  it("keeps the approved bilingual map summaries and geographic invariants",()=>{
    for(const {id,en,ar} of wp07Map){
      expect(mapRecords.find(record=>record.id===id)?.summary).toBe(en);
      expect(mapRecordAr[id].summary).toBe(ar);
    }
    expect(mapRecords.map(record=>[record.id,record.canvas.x,record.canvas.y])).toEqual([["doha",58,47],["lusail",59,29],["hamad-port",67,66],["hia",62,52],["umm-al-houl",65,70],["ras-bufontas",65,49]]);
    expect(mapRecords.every(record=>record.geoStatus==="AREA_VERIFIED"&&record.publicPin===false)).toBe(true);
    expect(mapRecords.find(record=>record.id==="doha")).not.toHaveProperty("evidence");
    expect(mapRecords.find(record=>record.id==="hia")?.evidence).toStrictEqual({sourceKind:"PRIMARY_OFFICIAL",sensitivity:"STABLE"});
    expect(mapRecords.find(record=>record.id==="ras-bufontas")?.evidence?.reviewedOn).toBe("2026-09-28");
  });
  it("uses only the approved historical bilingual AI qualifications",()=>{
    const ai=project("national-ai-initiatives"),ar=projectsAr[ai.slug];
    expect(ai.facts?.find(fact=>fact.label==="AI Committee")?.value).toBe("Established under Cabinet Decision No. 10 of 2021; current legal and institutional status not conclusively established.");
    expect(ar.facts?.["AI Committee"]?.[1]).toBe("أُنشئت بموجب قرار مجلس الوزراء رقم 10 لسنة 2021؛ ولم يُحسم وضعها القانوني والمؤسسي الحالي بصورة قاطعة.");
    expect(ai.sourceNotes?.[0]).toBe("Qatar established the Artificial Intelligence Committee under Cabinet Decision No. 10 of 2021. Official reporting in 2025 documented its role in coordinating implementation of the national AI strategy and government AI initiatives.");
    expect(ar.sourceNotes?.[0]).toBe("أنشأت قطر لجنة الذكاء الاصطناعي بموجب قرار مجلس الوزراء رقم 10 لسنة 2021. ووثقت التقارير الرسمية في عام 2025 دورها في تنسيق تنفيذ الاستراتيجية الوطنية للذكاء الاصطناعي والمبادرات الحكومية ذات الصلة.");
    expect(ai.sourceNotes).toHaveLength(3);
    expect(ar.sourceNotes).toHaveLength(3);
    expect(ai.relationships).toHaveLength(3);
    for(const {label,en,ar:noteAr} of wp07Relations){
      expect(ai.relationships.find(relation=>relation.label===label)).toMatchObject({type:"DIRECT",note:en});
      expect(ar.relationships?.[label]?.note).toBe(noteAr);
    }
    expect(ai.evidence.verifiedOn).toBe("2026-12-06");
  });
  it("uses expected expressway scope and exact Arabic lookup keys",()=>{
    const expr=project("expressway-programme"),ar=projectsAr[expr.slug];
    expect(expr.summary).toBe("Ashghal's national expressway programme, described in its published material as delivering an integrated road and utilities network across Qatar. Published scope figures represent expected programme delivery rather than verified completed works.");
    expect(ar.summary).toBe("برنامج الطرق السريعة الوطني التابع لهيئة الأشغال العامة، والذي تصفه موادها المنشورة بأنه يستهدف توفير شبكة متكاملة من الطرق والمرافق في قطر. وتمثل أرقام النطاق المنشورة الأعمال المتوقع تنفيذها ضمن البرنامج، وليست حصرًا موثقًا للأعمال المنجزة.");
    for(const {old,label,value,arLabel,arValue} of wp07Express){
      expect(expr.facts?.find(fact=>fact.label===label)?.value).toBe(value);
      expect(expr.facts?.some(fact=>fact.label===old)).toBe(false);
      expect(ar.facts?.[label]).toEqual([arLabel,arValue]);
      expect(ar.facts).not.toHaveProperty(old);
    }
    expect(expr.status).toBe("Active programme");
    expect(ar.status).toBe("برنامج قائم");
    expect(expr.evidence.verifiedOn).toBe("2026-09-26");
  });
  it("preserves attributed tram ridership and separates LNG targets",()=>{
    const tram=project("lusail-tram"),qe=project("north-field-expansion");
    expect(tram.facts?.find(fact=>fact.label==="Ridership")?.value).toBe("5.5M+ since 2022 · GCO published figure");
    expect(projectsAr[tram.slug].facts?.Ridership).toEqual(["الركاب","أكثر من 5.5 مليون منذ 2022 · رقم منشور من مكتب الاتصال الحكومي"]);
    expect(tram.evidence.verifiedOn).toBe("2026-09-26");
    expect(qe.supportingSources?.find(source=>source.url==="https://www.qatarenergy.qa/en/Sustainability/Pages/ClimateChangeAction.aspx")?.note).toBe("QatarEnergy's sustainability page records a separate 160 MTPA capacity aim for post-2030, distinct from the 142 MTPA end-2030 North Field target.");
    expect(projectsAr[qe.slug].supportingSources?.["QatarEnergy · Climate Change Action"]?.note).toBe("تسجل صفحة الاستدامة لدى قطر للطاقة هدفًا منفصلًا للطاقة الإنتاجية يبلغ 160 مليون طن متري سنويًا لما بعد 2030، وهو متميز عن هدف حقل الشمال البالغ 142 مليون طن متري سنويًا بنهاية 2030.");
    expect(qe.evidence).toStrictEqual({sourceKind:"PRIMARY_OFFICIAL",verifiedOn:"2026-09-27",sensitivity:"TARGET"});
    expect(qe.facts?.find(fact=>fact.label==="NFW target")?.value).toBe("142 MTPA by end-2030");
  });
  it("changes only the authorized four graph dates and retains all DIRECT edges",()=>{
    expect(graphEdges).toHaveLength(11);
    for(const edge of graphEdges){
      expect(edge.relationship).toBe("DIRECT");
      expect(edge.evidenceMeta.verifiedOn).toBe(["e2","e4","e7","e8"].includes(edge.id)?"2026-12-10":"2026-09-26");
    }
    expect(projects.map(p=>[p.slug,p.evidence.verifiedOn])).toEqual([["doha-metro","2026-09-26"],["lusail-tram","2026-09-26"],["expressway-programme","2026-09-26"],["north-field-expansion","2026-09-27"],["hamad-port","2026-09-26"],["hamad-international-airport","2026-09-26"],["lusail-city","2026-09-26"],["qatar-free-zones","2026-09-26"],["digital-agenda-2030","2026-12-06"],["national-ai-initiatives","2026-12-06"]]);
  });
});
