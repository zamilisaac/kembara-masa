/* ===== setiap tahap satu gaya permainan ===== */
Object.assign(LV[0],{when:'Angkat, bawa, satukan!'});Object.assign(LV[1],{when:'Pimpin mereka, jangan putus!'});
Object.assign(LV[2],{mini:1,n:14,tgt:1500,boss:'',place:'Labirin Suara',goal:'Kutip suara Sabah dan Sarawak',when:'Jangan ambil suara negeri lain!'});
Object.assign(LV[3],{mini:1,n:20,boss:'',place:'Potong Fakta MA63',goal:'Leret fakta yang betul',when:'Potong yang betul sahaja!'});
Object.assign(LV[4],{mini:1,n:6,boss:'',seq:0,place:'Menara Sejarah',goal:'Susun peristiwa',when:'Ketik untuk jatuhkan blok'});
Object.assign(LV[6],{mini:1,n:13,boss:'',place:'Meriam Pos',goal:'Tembak ke negeri betul',when:'Seret sasaran, lepas untuk tembak'});
Object.assign(LV[7],{mini:1,n:16,boss:'',place:'Kilang Gelaran',goal:'Hantar ke gelaran betul',when:'Siapa ketua negeri ini?'});
Object.assign(LV[8],{mini:1,n:12,boss:'',place:'Kad Ingatan',goal:'Cari pasangan',when:'Bendera dan bandar diraja'});
Object.assign(LV[9],{mini:1,n:24,boss:'',place:'Ketuk Kebencian',goal:'Ketuk yang memecahkan kita',when:'Jangan ketuk yang baik!'});
Object.assign(LV[10],{mini:1,n:15,boss:'',seq:0,place:'Jambatan Prinsip',goal:'Lompat ikut urutan',when:'Kaca salah akan pecah!'});
Object.assign(LV[11],{mini:1,n:10,boss:'',place:'Terbang Amalan',goal:'Pilih prinsip betul',when:'Terbang menembusi gelung'});
const MAF=[['Britain','Tanah Melayu','Sabah','Sarawak','Singapura','London','9 Julai 1963','MA63'],['Brunei','Indonesia','Filipina','Thailand','Kuching','31 Ogos 1957','Jepun']];
const WHK=[['Benci','Fitnah','Bergaduh','Curiga','Menghina','Dendam'],['Hormat','Tolong','Maaf','Kongsi','Senyum','Bersatu']];
const AMQ=[['Berdoa atau sembahyang',0],['Amalkan ajaran agama',0],['Tegak semasa Negaraku',1],['Pertahankan negara',1],['Hormati hak dalam Perlembagaan',2],['Patuhi Perlembagaan',2],['Berhenti di lampu merah',3],['Tidak mencuri',3],['Bercakap sopan',4],['Tidak mengejek kawan',4]].map(([t,a])=>[t,PR5[a],...shuf(PR5.filter((_,i)=>i!=a)).slice(0,2)]);
