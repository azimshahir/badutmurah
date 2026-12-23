// Original Year 5 activities. Money uses integer sen, measurement uses base units.
const l=(ms,en)=>({ms,en});
const game=(type,ms,en,rounds)=>({type,goal:l(ms,en),rounds});
const budget=(budget,items,counts,question)=>({budget,items,counts,question,hint:l('Kira harga × kuantiti setiap barang, jumlah kos dan baki bajet.','Multiply each price by the quantity, then calculate cost and remaining budget.')});
const item=(emoji,ms,en,price)=>({emoji,label:l(ms,en),price});
const stock=[item('🎈','Belon','Balloons',250),item('🎟️','Tiket','Tickets',150),item('🍿','Popcorn','Popcorn',350),item('🎁','Hadiah','Prizes',1250)];
const graph=(labels,values,question)=>({labels,values,question,hint:l('Rujuk jadual; ketinggian setiap palang mesti sama dengan nilai pada skala.','Read the table; each bar height must match its value on the scale.')});
const measure=(kind,target,parts,question)=>({kind,target,parts,question,hint:l('Tukar kepada unit asas dahulu: 1 kg = 1000 g; 1 l = 1000 ml; 1 m = 100 cm.','Convert to base units first: 1 kg = 1000 g; 1 l = 1000 ml; 1 m = 100 cm.')});
const share=(total,num,den,question)=>({total,num,den,question,hint:l('Bahagikan keseluruhan kepada bahagian sama banyak. Pilih bilangan kumpulan mengikut pengangka.','Divide the whole into equal groups, then select the number of groups in the numerator.')});
const report=(text,head,points,decoys)=>({text,head,points,decoys,question:l('Susun tiga isi penting untuk laporan: '+head,'Arrange three key points for the Malay report: '+head),hint:l('Pilih isi yang menyatakan peristiwa, tindakan dan hasil. Abaikan butiran tidak penting.','Choose facts about the event, action and result; ignore minor details.')});
const escape=(story,tiles,path)=>({story,tiles,path,question:l('Baca arahan dan pandu Jim ke pintu keluar.','Read the instructions and guide Jim to the exit.'),hint:l('Baca arah mengikut turutan. Satu langkah ialah satu petak.','Read directions in order. Each step is one square.')});
const circuit=(mode,bulbs,switches,question)=>({mode,bulbs,switches,question,hint:l('Lampu menyala hanya apabila terdapat laluan tertutup daripada satu terminal bateri ke terminal yang lain.','A bulb lights only when it lies on a closed path from one battery terminal to the other.')});
const motif=(theme,mode,question)=>({theme,mode,question,hint:l('Gunakan bentuk dan warna untuk mencipta motif seimbang. Perhatikan pantulan atau putaran salinan.','Use shapes and colours to create a balanced motif; observe reflected or rotated copies.')});
const jawi=(text,rumi,question,answers,correct)=>({text,rumi,question:l(question,question),answers,correct,hint:l('Baca petikan dari kanan ke kiri dan cari perkataan yang menyokong jawapan.','Read right to left and look for the word supporting your answer.')});
export const year5Content={
karnival:game('budget','Urus pembelian dalam bajet dan kira baki.','Plan purchases under a budget and calculate change.',[
budget(3000,stock,[4,3,2,0],l('Sediakan 4 belon, 3 tiket dan 2 popcorn. Bajet RM30.00.','Supply 4 balloons, 3 tickets and 2 popcorn. Budget RM30.00.')),
budget(5000,stock,[5,2,4,1],l('Sediakan 5 belon, 2 tiket, 4 popcorn dan 1 hadiah.','Supply 5 balloons, 2 tickets, 4 popcorn and 1 prize.')),
budget(8500,stock,[8,6,5,2],l('Penuhi pesanan: 8 belon, 6 tiket, 5 popcorn dan 2 hadiah.','Complete: 8 balloons, 6 tickets, 5 popcorn and 2 prizes.')),
budget(7000,stock,[6,8,3,2],l('Jim ada RM70.00. Pesan 6 belon, 8 tiket, 3 popcorn dan 2 hadiah.','Jim has RM70.00. Order 6 balloons, 8 tickets, 3 popcorn and 2 prizes.')),
budget(10000,stock,[10,10,8,2],l('Pesanan besar: 10 belon, 10 tiket, 8 popcorn, 2 hadiah.','Big order: 10 balloons, 10 tickets, 8 popcorn, 2 prizes.'))]),
graf:game('chart','Bina carta palang daripada jadual dan bandingkan data.','Build bar charts from tables and compare data.',[
graph(['🎈','🎟️','🍿','🎁'],[5,3,7,2],l('Bina graf jualan tiket daripada jadual.','Build the sales chart from the table.')),
graph(['Isnin','Selasa','Rabu','Khamis'],[2,6,4,8],l('Bina graf kehadiran bagi empat hari.','Chart four days of attendance.')),
graph(['A','B','C','D'],[10,4,8,6],l('Bina graf jumlah penyertaan pasukan.','Chart the number of team entries.')),
graph(['🎨','🎪','🎵','🎭'],[6,9,3,5],l('Bina graf pilihan persembahan.','Chart show preferences.')),
graph(['1','2','3','4'],[8,5,10,7],l('Bina graf hasil jualan empat gerai.','Chart the sales from four stalls.'))]),
sukatan:game('measure','Tukar unit dan bina ukuran menggunakan alat digital.','Convert units and construct measurements using digital instruments.',[
measure('mass',1250,[1000,500,250,100],l('Timbang 1 kg 250 g.','Weigh 1 kg 250 g.')),
measure('volume',1750,[1000,500,250,100],l('Sukat 1 l 750 ml.','Measure 1 l 750 ml.')),
measure('length',145,[100,50,25,20,5],l('Bina tali sepanjang 1 m 45 cm.','Construct a rope measuring 1 m 45 cm.')),
measure('mass',2350,[1000,500,250,100],l('Timbang 2.35 kg.','Weigh 2.35 kg.')),
measure('volume',2100,[1000,500,250,100],l('Sukat 2.1 l.','Measure 2.1 l.')),
measure('length',275,[100,50,25,20,5],l('Bina reben sepanjang 2.75 m.','Construct a ribbon measuring 2.75 m.'))]),
bahagi:game('share','Agihkan objek secara sama rata dan tentukan pecahan kuantiti.','Share objects equally and find a fraction of a quantity.',[
share(12,1,3,l('Cari 1/3 daripada 12 kek.','Find 1/3 of 12 cakes.')),
share(16,3,4,l('Cari 3/4 daripada 16 kek.','Find 3/4 of 16 cakes.')),
share(20,2,5,l('Cari 2/5 daripada 20 kek.','Find 2/5 of 20 cakes.')),
share(18,2,3,l('Cari 2/3 daripada 18 kek.','Find 2/3 of 18 cakes.')),
share(24,5,6,l('Cari 5/6 daripada 24 kek.','Find 5/6 of 24 cakes.'))]),
reporter:game('news','Kenal pasti isi penting dan susun ringkasan berasaskan petikan.','Identify key facts and assemble a text-based summary.',[
report('Pada Sabtu, sekolah mengadakan gotong-royong. Murid membersihkan taman dan mengutip sampah. Selepas dua jam, taman menjadi bersih. Jim memakai topi kuning.','Gotong-royong',['Sekolah mengadakan gotong-royong.','Murid membersihkan taman.','Taman menjadi bersih.'],['Jim memakai topi kuning.','Murid membeli tiket.','Taman ditutup.']),
report('Kelab seni menganjurkan pameran di dewan. Murid mempamerkan lukisan dan kraf. Pengunjung memberi sumbangan kepada tabung sekolah. Dinding dewan dicat putih.','Pameran seni',['Kelab seni menganjurkan pameran.','Murid mempamerkan hasil seni.','Pengunjung menyumbang kepada tabung sekolah.'],['Dinding dewan dicat putih.','Murid bermain bola.','Kelab membatalkan pameran.']),
report('Pada hari sukan, pasukan merah memenangi larian berganti-ganti. Semua ahli bekerjasama semasa latihan. Mereka menerima pingat di akhir acara. Kasut seorang peserta berwarna biru.','Hari sukan',['Pasukan merah memenangi larian.','Ahli bekerjasama semasa latihan.','Pasukan menerima pingat.'],['Kasut peserta berwarna biru.','Acara dibatalkan.','Pasukan kalah.']),
report('Perpustakaan membuka sudut bacaan baharu. Pengawas menyusun buku mengikut kategori. Murid kini lebih mudah mencari buku. Meja di sudut itu berbentuk bulat.','Sudut bacaan',['Perpustakaan membuka sudut bacaan.','Pengawas menyusun buku mengikut kategori.','Murid lebih mudah mencari buku.'],['Meja berbentuk bulat.','Buku dibuang.','Perpustakaan ditutup.']),
report('Kelas Lima melancarkan projek kitar semula. Murid mengasingkan kertas, plastik dan tin. Hasil jualan bahan digunakan untuk membeli pokok. Tong plastik berwarna hijau.','Kitar semula',['Kelas Lima melancarkan projek kitar semula.','Murid mengasingkan bahan.','Hasil jualan digunakan untuk membeli pokok.'],['Tong berwarna hijau.','Murid membakar sampah.','Tiada bahan dikumpul.'])]),
escape:game('maze','Ikut arahan Bahasa Inggeris dalam turutan yang tepat.','Follow English directions in the correct order.',[
escape('Move two squares right, then two squares down. Collect the key and reach the door.',[0,1,2,6,10],[0,1,2,6,10]),
escape('Go down twice, turn right, then move down and right. Follow the path to the door.',[0,4,8,9,13,14],[0,4,8,9,13,14]),
escape('Move right, down, right, down and right. Do not enter the blocked rooms.',[0,1,5,6,10,11],[0,1,5,6,10,11]),
escape('Go down, then right twice. Go down twice and turn right to the exit.',[0,4,5,6,10,14,15],[0,4,5,6,10,14,15]),
escape('Move right three times, down twice, then left. The door is at the end.',[0,1,2,3,7,11,10],[0,1,2,3,7,11,10])]),
litar:game('circuit','Bina litar maya dan perhatikan kesan suis dalam litar siri dan selari.','Construct virtual circuits and observe switches in series and parallel.',[
circuit('series',1,[true],l('Bina litar siri dengan satu mentol dan tutup suis untuk menyalakannya.','Build a series circuit with one bulb and close its switch.')),
circuit('series',2,[true,true],l('Dua mentol siri: pastikan kedua-duanya menyala.','Two series bulbs: make both light.')),
circuit('series',2,[true,false],l('Buka satu suis litar siri supaya semua mentol padam.','Open one series switch so both bulbs turn off.')),
circuit('parallel',2,[true,true],l('Bina cabang selari supaya kedua-dua mentol menyala.','Build parallel branches so both bulbs light.')),
circuit('parallel',2,[true,false],l('Nyalakan mentol A sahaja, padamkan mentol B.','Light bulb A only; leave bulb B off.'))]),
motif:game('motif','Eksperimen dengan ulangan, pantulan, putaran dan warna.','Explore repetition, reflection, rotation and colours.',[
motif(l('Bunga','Flowers'),'mirror',l('Cipta motif pantulan untuk kain hiasan.','Create a reflected motif for decorative fabric.')),
motif(l('Geometri','Geometry'),'repeat',l('Cipta pola ulangan bentuk dan warna.','Make a repeating pattern of shapes and colours.')),
motif(l('Bintang','Stars'),'rotate',l('Cipta corak berbentuk putaran.','Make a rotating pattern.'))]),
petikan:game('passage','Baca petikan Jawi pendek dan kenal pasti bukti jawapan.','Read short Jawi passages and find supporting evidence.',[
jawi('علي ممباچ بوکو د ڤرڤوستاکاءن.','Ali membaca buku di perpustakaan.','علي ممباچ اڤ؟',['بوکو','باجو','بولا'],0),
jawi('سارا منانم ڤوکوق بڠا د تامن.','Sara menanam pokok bunga di taman.','د مان سارا منانم ڤوکوق؟',['سکوله','تامن','ڤاسر'],1),
jawi('حسن ممبلي روتي د کداي.','Hasan membeli roti di kedai.','اڤ يڠ دبلي حسن؟',['نيس','روتي','ايکن'],1),
jawi('مريم ممباوا اير ک سکوله.','Maryam membawa air ke sekolah.','ک مان مريم ممباوا اير؟',['رومه','تامن','سکوله'],2),
jawi('ادک برماءين بولا د ڤادڠ.','Adik bermain bola di padang.','اڤ يڠ ادک ماءين؟',['بولا','بوکو','بڠا'],0)])
};
export const budgetCost=r=>r.items.reduce((sum,x,k)=>sum+x.price*r.counts[k],0);
export const fractionQuantity=r=>r.total/r.den*r.num;
export function circuitLights(mode,bulbs,placed,switches){const connected=placed.every(Boolean);return Array.from({length:bulbs},(_,k)=>mode==='series'?connected&&switches.every(Boolean):!!placed[k]&&!!switches[k]);}
