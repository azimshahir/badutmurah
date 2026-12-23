# Booking Spec — /booking page + Pages Function

> v2 (2026-07-08): booking form dipindah dari homepage ke page `/booking` berasingan
> (dan `/ms/booking`). `/package` (+ `/ms/package`) papar kad pakej sahaja, semua CTA
> pakej hantar ke `/booking`. Rujuk pricing.json untuk struktur pakej terkini.

## Form fields (semua dalam BM/EN ikut locale)

| Field | Type | Required | Nota |
|---|---|---|---|
| clown | display sahaja | - | "Jim The Clown" — fixed text, bukan input, sedia untuk tambah badut lain nanti |
| nama | text | ✅ | "Nama anda" |
| phone | tel | ✅ | "No. WhatsApp" — validate format Malaysia (01X-XXXXXXX), strip spaces/dashes |
| tarikh | date | ✅ | Min: hari ini + 2 hari. "Tarikh majlis" |
| masa | text (free text) | ✅ | **Bukan dropdown/slot tetap** — customer taip sendiri (cth "1.30 petang", "8 malam"). Boleh apa-apa masa termasuk tengah malam |
| pakej | radio | ✅ | "basic" atau "meriah" |
| durasi | radio | ✅ jika pakej=basic sahaja | Hanya papar & wajib bila Basic Package dipilih: "1jam" (RM250), "2jam" (RM450), "3jam-lebih" (harga TBD) |
| prize | radio | ✅ hanya bila pakej=meriah DAN hadiah=tolong_belikan | Nilai sah datang dari `pricing.json`: RM20, RM50, RM100, RM200, RM500. Hanya muncul bila customer pilih "Tolong belikan hadiah untuk saya". |
| hadiah | radio | ✅ jika pakej=meriah sahaja | Hanya papar & wajib bila Game Package dipilih: "sendiri_atau_tak_perlu" (Saya sediakan sendiri / Tak perlu hadiah) atau "tolong_belikan" (Tolong belikan hadiah untuk saya) |
| lokasi | text | ✅ | "Kawasan majlis (cth: Puchong, Bukit Jalil)" |
| nota | textarea | ⬜ | Pre-filled template bold: "**Event:** / **Birthday Boy/Girl Name:** / **Theme:** / **Special Request:**" — customer boleh edit/padam |

Honeypot field tersembunyi (`website`) untuk spam bot. Field ini `readonly` dan frontend kosongkan nilainya sebelum submit supaya autofill browser tidak menghasilkan false positive. Direct POST yang mengisi field ini tetap direject senyap.

Package selection dari homepage/`/package` disimpan dalam `sessionStorage` (`badutmurah_pakej`) dan auto-preselect bila customer sampai `/booking`.

Bawah form ada 2 CTA: **Send Booking** (submit form) dan **WhatsApp Now** (terus buka WhatsApp, tak perlu isi form).

## Payload contract — POST /api/booking

```json
{
  "nama": "Aina",
  "phone": "0123456789",
  "tarikh": "2026-08-15",
  "masa": "3.30 petang",
  "pakej": "meriah",
  "prize": "20",
  "lokasi": "Puchong",
  "nota": "**Event:** Birthday\n**Birthday Boy/Girl Name:** Aiman\n**Theme:** Dinosaur\n**Special Request:** "
}
```

`durasi` hanya dihantar (dan divalidate) bila `pakej` = `"basic"`. `hadiah` wajib & divalidate bila `pakej` = `"meriah"` (Game Package) — nilai sah: `"sendiri_atau_tak_perlu"` atau `"tolong_belikan"`. `prize` hanya divalidate & dihantar bila `hadiah` = `"tolong_belikan"`, dan wajib sepadan dengan salah satu `prize_options` dalam `pricing.json`. Untuk Game Package, durasi tetap 1 jam 30 minit; harga biasa RM400, promo sah mengikut tarikh event. Pilihan hadiah/prize tidak mengubah harga pakej dalam payload.

## Function behaviour (functions/api/booking.js)

1. Validate: required fields ada, phone format ok, tarikh >= hari ini + 2, pakej ID + durasi (jika basic) + hadiah (jika Game Package) + prize (jika hadiah=tolong_belikan) wujud dalam pricing.json, honeypot kosong
2. Resolve nama pakej + durasi dari `pricing.json` (harga `null` untuk "Lebih 3 jam" → papar "Harga kena bincang" dalam mesej). Harga disahkan semula di server oleh shared `src/lib/booking-prices.js`: tarikh event memilih promo canonical; jika belum rollover, kempen owner-approved dengan flag `bookingEligible` boleh digunakan hanya dalam julat tarikh kempen itu. Bila ID sama telah canonical (aktif atau tidak), teaser lama tidak boleh override. Harga daripada browser tidak diterima.
3. Forward payload tervalidasi ke service binding Cloudflare `RELAY`, endpoint dalaman jim-relay `/api/website-lead`. Request menggunakan `X-Webhook-Secret`; jim-relay mesti return HTTP 2xx dengan JSON `{ "ok": true }` sebelum booking dianggap diterima.
4. jim-relay simpan lead untuk pipeline VPS YAML + watcher. Watcher menghantar notification Telegram tunggal kepada owner dengan kandungan seperti berikut:

```
🎈 BOOKING BARU: badutmurah.my

🤡 Badut: Jim The Clown
📅 15/08/2026, 3.30 petang
📦 Game Package 1 jam 30 minit (RM400)
🎁 Prize: RM20
📍 Puchong
👤 Aina - 0123456789

**Event:** Birthday
**Birthday Boy/Girl Name:** Aiman
**Theme:** Dinosaur
**Special Request:** 

Reply customer: wa.me/60123456789
```

5. Return JSON `{ ok: true }` hanya selepas jim-relay confirm acceptance → frontend papar success message
6. Jika validation gagal, binding/secret tiada, relay gagal, response relay bukan JSON atau contract bukan `{ "ok": true }` → `{ ok: false, error: "..." }` → frontend papar error message + fallback WhatsApp link

## Cloudflare bindings
- `RELAY` — service binding ke Worker `jim-relay`, dikonfigurasi dalam `wrangler.toml`
- `WEBSITE_WEBHOOK_SECRET` — secret Cloudflare dashboard untuk authenticate request ke jim-relay. BUKAN dalam code atau `wrangler.toml`.

Credential dan penghantaran Telegram dimiliki oleh pipeline jim-relay/VPS watcher, bukan Pages Function website. Website tidak call Telegram Bot API secara direct untuk mengelakkan duplicate notification.
