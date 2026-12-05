# Cinematic homepage — media register / سجل الأصول البصرية

Status: development preparation only; not release authorization.
Review date: 2026-12-06 (Asia/Riyadh).
Approved concept: five scenes, six seconds each, 1.2-second crossfade, fixed bilingual copy, manual controls and reduced-motion support.

## Candidate photographs — NOT CLEARED FOR PUBLICATION

| Scene | Exact candidate and source | Author / capture date | Declared photograph license | Remaining clearance |
|---|---|---|---|---|
| 01 Qatar / قطر | [Doha Skyline 01.jpg](https://commons.wikimedia.org/wiki/File:Doha_Skyline_01.jpg) | Zairon / 2023-01-15 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Architecture and other depicted-work rights; full visual review. |
| 02 Infrastructure / البنية التحتية | [Doha Metro Red Line.jpg](https://commons.wikimedia.org/wiki/File:Doha_Metro_Red_Line.jpg) | Randwick / 2024-01-30 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Review depicted works, identifiable persons, logos, interior restrictions and crop suitability. |
| 03 Energy / الطاقة | [Ras Laffan LNG terminal in 2012.jpg](https://commons.wikimedia.org/wiki/File:Ras_Laffan_LNG_terminal_in_2012.jpg) | Matthew Smith / 2012-09-02 | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | Review original Flickr publication and depicted-work rights. Historical image, not a current capacity or operational-status illustration. |
| 04 Development / التنمية | [Overhead view of Hamad Port.png](https://commons.wikimedia.org/wiki/File:Overhead_view_of_Hamad_Port.png) | Ministry of Transport (MOT) Qatar / 2023-08-06 | Commons reports [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Verify original [video](https://www.youtube.com/watch?v=9lHg3forHu4) and licensor authority; permission and image quality review. |
| 05 Connected knowledge / المعرفة المترابطة | `public/media/cinematic/connected-knowledge.svg` | Original KOVUNELI implementation artwork / 2026-12-06 | Created for this project, no imported visual assets | Review design and owner approval before publication. Abstract decorative illustration, not a factual network. |

All external candidates remain outside the repository's public media folder. No external hotlinks, copied government materials or portraits are approved. Licenses recorded above are declarations on file pages, not a determination that all depicted-subject rights have been cleared. See [Qatar Law No. 7 of 2002, WIPO Lex](https://www.wipo.int/wipolex/en/legislation/details/3567) and [Commons territorial guidance](https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/Qatar).

## Acceptance and provenance
- Record each final asset's exact source, author, license, authorization evidence if needed, original capture date, derivative changes, file size and hash.
- Provide accessible bilingual credits on the site; no implication of institutional endorsement.
- Store cleared optimized derivatives locally. No third-party image requests, cookies or tracking.
- Proposed budget: 1920px desktop WebP <= 220 KB; 960px mobile WebP <= 100 KB per photographic scene; validate actual quality and bytes. These are proposed additional media budgets, not measured results.
- Load opening image first; prepare next slide only; no background video. Maintain keyboard-operable pause/resume and previous/next, preserve reduced-motion settings.
- No false representation of a specific real place, no generated portrait, no invented factual graph. The fifth graphic has no geographic or relationship semantics.
- Do not wire uncleared assets into homepage; retain current hero until the scene pack and controls are ready for QA.

## العربية
الصور الأربع مرشحات وليست مواد معتمدة للنشر. يجب حسم حقوق المصور والأعمال الظاهرة في الصور قبل الاستخدام، وتوثيق الإسناد والتعديلات. المشهد الخامس رسم تجريدي أصلي للمنصة، ولا يعبّر عن علاقات فعلية أو إحداثيات جغرافية. لا يتضمن هذا التحديث تغييرًا في الواجهة الحالية أو تصريحًا بالإطلاق.

## Engine preview implementation
The five-scene engine uses four CSS-only abstract decorative backgrounds plus the original connected-knowledge SVG. These are explicitly labelled abstract illustrations in EN/AR, not photographic representations of Qatar. No candidate photograph has been imported or approved. The original projects and timeline CTAs remain operational; the Guided Tour is a separate implementation slice. Preview QA covers manual wrap, fixed text, auto advance, pause and reduced motion. Final photographic asset clearance and visual review remain release blockers.

## Guided tour implementation
Optional native dialog, four bilingual steps, real locale-preserving routes, back/next/skip/finish/Escape, focus return, and cinematic playback paused during the tour. Opening a destination exits the tour. The former timeline CTA remains available as a text link. No persistent state or analytics; no external media added. Browser QA includes modal screenshots in all four modes. Photo clearance and final human visual review still required.
