import type {Locale} from "@/types";

export const TOUR_STEPS=[
  {id:"discover",path:"/projects",
    en:{title:"Discover the projects",body:"Start with the projects and programmes catalogue. Each record brings its context, documented facts and sources together.",action:"Open projects"},
    ar:{title:"تعرّف على المشاريع",body:"ابدأ بسجل المشاريع والبرامج. يجمع كل سجل سياقه وحقائقه الموثقة ومصادره في مكان واحد.",action:"افتح المشاريع"}},
  {id:"metro",path:"/projects/doha-metro",
    en:{title:"Explore Doha Metro",body:"Use the Doha Metro record to see how project facts, milestones, the operator and the primary source are presented together.",action:"Open Doha Metro"},
    ar:{title:"استكشف مترو الدوحة",body:"اطّلع على سجل مترو الدوحة لتتعرف على طريقة عرض حقائق المشروع ومحطاته والجهة المشغلة والمصدر الأساسي معًا.",action:"افتح سجل مترو الدوحة"}},
  {id:"connections",path:"/connections",
    en:{title:"Understand the connections",body:"The connections explorer links Doha Metro to Qatar Rail and Qatar National Vision 2030 through documented relationships. Open a relationship to inspect its evidence.",action:"Open connections"},
    ar:{title:"افهم الروابط",body:"يربط مستكشف الروابط مترو الدوحة بقطر ريل ورؤية قطر الوطنية 2030 من خلال علاقات موثقة. استعرض العلاقة للاطلاع على دليلها.",action:"افتح الروابط"}},
  {id:"sources",path:"/sources",
    en:{title:"Trace the evidence",body:"Use the source registry to find publishers, linked records and access-check dates. A source access check is distinct from a factual review.",action:"Open source registry"},
    ar:{title:"تتبّع الأدلة",body:"استخدم سجل المصادر للتعرف على الجهات الناشرة والسجلات المرتبطة وتواريخ فحص الوصول. فحص الوصول إلى المصدر يختلف عن مراجعة الحقائق.",action:"افتح سجل المصادر"}}
] as const;

export function tourStep(index:number,delta:-1|1){
  return Math.max(0,Math.min(TOUR_STEPS.length-1,index+delta));
}
export function tourHref(locale:Locale,index:number){
  return "/"+locale+TOUR_STEPS[Math.max(0,Math.min(TOUR_STEPS.length-1,index))].path;
}
