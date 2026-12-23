import {preschoolContent} from './preschool-content.mjs';
import {year6Content} from './year6-content.mjs';
import {year5Content} from './year5-content.mjs';
import {year4Content} from './year4-content.mjs';
import {year3Content} from './year3-content.mjs';
import {year2Content} from './year2-content.mjs';
// Original exercise bank. UI text is bilingual; solutions use a single canonical key.
const l=(ms,en)=>({ms,en});
export const queueRounds=[
 {size:4,from:'left',rank:2,mode:'direct'},
 {size:6,from:'left',rank:4,mode:'direct'},
 {size:7,from:'left',rank:6,mode:'direct'},
 {size:8,from:'right',rank:3,mode:'direct'},
 {size:8,from:'left',rank:4,clue:3,mode:'after'},
 {size:10,from:'left',rank:6,clue:7,mode:'before'},
 {size:10,from:'right',rank:8,mode:'direct'},
 {size:10,from:'left',rank:10,mode:'direct'},
 {size:10,from:'right',rank:3,second:7,mode:'pair'}
];
export const queueNames=['Aina','Ravi','Mei','Afiq','Sara','Kumar','Nisa','Wei','Adam','Lina'];
export function queueAnswers(r){const ix=n=>r.from==='right'?r.size-n:n-1;return r.mode==='pair'?[ix(r.rank),ix(r.second)]:[ix(r.rank)];}
export const bondRounds=[
 {target:4,fixed:1},{target:6,fixed:2},{target:7,fixed:4},{target:8,fixed:3},
 {target:9,fixed:6},{target:9,fixed:2},{target:8,fixed:null},{target:8,fixed:null,different:true},{target:9,fixed:null}
];
export function bondCorrect(round,left,right,previous=null){
 if(!Number.isInteger(left)||!Number.isInteger(right)||left<0||right<0||left>9||right>9||left+right!==round.target)return false;
 if(round.fixed!==null)return left===round.fixed;
 if(left===0||right===0)return false;
 if(round.different&&previous){return !((left===previous[0]&&right===previous[1])||(left===previous[1]&&right===previous[0]));}
 return true;
}
const choice=(question,choices,answer,hint,explain,art='',direction='ltr')=>({question,choices,answer,hint,explain,art,direction});
const opt=(id,ms,en,art='')=>({id,ms,en,art});
const money={
 '5':opt('5','5 sen','5 sen','coin:5'),'10':opt('10','10 sen','10 sen','coin:10'),
 '20':opt('20','20 sen','20 sen','coin:20'),'50':opt('50','50 sen','50 sen','coin:50'),
 RM1:opt('RM1','RM1','RM1','note:1'),RM5:opt('RM5','RM5','RM5','note:5'),RM10:opt('RM10','RM10','RM10','note:10')
};
const coinQ=(target,ids)=>choice(l('Jim perlukan '+money[target].ms+'. Pilih kad wang yang betul.','Jim needs '+money[target].en+'. Pick the correct money card.'),ids.map(id=>money[id]),target,l('Perhatikan nilai dan unit sen atau RM pada kad.','Look at the number and whether the unit is sen or RM.'),l('Tepat! Kad ini menunjukkan '+money[target].ms+'.','Correct! This card shows '+money[target].en+'.'),'till');
const coins=[
 coinQ('5',['10','5','20']),coinQ('20',['50','10','20']),coinQ('50',['5','20','50']),
 coinQ('RM1',['RM10','RM1','RM5']),coinQ('RM5',['RM1','RM5','RM10']),
 choice(l('Yang manakah kad bernilai 10 sen, bukan RM10?','Which card is worth 10 sen, not RM10?'),['RM10','10','20'].map(id=>money[id]),'10',l('Sen dan RM ialah unit yang berbeza. Cari label sen.','Sen and RM are different units. Look for the sen label.'),l('10 sen ialah denominasi syiling; RM10 ialah denominasi wang kertas.','10 sen is a coin denomination; RM10 is a banknote denomination.'),'till'),
 choice(l('Pilih kad wang kertas RM10.','Choose the RM10 banknote card.'),['RM1','10','RM10','RM5'].map(id=>money[id]),'RM10',l('Cari kad bertulis RM10.','Look for the card marked RM10.'),l('Bagus! RM10 ialah nilai kad wang kertas itu.','Great! RM10 is the banknote value.'),'till'),
 choice(l('Pilih kad syiling bernilai paling besar dalam kumpulan ini.','Pick the coin card with the largest value in this group.'),['5','50','20'].map(id=>money[id]),'50',l('Bandingkan nombor: 5, 20 dan 50. Semuanya dalam sen.','Compare 5, 20 and 50. They all use sen.'),l('50 sen lebih besar daripada 20 sen dan 5 sen.','50 sen is worth more than 20 sen and 5 sen.'),'till')
];
const order=(prompt,answer,distractors,art,hint,done)=>({prompt,answer,distractors,art,hint,done});
const suku=[
 order(l('Bina perkataan untuk gambar ini.','Build the Malay word for this picture.'),['bu','ku'],['ba','ka'],'📚',l('Bunyikan bu, kemudian ku.','Sound out bu, then ku.'),l('bu + ku = buku. Cuba baca dengan suara sendiri.','bu + ku = buku (book). Try reading it aloud.')),
 order(l('Bina perkataan untuk gambar ini.','Build the Malay word for this picture.'),['bo','la'],['lo','ba'],'⚽',l('Mulakan dengan bo.','Start with bo.'),l('bo + la = bola.','bo + la = bola (ball).')),
 order(l('Bina perkataan untuk perabot tempat meletak barang.','Build the Malay word for furniture you put objects on.'),['me','ja'],['ma','ji'],'table',l('Bunyi pertama ialah me. Bayangkan meja.','The first syllable is me. The object is a table.'),l('me + ja = meja.','me + ja = meja (table).')),
 order(l('Bina perkataan untuk gambar ini.','Build the Malay word for this picture.'),['to','pi'],['ta','po'],'🧢',l('Bunyi pertama ialah to.','The first syllable is to.'),l('to + pi = topi.','to + pi = topi (hat).')),
 order(l('Bina perkataan untuk gambar ini.','Build the Malay word for this picture.'),['ke','re','ta'],['ra','ko'],'🚗',l('Kereta ada tiga suku kata: mula dengan ke.','Kereta has three parts. Start with ke.'),l('ke + re + ta = kereta.','ke + re + ta = kereta (car).')),
 order(l('Bina perkataan untuk gambar ini.','Build the Malay word for this picture.'),['se','ko','lah'],['la','su'],'🏫',l('Sekolah bermula dengan se dan berakhir dengan lah.','Sekolah starts with se and ends with lah.'),l('se + ko + lah = sekolah.','se + ko + lah = sekolah (school).')),
 order(l('Bina perkataan untuk gambar ini.','Build the Malay word for this picture.'),['ku','pu','ku','pu'],['pa'],'🦋',l('Kupu-kupu mengulang dua suku kata.','Kupu-kupu repeats two syllables.'),l('ku + pu + ku + pu = kupu-kupu.','ku + pu + ku + pu = kupu-kupu (butterfly).'))
];
const ayat=[
 order(l('Susun ayat: siapa meniup apa?','Build the Malay sentence: who blows what?'),['Jim','meniup','belon.'],[],'🎈',l('Mulakan dengan nama Jim dan akhiri dengan belon.','Begin with Jim, and end with belon.'),l('Jim meniup belon. Subjek dahulu, kemudian perbuatan.','Jim meniup belon. The subject comes before the action.')),
 order(l('Susun ayat: siapa membaca apa?','Build the Malay sentence: who reads what?'),['Aina','membaca','buku.'],[],'📚',l('Mulakan dengan Aina.','Begin with Aina.'),l('Aina membaca buku.','Aina membaca buku.')),
 order(l('Susun ayat ini tentang ibu menyiram bunga.','Arrange the Malay sentence about a mother watering flowers.'),['Ibu','menyiram','bunga.'],[],'🌷',l('Gunakan nama orang, perbuatan, kemudian objek.','Use the person, action, then object.'),l('Ibu menyiram bunga.','Ibu menyiram bunga.')),
 order(l('Susun ayat ini tentang Afiq makan nasi.','Arrange the Malay sentence about Afiq eating rice.'),['Afiq','makan','nasi.'],[],'🍚',l('Afiq ialah orang yang melakukan perbuatan.','Afiq is the person doing the action.'),l('Afiq makan nasi.','Afiq makan nasi.')),
 order(l('Susun ayat: siapa bermain? Di mana?','Build the Malay sentence: who plays, and where?'),['Mereka','bermain','di taman.'],[],'🏞️',l('Frasa tempat di taman berada di hujung.','The place phrase di taman goes at the end.'),l('Mereka bermain di taman.','Mereka bermain di taman.')),
 order(l('Susun ayat tentang kucing tidur di bawah meja.','Arrange the Malay sentence about a cat sleeping under a table.'),['Kucing itu','tidur','di bawah','meja.'],[],'🐈',l('Mulakan Kucing itu, kemudian tidur.','Start with Kucing itu, then tidur.'),l('Kucing itu tidur di bawah meja.','Kucing itu tidur di bawah meja.')),
 order(l('Mulakan dengan Sara. Susun ayat tentang Sara membawa tiga belon berwarna merah.','Start with Sara. Build a Malay sentence about her carrying three red balloons.'),['Sara','membawa','tiga','belon merah.'],[],'🎈🎈🎈',l('Bilangan tiga diletakkan sebelum belon merah.','The number tiga goes before belon merah.'),l('Sara membawa tiga belon merah.','Sara membawa tiga belon merah.'))
];
const match=[
 choice(l('Choose the apple.','Choose the apple.'),[opt('x','Pear','Pear','🍐'),opt('a','Apple','Apple','🍎'),opt('y','Orange','Orange','🍊')],'a',l('Apple bermaksud epal.','An apple is a fruit that may be red.'),l('Apple = epal.','Apple = epal.'),'english'),
 choice(l('Find two balloons.','Find two balloons.'),[opt('1','One','One','🎈'),opt('3','Three','Three','🎈🎈🎈'),opt('2','Two','Two','🎈🎈')],'2',l('Two bermaksud dua. Kira belon.','Count the balloons. Two comes after one.'),l('Two balloons = dua belon.','Two balloons = dua belon.'),'english'),
 choice(l('Find the cat.','Find the cat.'),[opt('c','Cat','Cat','🐱'),opt('d','Dog','Dog','🐶'),opt('b','Bird','Bird','🐦')],'c',l('Cat ialah kucing.','A cat can meow.'),l('Cat = kucing.','Cat = kucing.'),'english'),
 choice(l('Find four stars.','Find four stars.'),[opt('3','Three','Three','⭐️⭐️⭐️'),opt('4','Four','Four','⭐️⭐️⭐️⭐️'),opt('5','Five','Five','⭐️⭐️⭐️⭐️⭐️')],'4',l('Four bermaksud empat.','Count to four.'),l('Four stars = empat bintang.','Four stars = empat bintang.'),'english'),
 choice(l('Jim wants the red balloon.','Jim wants the red balloon.'),[opt('g','Green','Green','balloon:green'),opt('r','Red','Red','balloon:red'),opt('b','Blue','Blue','balloon:blue')],'r',l('Red bermaksud merah.','Look for red; colour names are also written.'),l('Red = merah.','Red = merah.'),'english'),
 choice(l('Which picture shows three green apples?','Which picture shows three green apples?'),[opt('a','Two green apples','Two green apples','🍏🍏'),opt('b','Three red apples','Three red apples','🍎🍎🍎'),opt('c','Three green apples','Three green apples','🍏🍏🍏')],'c',l('Three = tiga. Green = hijau. Apples = epal.','Count three and look for the word green.'),l('Three green apples = tiga epal hijau.','Three green apples = tiga epal hijau.'),'english')
];
const nature=[
 choice(l('Pilih benda hidup.','Choose the living thing.'),[opt('r','Batu','Rock','🪨'),opt('f','Pokok bunga','Flowering plant','🌻'),opt('s','Kasut','Shoe','👟')],'f',l('Benda hidup boleh tumbuh.','Living things can grow.'),l('Pokok bunga ialah benda hidup yang tumbuh.','A flowering plant is a living thing; it grows.'),'nature'),
 choice(l('Pilih benda bukan hidup.','Choose the non-living thing.'),[opt('c','Kucing','Cat','🐱'),opt('t','Pokok','Tree','🌳'),opt('a','Kereta mainan','Toy car','🚗')],'a',l('Benda bukan hidup tidak membesar atau membiak.','Non-living things do not grow or reproduce.'),l('Kereta mainan bukan benda hidup.','A toy car is non-living.'),'nature'),
 choice(l('Apakah yang diperlukan pokok ini untuk hidup?','What does this plant need to live?'),[opt('a','Air','Water','💧'),opt('b','Belon','Balloon','🎈'),opt('c','Kasut','Shoe','👟')],'a',l('Pokok perlukan air yang diserap melalui akar.','Plants take in water through their roots.'),l('Air ialah satu keperluan asas tumbuhan.','Water is a basic need of plants.'),'nature'),
 choice(l('Pilih keperluan asas seekor kucing.','Choose a basic need of a cat.'),[opt('a','Topi','Hat','🧢'),opt('b','Makanan','Food','🐟'),opt('c','Bola','Ball','⚽')],'b',l('Haiwan memerlukan tenaga daripada makanan.','Animals get energy from food.'),l('Kucing memerlukan makanan untuk hidup.','Cats need food to live.'),'nature'),
 choice(l('Yang manakah boleh membesar?','Which can grow?'),[opt('a','Pensel','Pencil','✏️'),opt('b','Anak pokok','Seedling','🌱'),opt('c','Bola','Ball','⚽')],'b',l('Anak pokok boleh menjadi pokok besar.','A seedling can become a bigger plant.'),l('Anak pokok ialah benda hidup dan boleh membesar.','A seedling is living and can grow.'),'nature'),
 choice(l('Pokok di kebun Jim perlukan air dan apa lagi?','Jim’s garden plant needs water. What else does it need?'),[opt('b','Cahaya matahari','Sunlight','☀️'),opt('a','Buku','Book','📚'),opt('c','Kertas warna','Coloured paper','🟩')],'b',l('Tumbuhan hijau menggunakan cahaya matahari.','Green plants use sunlight.'),l('Tumbuhan memerlukan cahaya matahari untuk tumbuh dengan sihat.','Plants need sunlight for healthy growth.'),'nature'),
 choice(l('Pilih pasangan yang kedua-duanya benda hidup.','Choose the pair where both things are living.'),[opt('a','Pokok dan kucing','Tree and cat','🌳🐱'),opt('b','Batu dan meja','Rock and table','🪨🪑'),opt('c','Bunga dan kasut','Flower and shoe','🌻👟')],'a',l('Periksa kedua-dua benda, bukan hanya satu.','Check both items, not just one.'),l('Pokok dan kucing sama-sama membesar dan memerlukan keperluan asas.','A tree and a cat both grow and have basic needs.'),'nature')
];
const jawi=[
 choice(l('Cari huruf ba dalam bentuk bersambung di awal contoh.','Find ba in its joining form at the beginning of the example.'),[opt('a','بـ','بـ'),opt('b','تـ','تـ'),opt('c','نـ','نـ')],'a',l('Ba mempunyai satu titik di bawah.','Ba has one dot below.'),l('ب ialah ba; bentuk awalnya بـ.','ب is ba; its initial joining form is بـ.'),'jawi','rtl'),
 choice(l('Cari huruf ta dalam bentuk bersambung di awal contoh.','Find ta in its initial joining form.'),[opt('a','بـ','بـ'),opt('b','نـ','نـ'),opt('c','تـ','تـ')],'c',l('Ta mempunyai dua titik di atas.','Ta has two dots above.'),l('ت ialah ta; bentuk awalnya تـ.','ت is ta; its initial joining form is تـ.'),'jawi','rtl'),
 choice(l('Cari huruf nun dalam bentuk bersambung di awal contoh.','Find nun in its initial joining form.'),[opt('a','تـ','تـ'),opt('b','نـ','نـ'),opt('c','بـ','بـ')],'b',l('Nun mempunyai satu titik di atas.','Nun has one dot above.'),l('ن ialah nun; bentuk awalnya نـ.','ن is nun; its initial joining form is نـ.'),'jawi','rtl'),
 choice(l('Cari bentuk ba pada akhir sambungan.','Find the final joining form of ba.'),[opt('a','ـت','ـت'),opt('b','ـب','ـب'),opt('c','ـن','ـن')],'b',l('Cari satu titik di bawah bentuk huruf.','Look for one dot below.'),l('ب berubah bentuk kepada ـب apabila bersambung pada akhir.','ب becomes ـب when connected in final position.'),'jawi','rtl'),
 choice(l('Cari bentuk ta pada akhir sambungan.','Find the final joining form of ta.'),[opt('a','ـت','ـت'),opt('b','ـب','ـب'),opt('c','ـن','ـن')],'a',l('Cari dua titik di atas.','Look for two dots above.'),l('ت berubah bentuk kepada ـت pada akhir sambungan.','ت becomes ـت in final connected position.'),'jawi','rtl'),
 choice(l('Cari bentuk nun pada akhir sambungan.','Find the final joining form of nun.'),[opt('a','ـب','ـب'),opt('b','ـت','ـت'),opt('c','ـن','ـن')],'c',l('Cari satu titik di atas.','Look for one dot above.'),l('ن berubah bentuk kepada ـن pada akhir sambungan.','ن becomes ـن in final connected position.'),'jawi','rtl')
];
export const activityContent={
 ...year4Content,
 ...year5Content,
 ...year6Content,
 ...preschoolContent,
 ...year3Content,
 ...year2Content,
 barisan:{type:'queue',rounds:queueRounds,goal:l('Kenal kedudukan pertama hingga kesepuluh dari arah hadapan barisan.','Identify first to tenth from the front of a line.')},
 cukup:{type:'bond',rounds:bondRounds,goal:l('Bina nombor satu digit melalui dua bahagian dan cari pasangan berbeza.','Build one-digit numbers from two parts and find a different pair.')},
 syiling:{type:'choice',rounds:coins,goal:l('Kenal denominasi wang Malaysia berdasarkan nilai dan unit. Kad permainan ini bukan rupa wang sebenar.','Recognise Malaysian money denominations by value and unit. These are play cards, not reproductions of real money.')},
 suku:{type:'order',rounds:suku,goal:l('Susun suku kata menjadi perkataan Bahasa Melayu. Baca sendiri secara lisan jika mahu.','Combine Malay syllables into words. Read them aloud off-screen if you like.')},
 ayat:{type:'order',rounds:ayat,goal:l('Bina ayat Bahasa Melayu yang lengkap dengan susunan perkataan betul.','Build complete Malay sentences with correctly ordered words.')},
 match:{type:'choice',rounds:match,goal:l('Praktis memahami arahan dan kosa kata dalam bahasa Inggeris.','Practise understanding English instructions and vocabulary.')},
 kad:{type:'creative',rounds:[{}, {}, {}],goal:l('Hasilkan kad digital untuk menghargai ahli keluarga melalui pilihan warna, hiasan dan ucapan.','Create a digital card to appreciate a family member using colours, decoration and a greeting.')},
 alam:{type:'choice',rounds:nature,goal:l('Bezakan benda hidup/bukan hidup, ciri dan keperluan asas benda hidup.','Distinguish living/non-living things, their characteristics and basic needs.')},
 sambung:{type:'choice',rounds:jawi,goal:l('Praktis mengenal bentuk huruf Jawi apabila bersambung. Bukan penilaian bacaan atau sebutan.','Practise recognising joined Jawi letter shapes. Not a recitation or pronunciation assessment.')}
};
export function getContent(id){return activityContent[id];}
export function orderCorrect(round,tokens){return tokens.length===round.answer.length && tokens.every((token,i)=>token===round.answer[i]);}
