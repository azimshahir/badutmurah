// Dunia Jim content plan. Game names are one word; school subject/topic remain separate.
// Only verified standards are claimed. Planned and draft entries are explicit.
const S = {
  bm:['Bahasa Melayu','Malay'], en:['Bahasa Inggeris','English'], math:['Matematik','Mathematics'],
  sci:['Sains','Science'], art:['Pendidikan Seni Visual','Visual Arts'], jawi:['Pendidikan Islam (Jawi)','Islamic Education (Jawi)'],
  world:['Alam dan Manusia','World and People'], social:['Sosioemosi','Social-emotional'],
  music:['Muzik','Music'], physical:['Perkembangan fizikal','Physical development'],
  early:['Matematik awal','Early numeracy'], language:['Bahasa','Language'],
  literacy:['Literasi awal','Early literacy'], discovery:['Sains awal','Early science'], creative:['Seni','Art']
};
const row = (name,sub,topicMs,topicEn,icon,descMs,descEn,extra={})=>({
  id:name.toLowerCase(),name,subject:{ms:S[sub][0],en:S[sub][1]},topic:{ms:topicMs,en:topicEn},icon,
  description:{ms:descMs,en:descEn},status:'planned',...extra
});
const MATH='https://ecentral.my/wp-content/uploads/2026/11/3.-DK-MATEMATIK-TAHUN-1_ISBN.pdf';
const BM='https://gurubesar.my/wp-content/uploads/2026/11/1.-DK-BAHASA-MELAYU-SK-TAHUN-1_ISBN.pdf';
const WORLD='https://gurubesar.my/wp-content/uploads/2026/11/4.-DK-ALAM-DAN-MANUSIA-PEMBELAJARAN-BERSEPADU-TAHUN-1_ISBN.pdf';
const standard=(code,source)=>({status:'playable',code,source});
const draft={status:'draft'};
const y2std=(code,source,originalSource,framework='DPK Edisi 3')=>({status:'playable',code,source,originalSource,framework});
const stage=(id,ms,en,age,schoolMs,schoolEn,emoji,activities)=>({id,label:{ms,en},age,school:{ms:schoolMs,en:schoolEn},emoji,activities});
export const stages = [
stage('early','Umur 1–3','Ages 1–3','1–3','Bermain bersama penjaga','Play with a caregiver','🌱',[
row('Kenali','language','Objek di rumah','Objects at home','🧸','Cari dan sebut nama objek.','Find and name real objects.',{status:'caregiver'}),
row('Bunyi','language','Bunyi haiwan','Animal sounds','🐱','Tiru bunyi haiwan bersama penjaga.','Copy animal sounds together.',{status:'caregiver'}),
row('Saiz','early','Besar dan kecil','Big and small','📦','Bandingkan mainan sebenar.','Compare real toys.',{status:'caregiver'}),
row('Kira','early','Nombor 1–3','Numbers 1–3','🔢','Kira objek besar yang selamat.','Count large, safe objects.',{status:'caregiver'}),
row('Tubuh','physical','Anggota badan','Body parts','👋','Gerak dan kenal anggota badan.','Move and identify body parts.',{status:'caregiver'}),
row('Rentak','music','Rentak','Rhythm','🎵','Tepuk ikut rentak pendek.','Clap a short rhythm.',{status:'caregiver'}),
row('Warna','creative','Warna sekitar','Everyday colours','🎨','Cari warna di rumah.','Find colours around the home.',{status:'caregiver'}),
row('Emosi','social','Mimik muka','Feelings','😊','Tiru dan namakan emosi.','Copy and name facial expressions.',{status:'caregiver'}),
row('Cerita','literacy','Bercerita','Storytelling','📚','Baca atau cerita bersama penjaga.','Read or tell a story together.',{status:'caregiver'})
]),
stage('preschool','Prasekolah','Preschool','4–6','Kurikulum Prasekolah 2026','Preschool curriculum 2026','🧩',[
row('Bakul','early','Nombor','Numbers','🍎','Kira buah dalam bakul.','Count fruit in a basket.',y2std('KF 1.1.2','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026')),
row('Blok','early','Bentuk geometri','Shapes','🔺','Bina rumah dengan blok.','Build a house with shape blocks.',y2std('KF 1.1.5 / KF 2.1.5','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026')),
row('Abjad','bm','Huruf','Letters','🔤','Susun kereta api abjad.','Build an alphabet train.',y2std('BM 3.2.1','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026')),
row('Cantum','bm','Suku kata','Syllables','🧱','Cantum suku kata menjadi perkataan.','Join syllables to make words.',y2std('BM 3.2.2 / BM 3.2.3','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026')),
row('Finder','en','Kosa kata','Vocabulary','🔎','Cari objek ikut arahan.','Find objects by their clues.',y2std('BI 3.2.3','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026')),
row('Kebun','discovery','Haiwan dan tumbuhan','Animals and plants','🌼','Jaga kebun Jim.','Look after Jim’s garden.',y2std('KF 2.2.1','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026')),
row('Corak','creative','Warna dan corak','Colour and pattern','🎨','Hias belon dengan corak.','Decorate balloons with patterns.',y2std('KF 2.1.2','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026')),
row('Alif','jawi','Huruf asas','Basic letters','ا','Padankan huruf Jawi.','Match Jawi letters.',draft),
row('Sahabat','social','Amalan baik','Kind habits','💛','Pilih cara membantu kawan.','Choose ways to help friends.',y2std('PM 2.2.2','https://ecentral.my/wp-content/uploads/2025/11/file.pdf',null,'KP2026'))
]),
stage('year-1','Tahun 1','Year 1','7','KP2027','2027 school curriculum','🎈',[
row('Barisan','math','Nombor ordinal','Ordinal numbers','🎪','Bantu Jim susun barisan; kira kedudukan hingga kesepuluh.','Help Jim guide the queue; count positions up to tenth.',standard('1.1.4',MATH+'#page=43')),
row('Cukup','math','Pasangan nombor','Number bonds','🍎','Lengkapkan mesin pesanan buah dengan pasangan nombor.','Complete fruit orders by building number bonds.',standard('1.2.1',MATH+'#page=43')),
row('Syiling','math','Kenal wang','Recognising money','🪙','Cari kad denominasi wang yang diminta.','Find the requested money denomination.',standard('3.1.1',MATH+'#page=79')),
row('Suku','bm','Suku kata','Syllables','🧱','Cantum suku kata untuk bina perkataan.','Combine Malay syllables to make words.',standard('4.2.1',BM+'#page=56')),
row('Ayat','bm','Bina ayat','Building sentences','📝','Susun blok perkataan menjadi ayat betul.','Arrange Malay word blocks into sentences.',standard('4.2.2',BM+'#page=56')),
row('Match','en','Nombor dan kosa kata','Numbers and vocabulary','🔎','Cari objek dan bilangan yang sepadan dengan arahan English.','Match objects and quantities to English instructions.',draft),
row('Kad','world','Seni: Diri saya dan keluarga','Art: Self and family','💌','Cipta kad digital untuk menghargai ahli keluarga.','Create a digital greeting card for a family member.',standard('1.1.15',WORLD+'#page=33')),
row('Alam','world','Alam hidup dan keperluan asas','Living things and basic needs','🌳','Siasat benda hidup dan cara menjaganya.','Discover living things and how to care for them.',standard('4.1.1–4.1.3',WORLD+'#page=54')),
row('Sambung','jawi','Bentuk sambungan huruf','Joining letter shapes','ب','Kenal huruf Jawi dalam bentuk bersambung.','Recognise Jawi letters in their joined forms.',draft)
]),
stage('year-2','Tahun 2','Year 2','8','KSSR Semakan 2017','KSSR Revised 2017','🚀',[
row('Ribuan','math','Nilai tempat','Place value','🧮','Bina nombor dengan blok nilai tempat.','Build numbers with place-value blocks.',y2std('1.2.1','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf','https://skpktaiping.home.blog/wp-content/uploads/2019/02/05-dskp-kssr-semakan-2017-matematik-tahun-2-v2.pdf')),
row('Pesanan','math','Tambah dan tolak','Add and subtract','🛍️','Selesaikan pesanan di kedai.','Complete orders at the shop.',y2std('2.1.1 / 2.2.1','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf','https://skpktaiping.home.blog/wp-content/uploads/2019/02/05-dskp-kssr-semakan-2017-matematik-tahun-2-v2.pdf')),
row('Juruwang','math','Wang dan baki','Money and change','💵','Kira baki sebagai juruwang.','Calculate change at the till.',y2std('4.3.1','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf','https://skpktaiping.home.blog/wp-content/uploads/2019/02/05-dskp-kssr-semakan-2017-matematik-tahun-2-v2.pdf')),
row('Jam','math','Masa','Time','⏰','Susun jadual harian.','Build a daily schedule.',y2std('5.1.1 / 5.1.2','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf','https://skpktaiping.home.blog/wp-content/uploads/2019/02/05-dskp-kssr-semakan-2017-matematik-tahun-2-v2.pdf')),
row('Lengkap','bm','Tatabahasa','Grammar','📝','Lengkapkan ayat.','Complete a Malay sentence.',draft),
row('Quest','en','Reading','Reading','📖','Cari petunjuk dalam cerita.','Find clues in a story.',draft),
row('Haiwan','sci','Haiwan dan pembiakan','Animals and reproduction','🐣','Padankan haiwan dengan cara membiak.','Match animals to their reproduction.',y2std('4.1.1','https://anyflip.com/ittl/pkii/basic/51-80',null,'DSKP KSSR')),
row('Wau','art','Corak berulang','Repeating patterns','🪁','Cipta corak wau.','Design repeating kite patterns.',y2std('1.1.2 / 3.1.1','https://fliphtml5.com/dsymy/gyqb/DSKP_KSSR_Semakan_2017_PSV_Tahun_2/',null,'DSKP KSSR')),
row('Eja','jawi','Perkataan Jawi','Jawi words','ج','Susun huruf jadi perkataan.','Arrange letters into words.',draft)
]),
stage('year-3','Tahun 3','Year 3','9','KSSR Semakan 2017','KSSR Revised 2017','🍕',[
row('Kilang','math','Darab dan bahagi','Multiply and divide','🎈','Isi tempahan belon.','Fill balloon orders.',y2std('2.2.1','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf#page=46',null)),
row('Pizza','math','Pecahan','Fractions','🍕','Bahagi pizza sama rata.','Share pizzas equally.',y2std('3.1.1 / 3.1.3','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf#page=47',null)),
row('Tempoh','math','Tempoh masa','Elapsed time','🕓','Susun aktiviti majlis.','Schedule party activities.',y2std('5.1.1 / 5.2.1','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf#page=53',null)),
row('Runcit','math','Operasi wang','Money operations','🛒','Selesaikan transaksi.','Complete shop transactions.',y2std('4.1.1 / 4.1.2','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-MATEMATIK-TAHAP-1_EDISI-3-compressed.pdf#page=51',null)),
row('Petunjuk','bm','Kefahaman','Comprehension','🔍','Cari petunjuk cerita.','Find clues in Malay stories.',y2std('2.2.1','https://asiemodel.net/wp-content/uploads/2022/08/001-DSKP-KSSR-SEMAKAN-2017-BAHASA-MELAYU-TAHUN-3-1.pdf#page=44',null,'DSKP KSSR')),
row('Builder','en','Bina ayat','Sentence building','🧩','Susun perkataan.','Arrange English words.',y2std('4.3.1 / 4.3.3','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN-KSSR-BAHASA-INGGERIS-TAHAP-I_EDISI-3.pdf#page=34','https://fliphtml5.com/ubcth/gbpe/DSKP_KSSR_Semakan_2017_Bahasa_Inggeris_SK_Tahun_3/49/')),
row('Apung','sci','Ketumpatan','Density','⛵','Ramal objek timbul atau tenggelam.','Predict whether objects float.',y2std('7.1.1','https://ecentral.my/wp-content/uploads/2024/09/DOKUMEN-PENJAJARAN_KSSR-SAINS-TAHAP-1_EDISI-3.pdf#page=31','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-SEMAKAN-2017-SAINS-TAHUN-3.pdf#page=76')),
row('Kolaj','art','Bentuk dan tekstur','Shape and texture','🖼️','Bina kolaj pelbagai bentuk.','Make a collage from shapes.',y2std('2.1.1(iii)','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-Semakan-2017-PSV-Tahun-3.pdf#page=34',null,'DSKP KSSR')),
row('Padanan','jawi','Ayat mudah','Simple sentences','ب','Padankan ayat dan maksud.','Match sentences to meanings.',draft)
]),
stage('year-4','Tahun 4','Year 4','10','KSSR Semakan 2017','KSSR Revised 2017','🏗️',[
row('Pasar','math','Perpuluhan dan wang','Decimals and money','🛍️','Urus jualan pasar Jim.','Manage sales at Jim’s market.',y2std('3.1.1 / 3.1.2','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-SEMAKAN-2017-MATEMATIK-TAHUN-4.pdf#page=56',null,'DSKP KSSR')),
row('Arkitek','math','Perimeter dan luas','Perimeter and area','📐','Bina pelan ruang pesta.','Design a party floor plan.',y2std('6.3.1 / 6.3.2','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-SEMAKAN-2017-MATEMATIK-TAHUN-4.pdf#page=70',null,'DSKP KSSR')),
row('Resipi','math','Pecahan','Fractions','🥣','Ubah sukatan resipi.','Adjust recipe quantities.',y2std('2.1.1 / 2.1.2 / 2.1.3 / 2.1.5','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-SEMAKAN-2017-MATEMATIK-TAHUN-4.pdf#page=52',null,'DSKP KSSR')),
row('Sifat','bm','Kata adjektif','Adjectives','💬','Pilih perkataan untuk watak.','Describe a character.',y2std('5.1.3','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-BM-TAHUN-4-SK_LATEST.pdf#page=53',null,'DSKP KSSR')),
row('Detective','en','Kefahaman','Reading comprehension','🔎','Selesaikan kes detektif.','Solve a detective case.',y2std('3.2.1 / 3.2.2','https://asiemodel.net/wp-content/uploads/2022/08/003_DSKP_KSSR_Semakan_2017_BI_SK_Thn4-print.pdf#page=45',null,'DSKP KSSR')),
row('Bayang','sci','Cahaya dan bayang','Light and shadow','🌤️','Eksperimen dengan bayang.','Experiment with shadows.',y2std('5.1.2 / 5.1.3','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-SEMAKAN-2017-SAINS-TAHUN-4-V2.pdf#page=68',null,'DSKP KSSR')),
row('Tenaga','sci','Perubahan bentuk tenaga','Energy transformations','⚡','Susun rantaian perubahan tenaga.','Build energy transformation chains.',y2std('7.1.3 / 7.1.4','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-SEMAKAN-2017-SAINS-TAHUN-4-V2.pdf#page=73',null,'DSKP KSSR')),
row('Poster','art','Poster','Poster design','🖌️','Reka poster majlis.','Design a party poster.',y2std('2.1.3','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-Semakan-2017-PSV-Tahun-4.pdf#page=34',null,'DSKP KSSR')),
row('Rangkai','jawi','Ayat Jawi','Jawi sentences','ن','Bina ayat ringkas.','Build simple sentences.',draft)
]),
stage('year-5','Tahun 5','Year 5','11','KSSR Semakan 2017','KSSR Revised 2017','🎡',[
row('Karnival','math','Operasi wang','Money operations','🎡','Urus bajet karnival.','Manage a carnival budget.',y2std('3.1.1 / 3.1.2 / 3.5.1','https://fliphtml5.com/ubcth/oiql/DSKP_KSSR_Semakan_2017_Matematik_Tahun_5/',null,'DSKP KSSR')),
row('Graf','math','Data','Data','📊','Bina graf tiket.','Chart ticket sales.',y2std('8.2.1','https://fliphtml5.com/ubcth/oiql/DSKP_KSSR_Semakan_2017_Matematik_Tahun_5/',null,'DSKP KSSR')),
row('Sukatan','math','Ukuran, jisim dan isipadu','Length, mass and volume','📏','Pilih sukatan untuk misi.','Choose measurements for a mission.',y2std('5.1.1 / 5.2.1 / 5.3.1 / 5.4.1','https://fliphtml5.com/ubcth/oiql/DSKP_KSSR_Semakan_2017_Matematik_Tahun_5/',null,'DSKP KSSR')),
row('Bahagi','math','Pecahan','Fractions','🍰','Bahagi bahan mengikut kuantiti.','Divide ingredients into quantities.',y2std('2.1.1','https://fliphtml5.com/ubcth/oiql/DSKP_KSSR_Semakan_2017_Matematik_Tahun_5/',null,'DSKP KSSR')),
row('Reporter','bm','Ringkasan','Summary','📰','Cari isi penting.','Find key points.',y2std('2.3.1','https://asiemodel.net/wp-content/uploads/2022/08/005_DSKP_KSSR_Semakan_2017_BM_SK_Thn5-print.pdf#page=45',null,'DSKP KSSR')),
row('Escape','en','Arahan','Instructions','🔑','Selesaikan misi berasaskan arahan.','Follow instructions to solve a puzzle.',y2std('3.2.2','https://asiemodel.net/wp-content/uploads/2022/08/DSKP-ENGLISH-YEAR-5-SK-30-12-2020-Latest.pdf#page=45',null,'DSKP KSSR')),
row('Litar','sci','Elektrik','Electricity','💡','Bina litar digital selamat.','Build safe virtual circuits.',y2std('5.2.1 / 5.2.6','https://fliphtml5.com/ubcth/khje/DSKP_KSSR_Semakan_2017_Sains_Tahun_5/',null,'DSKP KSSR')),
row('Motif','art','Reka bentuk','Design','🎨','Cipta motif hiasan.','Design a decorative motif.',y2std('3.1.2','https://asiemodel.net/wp-content/uploads/2022/08/015_DSKP_KSSR_Semakan_2017_P_Seni_Visual_Thn5-new-print.pdf#page=38',null,'DSKP KSSR')),
row('Petikan','jawi','Petikan Jawi','Jawi passages','ك','Fahami petikan pendek.','Interpret a short passage.',draft)
]),
stage('year-6','Tahun 6','Year 6','12','KSSR Semakan 2017','KSSR Revised 2017','🏆',[
row('Bajet','math','Bajet','Budgeting','🧾','Rancang kos majlis.','Plan the cost of a party.',y2std('3.3.1','https://fliphtml5.com/oyvuw/ukrj/DSKP_KSSR_(Semakan_2017)_Matematik_Thn_6/',null,'DSKP KSSR')),
row('Diskaun','math','Peratus','Percentages','🏷️','Kira harga selepas diskaun.','Calculate discounted prices.',y2std('3.1.1 / 3.1.2 / 3.3.1','https://fliphtml5.com/oyvuw/ukrj/DSKP_KSSR_(Semakan_2017)_Matematik_Thn_6/',null,'DSKP KSSR')),
row('Nisbah','math','Nisbah dan kadaran','Ratio and proportion','🥣','Sesuaikan resipi.','Scale a recipe.',y2std('7.3.1','https://fliphtml5.com/oyvuw/ukrj/DSKP_KSSR_(Semakan_2017)_Matematik_Thn_6/',null,'DSKP KSSR')),
row('Statistik','math','Carta pai','Pie charts','📊','Lengkapkan dan tafsir carta pai.','Complete and interpret pie charts.',y2std('8.1.1','https://fliphtml5.com/oyvuw/ukrj/DSKP_KSSR_(Semakan_2017)_Matematik_Thn_6/',null,'DSKP KSSR')),
row('Berita','bm','Kefahaman dan nilai maklumat','Comprehension and evaluation','🗞️','Siasat berita.','Investigate a news report.',y2std('2.2.1 / 2.3.1','https://asiemodel.net/wp-content/uploads/2022/08/1.-DSKP-BM-TAHUN-6-SK_isbn.pdf#page=43',null,'DSKP KSSR')),
row('Travel','en','Comprehension','Comprehension','🗺️','Selesaikan misi perjalanan.','Solve a travel mission.',y2std('3.2.2','https://asiemodel.net/wp-content/uploads/2022/08/2.-DSKP-KSSR-Semakan-2017-Bahasa-Inggeris-Tahun-6-SK_ISBN.pdf#page=45',null,'DSKP KSSR')),
row('Lestari','sci','Pemeliharaan alam','Conservation','🌿','Selesaikan masalah alam sekitar.','Solve environmental challenges.',y2std('5.1.2 / 5.1.6 / 9.1.5','https://fliphtml5.com/wgzfk/seaz/FLIPBOOK_DSKP_KSSR_Semakan_2017_Sains_Tahun_6/',null,'DSKP KSSR')),
row('Reka','art','Reka cipta','Creative design','🖼️','Reka identiti visual karnival.','Design a carnival’s visual identity.',y2std('3.2.1 / 3.2.2','https://anyflip.com/gygr/ftit/basic',null,'DSKP KSSR')),
row('Jelajah','jawi','Teks dan ejaan','Reading and spelling','م','Fahami teks dan ejaan.','Interpret text and spelling.',draft)
])
];
export const year1 = stages.find(s=>s.id==='year-1');
export const year2 = stages.find(s=>s.id==='year-2');
for(const stage of stages)for(const activity of stage.activities){activity.stageId=stage.id;activity.stageLabel=stage.label;activity.framework??=stage.id==='year-1'?'KP2027':'KSSR';}
export const year3=stages.find(s=>s.id==='year-3');
export const year4=stages.find(s=>s.id==='year-4');
export const year5=stages.find(s=>s.id==='year-5');
export const year6=stages.find(s=>s.id==='year-6');
export const preschool=stages.find(s=>s.id==='preschool');
export const caregiverActivities=stages.find(s=>s.id==='early').activities;
export const playable = [...year1.activities,...year2.activities,...year3.activities,...year4.activities,...year5.activities,...year6.activities,...preschool.activities];
export const getActivity = id => playable.find(a=>a.id===id);
export const pathTo = (loc,path='') => (loc==='ms'?'/ms':'')+'/edutainment/'+path;
export const labels = (loc='ms')=>loc==='ms'?{
  hub:'Edutainment',title:'Belajar sambil mengembara',lead:'Lapan dunia, 72 aktiviti, termasuk sembilan kad penjaga tanpa skrin. Pilih tahun sekolah, subjek dan misi. Setiap cabaran ada petunjuk dan peluang cuba lagi.',
  site:'Laman Badutmurah.my',language:'EN',year:'Pilih tahap',planned:'Dalam perancangan',draft:'Pratonton latihan',ready:'Boleh main',play:'Main sekarang',
  caregiver:'Aktiviti bersama penjaga. Bukan permainan skrin; buat di dunia sebenar.',school:'Sumber kurikulum',all:'Semua subjek',preview:'Pratonton Tahun 1',mission:'Misi',status:'Status',
  safe:'Tiada akaun, iklan atau pengumpulan data.',back:'Kembali ke permainan',nojs:'Hidupkan JavaScript untuk bermain. Katalog masih boleh dibaca tanpa JavaScript.',
  draftNote:'Pratonton latihan; padanan kod kurikulum belum disahkan. Bukan kandungan rasmi KPM.',plannedNote:'Aktiviti bebas berpandukan kurikulum; beberapa pemetaan memerlukan semakan lanjut.'
}:{
  hub:'Edutainment',title:'Learn through an adventure',lead:'Eight worlds, 72 activities, including nine off-screen caregiver cards. Choose your school year, subject and mission. Every challenge includes hints and another chance.',
  site:'Badutmurah.my website',language:'BM',year:'Choose a stage',planned:'Planned',draft:'Practice preview',ready:'Play now',play:'Play now',
  caregiver:'Caregiver activities. Not screen games; play in the real world.',school:'Curriculum source',all:'All subjects',preview:'Year 1 preview',mission:'Mission',status:'Status',
  safe:'No accounts, ads or data collection.',back:'Back to games',nojs:'Enable JavaScript to play. You can still read the catalogue without JavaScript.',
  draftNote:'Practice preview; Curriculum standard mapping is not confirmed. Not official KPM content.',plannedNote:'Independent curriculum-guided activities; some mappings require further review.'
};
