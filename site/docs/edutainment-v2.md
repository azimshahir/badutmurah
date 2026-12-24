# Badutmurah.my Edutainment — Year 1 local review
Review branch only. Do not merge or deploy before the owner reviews the playable UI
and curriculum mapping. No existing pricing, booking, WhatsApp, sitemap, Cloudflare
or Search Console settings are modified.

## Scope and curriculum
The catalogue has 8 stages × 9 distinct one-word missions (72 entries). Only the
nine Year 1 missions have local preview routes. Other stages are **planned**, not
dead/pretend game links. Ages 1–3 are caregiver-led offline activities, not screen games.
Primary cohort 2027: Year 1 KP2027; Years 2–6 KSSR Revised 2017 pending transition.
[Official KPM announcement](https://www.moe.gov.my/dokumen-kurikulum-persekolahan-2027);
[transitional circular](https://www.moe.gov.my/spi-kpm-bil7-2026-pelaksanaan-kurikulum-persekolahan-2027-peringkat-pendidikan-rendah).

| Game | Subject | KP2027 standard / status | Mechanics |
|---|---|---|---|
| Barisan | Matematik | 1.1.4 | 9 progressive customer-queue rounds, ordinals through tenth, front direction, before/after, two targets |
| Cukup | Matematik | 1.2.1 | 9 progressive one-digit number-bond rounds, counters + ten-frame, free decomposition, different pair |
| Syiling | Matematik | 3.1.1 | Recognise denominations using original play cards, sen vs RM; not currency reproductions |
| Suku | BM SK | 4.2.1 | Syllable assembly with removable tokens and distractors |
| Ayat | BM SK | 4.2.2 | Assemble sentences; not handwriting assessment |
| Match | English | Practice draft, DK code not confirmed | Picture/word/number recognition, later multiple-feature clue |
| Kad | Alam dan Manusia | 1.1.15 | Three-step greeting card creation (colour, stamps, greeting); no right/wrong art grading |
| Alam | Alam dan Manusia | 4.1.1–4.1.3 | Living/non-living, characteristics and basic needs |
| Sambung | Pendidikan Islam (Jawi) | Practice draft, DK code not confirmed | Recognise initial/final joining forms, right-to-left text; not pronunciation or Qur'an assessment |

Verified codes use curriculum documents linked from the mission's parent details.
Source links to available published copies are stored in the catalogue.
Match/Sambung display explicit practice-draft badges; require the official document
and content/proficient language review before public publication. This is an
independent practice resource, not KPM-approved or endorsed. Other cohort standards
must be individually checked before those games are published.

## Implementation
- Simple static Astro hub at /edutainment/ and /ms/edutainment/, preserving the existing Navbar, Footer, cream background, pastel cards and rounded pink buttons; no custom hero or alternate branding.
- Per-game static routes lazily load the shared runtime only when opened. The hub
  loads only lightweight stage/subject filtering; future stage cards have no fake link.
- Original vector character, queue shoppers, apples, play money and balloon art;
  native touch/keyboard buttons, no forced dragging or timer; hints and retry.
- Same-origin code/assets; locally hosted Quicksand and Baloo 2 fonts (OFL licences included) preserve site typography. No ad, analytics, sign-in, DB, account,
  mic, user names, uploaded files or persistence. Local card printing is an explicit
  optional action. Links to curriculum references are only opened when clicked.
- Progress is session-only. Retry does not penalise scores. Games are noindex during review.
- No release to Cloudflare via this branch.

## QA
Build/test: `npm ci && npm run build && node --test tests/*.test.mjs`.
The automated static/content suite checks 72 entries and one-word names, mapping/draft
status, queue direction/positions, number-bond constraints, answer keys,
all 18 game locale routes, and no remote resource tags or messaging widgets.
The existing sales site/regression tests must remain green.

## Year 2 review (KSSR Semakan 2017)
Year 2 has nine more real playable previews, bringing the total to 18; the remaining 54 catalogue entries are planned. Maths mappings follow the KPM Dokumen Penjajaran KSSR Edisi 3 and preserve original DSKP links for comparison.
- Ribuan: DPK 1.2.1, DSKP 1.4.1/1.4.2. Interactive 100/10/1 blocks and value of highlighted digits; maximum 1,000.
- Pesanan: DPK 2.1.1/2.2.1, original DSKP 2.1.1/2.2.1 and two-operand daily-context 2.5.2. Choose operations and compute answers; DPK supports up to three operands, results ≤1,000.
- Juruwang: DPK 4.3.1 and original DSKP 4.3.1. Assemble change using integer-sen play-money denominations, maximum RM100.
- Jam: DPK 5.1.1/5.1.2; original DSKP 5.1.1–5.1.4. Hand setting and analog reading at five-minute increments.
- Haiwan: original DSKP Sains 4.1.1; sort eggs/live birth.
- Wau: original DSKP PSV 1.1.2/3.1.1; freely select contrasting colours, repeat motifs, select tail. No aesthetic grading.
- Lengkap, Quest and Eja: practice previews pending exact year-specific standard verification and language review; no claim of official KPM alignment.
All missions have no account, storage, analytics, external resource requests, ads or data collection. Existing site design, Year 1 games and unrelated pages preserved. No production publish.

## Tactile play and music review
All eighteen Year 1/2 games now support pointer drag or direct movement.
- Queue characters and answer cards drag into visible trays; fruit moves into/out of baskets. Language tokens drag to the next answer slot and back. Art stickers/motifs can be repositioned.
- Year 2 place-value blocks, number/operator tiles, money cards, word blanks, English evidence and animal categories are genuine drop targets. The analog clock hands can be moved directly during setting tasks.
- Native buttons/tap and keyboard remain equivalent alternatives (including controls for students who cannot drag); touch-action is disabled only on drag handles. A small ghost follows the pointer; correct checking and hints remain unchanged.
- Original local synthesized background loop starts only when the user enables sound. Visible mute and volume settings; navigation/route disposal stops the audio, and every new game defaults silent. No external assets or permissions.

## Year 3 creative mini-worlds (KSSR Semakan 2017)
Nine further bilingual game previews; 27/72 playable preview entries and 45 planned. The published KPM DPK Edisi 3 and original DSKP document copies provide the referenced learning standards. This is independent guided practice, not an official KPM assessment or endorsement.
- Kilang: DPK Matematik 2.2.1; group/redistribute packs on the factory conveyor, including groups of 10 and 100.
- Pizza: DPK 3.1.1 and 3.1.3; partition equal sectors and directly select/paint slices with a pointer sweep; equivalent fractions plus same-denominator arithmetic. Native slice controls/keyboard equivalent.
- Tempoh: DPK 5.1.1 and 5.2.1; move a timeline marker across hour boundaries and add/subtract elapsed minutes, including combined durations. A range input handles pointer/keyboard.
- Runcit: DPK 4.1.1/4.1.2; choose goods and quantities, total the basket, subtract fixed discount and make change in integer sen.
- Petunjuk: original DSKP BM SK 2.2.1; reveal scene clues, collect evidence and identify main idea. Malay text intentionally retained even in English interface.
- Builder: DPK English SK 4.3.1/4.3.3 guided sentence construction; rearrange train wagons and punctuation. Not handwriting or independent writing assessment.
- Apung: DPK Sains 7.1.1, original DSKP 7.1.2 contextual link; predict, simulate testing in freshwater and compare observations. Named material objects, not universal claims about all shapes/materials. This is a simple rule-based digital simulation, not measured physics.
- Kolaj: original DSKP PSV 2.1.1(iii); free-position virtual cut-paper collage with rotation/layering and movement controls. No aesthetic score.
- Padanan: Jawi practice draft pending exact standard and spelling review; move RTL signs to Rumi meaning posts.
These worlds preserve site navigation, existing Year 1/2 activities, local audio defaults, reduced motion, keyboard/tap alternatives, no account/analytics/persistence/external requests. Review branch only.

## Year 4 creative mini-worlds
Nine additional bilingual play previews; 36/72 entries playable and 36 planned. Year 4 KSSR Semakan 2017 primary-standard document copies linked per activity. These are independent guided practices, not official assessments.
- Pasar: DSKP 3.1.1/3.1.2; sort receipt slips as income/expense, calculate closing balance exactly using integer sen.
- Arkitek: DSKP 6.3.1/6.3.2; paint and erase unit-grid rectangles, compute area and exposed perimeter edges, compare required dimensions. Restricts area challenge to filled rectangles.
- Resipi: DSKP 2.1.1/2.1.2/2.1.3/2.1.5; fraction scoops measure actual equivalent/mixed cup amounts and values of quantities. Integer twelfths, no floating point.
- Sifat: DSKP BM 5.1.3; contextual adjective categories and visible colour/shape/size illustration. Malay subject text retained in EN interface.
- Detective: DSKP English 3.2.1/3.2.2; read two paragraphs, place a pin on the correct map location, identify main idea.
- Bayang: DSKP Sains 5.1.2/5.1.3; interactive point-light geometry and material comparison, relative modeled shadow size, not measured physics experiment.
- Tenaga: DSKP Sains 7.1.3/7.1.4; build energy transformation chains, animation when correct; notes acknowledge useful output and waste heat/sound, not total energy balance.
- Poster: DSKP PSV 2.1.3; digital composition using illustrations and predefined text, adjustable position, layer, foreground/background and size. No personal data or aesthetic score.
- Rangkai: Jawi sentence ordering draft pending exact standard/spelling review, right-to-left. No religious recitation, no personal data.

## Year 5 review increment
45 playable previews, 37 mapped and 8 practice drafts (including Petikan pending qualified Jawi language review); 27 further activities planned. Year 5 follows primary KPM KSSR Semakan 2017 DSKP copies: mathematics 3.1.1/3.1.2/3.5.1 (money), 8.2.1 (range in data), 5.1.1/5.2.1/5.3.1/5.4.1 (measurements), 2.1.1 (fraction of quantity, multiplication); Bahasa Melayu 2.3.1, English 3.2.2, science 5.2.1/5.2.6 and art 3.1.2. See catalog for source references. The circuit is a simplified fictional battery simulation, not mains wiring or instructions for real construction. Art prompts evaluate using the requested pattern arrangement, not beauty. No personal data, tracking, external game assets or network requirements.

## Year 6 review increment
54 playable previews (45 mapped, 9 practice drafts), 18 proposed preschool/toddler activities remain. Year 6 curriculum links refer to primary KPM DSKP copies: mathematics 3.3.1, 3.1.1/3.1.2, 7.3.1, 8.1.1 (45°, 90°, 180° pie chart interpretation); Bahasa Melayu 2.2.1/2.3.1 (supported facts and cautious prediction); English 3.2.2 (details in longer texts); science 5.1.2/5.1.6/9.1.5; visual arts 3.2.1/3.2.2. Jelajah is a practice preview pending qualified Jawi review. Year 4 Bayang size/opacity missions now accept any shape unless explicitly requested; Tenaga labels describe energy transformations. All game progress remains local to the session, no accounts, data collection or network requests.

## Preschool and caregiver completion
All 72 catalog entries now have bilingual routes: 63 playable previews (53 mapped, ten practice drafts) and nine off-screen caregiver cards for ages 1–3. Preschool uses current KPM Kurikulum Prasekolah 2026: KF 1.1.2, KF 1.1.5/2.1.5, BM 3.2.1/3.2.2/3.2.3, BI 3.2.3, KF 2.2.1, KF 2.1.2 and PM 2.2.2 (partial practice of learning outcomes); Alif remains practice pending qualified Jawi review. The caregiver cards are not screen games, do not initialise game runtime or sound, are printable, and provide three supervised real-world steps, age adaptation and safety boundaries. No child accounts, ads, tracking or data collection.

## Fun Zone review increment
Five distinct bilingual entertainment experiences, separate from the 72 educational/caregiver entries: Twist, Booth, Juggle, Magik and Party. Twist is a simplified continuous, fictional-unit virtual balloon model: pump/reserve, nozzle knot, pinch and spin, lock adjacent equal-length bubbles, fold loops, five guided figures and free construction with undo. Techniques reference [Balloon HQ Twisting Balloons 101](https://balloonhq.com/faq/twists_101/) and [ClownAntics balloon monkey](https://www.clownantics.com/blogs/clownantics-blog/twisting-balloon-creations-balloon-monkey); no physical instructions for young children. Booth is an AI-only studio with explicit local file selection and a separately gated Qwen Image 3.0 owner-only AI-generation scaffold (Singapore International), disabled by default. The offline file shows a labeled AI example only; no image generation, cutout editor, upload, analytics or persistence. Read booth-ai-test-mode.md for prerequisites. Private Jim/Is reference images are excluded from the source branch. Juggle provides actual virtual toss/catch practice, Magik provides a tactile fantasy stage, and Party offers adult-facilitator tools with optional sound and non-elimination prompts. All sound starts off. No production deploy or main merge.

Booth offers six possible poses per clown through a random refresh control and two global visual styles (edited photo and cartoon). The Qwen-only AI test scaffold selects at most one approved reference per clown, with the original visitor photo as a separate third reference if both clowns are selected. Original photographic references are only resized and PNG-reencoded, never AI-edited or cut out; style and pose are prompt instructions, not reference variants. Private images remain outside the source repository.
