// Gentle original short activities for ages 4–6. No time limits or scores.
const l=(ms,en)=>({ms,en}),game=(type,ms,en,rounds)=>({type,goal:l(ms,en),rounds});
const basket=(target,fruit,ms,en)=>({target,fruit,question:l(ms,en),hint:l('Kira satu demi satu. Sentuh buah untuk tambah; sentuh buah dalam bakul untuk keluarkan.','Count one by one. Tap fruit to add; tap fruit in the basket to remove.')});
const house=(pieces,ms,en)=>({pieces,question:l(ms,en),hint:l('Perhatikan bentuk dan ruang. Cari bumbung, dinding, pintu atau tingkap yang sama bentuk.','Look at each shape and space. Match roof, wall, door or window by shape.')});
const train=(letters,extras)=>({letters,extras,question:l('Susun huruf dalam kereta api.','Arrange the letters on the train.'),hint:l('Sebut huruf satu per satu dan ikut turutan kiri ke kanan.','Say each letter and follow the order from left to right.')});
const syllable=(picture,word,parts,extras)=>({picture,word,parts,extras,question:l('Cantum suku kata: '+word,'Join the Malay syllables: '+word),hint:l('Sebut setiap suku kata perlahan-lahan, kemudian cantum.','Say the Malay syllables slowly, then join them.')});
const find=(scene,objects,targets,question)=>({scene,objects,targets,question:l(question,question),hint:l('Lihat gambar dan baca perkataan English bersama penjaga.','Look at the pictures and read the English words with a caregiver.')});
const garden=(subjects,tools,question)=>({subjects,tools,question,hint:l('Tumbuhan perlukan air dan cahaya. Haiwan perlukan makanan, air dan tempat selamat.','Plants need water and light. Animals need food, water and a safe place.')});
const pattern=(given,answer,palette)=>({given,answer,palette,question:l('Teruskan corak belon.','Continue the balloon pattern.'),hint:l('Lihat bahagian yang berulang. Apakah bentuk atau warna selepasnya?','Look for the repeating part. What shape or colour comes next?')});
const alif=(letter,others)=>({letter,others,question:l('Cari huruf yang sama.','Find the matching Jawi letter.'),hint:l('Lihat bentuk huruf dan kedudukan titiknya.','Notice its shape and dots.')});
const friend=(scene,options,answer,question)=>({scene,options,answer,question,hint:l('Pilih tindakan yang baik, selamat dan membantu.','Choose a kind, safe and helpful action.')});
export const preschoolContent={
bakul:game('basket','Kira buah sehingga 10, satu demi satu.','Count fruit up to ten, one at a time.',[
basket(2,'🍎','Masukkan 2 epal.','Put 2 apples in the basket.'),basket(4,'🍊','Masukkan 4 oren.','Put 4 oranges in the basket.'),basket(5,'🍐','Masukkan 5 buah pir.','Put 5 pears in the basket.'),basket(7,'🍓','Masukkan 7 strawberi.','Put 7 strawberries in the basket.'),basket(10,'🍌','Masukkan 10 pisang.','Put 10 bananas in the basket.')]),
blok:game('house','Kenal dan padankan bentuk geometri asas.','Recognise and match basic geometric shapes.',[
house(['triangle','square'], 'Bina rumah: bumbung segi tiga dan dinding segi empat sama.','Build a house with a triangle roof and square wall.'),
house(['triangle','square','rectangle'],'Tambah pintu segi empat tepat.','Add a rectangle door.'),
house(['triangle','square','rectangle','circle'],'Tambah tingkap bulat.','Add a round window.'),
house(['triangle','square','rectangle','square','circle'],'Bina rumah lengkap dengan tingkap segi empat dan bulat.','Build the whole house with square and round windows.')]),
abjad:game('train','Kenal huruf Rumi dan turutan mudah.','Recognise Latin letters and simple sequences.',[
train(['A','B','C'],['D','E']),train(['D','E','F'],['A','G']),train(['G','H','I'],['J','K']),train(['J','K','L'],['I','M']),train(['M','N','O'],['P','L'])]),
cantum:game('syllable','Cantum suku kata mudah Bahasa Melayu.','Join simple Malay syllables.',[
syllable('🐱','kucing',['ku','cing'],['ba','ju']),syllable('📚','buku',['bu','ku'],['bo','la']),syllable('⚽','bola',['bo','la'],['ku','da']),syllable('👕','baju',['ba','ju'],['bu','ku']),syllable('🚲','basikal',['ba','si','kal'],['la','ku'])]),
finder:game('find','Fahami kosa kata English melalui objek bergambar.','Understand simple English vocabulary through pictures.',[
find(l('Bilik bermain','Playroom'),[['🧸','teddy'],['⚽','ball'],['🚗','car'],['📚','book'],['👟','shoe']],['ball'],'Find the ball.'),
find(l('Dapur','Kitchen'),[['🍎','apple'],['🥄','spoon'],['🍌','banana'],['🥛','milk'],['🍞','bread']],['apple','banana'],'Find the apple and the banana.'),
find(l('Taman','Garden'),[['🌼','flower'],['🐦','bird'],['🌳','tree'],['🐱','cat'],['🦋','butterfly']],['bird','flower'],'Find the bird and the flower.'),
find(l('Sekolah','School'),[['✏️','pencil'],['📕','book'],['🎒','bag'],['🪑','chair'],['📏','ruler']],['book','bag','pencil'],'Find the book, the bag and the pencil.')]),
kebun:game('garden','Kenal keperluan asas haiwan dan tumbuhan.','Recognise basic needs of animals and plants.',[
garden([['🌻',l('Pokok bunga','Flower plant'),['water','sun']]],['water','sun','toy'],l('Bantu pokok bunga tumbuh.','Help the flower grow.')),
garden([['🐰',l('Arnab','Rabbit'),['food','water']]],['food','water','sun'],l('Jaga arnab dengan baik.','Care for the rabbit.')),
garden([['🌱',l('Anak pokok','Seedling'),['sun','water']],['🐱',l('Kucing','Cat'),['food','water']]],['sun','water','food','toy'],l('Jaga anak pokok dan kucing.','Care for the seedling and cat.')),
garden([['🐦',l('Burung','Bird'),['food','water','home']]],['food','water','home','toy'],l('Bantu burung hidup dengan selamat.','Help the bird live safely.'))]),
corak:game('pattern','Sambung pola warna dan bentuk mudah.','Continue simple colour and shape patterns.',[
pattern(['red','blue','red','blue'],['red','blue'],['red','blue','yellow']),pattern(['yellow','red','yellow','red'],['yellow','red'],['red','yellow','green']),pattern(['green','green','blue','green','green','blue'],['green','green','blue'],['green','blue','red']),pattern(['red','blue','yellow','red','blue','yellow'],['red','blue','yellow'],['red','blue','yellow'])]),
alif:game('alif','Kenal rupa huruf Jawi asas dan kedudukan titik.','Recognise basic Jawi letter shapes and dots.',[
alif('ا',['ب','ت','ا']),alif('ب',['ت','ب','ث']),alif('ت',['ث','ت','ب']),alif('م',['م','ن','و']),alif('ن',['ب','ن','ت'])]),
sahabat:game('friend','Kenal amalan baik dan cara membantu kawan dengan selamat.','Recognise kind habits and ways to help friends safely.',[
friend('📚',[['🤝',l('Bantu kutip buku','Help pick up books')],['🙈',l('Ketawa','Laugh at them')],['🚶',l('Tinggalkan','Walk away')]],0,l('Buku kawan terjatuh. Apa yang boleh kita buat?','A friend drops their books. What can we do?')),
friend('😢',[['💛',l('Tanya dan tenangkan','Ask and comfort')],['📣',l('Jerit','Shout')],['😠',l('Marah','Get angry')]],0,l('Kawan sedih. Bagaimana kita membantu?','A friend feels sad. How can we help?')),
friend('🧸',[['🤲',l('Bergilir bermain','Take turns')],['✋',l('Rampas','Grab it')],['💥',l('Rosakkan','Break it')]],0,l('Dua orang mahu mainan yang sama.','Two children want the same toy.')),
friend('🩹',[['🧑‍🏫',l('Panggil orang dewasa','Call a trusted adult')],['🙊',l('Rahsiakan','Keep it secret')],['🏃',l('Lari sahaja','Just run away')]],0,l('Kawan terjatuh dan sakit. Apa yang selamat?','A friend falls and is hurt. What is safe?'))])
};

// Rotate the kind choice to avoid a predictable fixed answer position.
preschoolContent.sahabat.rounds.forEach((r,k)=>{const n=k%r.options.length;r.options=[...r.options.slice(n),...r.options.slice(0,n)];r.answer=(r.options.length-n)%r.options.length;});
