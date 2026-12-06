# Source recovery — 2026-12-06

Access observations: GitHub Actions run 47568342319 (2026-12-05). The three QNA replacement/launch URLs returned HTTP 200 without redirect. The indexed article text was reviewed separately; the live HTTP probe alone does not verify the text or current factual claims.

Retired original source URLs (not aliases for QNA):
- https://www.mcit.gov.qa/en/about-us/digital-agenda-2030
- https://www.mcit.gov.qa/en/artificial-intelligence-committee/

Original access observations: HTTP 403 in the diagnostic runs and unsuccessful manual browser access reported by the owner on 2026-12-05. The historical exact alias https://www.mcit.gov.qa/en/nda → https://www.mcit.gov.qa/en/about-us/digital-agenda-2030 is preserved without identifying QNA as the same publication.

Replacement evidence:
- https://qna.org.qa/en/news/news-details?date=28%2F05%2F2025&id=qatars-knowledge-transformation-shaping-a-diversified-sustainable-economic-model — six pillars, 23 strategic initiatives, national development context, AI Committee decision number.
- https://qna.org.qa/en/news/news-details?date=27%2F02%2F2024&id=0088-ministry-of-communications-and-information-technology-launches-digital-agenda-2030 — MCIT launch and minister-reported approximate economic and employment targets for 2030.
- https://qna.org.qa/en/news/news-details?date=30%2F12%2F2025&id=qatar-views-ai-as-strategic-necessity-for-future-of-economy-institutions-society — committee responsibilities, MCIT role, national AI and GovAI alignment. Specific committee-to-agenda wording narrowed to GovAI-to-agenda. QNA reports are classified SECONDARY_OFFICIAL; original official strategy remains separately linked. No inference about the 2026 National AI Centre replacing the committee.

Prior audit records (preserved verbatim):
```ts
"https://www.mcit.gov.qa/en/about-us/digital-agenda-2030":{checkedOn:"2026-12-05",nextCheckOn:"2026-12-12",status:"REVIEW_REQUIRED",note:"Canonical Digital Agenda 2030 URL is the active source identity; legacy /en/nda is retained as an explicit alias. HTTP 403 observed from GitHub Actions on 2026-12-05. Public access and page content remain unconfirmed; manual review required. Owner reported that the expected page did not open in a manual browser check on 2026-12-05. Original URL remains under review; indexed material and alternative evidence do not establish current access.",noteAr:"الرابط القانوني للأجندة الرقمية 2030 هو هوية المصدر النشطة؛ ويُحتفظ بالمسار القديم /en/nda كاسم مستعار صريح. لوحظت استجابة HTTP 403 عبر GitHub Actions بتاريخ 5 ديسمبر 2026. لم يُحسم الوصول العام أو محتوى الصفحة؛ ويلزم تحقق يدوي. أفاد مالك المشروع بعدم نجاح فتح الصفحة المتوقعة يدويًا عبر المتصفح بتاريخ 5 ديسمبر 2026. يبقى الرابط الأصلي قيد المراجعة؛ ولا يثبت المحتوى المفهرس أو الدليل البديل إمكانية الوصول الحالي إليه."},
"https://www.mcit.gov.qa/en/artificial-intelligence-committee/":{checkedOn:"2026-12-05",nextCheckOn:"2026-12-12",status:"REVIEW_REQUIRED",note:"HTTP 403 after redirect observed from GitHub Actions on 2026-12-05. Public access and page content remain unconfirmed; manual review required. Owner reported that the expected page did not open in a manual browser check on 2026-12-05. Original URL remains under review; indexed material and alternative evidence do not establish current access.",noteAr:"لوحظت استجابة HTTP 403 بعد إعادة التوجيه عبر GitHub Actions بتاريخ 5 ديسمبر 2026. لم يُحسم الوصول العام أو محتوى الصفحة؛ ويلزم تحقق يدوي. أفاد مالك المشروع بعدم نجاح فتح الصفحة المتوقعة يدويًا عبر المتصفح بتاريخ 5 ديسمبر 2026. يبقى الرابط الأصلي قيد المراجعة؛ ولا يثبت المحتوى المفهرس أو الدليل البديل إمكانية الوصول الحالي إليه."},
```

No release authorization; all release gates remain applicable.
