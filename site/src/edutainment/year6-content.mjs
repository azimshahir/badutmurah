// Original Year 6 interactive missions; all monetary quantities in integer sen.
const l=(ms,en)=>({ms,en}),game=(type,ms,en,rounds)=>({type,goal:l(ms,en),rounds});
const option=(emoji,ms,en,price,capacity)=>({emoji,label:l(ms,en),price,capacity});
const event=(budget,guests,rows,question)=>({budget,guests,rows,question,hint:l('Pilih satu pilihan setiap kategori yang mencukupi semua tetamu. Jumlahkan kos dan pastikan tidak melebihi bajet.','Select one option in each category that covers all guests. Add costs and stay within the budget.')});
const categories=[
 [option('🏡','Ruang mini','Mini hall',14000,20),option('🏠','Dewan komuniti','Community hall',23000,40),option('🏢','Dewan besar','Large hall',37000,80)],
 [option('🍱','Makanan mini','Mini catering',10000,20),option('🍽️','Makanan biasa','Standard catering',18000,40),option('🥘','Bufet','Buffet',33000,80)],
 [option('🎈','Hiasan mini','Mini decorations',6000,20),option('🎊','Hiasan sederhana','Standard decorations',9000,40),option('🎪','Hiasan besar','Large decorations',16000,80)]
];
const discount=(original,percent,question)=>({original,percent,question,hint:l('Bahagi harga asal kepada 100 bahagian. Darab dengan peratus diskaun, kemudian tolak daripada harga asal.','Divide original price into 100 parts. Multiply by the discount percentage, then subtract from the original.')});
const ratio=(a,b,times,question)=>({a,b,times,question,hint:l('Darab kedua-dua bahagian nisbah dengan nombor yang sama. Semak jumlah bahagian.','Multiply both parts by the same factor. Check the total parts.')});
const stats=(values,question,metric)=>({values,question,metric,hint:l('Jumlah data ialah 360°. Setiap sektor 45° ialah satu perlapan jumlah. Lorek bahagian yang sepadan, kemudian tafsir carta.','The whole chart is 360°. Each 45° sector represents one eighth of the total. Paint the right shares, then interpret the chart.')});
const news=(heading,source,claims,facts,opinion,question)=>({heading,source,claims,facts,opinion,question:l(question,question),hint:l('Bezakan maklumat yang disokong petikan daripada pendapat. Jangan tambah dakwaan yang tiada bukti.','Distinguish text-supported information from opinions. Do not add unsupported claims.')});
const trip=(story,stops,path,deadline,question)=>({story,stops,path,deadline,question:l(question,question),hint:l('Baca kedua-dua perenggan. Susun langkah mengikut arahan dan semak tempoh perjalanan sebelum mengesahkan.','Read both paragraphs. Order the required stops and check total travel time before confirming.')});
const eco=(scene,zones,actions,question)=>({scene,zones,actions,question,hint:l('Fikir punca masalah dan tindakan yang menjaga habitat atau sumber. Tidak semua tindakan membantu.','Consider the cause and actions that preserve habitat or resources. Not every action helps.')});
const design=(theme,goal,icons,question)=>({theme,goal,icons,question,hint:l('Eksperimen dengan bentuk, warna dan kedudukan. Pastikan mesej serta simbol utama jelas.','Experiment with shape, colour and placement. Keep the main symbol and message clear.')});
const jawi=(text,rumi,question,answers,correct,word)=>({text,rumi,question:l(question,question),answers,correct,word,hint:l('Baca petikan dari kanan ke kiri. Pilih jawapan dan susun huruf perkataan daripada petikan.','Read right to left. Pick the answer and build the word using letters from the passage.')});
export const year6Content={
bajet:game('event','Rancang kos majlis dan buat pilihan yang sesuai dengan kapasiti serta bajet.','Plan event costs and choose options satisfying capacity and budget.',[
event(40000,20,categories,l('20 tetamu, bajet RM400. Pilih satu ruang, makanan dan hiasan yang mencukupi.','20 guests, RM400 budget. Choose one venue, catering and decoration option.')),
event(54000,40,categories,l('40 tetamu, bajet RM540. Pastikan semua kategori mencukupi.','40 guests, RM540 budget. Ensure capacity in every category.')),
event(88000,60,categories,l('60 tetamu, bajet RM880. Cari pilihan yang memenuhi semua keperluan.','60 guests, RM880 budget. Find options meeting every requirement.')),
event(65000,35,categories,l('35 tetamu, bajet RM650. Baki perlu dikira tepat.','35 guests, RM650 budget. Calculate cash left accurately.')),
event(50000,18,categories,l('18 tetamu, bajet RM500. Cuba beberapa pilihan tanpa melebihi bajet.','18 guests, RM500 budget. Explore different affordable combinations.'))]),
diskaun:game('discount','Kira amaun potongan dan harga akhir menggunakan peratus.','Calculate discount amounts and final prices using percentages.',[
discount(8000,25,l('Harga asal RM80.00. Bina diskaun 25% dan kira harga akhir.','Original RM80.00. Build a 25% discount and calculate final price.')),
discount(12500,20,l('Harga RM125.00, diskaun 20%.','Price RM125.00, discount 20%.')),
discount(6000,15,l('Harga RM60.00, diskaun 15%.','Price RM60.00, discount 15%.')),
discount(24000,35,l('Harga RM240.00, diskaun 35%.','Price RM240.00, discount 35%.')),
discount(17900,10,l('Harga RM179.00, diskaun 10%.','Price RM179.00, discount 10%.')),
discount(32000,45,l('Harga RM320.00, diskaun 45%.','Price RM320.00, discount 45%.'))]),
nisbah:game('ratio','Bina nisbah setara dan ubah kuantiti dalam situasi campuran.','Build equivalent ratios and scale quantities in mixing situations.',[
ratio(1,2,3,l('Nisbah sirap : air ialah 1:2. Buat 3 kali ganda campuran.','Syrup : water is 1:2. Make three times the mixture.')),
ratio(2,3,4,l('Nisbah 2:3. Buat 4 kali ganda.','Ratio 2:3. Make four times the mixture.')),
ratio(3,5,2,l('Nisbah 3:5. Buat dua kali ganda.','Ratio 3:5. Make twice the mixture.')),
ratio(1,4,5,l('Nisbah 1:4. Buat lima kali ganda.','Ratio 1:4. Make five times the mixture.')),
ratio(3,2,3,l('Nisbah 3:2. Buat sembilan bahagian sirap; tentukan air.','Ratio 3:2. Make nine parts syrup; work out water.'))]),
statistik:game('pie','Lengkapkan carta pai dan tafsir data.','Complete pie charts and interpret data.',[
stats([5,5,10,20],l('Lorek setiap kategori pada carta pai. Berapakah jumlah kategori terbesar?','Paint every category on the pie chart. What is the largest category count?'),'largest'),
stats([20,10,5,5],l('Lengkapkan carta pai. Berapakah beza kategori terbesar dan terkecil?','Complete the pie chart. What is the difference between the largest and smallest categories?'),'range'),
stats([10,20,5,5],l('Lengkapkan carta pai. Jumlahkan kategori A dan B.','Complete the pie chart. Add categories A and B.'),'combined'),
stats([8,16,4,4],l('Lengkapkan carta pai. Berapakah bilangan kategori terkecil?','Complete the pie chart. What is the smallest category count?'),'smallest'),
stats([3,6,12,3],l('Bina carta pai menggunakan sektor 45°, 90° dan 180°. Berapakah beza terbesar dan terkecil?','Build the pie chart using 45°, 90° and 180° sectors. Find the largest-smallest difference.'),'range')]),
berita:game('evidence','Nilai maklumat, bezakan fakta dengan pendapat dan bina laporan berdasarkan bukti.','Evaluate claims, distinguish facts from opinions and build evidence-based reports.',[
news('Hari sukan sekolah','Menurut laporan panitia, 120 murid menyertai hari sukan. Acara larian dimulakan pada 8 pagi. Guru menyatakan acara sangat meriah.',['120 murid menyertai.','Acara bermula 8 pagi.','Acara sangat meriah.','300 murid hadir.'],[0,1],2,'Asingkan fakta dan pendapat dalam berita hari sukan.'),
news('Kempen buku','Pusat sumber menerima 85 buku pada Isnin. 30 buku ialah buku sains. Seorang murid mengatakan buku sains paling menarik.',['85 buku diterima.','30 buku sains.','Buku sains paling menarik.','Semua buku rosak.'],[0,1],2,'Nilai dakwaan tentang sumbangan buku.'),
news('Pameran seni','Pada Jumaat, 15 kelas mempamerkan karya. Pameran berlangsung tiga jam. Seorang pengunjung berpendapat lukisan A paling cantik.',['15 kelas terlibat.','Pameran selama tiga jam.','Lukisan A paling cantik.','Pameran berlangsung seminggu.'],[0,1],2,'Bezakan fakta yang boleh disemak daripada pendapat.'),
news('Gotong-royong','Kelab alam sekitar mengumpulkan 40 kg bahan kitar semula. Aktiviti berlangsung di dewan. Peserta berkata program itu paling menyeronokkan.',['40 kg dikumpulkan.','Aktiviti di dewan.','Program paling menyeronokkan.','Tiada bahan dikumpul.'],[0,1],2,'Semak bukti laporan gotong-royong.'),
news('Pertandingan kuiz','Enam kumpulan menyertai kuiz. Kumpulan Biru memperoleh 90 markah. Seorang penonton berpendapat kuiz terlalu sukar.',['Enam kumpulan menyertai.','Biru memperoleh 90 markah.','Kuiz terlalu sukar.','Semua kumpulan gagal.'],[0,1],2,'Kenal pasti maklumat tepat dan pandangan peribadi.')]),
travel:game('route','Baca maklumat perjalanan dalam bahasa Inggeris dan rancang turutan hentian.','Read English travel information and plan the stop sequence.',[
trip(['Jim must collect the tickets at the station before visiting the museum. After the museum, he must go to the park.','The station takes 10 minutes, the museum takes 20 minutes and the park takes 15 minutes. He has 50 minutes.'],[['🚉','Station',10],['🏛️','Museum',20],['🌳','Park',15],['🛍️','Market',25]],[0,1,2],50,'Build the correct itinerary and calculate total time.'),
trip(['A visitor must first buy a map at the shop, then meet a guide at the library. The last stop is the gallery.','The shop takes 15 minutes, the library takes 10 minutes and the gallery takes 25 minutes. Allow 55 minutes.'],[['📚','Library',10],['🖼️','Gallery',25],['🛒','Shop',15],['🎢','Funfair',35]],[2,0,1],55,'Read the instructions and build the route.'),
trip(['The class meets at the school, then walks to the lake. After the lake, the pupils visit the science centre.','School takes 5 minutes, lake takes 20 minutes, and science centre takes 30 minutes. Their limit is 60 minutes.'],[['🏫','School',5],['🔬','Science centre',30],['🏞️','Lake',20],['🍿','Cinema',45]],[0,2,1],60,'Plan the class trip within the time limit.'),
trip(['Jim must drop a parcel at the post office before going to the cafe. He finishes at the bus stop.','Post office takes 15 minutes, cafe takes 20 minutes, bus stop takes 5 minutes. He has 45 minutes.'],[['☕','Cafe',20],['🚌','Bus stop',5],['📦','Post office',15],['🎭','Theatre',50]],[2,0,1],45,'Arrange all required stops in sequence.'),
trip(['First, see the exhibition at the hall. Next, return the book to the library. Finally, meet the group at the station.','Hall takes 25 minutes, library takes 15 minutes and station takes 10 minutes. There are 55 minutes.'],[['🚉','Station',10],['🏛️','Hall',25],['📚','Library',15],['🏪','Store',30]],[1,2,0],55,'Create the itinerary and calculate time remaining.')]),
lestari:game('habitat','Kenal pasti tindakan pemeliharaan dan pemuliharaan yang sesuai dalam situasi sebenar.','Identify appropriate conservation actions for realistic situations.',[
eco(l('Taman dan sungai','Park and river'),[['🌳',l('Taman','Park')],['🌊',l('Sungai','River')],['♻️',l('Stesen sisa','Waste station')]],[[l('Tanam pokok tempatan','Plant native trees'),0],[l('Kutip plastik di tebing','Collect litter from banks'),1],[l('Asingkan bahan kitar semula','Sort recyclables'),2],[l('Buang sampah ke sungai','Dump litter in river'),-1],[l('Tebang semua pokok','Cut all trees'),-1]],l('Pulihkan tiga zon alam sekitar.','Restore the three environmental zones.')),
eco(l('Pantai dan hutan','Coast and forest'),[['🐢',l('Pantai','Beach')],['🌴',l('Hutan','Forest')],['🏡',l('Komuniti','Community')]],[[l('Lindungi tapak penyu','Protect turtle nesting sites'),0],[l('Pelihara habitat hutan','Protect forest habitat'),1],[l('Kempen jimat air','Promote water saving'),2],[l('Kutip semua telur penyu','Take all turtle eggs'),-1]],l('Pilih tindakan yang memelihara habitat.','Choose actions that protect habitats.')),
eco(l('Kawasan bandar','Town'),[['💧',l('Air','Water')],['🐦',l('Habitat','Habitat')],['♻️',l('Sisa','Waste')]],[[l('Baiki kebocoran','Repair leaks'),0],[l('Kekalkan pokok teduhan','Keep shade trees'),1],[l('Guna semula bekas','Reuse containers'),2],[l('Bakar sampah terbuka','Open burning'),-1]],l('Jadikan bandar lebih lestari.','Make the town more sustainable.')),
eco(l('Kawasan paya bakau','Mangroves'),[['🌱',l('Bakau','Mangroves')],['🐟',l('Hidupan air','Aquatic life')],['🧺',l('Komuniti','Community')]],[[l('Pulih tanah bakau','Restore mangrove soil'),0],[l('Elak pencemaran air','Avoid water pollution'),1],[l('Program kesedaran','Awareness programme'),2],[l('Musnahkan semua bakau','Destroy all mangroves'),-1]],l('Lindungi ekosistem paya bakau.','Protect the mangrove ecosystem.'))]),
reka:game('identity','Reka identiti visual menggunakan bentuk, warna, susun atur dan simbol.','Design visual identities using shapes, colours, layout and symbols.',[
design(l('Karnival ceria','Joyful carnival'),l('Karnival','Carnival'),['🎈','🎪','🎭','⭐','🎟️'],l('Reka lencana karnival dengan tajuk dan simbol utama.','Design a carnival badge with title and main symbol.')),
design(l('Sekolah hijau','Green school'),l('Hijau','Green'),['🌱','🌳','💧','♻️','☀️'],l('Cipta identiti kempen sekolah hijau.','Create a green-school campaign identity.')),
design(l('Pesta ilmu','Learning festival'),l('Ilmu','Learning'),['📚','💡','✏️','🔬','⭐'],l('Reka logo pesta ilmu yang jelas dan seimbang.','Design a clear, balanced learning festival logo.'))]),
jelajah:game('jawi-trail','Baca teks Jawi, cari jawapan dan bina perkataan terpilih.','Read Jawi text, identify answers and build selected words.',[
jawi('علي ممباچ بوکو د ڤرڤوستاکاءن.','Ali membaca buku di perpustakaan.','علي ممباچ اڤ؟',['بوکو','باجو','بولا'],0,'بوکو'),
jawi('سارا منانم ڤوکوق بڠا د تامن.','Sara menanam pokok bunga di taman.','سارا منانم اڤ؟',['بڠا','بوکو','بولا'],0,'بڠا'),
jawi('حسن ممبلي روتي د کداي.','Hasan membeli roti di kedai.','اڤ يڠ دبلي حسن؟',['ايکن','روتي','بوکو'],1,'روتي'),
jawi('مريم ممباوا اير ک سکوله.','Maryam membawa air ke sekolah.','مريم ممباوا اڤ؟',['بوکو','باجو','اير'],2,'اير'),
jawi('ادک برماءين بولا د ڤادڠ.','Adik bermain bola di padang.','ادک برماءين اڤ؟',['بولا','بوکو','اير'],0,'بولا')])
};
export const eventCost=(r,choices)=>choices.reduce((sum,x,k)=>sum+(r.rows[k]?.[x]?.price||0),0);
export const eventValid=(r,choices)=>choices.every((x,k)=>r.rows[k]?.[x]?.capacity>=r.guests)&&eventCost(r,choices)<=r.budget;
export const discountAmount=r=>r.original*r.percent/100;
export const ratioAnswer=r=>[r.a*r.times,r.b*r.times];
export function statAnswer(r){const sorted=[...r.values].sort((a,b)=>a-b);return r.metric==='largest'?sorted.at(-1):r.metric==='smallest'?sorted[0]:r.metric==='combined'?r.values[0]+r.values[1]:sorted.at(-1)-sorted[0];}

const predictions=[
 ['Jika penyertaan meningkat, lebih banyak ruang mungkin diperlukan.','Semua murid pasti menjadi juara.','Hari sukan pasti dibatalkan.'],
 ['Jika sumbangan diteruskan, koleksi buku mungkin bertambah.','Semua buku akan rosak.','Pusat sumber pasti ditutup.'],
 ['Jika pameran diulang, kelas boleh mempamerkan karya baharu.','Semua karya pasti sama.','Tiada pengunjung mungkin hadir kerana dewan kosong.'],
 ['Jika pengasingan diteruskan, lebih banyak bahan mungkin dikitar semula.','Sampah pasti hilang sendiri.','Semua bahan akan dibakar.'],
 ['Jika kuiz diadakan lagi, kumpulan boleh berlatih berdasarkan pengalaman.','Semua peserta pasti memperoleh 100 markah.','Semua kumpulan akan gagal.']
];year6Content.berita.rounds.forEach((r,i)=>{r.predictions=predictions[i];r.predictionAnswer=0;});
