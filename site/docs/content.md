# Website Copy — badutmurah.my (v3, 2026-07-07)

> Copy penuh (EN + BM) kini dalam `src/i18n/en.js` dan `src/i18n/ms.js`.
> Fail ini kekal source of truth untuk versi BM; edit di sini DAN sync ke ms.js.
> Website default English, BM di /ms. `[TODO: ...]` = tanya owner, jangan reka.

## Meta / SEO (BM; EN version dalam en.js)
- **Title:** Badut Murah KL & Selangor | Badut Jim, Tempah Online
- **Description:** Servis badut profesional untuk birthday party & event di KL dan Selangor. 10 tahun pengalaman sejak 2011. Harga pakej jelas. Semak pakej & book online sekarang.
- **OG image:** gambar hero

## Navbar
- Logo: badutmurah.my. Butang "Book Sekarang" sebelah logo.
- Links: Home · Badut Kami (Our Clown) · Pakej (Package) · "Klik sini tengok benda best!" (Edutainment Projects, styled menonjol)
- Toggle bahasa EN/BM hujung kanan.

## Hero
- **Headline:** Badut Profesional Untuk Birthday Party Anak Anda
- **Subheadline:** 10 tahun pengalaman menghiburkan kanak-kanak di seluruh KL & Selangor. Harga jelas, book online dalam 2 minit, macam book hotel.
- **Trust badges:** ✓ 10 Tahun Pengalaman · ✓ 500+ Majlis · ✓ Perjalanan percuma dalam Lembah Klang
- **CTA pills (4):** Pakej · WhatsApp Sekarang · Gallery · FAQ
- Photo marquee auto-scroll ke kanan.

## Section: Pakej
- **Heading:** Pilih Pakej Anda
- **Subheading:** Dalam Lembah Klang: percuma. Luar Lembah Klang tetapi dalam KL & Selangor: tambah RM30. Luar KL & Selangor: tambah RM50, atau bincang masa booking.
- (Kad pakej: render dari pricing.json; termasuk "Unlimited balloon twisting")
- **Nota bawah pakej:** Deposit RM100 untuk kunci tarikh. Baki selepas persembahan.

## Section: Tentang Badut Kami (dulu "Kenapa Badut Jim?")
- Subheading: Kenali Jim, badut di sebalik badutmurah.my.
1. **10 Tahun Pengalaman** - Badut Jim mula menceriakan majlis sejak 2011. Ratusan majlis dah kami serikan di seluruh KL & Selangor.
2. **Kanak-Kanak Keutamaan Kami** - Persembahan disesuaikan ikut umur. Dari yang pemalu sampai yang paling aktif, semua akan terhibur.
3. **Semua Jenis Majlis** - Birthday party, majlis korporat, graduasi, kenduri kahwin sampai majlis berkhatan. Semua pernah!
- Ilustrasi: cartoon clown poses (sementara: SVG fallback clown-pose-1/2/3.svg; ganti dengan PNG generated owner)

## Page: Badut Kami (/our-clown) — DRAF, owner semak
- Intro + 3 seksyen cerita (lihat i18n ms.js `ourClown`)

## Page: Projek Edutainment (/edutainment) — DRAF, owner semak & confirm servis aktif
- (Tiada servis tambahan; Jim tak buat puppet/magic/face painting/mascot — 9 Dis 2026)

## Section: Gallery
- **Heading:** Detik-Detik Ceria
- **Subheading:** Sebahagian daripada majlis yang pernah kami serikan.

## Section: Testimoni
- **Heading:** Apa Kata Ibu Bapa
- [TODO: testimoni sebenar. JANGAN guna testimoni rekaan.]

## Section: FAQ (8 soalan)
1. **Kawasan mana yang anda cover?** Dalam Lembah Klang: percuma. Luar Lembah Klang tetapi dalam KL & Selangor: tambah RM30. Luar KL & Selangor: tambah RM50, atau bincang masa booking.
2. **Apa yang saya perlu sediakan?** Ruang untuk aktiviti (ruang tamu pun cukup) dan parking berdekatan. Selebihnya kami uruskan.
3. **Kalau nak tukar tarikh macam mana?** Percuma jika dimaklumkan sekurang-kurangnya 3 hari sebelum majlis, tertakluk kepada availability. Pembatalan saat akhir: deposit tidak dikembalikan.
4. **Balloon twisting tu untuk semua budak ke?** Ya! Stok balloon kami unlimited. Setiap kanak-kanak dapat, mak budak nak sekali pun boleh.
5. **Boleh buat event selain birthday?** Boleh! Badut Jim ada pengalaman majlis korporat, graduasi, kenduri kahwin, majlis politik bahkan majlis berkhatan. Kenduri arwah je belum.
6. **Berapa awal saya perlu book?** Seawal yang boleh! Tarikh popular (cuti sekolah, hujung minggu) cepat penuh. First come first served, deposit RM100 kunci tarikh anda. *(baru, draf)*
7. **Macam mana nak bayar deposit?** Deposit RM100 melalui transfer atau DuitNow selepas kami confirm availability. Baki dibayar selepas persembahan, cash atau transfer. *(baru, draf)*
8. **Ada servis lain selain badut?** Kami fokus pada badut: balloon twisting unlimited, interaksi & lawak, dan games (Game Package). Tengok page Projek Edutainment kami atau WhatsApp untuk tanya. *(baru, draf)*
9. **Hadiah untuk games macam mana?** Untuk Game Package, pilih sama ada anda sediakan hadiah sendiri / tak perlu hadiah, atau kami belikan untuk anda. Kalau pilih kami belikan, ada pilihan nilai hadiah RM20 hingga RM500. *(baru)*

## Section: Booking Form
- **Heading:** Book Sekarang
- **Subheading:** Isi maklumat di bawah. Kami confirm dalam 1 jam. Belum bayar apa-apa lagi, deposit hanya selepas kami confirm availability.
- Fields: rujuk booking-spec.md
- **Tip masa (bubble bawah field Masa):** 💡 Tips: book slot Jim 30 minit – 1 jam lepas majlis bermula, supaya semua tetamu dah sampai dan boleh enjoy sekali.
- **Placeholder lokasi:** cth: Seksyen 13, Shah Alam
- **Tip lokasi (bubble bawah field Kawasan majlis):** 📍 Tulis seksyen / taman / lorong — tak perlu alamat penuh. Kami confirm lokasi tepat nanti masa WhatsApp.
- **Soalan hadiah Game Package:** Macam mana hadiah untuk sesi games nak disediakan?
- **Butang:** Hantar Booking
- **Success:** Booking diterima! 🎈 Kami akan WhatsApp anda dalam masa 1 jam untuk confirm. Terima kasih!
- **Error:** Alamak, ada masalah teknikal. Sila cuba lagi atau WhatsApp kami terus.

## Floating WhatsApp Button
- **wa.me prefill (BM):** "Hi Jim! Saya nak tanya pasal servis badut untuk majlis saya."
- **wa.me prefill (EN):** "Hi Jim! I'd like to ask about your clown service for my event."
- Nombor WhatsApp: 601167123473

## Footer
- **Tagline:** Menceriakan majlis kanak-kanak sejak 2011.
- **Coverage:** Kuala Lumpur · Selangor · Seremban · Nilai
- **Links:** Facebook (facebook.com/Badutjim) · TikTok (tiktok.com/@badut.jeem) · Instagram (instagram.com/badutjim)
- **Contact:** WhatsApp 601167123473 · Email badutjim@gmail.com
- **Copyright:** © 2026 badutmurah.my

## Nota gaya
- JANGAN guna em dash dalam copy customer-facing. Guna koma atau ayat pendek.

## Panduan harga / Price guide (Sprint 1)
- Harga biasa dan promosi daripada pricing.json; promosi untuk tarikh event yang layak sahaja.
- Public travel copy disahkan owner pada 22 Dis 2026. Zon dan caj dalam bahagian travel di pricing.json (VPS promo sync mengekalkan bahagian ini); src/lib/travel.js render copy BM/EN daripada zon tersebut. Caj sebenar setiap booking kekal owner-confirmed; jangan auto-price alamat atau mengubah billing.
- Tiada magic show, puppet show, face painting atau mascot; jangan imply servis melalui foto.
- Hero/gallery fokus Badut Jim dan aktiviti sebenar; jangan paparkan puppet show atau bouncy castle sebagai portfolio servis. Featured gallery statik guna dua foto Jim tanpa wajah kanak-kanak yang boleh dikenal pasti; feed dinamik kekal.
- Early promo Januari 2027: RM200/RM340/RM300 untuk event 1–31 Januari. `campaign-preview.json` memaparkan teaser, dengan flag bookingEligible yang owner telah sahkan untuk harga booking event Januari sebelum rollover. Resolver turut digunakan oleh borang dan server; promo Disember RM200/RM330/RM300 kekal dalam pricing.json hingga rollover Hermes. Grafik Januari hanya dipakai untuk canonical promo yang sepadan harga/tarikh atau sebagai teaser sebelum Januari. Jangan campur harga dua bulan dalam satu promo.
- Papar satu banner sahaja. Homepage maks 48rem pada desktop (36rem di bawah breakpoint md); booking dan package kekal maks 36rem. Jarak banner ke hero 16px (mobile) / 20px (desktop), hanya ketika banner dipaparkan; jangan letak blok banner Disember kedua semasa teaser Januari aktif. Harga/tarikh promosi Disember dalam config dan kad pakej kekal. Price guide kekal mengandungi ringkasan harga pada teks.

## Panduan majlis (Sprint 2, draf untuk semakan owner)
- Dua artikel BM/EN dalam src/lib/guides.js: checklist hari jadi dan pilihan permainan tadika/sekolah. Sumber fakta servis: FAQ, booking dan pakej sedia ada; cadangan jadual/permainan ialah contoh umum, bukan kisah pelanggan atau aktiviti yang dijanjikan.
- Byline organisasi badutmurah.my, bukan testimoni atau dakwaan Jim menulis sendiri. Tiada tarikh, lokasi atau pelanggan rekaan.
- Lima petikan anonim mesej WhatsApp asal disiarkan selepas owner mengesahkan izin penerbitan. Tiga kad utama dan dua lagi dalam seksyen boleh dibuka. Bahasa asal BM dikekalkan dalam kedua-dua versi laman. Jangan import ulasan, foto atau data pelanggan tanpa izin; tiada nama, tarikh, penilaian bintang atau tangkapan skrin asal.
- Galeri kekal dua foto statik yang telah disemak pada Sprint 1; tambah konteks ringkas dan link pakej. Feed dinamik tidak diubah.
- Owner mengesahkan blog lama clownkl.blogspot.com sebagai milik Jim. Galeri arkib bertarikh 21 April 2011 (https://clownkl.blogspot.com/2011/04/gallery.html), jadi frasa yang digunakan ialah rekod awam sejak 2011, bukan khidmat tanpa henti sejak 2010. Rujukan arkib dalam teks dengan tarikh dan nama blog sahaja, tanpa pautan klik (menu blog mengandungi harga dan servis lama), foto atau data lama. Pautkan panduan harga semasa bersebelahan rujukan sejarah. TikTok link rasmi sedia ada; tidak embed video atau dakwa video tertentu.
