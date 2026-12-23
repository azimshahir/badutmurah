# Booth AI scene editing — disabled test scaffold

Booth's private review file displays a clearly labeled AI example (a fictional adult guest composed with the reference clowns), not an AI result for an uploaded photo. There is no manual or automatic cutout/compositing fallback; the user uploads a complete reference photo and the genuine server-side model produces a coherent scene only when an authorised generation request is accepted. The offline preview does not generate images.

A genuine generation test requires the following separately authorised deployment and account/privacy checks. No settings were changed, no service deployed, no private reference uploaded, and no live model call was made as part of this development.

## Provider feasibility

Cloudflare Workers AI FLUX.2 [klein] 9B supports up to four binary reference images, each smaller than 512×512, and one coherent generated scene. The documented Workers AI binding accepts multipart stream input and returns an image Base64 string. The model page identifies it as a zero-retention model. Official references:
- https://developers.cloudflare.com/workers-ai/models/flux-2-klein-9b/
- https://developers.cloudflare.com/changelog/post/2026-01-28-flux-2-klein-9b-workers-ai/
- https://developers.cloudflare.com/workers-ai/platform/pricing/

Workers Free documents 10,000 Neurons/day across usage, resetting at 00:00 UTC; excess on Free fails, while Paid can incur charges. The 9B model is not listed among the paid-only models in the current pricing documentation. The account's actual plan, available quota, model access, applicable license and privacy/child-safety obligations must still be verified before enabling anything. The scaffold conservatively reserves at most three test generations globally per UTC day, including failures; this is not a guarantee of account-wide usage or zero cost on a paid account.

## Required gates — all disabled / absent by default

1. Verify actual Cloudflare Free account status and approval to use the model for controlled tests. Review data handling and guardian/subject consent wording, provider terms, generated-image quality and the public-child-use implications. Do not launch open public uploads.
2. Create an approved private R2 reference bucket and place only explicitly approved subject cutouts, browser-reencoded PNG, RGB/RGBA 8-bit, under `approved/{jim|is}/{original|peace|wave|thumbs|celebrate|lean}/{real|cartoon}.png`. Maximum 511×511 and 1 MiB per file. Do not use original third-party photos or public image URLs. Bind as `BOOTH_AI_REFS` only after the asset publication/use is approved.
3. Separately deploy the private atomic quota service in `infra/booth-ai-quota/`, bound to its durable object namespace. It must have no public route. Bind Pages Functions to it as `BOOTH_AI_QUOTA`. Set a separate random `BOOTH_AI_QUOTA_TOKEN` on both bindings (at least 32 characters; not exposed in client).
4. Add the Workers AI binding `AI` and a random server-only `BOOTH_AI_TEST_TOKEN` (at least 32 characters; never put it in code, browser assets, or logs).
5. Only after all foregoing are verified, set `BOOTH_AI_FREE_ACCOUNT_VERIFIED=true` and `BOOTH_AI_ENABLED=true` in the controlled test environment. The user's test code is entered only in the explicitly opened HTTPS `?booth-test=1` UI; there is no automatic request on page load or when choosing a photo.
6. Perform a small authorised test with a non-sensitive consenting adult sample first. Review the result; generative imagery can change features or invent missing portions and is not an authentic photograph. Keep the test disabled until the user approves the quality and rollout separately.

The endpoint refuses service before reading photos if configuration or auth is absent, validates same-origin and one-time adult consent, accepts only bounded PNGs, strips ancillary metadata, uses fixed scene/character/style/pose/prop choices (no arbitrary user prompt), loads trusted refs server-side, reserves quota atomically, returns an image with no-store headers, and avoids photo persistence, analytics, or logs. Mock tests exercise all gates and the exact provider multipart shape using synthetic images, not a live provider.

