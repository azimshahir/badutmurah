// Year 2 bilingual original activities; all solutions independently testable.
const l=(ms,en)=>({ms,en});
const place=(n,mode='build',digit='tens')=>({n,mode,digit,question:mode==='build'?l('Bina nombor '+n+'.','Build the number '+n+'.'):l('Cari nilai digit pada tempat yang ditanda.','Find the value of the highlighted digit.'),hint:l('Ratus bernilai 100, puluh bernilai 10, sa bernilai 1.','Hundreds are worth 100, tens 10, ones 1.')});
const story=(parts,ops,ms,en)=>({parts,ops,question:l('Lengkapkan pesanan ini.','Complete this order.'),story:l(ms,en),hint:l('Pilih tambah apabila barang masuk, tolak apabila barang keluar. Kira mengikut turutan.','Add items coming in; subtract items going out. Work in order.')});
const till=(price,paid)=>({price,paid,question:l('Pulangkan baki yang tepat.','Return the exact change.'),hint:l('Tolak harga daripada wang diterima. Pilih kad wang untuk membina baki itu.','Subtract the price from the payment. Select play-money cards to build that amount.')});
const time=(h,m,ms,en,mode='set')=>({h,m,mode,question:l(ms,en),hint:l('Jarum pendek menunjukkan jam; jarum panjang menunjukkan minit. Setiap nombor besar mewakili lima minit.','The short hand shows hours; the long hand shows minutes. Each large number marks five minutes.')});
const blank=(sentence,options,answer,ms,en)=>({sentence,options,answer,question:l('Isi tempat kosong dengan perkataan yang tepat.','Choose the correct Malay word for each blank.'),hint:l(ms,en)});
const reading=(story,question,choices,answer,hint)=>({story,question:l(question,question),choices,answer,hint:l(hint,hint)});
const classify=(items,answer,question,hint)=>({items,answer,question,hint});
const spell=(name,letters,extra,hint)=>({name,letters,extra,question:l('Bina perkataan Jawi: '+name,'Build the Jawi word: '+name),hint:l(hint,'Read the sound of the word. Arrange letters right to left.')});
export const year2Content={
 ribuan:{type:'place',goal:l('Bina nombor hingga 1,000, kenal nilai tempat dan nilai digit.','Build numbers to 1,000 and recognise place and digit value.'),rounds:[place(123),place(305),place(470),place(618),place(901),place(236,'value','hundreds'),place(582,'value','tens'),place(709,'value','ones'),place(1000)]},
 pesanan:{type:'story',goal:l('Pilih operasi dan selesaikan masalah tambah dan tolak hingga 1,000.','Choose operations and solve addition and subtraction problems up to 1,000.'),rounds:[
 story([120,30],['+'],'Jim ada 120 belon. 30 belon lagi tiba. Berapakah jumlahnya?','Jim has 120 balloons. 30 more arrive. How many are there?'),
 story([240,70],['−'],'240 tiket disediakan. 70 tiket digunakan. Berapakah baki?','240 tickets are prepared. 70 are used. How many remain?'),
 story([156,38],['+'],'Aina membuat 156 bunga kertas. Ravi membuat 38 lagi. Berapakah jumlah bunga?','Aina makes 156 paper flowers. Ravi makes 38 more. How many flowers?'),
 story([403,186],['−'],'Ada 403 cawan. 186 cawan diberikan kepada tetamu. Berapakah baki?','There are 403 cups. 186 are given to guests. How many remain?'),
 story([215,140,60],['+','+'],'Tiga kelas membawa 215, 140 dan 60 buku. Jumlah buku?','Three classes bring 215, 140 and 60 books altogether. How many books?'),
 story([800,125,46],['−','−'],'800 pelekat tersedia. 125 digunakan pagi, 46 petang. Berapa tinggal?','800 stickers are available. 125 are used in the morning, 46 in the afternoon. How many remain?'),
 story([475,286],['+'],'475 kad sudah disiapkan. 286 lagi dibuat. Berapa kad sekarang?','475 cards are ready. 286 more are made. How many cards now?')]},
 juruwang:{type:'cash',goal:l('Kira dan bina baki wang mainan sehingga RM100.','Calculate and assemble play-money change up to RM100.'),rounds:[till(300,500),till(650,1000),till(1220,2000),till(1875,2000),till(3150,5000),till(4655,5000),till(5685,10000),till(7835,10000)]},
 jam:{type:'clock',goal:l('Baca dan bina masa analog dan digital mengikut aktiviti harian.','Read and set analogue and digital times for daily activities.'),rounds:[time(7,0,'Sarapan pukul 7:00. Tetapkan jam.','Breakfast is at 7:00. Set the clock.'),time(8,30,'Kelas bermula pukul 8:30.','Class starts at 8:30.'),time(10,15,'Rehat pada pukul 10:15.','Break is at 10:15.'),time(1,45,'Makan tengah hari pada pukul 1:45.','Lunch is at 1:45.'),time(3,20,'Main di taman pada pukul 3:20.','Play at the park at 3:20.'),time(5,55,'Baca masa pada jam analog.','Read the time on the analogue clock.','read'),time(9,35,'Baca masa pada jam analog.','Read the time on the analogue clock.','read'),time(12,5,'Baca masa pada jam analog.','Read the time on the analogue clock.','read')]},
 lengkap:{type:'blank',goal:l('Praktis kata nama, kata kerja dan kata adjektif dalam ayat BM.','Practise Malay nouns, verbs and adjectives in sentences.'),rounds:[
 blank(['Adik ',' nasi.'],[['makan','tinggi','kerusi']],['makan'],'Pilih perbuatan yang sesuai.','Choose the verb for eating.'),
 blank(['',' itu berwarna merah.'],[['Belon','Berlari','Manis']],['Belon'],'Pilih nama benda.','Choose a thing.'),
 blank(['Air limau itu terasa ','.'],[['masam','menulis','meja']],['masam'],'Apakah rasa air limau?','How does lime taste?'),
 blank(['Siti ',' buku di perpustakaan.'],[['membaca','sejuk','kucing']],['membaca'],'Apakah perbuatan Siti?','Which action fits Siti?'),
 blank(['',' itu ',' di padang.'],[['Murid','Cantik','Makan'],['berlari','biru','jam']],['Murid','berlari'],'Siapa melakukan perbuatan? Pilih nama, kemudian kata kerja.','Choose a person then an action.'),
 blank(['Bunga yang ',' itu ',' di taman.'],[['cantik','bermain','kerusi'],['tumbuh','manis','buku']],['cantik','tumbuh'],'Pilih sifat bunga dan perbuatannya.','Choose the adjective then verb.'),
 blank(['Ravi ',' beg yang ','.'],[['membawa','merah','meja'],['berat','membaca','kucing']],['membawa','berat'],'Kata kerja dahulu, sifat beg kemudian.','First a verb, then describe the bag.')]},
 quest:{type:'reading',goal:l('Baca teks pendek dalam English dan gunakan maklumat yang tepat.','Read short English texts and use relevant information.'),rounds:[
 reading('Mia has a red bag. She puts a book and a pencil in it.','What colour is Mia’s bag?',['Red','Blue','Green'],'Red','Find the word before “bag”.'),
 reading('Afiq wants to visit the zoo. The bus leaves at nine. He arrives at eight.','Where is Afiq going?',['The zoo','The library','The beach'],'The zoo','Read the first sentence.'),
 reading('At the fair, the cake stall is beside the water stall. The toy stall is behind the cake stall.','Which stall is beside the cake stall?',['Water','Toys','Books'],'Water','Look for the word “beside”.'),
 reading('Sara sees a cat under a bench. It is wet. Sara gives it a dry towel.','Why does Sara give the cat a towel?',['It is wet','It is hungry','It is asleep'],'It is wet','Read the second sentence.'),
 reading('Jim says: “Walk past the tree. Turn left at the red gate. Pick up the blue flag.”','Which object should you pick up?',['Blue flag','Red gate','Tree'],'Blue flag','Follow the last instruction.'),
 reading('Rina packs two apples and three oranges for the picnic. Amir brings water.','Who brings water?',['Amir','Rina','Jim'],'Amir','Read the last sentence.'),
 reading('The green box is empty. The yellow box holds the map. The clue says to take the box with the map.','Which box should you take?',['Yellow','Green','Red'],'Yellow','Match “map” to the box that holds it.')]},
 haiwan:{type:'classify',goal:l('Kelaskan haiwan yang bertelur atau melahirkan anak.','Classify egg-laying and live-bearing animals.'),rounds:[
 classify([['🐔','Ayam','Chicken'],['🐱','Kucing','Cat'],['🐢','Penyu','Turtle']],['egg','live','egg'],l('Kelaskan setiap haiwan.','Classify each animal.'),l('Ayam dan penyu menetas daripada telur. Kucing melahirkan anak.','Chickens and turtles hatch from eggs. Cats give birth.')),
 classify([['🐄','Lembu','Cow'],['🐸','Katak','Frog'],['🐕','Anjing','Dog']],['live','egg','live'],l('Kelaskan haiwan di ladang dan kolam.','Classify these farm and pond animals.'),l('Katak bertelur dalam air.','Frogs lay eggs in water.')),
 classify([['🦆','Itik','Duck'],['🐘','Gajah','Elephant'],['🐊','Buaya','Crocodile']],['egg','live','egg'],l('Pilih cara setiap haiwan membiak.','Choose how each animal reproduces.'),l('Gajah melahirkan anak. Itik dan buaya bertelur.','Elephants give birth. Ducks and crocodiles lay eggs.')),
 classify([['🐐','Kambing','Goat'],['🦋','Rama-rama','Butterfly'],['🐬','Lumba-lumba','Dolphin']],['live','egg','live'],l('Kelaskan tiga haiwan. Haiwan laut pun boleh melahirkan anak.','Classify three animals. Sea animals can also give birth.'),l('Lumba-lumba ialah mamalia dan melahirkan anak.','Dolphins are mammals and give birth.')),
 classify([['🐧','Penguin','Penguin'],['🐴','Kuda','Horse'],['🦅','Helang','Eagle']],['egg','live','egg'],l('Kelaskan haiwan darat dan burung.','Classify land animals and birds.'),l('Burung bertelur; kuda melahirkan anak.','Birds lay eggs; horses give birth.'))]},
 wau:{type:'kite',goal:l('Cipta wau digital dengan bentuk, warna, corak berulang dan kontras pilihan sendiri.','Create a digital wau using your own shapes, colours, repeated patterns and contrast.'),rounds:[{question:l('Pilih dua warna untuk wau kamu.','Choose two colours for your wau.'),hint:l('Gunakan dua warna berbeza.','Use two different colours.')},{question:l('Cipta motif berulang pada wau.','Make a repeated motif on the wau.'),hint:l('Pilih bentuk dan ulang pada sekurang-kurangnya dua ruang.','Choose a shape and repeat it in at least two spaces.')},{question:l('Pilih hiasan ekor dan lengkapkan wau.','Choose a tail decoration and finish the wau.'),hint:l('Pilih satu hiasan ekor. Semua pilihan kreatif diterima.','Choose a tail decoration. Every creative choice is welcome.')}]},
 eja:{type:'spell',goal:l('Praktis mengenal dan menyusun huruf Jawi daripada kanan ke kiri.','Practise identifying and arranging Jawi letters from right to left.'),rounds:[
 spell('buku',['ب','و','ک','و'],['ت','ج'],'Bunyi ba, wau, kaf, wau.'),
 spell('bola',['ب','و','ل','ا'],['ن','م'],'Bunyi ba, wau, lam, alif.'),
 spell('mata',['م','ا','ت','ا'],['ن','ب'],'Bunyi mim, alif, ta, alif.'),
 spell('baju',['ب','ا','ج','و'],['ح','ن'],'Bunyi ba, alif, jim, wau.'),
 spell('pintu',['ڤ','ي','ن','ت','و'],['ب','ا'],'Bunyi pa, ya, nun, ta, wau.'),
 spell('susu',['س','و','س','و'],['ش','ن'],'Bunyi sin, wau, sin, wau.')]}
};
export const digits=n=>n===1000?[1,0,0,0]:[0,Math.floor(n/100),Math.floor(n/10)%10,n%10];
export const placeValue=(r)=>r.digit==='hundreds'?Math.floor(r.n/100)*100:r.digit==='tens'?Math.floor(r.n/10)%10*10:r.n%10;
export const storyResult=(r)=>r.parts.slice(1).reduce((sum,x,i)=>r.ops[i]==='+'?sum+x:sum-x,r.parts[0]);
export const cashTotal=(counts)=>Object.entries(counts).reduce((sum,[v,n])=>sum+Number(v)*n,0);
export const arraysEqual=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
