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
