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

## Approved AI-generated cinematic set — 2026-12-06 (Asia/Riyadh)

The project owner approved the five original generated concept-art scenes in the project conversation. This supersedes the four photographic candidates and the earlier abstract-only preview direction for the intended final media set; the previous candidate record remains as historical provenance. No third-party photographs, government video, official portraits or real-world factual evidence are approved or imported by this decision.

| Scene | Desktop WebP (bytes) | Mobile WebP (bytes) |
|---|---:|---:|
| qatar | 199250 | 80058 |
| infrastructure | 213134 | 89840 |
| energy | 176752 | 72402 |
| development | 169698 | 68864 |
| knowledge | 155200 | 63872 |

All ten derivatives were created from the approved 1672 × 941 PNG source images, using WebP quality 88, with desktop dimensions unchanged and mobile resized to 960 × 540. No upscaling. Total desktop bytes 914034; total mobile bytes 375036. All individually within the 220000/100000 byte budgets.

The archive `KOVUNELI_Cinematic_Media_WebP.zip` is saved in the project owner's personal Library at `/KOVUNELI/Cinematic Media V1.1/`. It contains ten WebP files and a manifest with SHA-256 hashes of the source and derivative files. The archive is not yet present in GitHub. Its intended extracted destination is `public/media/cinematic/`; keep the existing SVG. The connected GitHub API currently has no direct local binary upload path; do not reference the images until all files have been uploaded and verified against the manifest.

Required visible disclosure (all five scenes):
- EN: AI-generated artistic illustrations, not documentary photographs.
- AR: مشاهد فنية مولّدة بالذكاء الاصطناعي، وليست صورًا توثيقية.

The four place-themed scenes are fictional artistic composites, not representations of the exact Doha skyline, Doha Metro, Ras Laffan or Hamad Port. The knowledge scene is symbolic, not a factual graph. Keep captions thematic, never label artwork as real imagery or infer evidence, operational status, dimensions or locations. No changes to the canonical content, relationships, geographic records, or release authorization. Complete image integrity verification, responsive cropping, actual load measurements, disclosure EN/AR, and Technical QA plus Release Visual QA and human visual review before any release.

Current stage: approved art and optimized asset archive ready; repository binary transfer pending; homepage remains on abstract illustrations until the integration is complete.

## Repository integration — 2026-12-06 (Asia/Riyadh)

Owner upload commit `df6c8a8cd9c64c2d49817809912df2af999cd195` contains exactly ten approved WebP derivatives and the existing SVG. Git blob IDs were independently computed from the local approved files (SHA-1 of Git blob header plus bytes) and matched the repository listings 10/10. Local derivative dimensions were checked using image decoding. The original SHA-256 manifest is retained at `docs/cinematic-media-manifest.json` and checked in the focused test suite; no manifest in the public directory is needed.

Final media integration replaces the abstract preview backgrounds with the approved AI-generated artwork, retaining abstract CSS fallback and the existing original SVG file. Responsive native picture sources select a 960px mobile or 1672px desktop WebP. Only the opening scene is initially mounted; visited scenes stay mounted for crossfades; autoplay prepares the next scene after the active image loads. Manual navigation loads the selected scene. Reduced motion disables autoplay and automatic prefetch. The Arabic artistic compositions are mirrored, as in the prior abstract preview, to preserve text-safe space; these are explicitly fictional visualizations and not geographic evidence. No external requests, factual data changes, cookies, or added dependencies.

The bilingual disclosure is visible at all times beside the scene controls. Browser QA now checks each actual image's successful decode, responsive variant, dimensions, disclosure and initial reduced-motion loading, and captures all five scenes in all four viewport/locale combinations. The prior photographic candidates are retired, not cleared for use. Human visual review and new QA on the integration SHA remain pending. No production release is authorized.

## Cinematic visual polish — 2026-12-06

Manual review of the 2824a5e browser evidence found three desktop Arabic scene captures with fallback art, off-center native tour dialogs in all four modes, and clipped English desktop first-fold controls. The mobile image treatment was also dark. The exact cause of the fallback captures is not independently isolated; the fix explicitly gates scene visibility on successful image decoding, retains the previous rendered artwork during loading, keeps a CSS fallback on actual failure and waits for painted layers before recording visual evidence. This also delays the six-second autoplay dwell until the selected scene is settled. Modal positioning is explicit, first-fold spacing is reduced and mobile artwork is less dark without removing the disclosure or controls. New browser assertions cover scene paint readiness, slow-image behavior, modal center and first-fold controls. No changes to assets, data, sources, dependencies or production. Final visual approval remains pending new QA and review of its actual screenshots.

## Visual acceptance follow-up — 2026-12-06
On c1f39d0, both QA workflows passed (19 focused tests; 36 screenshots; 0 npm audit vulnerabilities; 103 KB shared First Load JS). Review of the 24 scene/modal screenshots confirmed all approved scenes visible in both locales, centered dialogs and first-fold controls. Review of the remaining 12 full-page captures found no obvious new layout regression at overview scale. Two small mobile polish issues remained: inherited hero text-shadow in the light dialog, and slight vertical headline movement when a longer scene label wrapped. This change isolates modal text-shadow and reserves a consistent two-line scene-title and three-line disclosure area on mobile. New browser assertions check headline position stability and absence of modal text-shadow. No new assets, dependencies, factual changes or production changes. Final approval remains pending QA and screenshot review of this follow-up commit.
