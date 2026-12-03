export interface Testimonial {
  title: string;
  text: string;
  author: string;
  topic: string;
  tag: string;
  initials: string;
}

const RAW_TESTIMONIALS: Array<[string, string, string, string]> = [
  [
    'Dari judul mentok sampai ACC sidang',
    'Awalnya bingung banget mau mulai Bab I dari mana karena judulku sempat ditolak dua kali. Di sini dibantu cari research gap yang pas, revisian dosbing juga dibahas bareng pelan-pelan sampai akhirnya ACC dan lancar sidang.',
    'Nayla Putri Ramadhani',
    'S1 Manajemen · Bimbingan Skripsi',
  ],
  [
    'Olah data SmartPLS dijelasin sampai paham',
    'Nggak cuma dikasih output mentah, tapi dijelasin juga cara baca hasil uji validitas, reliabilitas, sampai interpretasi Bab IV-nya. Jadi pas ditanya dosen penguji soal angka-angkanya aku udah siap jawab.',
    'Raka Pratama Wijaya',
    'S1 Akuntansi · Olah Data SmartPLS',
  ],
  [
    'Jadwal bimbingan fleksibel buat yang magang',
    'Karena kuliah semester akhir sambil magang, sering keteteran ngejar deadline revisi skripsi. Mentornya sabar dan diskusinya enak diajak tukar pikiran, jadwalnya juga bisa menyesuaikan waktu luangku.',
    'Dinda Aulia Kusuma',
    'S1 Manajemen · Bimbingan Skripsi',
  ],
  [
    'Similarity Turnitin turun, makna tetap aman',
    'Bab II dan Bab IV skripsiku sempat tinggi banget skor Turnitin-nya. Setelah diparafrase manual di sini, persentasenya turun drastis tapi susunan bahasanya tetap rapi, nyambung, dan sesuai kaidah akademik.',
    'Bagas Adriansyah',
    'S1 Ilmu Komunikasi · Parafrase Manual',
  ],
  [
    'Proposal rapi dan siap maju sempro',
    'Sempat stuck hampir dua bulan di Bab III karena bingung milih teknik sampling dan nyusun kuesioner. Begitu konsultasi, alur metodologinya langsung kebayang dan instrumen penelitiannya beres sebelum deadline sempro.',
    'Keisha Azalia Putri',
    'S1 Psikologi · Bimbingan Proposal',
  ],
  [
    'Uji asumsi klasik & regresi beres tepat waktu',
    'Data penelitianku sempat bermasalah di uji normalitas dan heteroskedastisitas pakai Eviews. Dibantu cek ulang modelnya dan dikasih arahan treatment yang tepat sampai hasilnya layak masuk pembahasan.',
    'Fajar Nugroho',
    'S1 Ekonomi · Olah Data Eviews',
  ],
  [
    'Format artikel jurnal langsung sesuai template',
    'Butuh ngerapiin naskah tugas akhir jadi artikel ilmiah buat syarat kelulusan. Sistematika penulisan, sitasi Mendeley, sampai penyesuaian template jurnalnya dibantu sampai siap submit.',
    'Nadia Salsa Maharani',
    'S1 Pendidikan · Karya Tulis Ilmiah',
  ],
];

export const TESTIMONIALS: Testimonial[] = RAW_TESTIMONIALS.map(
  ([title, text, author, topic]) => ({
    title,
    text,
    author,
    topic,
    tag: topic.split(' · ').pop() ?? topic,
    initials: author
      .split(' ')
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase(),
  }),
);
