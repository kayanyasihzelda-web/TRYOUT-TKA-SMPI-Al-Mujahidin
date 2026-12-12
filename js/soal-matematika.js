// BANK SOAL TKA MATEMATIKA SD 2026 (30 SOAL LENGKAP MODIFIKASI + 3D & SVG)
const SOAL_MATEMATIKA = [
  {
    "id": "MAT-01",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Potongan Pecahan 1/6 Bagian Utuh",
    "stimulusTeks": "<p>Sebuah ubin persegi panjang kecil merupakan <b>1/6 bagian</b> dari sebuah bangun utuh.</p><svg viewBox=\"0 0 340 90\" style=\"width:100%;max-width:340px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\">\n    <rect x=\"145\" y=\"20\" width=\"50\" height=\"40\" fill=\"#f97316\" stroke=\"#1e293b\" stroke-width=\"2.5\"/>\n    <text x=\"170\" y=\"45\" font-size=\"14\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">1/6</text>\n    <text x=\"170\" y=\"78\" font-size=\"11\" fill=\"#475569\" text-anchor=\"middle\">Potongan ini mewakili 1/6 bagian utuh</text>\n</svg>",
    "pertanyaan": "Manakah susunan bangun utuh yang <b>Benar</b> atau <b>Salah</b> mewakili 1 bagian utuh (6/6) dari potongan tersebut?",
    "pernyataan": [
      "Bangun utuh tersusun dari 6 ubin yang ukurannya sama persis (2 baris × 3 kolom).",
      "Bangun utuh tersusun dari 4 ubin besar dan 2 ubin sempit yang ukurannya berbeda.",
      "Bangun utuh tersusun dari 6 ubin sama besar yang disusun membentuk huruf U."
    ],
    "kunci": [
      0,
      1,
      0
    ],
    "pembahasanSD": "Ingat ya! Pecahan 1/6 artinya 1 bagian dari 6 bagian yang SAMA BESAR. Jadi susunan 6 ubin sama besar (baik persegi panjang maupun bentuk huruf U) itu Benar, sedangkan yang ukurannya beda-beda itu Salah."
  },
  {
    "id": "MAT-02",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "PG",
    "judulStimulus": "Kapasitas Pembangkit Listrik Nusantara",
    "stimulusTeks": "<p>Total pasokan listrik di suatu wilayah adalah 50.000 megawatt yang berasal dari 4 jenis pembangkit listrik:</p>\n        <ul>\n            <li><b>PLTU:</b> 2/5 dari total listrik</li>\n            <li><b>PLTA:</b> 0,15 dari total listrik</li>\n            <li><b>PLTGU:</b> 35% dari total listrik</li>\n            <li><b>PLTD:</b> 1/10 dari total listrik</li>\n        </ul>",
    "pertanyaan": "Jenis pembangkit listrik manakah yang menghasilkan tenaga listrik paling besar?",
    "opsi": [
      "PLTA",
      "PLTD",
      "PLTU",
      "PLTGU"
    ],
    "kunci": 2,
    "pembahasanSD": "Yuk ubah semuanya ke bentuk persen supaya mudah dibandingkan! PLTU = 2/5 = 40%, PLTA = 0,15 = 15%, PLTGU = 35%, PLTD = 1/10 = 10%. Yang paling besar adalah 40%, yaitu PLTU!"
  },
  {
    "id": "MAT-03",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "MCMA",
    "judulStimulus": "Bantuan Beras untuk Warga Desa",
    "stimulusTeks": "<p>Pemerintah desa menyiapkan <b>120 karung beras</b> untuk dibagikan sama banyak kepada sejumlah keluarga kurang mampu. Setiap keluarga menerima lebih dari 1 karung beras tanpa ada sisa.</p>",
    "pertanyaan": "Berapa banyak keluarga yang mungkin menerima bantuan beras tersebut?",
    "opsi": [
      "24 keluarga",
      "30 keluarga",
      "25 keluarga"
    ],
    "kunci": [
      0,
      1
    ],
    "pembahasanSD": "Cari angka yang bisa membagi habis 120! 120 : 24 = 5 karung (pas!), 120 : 30 = 4 karung (pas!). Sedangkan 120 dibagi 25 masih bersisa. Jadi jawabannya 24 dan 30 keluarga."
  },
  {
    "id": "MAT-04",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "PG",
    "judulStimulus": "Pengemasan Beras Bantuan",
    "stimulusTeks": "<p>Gudang desa memiliki persediaan beras sebanyak <b>1.800 kg</b>. Seluruh beras dikemas ke dalam karung kecil berukuran <b>3 kg</b>. Sebanyak <b>520 keluarga</b> masing-masing mendapatkan 1 karung beras.</p>",
    "pertanyaan": "Setelah semua keluarga mendapatkan bagian, berapa karung beras yang masih tersisa di gudang?",
    "opsi": [
      "80 karung",
      "120 karung",
      "280 karung",
      "600 karung"
    ],
    "kunci": 0,
    "pembahasanSD": "Langkah 1: Hitung jumlah semua karung = 1.800 kg : 3 kg = 600 karung. Langkah 2: Kurangi yang dibagikan = 600 - 520 = 80 karung tersisa!"
  },
  {
    "id": "MAT-05",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "PG",
    "judulStimulus": "Produksi Keripik Singkong",
    "stimulusTeks": "<p>Ibu Rina memiliki 1 karung singkong seberat <b>80 kg</b>. Singkong tersebut diolah menjadi keripik dan masih tersisa <b>5 kg</b> singkong mentah. Setiap 1 kg singkong yang diolah menghasilkan <b>8 bungkus</b> keripik. Semua keripik lalu dimasukkan ke kardus, di mana 1 kardus memuat <b>15 bungkus</b> keripik.</p>",
    "pertanyaan": "Kalimat matematika yang tepat untuk menghitung banyak kardus yang dibutuhkan adalah ....",
    "opsi": [
      "(80 − 5) × 8 : 15",
      "(80 − 5) : 8 × 15",
      "(80 + 5) × 8 : 15",
      "(80 + 5) : 8 × 15"
    ],
    "kunci": 0,
    "pembahasanSD": "Singkong yang dipakai = (80 - 5) kg. Lalu dikali 8 bungkus per kg, kemudian dibagi 15 bungkus per kardus. Jadi kalimat matematikanya adalah (80 - 5) × 8 : 15."
  },
  {
    "id": "MAT-06",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "PG",
    "judulStimulus": "Operasi Hitung Campuran Pecahan",
    "stimulusTeks": "<p>Kerjakan operasi perkalian dan pembagian terlebih dahulu sebelum penjumlahan.</p>",
    "pertanyaan": "Hasil dari <b>2/15 × 2½ + 108 : 12</b> adalah ....",
    "opsi": [
      "9⅓",
      "9½",
      "8⅓",
      "3⅓"
    ],
    "kunci": 0,
    "pembahasanSD": "Yuk hitung pelan-pelan! Pertama: 2/15 × 5/2 = 10/30 = 1/3. Kedua: 108 : 12 = 9. Terakhir jumlahkan: 1/3 + 9 = 9⅓. Keren!"
  },
  {
    "id": "MAT-07",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Alur Mesin Hitung Pintar",
    "stimulusTeks": "<p>Perhatikan alur kerja mesin hitung berikut dari atas ke bawah:</p><svg viewBox=\"0 0 360 270\" style=\"width:100%;max-width:360px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\">\n    <rect x=\"125\" y=\"10\" width=\"110\" height=\"28\" rx=\"14\" fill=\"#c2410c\"/>\n    <text x=\"180\" y=\"28\" font-size=\"11\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">Mulai (Input X)</text>\n    <line x1=\"180\" y1=\"38\" x2=\"180\" y2=\"56\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <rect x=\"105\" y=\"56\" width=\"150\" height=\"28\" rx=\"4\" fill=\"#0284c7\"/>\n    <text x=\"180\" y=\"74\" font-size=\"11\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">Tambahkan dengan 4</text>\n    <line x1=\"180\" y1=\"84\" x2=\"180\" y2=\"104\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <polygon points=\"180,104 255,134 180,164 105,134\" fill=\"#1e293b\"/>\n    <text x=\"180\" y=\"131\" font-size=\"10\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">Kelipatan 4?</text>\n    <!-- Ya kiri -->\n    <line x1=\"105\" y1=\"134\" x2=\"65\" y2=\"134\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <line x1=\"65\" y1=\"134\" x2=\"65\" y2=\"155\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <text x=\"80\" y=\"128\" font-size=\"10\" font-weight=\"bold\" fill=\"#16a34a\">Ya</text>\n    <rect x=\"15\" y=\"155\" width=\"100\" height=\"28\" rx=\"4\" fill=\"#0f766e\"/>\n    <text x=\"65\" y=\"173\" font-size=\"11\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">Bagi dengan 2</text>\n    <!-- Tidak kanan -->\n    <line x1=\"255\" y1=\"134\" x2=\"295\" y2=\"134\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <line x1=\"295\" y1=\"134\" x2=\"295\" y2=\"155\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <text x=\"278\" y=\"128\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Tidak</text>\n    <rect x=\"245\" y=\"155\" width=\"100\" height=\"28\" rx=\"4\" fill=\"#0f766e\"/>\n    <text x=\"295\" y=\"173\" font-size=\"11\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">Kurangi 4</text>\n    <!-- Gabung ke Kalikan 2 -->\n    <line x1=\"65\" y1=\"183\" x2=\"65\" y2=\"205\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <line x1=\"295\" y1=\"183\" x2=\"295\" y2=\"205\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <line x1=\"65\" y1=\"205\" x2=\"295\" y2=\"205\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <line x1=\"180\" y1=\"205\" x2=\"180\" y2=\"220\" stroke=\"#475569\" stroke-width=\"2\"/>\n    <rect x=\"115\" y=\"220\" width=\"130\" height=\"28\" rx=\"14\" fill=\"#1d4ed8\"/>\n    <text x=\"180\" y=\"238\" font-size=\"11\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">Kalikan 2 → Hasil</text>\n</svg>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan hasil akhir mesin hitung tersebut!",
    "pernyataan": [
      "Jika angka yang dimasukkan adalah 3 (bilangan ganjil), maka hasil akhirnya adalah bilangan genap.",
      "Jika angka yang dimasukkan adalah 0, maka hasil akhirnya adalah 0.",
      "Jika angka yang dimasukkan adalah bilangan genap, maka hasil akhirnya selalu kelipatan 2."
    ],
    "kunci": [
      0,
      1,
      0
    ],
    "pembahasanSD": "Coba kita uji! Jika masuk 3: 3+4=7 (bukan kelipatan 4) → 7-4=3 → 3×2=6 (Genap, Benar!). Jika masuk 0: 0+4=4 (kelipatan 4) → 4:2=2 → 2×2=4 (bukan 0, jadi Salah!). Karena langkah terakhir selalu dikali 2, hasilnya pasti kelipatan 2 (Benar!)."
  },
  {
    "id": "MAT-08",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "PG",
    "judulStimulus": "Percobaan Magnet di Kelas IPA",
    "stimulusTeks": "<p>Di dalam sebuah kotak percobaan terdapat <b>30 benda</b>. Setelah didekatkan magnet, ternyata <b>14 benda</b> ditarik kuat (feromagnetik), <b>9 benda</b> ditarik lemah (paramagnetik), dan sisanya tidak ditarik magnet (diamagnetik). Ibu Guru lalu menambahkan beberapa benda diamagnetik lagi sehingga total benda diamagnetik menjadi <b>12 benda</b>.</p>",
    "pertanyaan": "Berapakah banyak benda diamagnetik yang baru ditambahkan Ibu Guru?",
    "opsi": [
      "3 benda",
      "5 benda",
      "7 benda",
      "12 benda"
    ],
    "kunci": 1,
    "pembahasanSD": "Awalnya benda diamagnetik = 30 - 14 - 9 = 7 benda. Supaya menjadi 12 benda, tambahannya adalah 12 - 7 = 5 benda!"
  },
  {
    "id": "MAT-09",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "MCMA",
    "judulStimulus": "Daya Listrik Kincir Air Desa",
    "stimulusTeks": "<p>Tiga kincir air menghasilkan daya listrik setiap harinya sebagai berikut:</p>\n        <ul>\n            <li><b>Kincir A:</b> 90 watt per hari</li>\n            <li><b>Kincir B:</b> 85 watt per hari</li>\n            <li><b>Kincir C:</b> 95 watt per hari</li>\n        </ul>\n        <p>Ketiga kincir menyala selama <b>2 hari</b>. Setelah dipakai warga, sisa daya di baterai adalah: Kincir A tersisa <b>25 watt</b>, Kincir B tersisa <b>30 watt</b>, dan Kincir C tersisa <b>20 watt</b>.</p>",
    "pertanyaan": "Kincir manakah yang listriknya telah dipakai warga <b>lebih dari 150 watt</b>?",
    "opsi": [
      "Kincir A",
      "Kincir B",
      "Kincir C"
    ],
    "kunci": [
      0,
      2
    ],
    "pembahasanSD": "Hitung pemakaian selama 2 hari: Kincir A = (90×2) - 25 = 155 watt (>150). Kincir B = (85×2) - 30 = 140 watt. Kincir C = (95×2) - 20 = 170 watt (>150). Jadi Kincir A dan Kincir C!"
  },
  {
    "id": "MAT-10",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "PG",
    "judulStimulus": "Kandungan Gizi Ikan Kembung",
    "stimulusTeks": "<p>Ikan kembung adalah ikan lokal yang sangat bergizi. Setiap <b>1 porsi</b> ikan kembung mengandung <b>22 gram protein</b> dan 160 kalori.</p>",
    "pertanyaan": "Jika dalam satu nampan sajian ikan kembung terdapat total <b>110 gram protein</b>, berapa porsi ikan kembung yang ada di nampan tersebut?",
    "opsi": [
      "4 porsi",
      "5 porsi",
      "6 porsi",
      "8 porsi"
    ],
    "kunci": 1,
    "pembahasanSD": "Karena 1 porsi berisi 22 gram protein, maka untuk 110 gram protein kita bagi saja: 110 : 22 = 5 porsi!"
  },
  {
    "id": "MAT-11",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Membuat Keju Rumahan",
    "stimulusTeks": "<p>Untuk membuat <b>1 resep keju</b> dibutuhkan:</p>\n        <ul>\n            <li>2 gelas susu segar (1 gelas = 200 ml)</li>\n            <li>3 sendok teh cuka (1 sendok teh = 5 ml)</li>\n            <li>4 gram garam</li>\n        </ul>\n        <p>Ibu akan membuat <b>5 kali resep</b>. Di dapur tersedia <b>2.000 ml susu</b>, <b>60 ml cuka</b>, dan <b>16 gram garam</b>.</p>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan tentang kecukupan bahan Ibu!",
    "pernyataan": [
      "Untuk 5 resep, seharusnya disediakan garam sebanyak 20 gram.",
      "Persediaan cuka masih kurang sebanyak 15 ml.",
      "Ibu masih perlu membeli tambahan susu sapi segar."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Untuk 5 resep: Garam butuh 5×4=20 gram (Benar!). Cuka butuh 5×15=75 ml, punya 60 ml, jadi kurang 15 ml (Benar!). Susu butuh 5×400=2.000 ml, sudah pas jadi tidak perlu beli lagi (Salah!)."
  },
  {
    "id": "MAT-12",
    "mapel": "Matematika",
    "kategori": "Bilangan & Hitungan",
    "tipe": "MCMA",
    "judulStimulus": "Jadwal Latihan Musik Bersama",
    "stimulusTeks": "<p>Rani berlatih piano setiap <b>6 hari sekali</b>, sedangkan Sinta berlatih setiap <b>8 hari sekali</b> di sanggar yang sama. Pada tanggal <b>4 Agustus 2026</b>, mereka berlatih bersama. <i>(Bulan Agustus memiliki 31 hari)</i>.</p>",
    "pertanyaan": "Pada tanggal berapa saja mereka akan berlatih bersama kembali?",
    "opsi": [
      "28 Agustus 2026",
      "21 September 2026",
      "25 September 2026"
    ],
    "kunci": [
      0,
      1
    ],
    "pembahasanSD": "KPK dari 6 dan 8 adalah 24 hari. Pertemuan selanjutnya: 4 Agustus + 24 hari = 28 Agustus. Pertemuan berikutnya lagi: 28 Agustus + 24 hari = 52 - 31 (jumlah hari Agustus) = 21 September!"
  },
  {
    "id": "MAT-13",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Hiasan Dinding Kayu Huruf E (Model 3D Interaktif)",
    "stimulusTeks": "<p>Seorang perajin kayu membuat hiasan dinding berbentuk <b>huruf E</b> seperti model 3D di bawah ini. Jika permukaan depan huruf E dianggap sebagai satu bangun datar segi banyak, amati jumlah sisi dan sudutnya!</p>",
    "render3D": {
      "type": "letter_E"
    },
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> ciri-ciri permukaan depan huruf E tersebut!",
    "pernyataan": [
      "Permukaan depan huruf E memiliki 12 buah sisi lurus.",
      "Permukaan depan huruf E memiliki 12 titik sudut.",
      "Semua titik sudutnya adalah sudut siku-siku (ada 12 sudut siku-siku)."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Kalau dihitung keliling garis tepi huruf E, ada 12 sisi dan 12 titik sudut (Benar!). Tapi tidak semuanya sudut siku-siku (90°), karena 4 sudut di lekukan dalam menghadap keluar (sudut refleks 270°), jadi pernyataan ketiga Salah."
  },
  {
    "id": "MAT-14",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Gabungan Bangun Datar",
    "stimulusTeks": "<p>Sebuah layang-layang hias berbentuk anak panah tersusun dari <b>1 buah persegi panjang di tengah</b> yang ditempeli <b>3 buah segitiga</b> di bagian atas, bawah, dan sisi kanannya tanpa saling tumpang tindih.</p>",
    "pertanyaan": "Jika bangun tersebut boleh dipotong-potong lagi dengan garis lurus, manakah cara menyusun ulang bangun tersebut yang <b>Benar</b> atau <b>Salah</b>?",
    "pernyataan": [
      "Dapat disusun dari 3 segitiga dan 1 persegi panjang.",
      "Dapat disusun dari 5 segitiga (karena 1 persegi panjang bisa dibelah diagonal menjadi 2 segitiga).",
      "Dapat disusun dari 1 buah lingkaran utuh saja."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Persegi panjang jika dibelah miring (diagonal) akan menjadi 2 segitiga. Jadi 3 segitiga + 2 segitiga = 5 segitiga (Benar!). Segi banyak bersisi lurus tidak mungkin dibentuk dari 1 lingkaran (Salah)."
  },
  {
    "id": "MAT-15",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Menara Kubus Satuan (Model 3D Interaktif)",
    "stimulusTeks": "<p>Putarlah bangun ruang 3D di bawah ini dengan mouse atau jari untuk menghitung seluruh kubus satuan berukuran sama yang menyusunnya (termasuk yang tersembunyi di belakang)!</p>",
    "render3D": {
      "type": "cube_stack",
      "cubes": [
        [
          0,
          0,
          0
        ],
        [
          1,
          0,
          0
        ],
        [
          2,
          0,
          0
        ],
        [
          0,
          0,
          1
        ],
        [
          1,
          0,
          1
        ],
        [
          2,
          0,
          1
        ],
        [
          0,
          0,
          2
        ],
        [
          1,
          0,
          2
        ],
        [
          2,
          0,
          2
        ],
        [
          1,
          1,
          0
        ],
        [
          1,
          2,
          0
        ],
        [
          1,
          3,
          0
        ],
        [
          0,
          1,
          2
        ],
        [
          2,
          1,
          0
        ]
      ]
    },
    "pertanyaan": "Berapakah jumlah seluruh kubus satuan pada bangun ruang 3D tersebut?",
    "opsi": [
      "12 kubus",
      "13 kubus",
      "14 kubus",
      "15 kubus"
    ],
    "kunci": 2,
    "pembahasanSD": "Yuk hitung per lantai! Lantai paling bawah (alas 3×3) ada 9 kubus. Lantai 2 ada 3 kubus. Lantai 3 ada 1 kubus. Lantai 4 (paling atas) ada 1 kubus. Totalnya = 9 + 3 + 1 + 1 = 14 kubus!"
  },
  {
    "id": "MAT-16",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "MCMA",
    "judulStimulus": "Satuan Panjang yang Masuk Akal",
    "stimulusTeks": "<p>Saat mengukur benda di sekitar sekolah, kita harus memilih satuan panjang (mm, cm, m, km) yang masuk akal.</p>",
    "pertanyaan": "Manakah hasil pengukuran di bawah ini yang paling tepat dan masuk akal?",
    "opsi": [
      "Tinggi tiang bendera di halaman sekolah adalah 8 meter.",
      "Jarak rumah Dani ke sekolah adalah 25 milimeter.",
      "Panjang buku tulis di atas meja adalah 21 sentimeter."
    ],
    "kunci": [
      0,
      2
    ],
    "pembahasanSD": "Tiang bendera sekitar 8 meter dan buku tulis sekitar 21 cm itu sangat masuk akal! Sedangkan 25 milimeter cuma 2,5 cm (seukuran penghapus), jadi tidak mungkin untuk jarak rumah ke sekolah."
  },
  {
    "id": "MAT-17",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Urutan Volume Air Warna-Warni",
    "stimulusTeks": "<p>Dewi mengisi empat botol yang bentuk dan ukurannya sama persis dengan air warna-warni:</p>\n        <ul>\n            <li><b>Botol A (Merah):</b> 420 ml</li>\n            <li><b>Botol B (Hijau):</b> 560 ml</li>\n            <li><b>Botol C (Kuning):</b> 590 ml</li>\n            <li><b>Botol D (Biru):</b> 480 ml</li>\n        </ul>",
    "pertanyaan": "Jika keempat botol dijajarkan, urutan tinggi permukaan air dari yang <b>paling tinggi ke paling rendah</b> adalah ....",
    "opsi": [
      "Botol C → Botol B → Botol D → Botol A",
      "Botol B → Botol C → Botol D → Botol A",
      "Botol C → Botol D → Botol B → Botol A",
      "Botol A → Botol D → Botol B → Botol C"
    ],
    "kunci": 0,
    "pembahasanSD": "Semakin banyak mililiter (ml) airnya, semakin tinggi permukaan air di botol. Urutan dari terbesar: 590 ml (C) → 560 ml (B) → 480 ml (D) → 420 ml (A)!"
  },
  {
    "id": "MAT-18",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Menimbang Bahan Cireng Bu Halimah",
    "stimulusTeks": "<p>Bu Halimah menimbang bahan untuk membuat cireng isi ayam:</p>\n        <ul>\n            <li>Tepung Tapioka = <b>1.250 gram</b></li>\n            <li>Tepung Terigu = <b>500 gram</b></li>\n            <li>Daging Ayam = <b>1.500 gram</b></li>\n            <li>Bawang Putih = <b>250 gram</b></li>\n            <li>Cabai Merah = <b>250 gram</b></li>\n        </ul>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> posisi timbangan neraca dua lengan berikut jika bahan-bahan tersebut ditimbang!",
    "pernyataan": [
      "Bawang Putih di piring kiri dan Cabai Merah di piring kanan akan berada pada posisi seimbang (sejajar).",
      "Jika Tepung Terigu di kiri dan Daging Ayam di kanan, maka piring Daging Ayam akan turun lebih rendah.",
      "Jika Tepung Terigu di kiri dan Tepung Tapioka di kanan, maka piring Tepung Terigu akan turun lebih rendah."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Benda yang lebih berat akan membuat piring timbangan turun ke bawah. Bawang (250g) = Cabai (250g) jadi seimbang (Benar). Ayam (1500g) > Terigu (500g) jadi Ayam turun (Benar). Tapioka (1250g) > Terigu (500g), jadi seharusnya Tapioka yang turun, bukan Terigu (Salah)."
  },
  {
    "id": "MAT-19",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Lama Waktu Memasak Bu Nina",
    "stimulusTeks": "<p>Perhatikan jam analog saat Bu Nina mulai memasak dan selesai memasak berikut ini:</p>\n        <div style=\"display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:10px 0;\">\n            <svg viewBox=\"0 0 150 160\" style=\"width:145px;background:#fefce8;border:1px solid #fde047;border-radius:8px;\">\n        <text x=\"75\" y=\"18\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#854d0e\">Mulai Memasak</text>\n        <circle cx=\"75\" cy=\"85\" r=\"58\" fill=\"#fff\" stroke=\"#78350f\" stroke-width=\"4\"/>\n        <text x=\"98.0\" y=\"49.2\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">1</text><text x=\"114.8\" y=\"66.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">2</text><text x=\"121.0\" y=\"89.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">3</text><text x=\"114.8\" y=\"112.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">4</text><text x=\"98.0\" y=\"128.8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">5</text><text x=\"75.0\" y=\"135.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">6</text><text x=\"52.0\" y=\"128.8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">7</text><text x=\"35.2\" y=\"112.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">8</text><text x=\"29.0\" y=\"89.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">9</text><text x=\"35.2\" y=\"66.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">10</text><text x=\"52.0\" y=\"49.2\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">11</text><text x=\"75.0\" y=\"43.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">12</text>\n        <line x1=\"75\" y1=\"85\" x2=\"117.0\" y2=\"85.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <line x1=\"75\" y1=\"85\" x2=\"49.1\" y2=\"95.7\" stroke=\"#0f172a\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n        <circle cx=\"75\" cy=\"85\" r=\"4\" fill=\"#dc2626\"/>\n    </svg>\n            <svg viewBox=\"0 0 150 160\" style=\"width:145px;background:#fefce8;border:1px solid #fde047;border-radius:8px;\">\n        <text x=\"75\" y=\"18\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#854d0e\">Selesai Memasak</text>\n        <circle cx=\"75\" cy=\"85\" r=\"58\" fill=\"#fff\" stroke=\"#78350f\" stroke-width=\"4\"/>\n        <text x=\"98.0\" y=\"49.2\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">1</text><text x=\"114.8\" y=\"66.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">2</text><text x=\"121.0\" y=\"89.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">3</text><text x=\"114.8\" y=\"112.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">4</text><text x=\"98.0\" y=\"128.8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">5</text><text x=\"75.0\" y=\"135.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">6</text><text x=\"52.0\" y=\"128.8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">7</text><text x=\"35.2\" y=\"112.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">8</text><text x=\"29.0\" y=\"89.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">9</text><text x=\"35.2\" y=\"66.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">10</text><text x=\"52.0\" y=\"49.2\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">11</text><text x=\"75.0\" y=\"43.0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">12</text>\n        <line x1=\"75\" y1=\"85\" x2=\"54.0\" y2=\"48.6\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <line x1=\"75\" y1=\"85\" x2=\"60.0\" y2=\"61.4\" stroke=\"#0f172a\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n        <circle cx=\"75\" cy=\"85\" r=\"4\" fill=\"#dc2626\"/>\n    </svg>\n        </div>",
    "pertanyaan": "Berapa lama Bu Nina memasak makanan tersebut?",
    "opsi": [
      "2 jam 20 menit",
      "2 jam 40 menit",
      "3 jam 10 menit",
      "3 jam 40 menit"
    ],
    "kunci": 1,
    "pembahasanSD": "Jam mulai menunjukkan pukul 08.15. Jam selesai menunjukkan pukul 10.55. Yuk kurangkan: 10 - 8 = 2 jam, dan 55 - 15 = 40 menit. Jadi lama memasaknya 2 jam 40 menit!"
  },
  {
    "id": "MAT-20",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Keliling Papan Taman",
    "stimulusTeks": "<p>Perhatikan sketsa papan kayu beserta tanda sisi yang sama panjang berikut ini:</p><svg viewBox=\"0 0 340 190\" style=\"width:100%;max-width:340px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\">\n    <polygon points=\"105,35 235,35 290,115 290,155 50,155 50,115\" fill=\"#eff6ff\" stroke=\"#1e3a8a\" stroke-width=\"3\"/>\n    <!-- Tanda sama panjang miring -->\n    <line x1=\"70\" y1=\"70\" x2=\"86\" y2=\"80\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n    <line x1=\"254\" y1=\"80\" x2=\"270\" y2=\"70\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n    <!-- Tanda sama panjang tegak -->\n    <line x1=\"42\" y1=\"130\" x2=\"58\" y2=\"130\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <line x1=\"42\" y1=\"138\" x2=\"58\" y2=\"138\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <line x1=\"282\" y1=\"130\" x2=\"298\" y2=\"130\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <line x1=\"282\" y1=\"138\" x2=\"298\" y2=\"138\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"170\" y=\"25\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">14 cm</text>\n    <text x=\"45\" y=\"75\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">12 cm</text>\n    <text x=\"318\" y=\"140\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#16a34a\">5 cm</text>\n    <text x=\"170\" y=\"177\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">24 cm</text>\n</svg>",
    "pertanyaan": "Berapakah keliling seluruh bangun datar tersebut?",
    "opsi": [
      "55 cm",
      "60 cm",
      "72 cm",
      "76 cm"
    ],
    "kunci": 2,
    "pembahasanSD": "Keliling artinya menjumlahkan SEMUA sisi pinggirnya! Sisi miring ada dua (masing-masing 12 cm) dan sisi tegak ada dua (masing-masing 5 cm). Jadi: 14 + 12 + 12 + 5 + 5 + 24 = 72 cm!"
  },
  {
    "id": "MAT-21",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Luas Pola Hiasan Segitiga",
    "stimulusTeks": "<p>Bangun segi banyak di bawah ini tersusun dari <b>9 buah segitiga yang berukuran sama persis</b>. Diketahui luas 1 buah segitiga berwarna gelap adalah <b>15 cm²</b>.</p><svg viewBox=\"0 0 340 150\" style=\"width:100%;max-width:340px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\">\n    <!-- 8 segitiga sama besar: 6 di badan (3 bawah, 3 atas terbalik) + 2 di puncak/bawah = 8 segitiga -->\n    <polygon points=\"40,105 90,105 65,55\" fill=\"#c2410c\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <polygon points=\"90,105 65,55 115,55\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <polygon points=\"90,105 140,105 115,55\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <polygon points=\"140,105 115,55 165,55\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <polygon points=\"140,105 190,105 165,55\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <polygon points=\"190,105 165,55 215,55\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <polygon points=\"190,105 240,105 215,55\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <!-- 2 segitiga sayap atas & bawah -->\n    <polygon points=\"165,55 215,55 190,10\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <polygon points=\"190,105 240,105 215,145\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n    <text x=\"65\" y=\"92\" font-size=\"11\" font-weight=\"bold\" fill=\"#fff\" text-anchor=\"middle\">15 cm²</text>\n    <text x=\"285\" y=\"80\" font-size=\"11\" font-weight=\"bold\" fill=\"#475569\" text-anchor=\"middle\">Tersusun dari 9</text>\n    <text x=\"285\" y=\"96\" font-size=\"11\" font-weight=\"bold\" fill=\"#475569\" text-anchor=\"middle\">segitiga identik</text>\n</svg>",
    "pertanyaan": "Berapakah luas seluruh bangun segi banyak tersebut?",
    "opsi": [
      "120 cm²",
      "135 cm²",
      "150 cm²",
      "165 cm²"
    ],
    "kunci": 1,
    "pembahasanSD": "Karena ada 9 segitiga sama besar dan masing-masing luasnya 15 cm², tinggal kita kalikan saja: 9 × 15 cm² = 135 cm²!"
  },
  {
    "id": "MAT-22",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Memilih Lukisan untuk Kamar",
    "stimulusTeks": "<p>Bima ingin membeli <b>2 buah lukisan</b> untuk dipajang di dinding kamarnya yang memiliki luas ruang kosong <b>5.000 cm²</b>. Daftar ukuran lukisan yang dijual:</p>\n        <ul>\n            <li><b>Lukisan A:</b> 60 cm × 60 cm</li>\n            <li><b>Lukisan B:</b> 90 cm × 80 cm</li>\n            <li><b>Lukisan C:</b> 40 cm × 80 cm</li>\n            <li><b>Lukisan D:</b> 40 cm × 40 cm</li>\n            <li><b>Lukisan E:</b> 60 cm × 80 cm</li>\n        </ul>",
    "pertanyaan": "Pasangan lukisan manakah yang total luasnya masih muat dipajang di dinding kamar Bima?",
    "opsi": [
      "Lukisan A dan Lukisan B",
      "Lukisan C dan Lukisan D",
      "Lukisan E dan Lukisan A",
      "Lukisan B dan Lukisan D"
    ],
    "kunci": 1,
    "pembahasanSD": "Hitung luas tiap lukisan: C = 40×80 = 3.200 cm², D = 40×40 = 1.600 cm². Jika digabung: 3.200 + 1.600 = 4.800 cm² (masih muat di ruang 5.000 cm²!). Pasangan lainnya lebih dari 5.000 cm²."
  },
  {
    "id": "MAT-23",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "PG",
    "judulStimulus": "Kotak Kado Prisma Segi Enam (Model 3D Interaktif)",
    "stimulusTeks": "<p>Desa Makmur membuat kotak suvenir berbentuk <b>prisma segi enam</b> seperti tampilan 3D berikut. Putarlah kotak tersebut dan perhatikan banyak sudut pada tutup atasnya!</p>",
    "render3D": {
      "type": "hex_prism",
      "radius": 1.35,
      "height": 1.9
    },
    "pertanyaan": "Jika setiap titik sudut pada <b>tutup bagian atas</b> kotak diberi 1 buah pita hiasan, berapa banyak pita yang dibutuhkan untuk tutup atas tersebut?",
    "opsi": [
      "4 pita",
      "6 pita",
      "8 pita",
      "12 pita"
    ],
    "kunci": 1,
    "pembahasanSD": "Tutup bagian atas prisma segi enam berbentuk segi enam yang punya 6 sudut. Jadi butuh 6 pita! (Kalau atas dan bawah barulah 12 pita)."
  },
  {
    "id": "MAT-24",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Pengemasan Keset dalam Kardus (Model 3D)",
    "stimulusTeks": "<p>Sebuah kardus pengiriman hanya kuat menampung berat maksimal <b>10 kg (10.000 gram)</b>. Tersedia dua jenis keset: <b>Jenis 1 (800 gram)</b> dan <b>Jenis 2 (1.200 gram)</b>.</p>",
    "render3D": {
      "type": "labeled_box",
      "panjang": 60,
      "lebar": 40,
      "tinggi": 40
    },
    "pertanyaan": "Jika dalam 1 kardus harus berisi kedua jenis keset tersebut, tentukan <b>Benar</b> atau <b>Salah</b> paket kiriman berikut agar tidak melebihi 10 kg!",
    "pernyataan": [
      "11 keset Jenis 1 dan 1 keset Jenis 2 (total 12 keset) pas seberat 10 kg.",
      "5 keset Jenis 1 dan 5 keset Jenis 2 (total 10 keset) pas seberat 10 kg.",
      "10 keset Jenis 2 dan 2 keset Jenis 1 masih muat di dalam 1 kardus."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Yuk hitung! (1) 11×800 + 1×1.200 = 8.800 + 1.200 = 10.000 g = 10 kg (Benar!). (2) 5×800 + 5×1.200 = 4.000 + 6.000 = 10.000 g = 10 kg (Benar!). (3) 10×1.200 saja sudah 12 kg, kelebihan berat (Salah!)."
  },
  {
    "id": "MAT-25",
    "mapel": "Matematika",
    "kategori": "Bangun & Pengukuran",
    "tipe": "MCMA",
    "judulStimulus": "Membandingkan Bukaan Sudut Gunting",
    "stimulusTeks": "<p>Perhatikan dua gunting terbuka berikut. Gunting A terbuka membentuk sudut <b>40°</b>, sedangkan Gunting B terbuka lebih lebar daripada Gunting A namun masih berupa <b>sudut lancip (kurang dari 90°)</b>.</p><svg viewBox=\"0 0 360 150\" style=\"width:100%;max-width:360px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\">\n    <!-- Sudut A: 40 derajat -->\n    <line x1=\"90\" y1=\"120\" x2=\"65\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"90\" y1=\"120\" x2=\"115\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M 74 62 Q 90 50 106 62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"90\" y=\"48\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#2563eb\">40°</text>\n    <text x=\"90\" y=\"140\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Gunting A</text>\n    <!-- Sudut B: lebih lebar tapi lancip (<90) -->\n    <line x1=\"260\" y1=\"120\" x2=\"210\" y2=\"35\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"260\" y1=\"120\" x2=\"310\" y2=\"35\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M 228 65 Q 260 45 292 65\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"260\" y=\"48\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">?</text>\n    <text x=\"260\" y=\"140\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Gunting B</text>\n</svg>",
    "pertanyaan": "Berapa besar sudut yang mungkin dibentuk oleh Gunting B?",
    "opsi": [
      "32°",
      "58°",
      "74°"
    ],
    "kunci": [
      1,
      2
    ],
    "pembahasanSD": "Karena Gunting B lebih lebar dari 40° tetapi kurang dari 90°, maka angkanya harus di antara 40° dan 90°. Jadi 58° dan 74° adalah jawaban yang benar!"
  },
  {
    "id": "MAT-26",
    "mapel": "Matematika",
    "kategori": "Membaca Data & Diagram",
    "tipe": "PG",
    "judulStimulus": "Gabungan Produksi Roti Dua Cabang",
    "stimulusTeks": "<p>Berikut data produksi roti dari Cabang Cirebon dan Cabang Kuningan selama 3 bulan:</p>\n        <svg viewBox=\"0 0 440 220\" style=\"width:100%;max-width:460px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\"><text x=\"220.0\" y=\"20\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Produksi Roti Cabang Cirebon</text><line x1=\"45\" y1=\"180.0\" x2=\"425\" y2=\"180.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"184.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">0</text><line x1=\"45\" y1=\"150.4\" x2=\"425\" y2=\"150.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"154.4\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">200</text><line x1=\"45\" y1=\"120.8\" x2=\"425\" y2=\"120.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"124.8\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">400</text><line x1=\"45\" y1=\"91.2\" x2=\"425\" y2=\"91.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"95.2\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">600</text><line x1=\"45\" y1=\"61.6\" x2=\"425\" y2=\"61.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"65.6\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">800</text><line x1=\"45\" y1=\"32.0\" x2=\"425\" y2=\"32.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"36.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">1000</text><rect x=\"87.3\" y=\"120.8\" width=\"42.0\" height=\"59.2\" fill=\"#2563eb\" rx=\"3\"/><text x=\"108.3\" y=\"116.8\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">400</text><text x=\"108.3\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Jan</text><rect x=\"214.0\" y=\"91.2\" width=\"42.0\" height=\"88.8\" fill=\"#2563eb\" rx=\"3\"/><text x=\"235.0\" y=\"87.2\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">600</text><text x=\"235.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Feb</text><rect x=\"340.7\" y=\"106.0\" width=\"42.0\" height=\"74.0\" fill=\"#2563eb\" rx=\"3\"/><text x=\"361.7\" y=\"102.0\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">500</text><text x=\"361.7\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Mar</text><line x1=\"45\" y1=\"32\" x2=\"45\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"180\" x2=\"425\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/></svg>\n        <svg viewBox=\"0 0 440 220\" style=\"width:100%;max-width:460px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\"><text x=\"220.0\" y=\"20\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Produksi Roti Cabang Kuningan</text><line x1=\"45\" y1=\"180.0\" x2=\"425\" y2=\"180.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"184.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">0</text><line x1=\"45\" y1=\"150.4\" x2=\"425\" y2=\"150.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"154.4\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">200</text><line x1=\"45\" y1=\"120.8\" x2=\"425\" y2=\"120.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"124.8\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">400</text><line x1=\"45\" y1=\"91.2\" x2=\"425\" y2=\"91.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"95.2\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">600</text><line x1=\"45\" y1=\"61.6\" x2=\"425\" y2=\"61.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"65.6\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">800</text><line x1=\"45\" y1=\"32.0\" x2=\"425\" y2=\"32.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"36.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">1000</text><rect x=\"87.3\" y=\"106.0\" width=\"42.0\" height=\"74.0\" fill=\"#ea580c\" rx=\"3\"/><text x=\"108.3\" y=\"102.0\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">500</text><text x=\"108.3\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Jan</text><rect x=\"214.0\" y=\"76.4\" width=\"42.0\" height=\"103.6\" fill=\"#ea580c\" rx=\"3\"/><text x=\"235.0\" y=\"72.4\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">700</text><text x=\"235.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Feb</text><rect x=\"340.7\" y=\"61.6\" width=\"42.0\" height=\"118.4\" fill=\"#ea580c\" rx=\"3\"/><text x=\"361.7\" y=\"57.6\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">800</text><text x=\"361.7\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Mar</text><line x1=\"45\" y1=\"32\" x2=\"45\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"180\" x2=\"425\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/></svg>",
    "pertanyaan": "Berapakah jumlah gabungan produksi roti kedua cabang pada bulan <b>Januari, Februari, dan Maret</b> secara berturut-turut?",
    "opsi": [
      "Januari: 900 | Februari: 1.300 | Maret: 1.300",
      "Januari: 900 | Februari: 1.200 | Maret: 1.300",
      "Januari: 800 | Februari: 1.300 | Maret: 1.400",
      "Januari: 900 | Februari: 1.300 | Maret: 1.200"
    ],
    "kunci": 0,
    "pembahasanSD": "Tinggal dijumlahkan per bulannya ya! Januari = 400 + 500 = 900. Februari = 600 + 700 = 1.300. Maret = 500 + 800 = 1.300. Gampang kan!"
  },
  {
    "id": "MAT-27",
    "mapel": "Matematika",
    "kategori": "Membaca Data & Diagram",
    "tipe": "MCMA",
    "judulStimulus": "Waktu Layar (Screen Time) Siska",
    "stimulusTeks": "<p>Batas aman penggunaan layar (<i>screen time</i>) pada hari sekolah maksimal <b>2 jam</b> per hari. Berikut catatan penggunaan layar Siska pada hari sekolah:</p>\n        <svg viewBox=\"0 0 440 220\" style=\"width:100%;max-width:460px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\"><text x=\"220.0\" y=\"20\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Screen Time Siska Hari Sekolah (Jam)</text><line x1=\"45\" y1=\"180.0\" x2=\"425\" y2=\"180.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"184.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">0</text><line x1=\"45\" y1=\"130.7\" x2=\"425\" y2=\"130.7\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"134.7\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">1</text><line x1=\"45\" y1=\"81.3\" x2=\"425\" y2=\"81.3\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"85.3\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">2</text><line x1=\"45\" y1=\"32.0\" x2=\"425\" y2=\"32.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"36.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">3</text><rect x=\"71.5\" y=\"130.7\" width=\"42.0\" height=\"49.3\" fill=\"#0284c7\" rx=\"3\"/><text x=\"92.5\" y=\"126.7\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">1 j</text><text x=\"92.5\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">TV</text><rect x=\"166.5\" y=\"130.7\" width=\"42.0\" height=\"49.3\" fill=\"#0284c7\" rx=\"3\"/><text x=\"187.5\" y=\"126.7\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">1 j</text><text x=\"187.5\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Laptop</text><rect x=\"261.5\" y=\"56.7\" width=\"42.0\" height=\"123.3\" fill=\"#0284c7\" rx=\"3\"/><text x=\"282.5\" y=\"52.7\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">2.5 j</text><text x=\"282.5\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Game</text><rect x=\"356.5\" y=\"81.3\" width=\"42.0\" height=\"98.7\" fill=\"#0284c7\" rx=\"3\"/><text x=\"377.5\" y=\"77.3\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">2 j</text><text x=\"377.5\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">HP</text><line x1=\"45\" y1=\"32\" x2=\"45\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"180\" x2=\"425\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/></svg>",
    "pertanyaan": "Agar penggunaan layar Siska tidak melebihi batas aman 2 jam, berapa lama pengurangan waktu layar yang bisa dilakukan Siska?",
    "opsi": [
      "6 jam",
      "5 jam",
      "4 jam"
    ],
    "kunci": [
      0,
      1
    ],
    "pembahasanSD": "Total waktu layar Siska = 1 + 1 + 2,5 + 2 = 6,5 jam. Agar maksimal 2 jam, ia harus mengurangi paling sedikit 6,5 - 2 = 4,5 jam. Jadi mengurangi 5 jam atau 6 jam sudah aman, sedangkan 4 jam masih belum cukup!"
  },
  {
    "id": "MAT-28",
    "mapel": "Matematika",
    "kategori": "Membaca Data & Diagram",
    "tipe": "PG",
    "judulStimulus": "Penjualan Kantin Sekolah Hari Kamis",
    "stimulusTeks": "<p>Pak Fajar mencatat banyak siswa yang membeli jajanan di kantin sekolah pada hari Kamis:</p>\n        <svg viewBox=\"0 0 440 220\" style=\"width:100%;max-width:460px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\"><text x=\"220.0\" y=\"20\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Data Pembeli Kantin (Orang)</text><line x1=\"45\" y1=\"180.0\" x2=\"425\" y2=\"180.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"184.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">0</text><line x1=\"45\" y1=\"157.2\" x2=\"425\" y2=\"157.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"161.2\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">4</text><line x1=\"45\" y1=\"134.5\" x2=\"425\" y2=\"134.5\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"138.5\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">8</text><line x1=\"45\" y1=\"111.7\" x2=\"425\" y2=\"111.7\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"115.7\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">12</text><line x1=\"45\" y1=\"88.9\" x2=\"425\" y2=\"88.9\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"92.9\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">16</text><line x1=\"45\" y1=\"66.2\" x2=\"425\" y2=\"66.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"70.2\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">20</text><line x1=\"45\" y1=\"43.4\" x2=\"425\" y2=\"43.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"47.4\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">24</text><rect x=\"62.0\" y=\"94.6\" width=\"42.0\" height=\"85.4\" fill=\"#16a34a\" rx=\"3\"/><text x=\"83.0\" y=\"90.6\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">15</text><text x=\"83.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Crepes</text><rect x=\"138.0\" y=\"49.1\" width=\"42.0\" height=\"130.9\" fill=\"#16a34a\" rx=\"3\"/><text x=\"159.0\" y=\"45.1\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">23</text><text x=\"159.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Telur Gulung</text><rect x=\"214.0\" y=\"111.7\" width=\"42.0\" height=\"68.3\" fill=\"#16a34a\" rx=\"3\"/><text x=\"235.0\" y=\"107.7\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">12</text><text x=\"235.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Bakso</text><rect x=\"290.0\" y=\"43.4\" width=\"42.0\" height=\"136.6\" fill=\"#16a34a\" rx=\"3\"/><text x=\"311.0\" y=\"39.4\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">24</text><text x=\"311.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Es Teh</text><rect x=\"366.0\" y=\"88.9\" width=\"42.0\" height=\"91.1\" fill=\"#16a34a\" rx=\"3\"/><text x=\"387.0\" y=\"84.9\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">16</text><text x=\"387.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Sosis</text><line x1=\"45\" y1=\"32\" x2=\"45\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"180\" x2=\"425\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/></svg>",
    "pertanyaan": "Berdasarkan diagram batang di atas, berapa banyak siswa yang membeli <b>Telur Gulung</b>?",
    "opsi": [
      "22 siswa",
      "23 siswa",
      "24 siswa",
      "25 siswa"
    ],
    "kunci": 1,
    "pembahasanSD": "Lihat batang bertuliskan 'Telur Gulung'! Tingginya berada tepat di angka 23. Jadi ada 23 siswa yang membeli telur gulung."
  },
  {
    "id": "MAT-29",
    "mapel": "Matematika",
    "kategori": "Membaca Data & Diagram",
    "tipe": "KATEGORI",
    "labelKolom": [
      "Benar",
      "Salah"
    ],
    "judulStimulus": "Energi Panas Bumi Gunung Berapi Aktif",
    "stimulusTeks": "<p>Setiap 1 gunung berapi aktif rata-rata dapat menghasilkan energi listrik sebesar <b>50 Mw</b> (sehingga Tonga dengan 9 gunung menghasilkan 450 Mw). Perhatikan jumlah gunung berapi aktif di beberapa negara berikut:</p>\n        <svg viewBox=\"0 0 440 220\" style=\"width:100%;max-width:460px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\"><text x=\"220.0\" y=\"20\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Jumlah Gunung Berapi Aktif</text><line x1=\"45\" y1=\"180.0\" x2=\"425\" y2=\"180.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"184.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">0</text><line x1=\"45\" y1=\"155.3\" x2=\"425\" y2=\"155.3\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"159.3\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">5</text><line x1=\"45\" y1=\"130.7\" x2=\"425\" y2=\"130.7\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"134.7\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">10</text><line x1=\"45\" y1=\"106.0\" x2=\"425\" y2=\"106.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"110.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">15</text><line x1=\"45\" y1=\"81.3\" x2=\"425\" y2=\"81.3\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"85.3\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">20</text><line x1=\"45\" y1=\"56.7\" x2=\"425\" y2=\"56.7\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"60.7\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">25</text><line x1=\"45\" y1=\"32.0\" x2=\"425\" y2=\"32.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"36.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">30</text><rect x=\"62.0\" y=\"135.6\" width=\"42.0\" height=\"44.4\" fill=\"#ea580c\" rx=\"3\"/><text x=\"83.0\" y=\"131.6\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">9</text><text x=\"83.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Tonga</text><rect x=\"138.0\" y=\"46.8\" width=\"42.0\" height=\"133.2\" fill=\"#ea580c\" rx=\"3\"/><text x=\"159.0\" y=\"42.8\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">27</text><text x=\"159.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Rusia</text><rect x=\"214.0\" y=\"120.8\" width=\"42.0\" height=\"59.2\" fill=\"#ea580c\" rx=\"3\"/><text x=\"235.0\" y=\"116.8\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">12</text><text x=\"235.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Ekuador</text><rect x=\"290.0\" y=\"115.9\" width=\"42.0\" height=\"64.1\" fill=\"#ea580c\" rx=\"3\"/><text x=\"311.0\" y=\"111.9\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">13</text><text x=\"311.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Papua Nugini</text><rect x=\"366.0\" y=\"135.6\" width=\"42.0\" height=\"44.4\" fill=\"#ea580c\" rx=\"3\"/><text x=\"387.0\" y=\"131.6\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">9</text><text x=\"387.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Vanuatu</text><line x1=\"45\" y1=\"32\" x2=\"45\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"180\" x2=\"425\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/></svg>",
    "pertanyaan": "Tentukan <b>Benar</b> atau <b>Salah</b> perkiraan listrik yang dihasilkan negara-negara berikut!",
    "pernyataan": [
      "Gunung berapi di Rusia dapat menghasilkan 1.350 Mw listrik.",
      "Gunung berapi di Vanuatu dapat menghasilkan 450 Mw listrik.",
      "Gunung berapi di Papua Nugini hanya menghasilkan 550 Mw listrik."
    ],
    "kunci": [
      0,
      0,
      1
    ],
    "pembahasanSD": "Kalikan jumlah gunung dengan 50 Mw ya! Rusia = 27 × 50 = 1.350 Mw (Benar!). Vanuatu = 9 × 50 = 450 Mw (Benar!). Papua Nugini = 13 × 50 = 650 Mw, bukan 550 Mw (Salah!)."
  },
  {
    "id": "MAT-30",
    "mapel": "Matematika",
    "kategori": "Membaca Data & Diagram",
    "tipe": "PG",
    "judulStimulus": "Peserta Karya Wisata SD Pelita",
    "stimulusTeks": "<p>Seluruh siswa kelas 6 (6A, 6B, dan 6C) berangkat karya wisata menaiki 1 bus besar berkapasitas <b>72 kursi</b> dan tidak ada kursi yang tersisa.</p>\n        <svg viewBox=\"0 0 440 220\" style=\"width:100%;max-width:460px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin:8px auto;display:block;\"><text x=\"220.0\" y=\"20\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Banyak Siswa Kelas 6 SD Pelita</text><line x1=\"45\" y1=\"180.0\" x2=\"425\" y2=\"180.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"184.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">0</text><line x1=\"45\" y1=\"158.9\" x2=\"425\" y2=\"158.9\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"162.9\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">4</text><line x1=\"45\" y1=\"137.7\" x2=\"425\" y2=\"137.7\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"141.7\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">8</text><line x1=\"45\" y1=\"116.6\" x2=\"425\" y2=\"116.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"120.6\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">12</text><line x1=\"45\" y1=\"95.4\" x2=\"425\" y2=\"95.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"99.4\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">16</text><line x1=\"45\" y1=\"74.3\" x2=\"425\" y2=\"74.3\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"78.3\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">20</text><line x1=\"45\" y1=\"53.1\" x2=\"425\" y2=\"53.1\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"57.1\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">24</text><line x1=\"45\" y1=\"32.0\" x2=\"425\" y2=\"32.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"39\" y=\"36.0\" font-size=\"10\" text-anchor=\"end\" fill=\"#475569\">28</text><rect x=\"87.3\" y=\"47.9\" width=\"42.0\" height=\"132.1\" fill=\"#dc2626\" rx=\"3\"/><text x=\"108.3\" y=\"43.9\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">25</text><text x=\"108.3\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Kelas 6A</text><rect x=\"214.0\" y=\"53.1\" width=\"42.0\" height=\"126.9\" fill=\"#dc2626\" rx=\"3\"/><text x=\"235.0\" y=\"49.1\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1e293b\">24</text><text x=\"235.0\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Kelas 6B</text><text x=\"361.7\" y=\"106.0\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#dc2626\">?</text><text x=\"361.7\" y=\"196\" font-size=\"10\" text-anchor=\"middle\" fill=\"#334155\">Kelas 6C</text><line x1=\"45\" y1=\"32\" x2=\"45\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"180\" x2=\"425\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/></svg>",
    "pertanyaan": "Berapakah banyak siswa <b>Kelas 6C</b> yang mengikuti kegiatan karya wisata tersebut?",
    "opsi": [
      "22 siswa",
      "23 siswa",
      "24 siswa",
      "25 siswa"
    ],
    "kunci": 1,
    "pembahasanSD": "Jumlah kursi bus = 72 siswa. Siswa 6A + 6B = 25 + 24 = 49 siswa. Maka siswa 6C = 72 - 49 = 23 siswa. Hebat!"
  }
];
