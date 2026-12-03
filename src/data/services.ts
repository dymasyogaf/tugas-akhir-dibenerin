export type IconName =
  | 'note'
  | 'book'
  | 'chart'
  | 'check'
  | 'chat'
  | 'grad'
  | 'users'
  | 'file_check'
  | 'refresh'
  | 'shield_check'
  | 'lock'
  | 'sliders'
  | 'clock'
  | 'award'
  | 'layers'
  | 'clipboard'
  | 'trending'
  | 'bar_chart'
  | 'activity'
  | 'mail';

export interface FeatureItem {
  icon: IconName;
  title: string;
  description?: string;
}

export const CORE_FEATURES: FeatureItem[] = [
  {
    icon: 'file_check',
    title: 'Revisi? Kita temenin sampai siap sidang.',
    description: 'Revisi tanpa batas hingga tuntas',
  },
  {
    icon: 'grad',
    title: 'Dibimbing konsultan yang udah berpengalaman.',
    description: 'Dibimbing konsultan berpengalaman di bidang penelitian',
  },
  {
    icon: 'sliders',
    title: 'Bimbingannya ngikutin kebutuhan kamu.',
    description: 'Setiap klien mendapatkan perhatian khusus sesuai kebutuhan',
  },
  {
    icon: 'clock',
    title: 'Waktu bimbingannya bisa diatur bareng.',
    description: 'Dilakukan secara privat 1:1 online dan diskusi kapan saja',
  },
];

export const HOME_CHECKLIST_LEFT = [
  'Dibimbing langsung oleh konsultan berpengalaman',
  'Panduan penentuan judul dan metode penelitian yang tepat',
  'Bantuan pencarian jurnal dan referensi relevan',
  'Sesi bimbingan privat 1:1 selama ±60 menit',
];

export const HOME_CHECKLIST_RIGHT = [
  'Tersedia sesi tanya jawab lanjutan setelah bimbingan',
  'Pendampingan hingga judul dan proposal ACC',
  'Pendampingan pembuatan hasil penelitian dan pengolahan data sampai ACC sidang',
  'Biaya terjangkau untuk mahasiswa',
];

export const HOME_SPOTLIGHT_ITEMS: FeatureItem[] = [
  {
    icon: 'users',
    title: 'Tim berpengalaman, siap jadi teman diskusi.',
    description:
      'Kita memiliki tim ahli yang terdiri dari para profesional berpengalaman di bidang penelitian dan karya ilmiah. Kita siap memberikan bimbingan dan dukungan untuk memastikan setiap aspek karya kamu memenuhi standar akademis yang tinggi.',
  },
  {
    icon: 'refresh',
    title: 'Revisi terus, sampai ACC.',
    description:
      'Kita memahami bahwa revisi adalah bagian penting dari proses pembuatan karya ilmiah. Oleh karena itu, kita menawarkan layanan revisi tanpa batas hingga kamu mendapatkan persetujuan (Acc) dari dosen pembimbing kamu, memastikan bahwa semua masukan dan saran telah diterapkan dengan tepat.',
  },
  {
    icon: 'award',
    title: 'Tetap rapi, tetap berkualitas.',
    description:
      'Kita berkomitmen untuk memberikan karya ilmiah yang nggak hanya memenuhi syarat, tetapi juga berkualitas tinggi. Dengan pendekatan yang teliti dan perhatian terhadap detail, kita memastikan bahwa setiap karya yang kita hasilkan mencerminkan standar akademis yang terbaik.',
  },
  {
    icon: 'chat',
    title: 'Konsultasi',
    description:
      'Kita selalu siap memberikan konsultasi yang komprehensif, baik sebelum maupun setelah pembuatan karya ilmiah. Tim kita akan membantu kamu dalam merumuskan ide, menyusun struktur, dan memberikan bimbingan selama proses pengerjaan biar kamu merasa yakin dan terarah.',
  },
];

export const HOME_STATS = [
  { target: 47, suffix: 'K+', label: 'Member aktif' },
  { target: 715, suffix: '+', label: 'Kelas online' },
  { target: 264, suffix: '+', label: 'Pengajar ahli' },
] as const;

export const HOME_SUMMARY_LEFT = [
  'Konsultasi bulanan dengan pendampingan terarah',
  'Revisi proposal biar cepat acc',
  'Revisi hasil penelitian sesuai masukan dosbing',
];

export const HOME_SUMMARY_RIGHT = [
  'Olah data SPSS dan SmartPLS yang akurat',
  'Parafrase akademik untuk menurunkan tingkat plagiasi Turnitin',
  'Bimbingan by Zoom tips dan simulasi menjawab pertanyaan sidang',
];

export const HOME_WORKFLOW_STEPS: FeatureItem[] = [
  { icon: 'chat', title: 'Ceritain kebutuhan dan deadline kamu.' },
  { icon: 'clipboard', title: 'Bahas teknis dan sepakatin langkahnya.' },
  { icon: 'users', title: 'Siapin tim yang pas buat kamu.' },
  { icon: 'trending', title: 'Pantau progres, evaluasi, lalu revisi bareng.' },
];

export const SKRIPSI_FEATURES: FeatureItem[] = [
  {
    icon: 'shield_check',
    title: 'Garansi ACC',
    description:
      'Kita memberikan jaminan pendampingan hingga ACC, mulai dari penentuan judul, penyusunan proposal, proses penelitian, hingga revisi akhir menuju sidang. Bimbingan dilakukan secara terarah dan sistematis sesuai standar akademik.',
  },
  {
    icon: 'refresh',
    title: 'Free Revisi',
    description:
      'Nggak perlu khawatir soal perbaikan. Setiap layanan dilengkapi dengan free revisi hingga hasil bimbingan benar-benar sesuai arahan dosen pembimbing',
  },
  {
    icon: 'lock',
    title: 'Privasi Terjamin 100%',
    description:
      'Seluruh data penelitian, dokumen, dan hak kekayaan intelektual sepenuhnya milik kamu. Kita menjunjung tinggi kerahasiaan dan etika akademik.',
  },
  {
    icon: 'grad',
    title: 'Konsultan Berpengalaman',
    description:
      'Tim kita terdiri dari lebih dari 250+ Konsultan profesional, termasuk Dosen, Mentor dan Praktisi berpengalaman dari semua bidang / jurusan.',
  },
  {
    icon: 'layers',
    title: 'Layanan Lengkap',
    description:
      'Kita menawarkan berbagai paket bimbingan sesuai kebutuhan, mulai dari penyusunan proposal, hasil penelitian, hingga persiapan sidang akhir.',
  },
  {
    icon: 'sliders',
    title: 'Fleksibel & Menyesuaikan Kebutuhan',
    description:
      'Sistem bimbingan online, fleksibel waktu, dan disesuaikan dengan kondisi mahasiswa, baik yang sedang bekerja, revisi intensif, maupun kejar target kelulusan.',
  },
];

export const SKRIPSI_BENEFITS = [
  'Konsultasi Tanpa Batas: Mahasiswa bisa melakukan konsultasi secara intensif tanpa pembatasan jumlah sesi selama masa bimbingan',
  'Garansi Pengembalian Dana: Kita memberikan jaminan uang kembali hingga 100% sesuai ketentuan apabila layanan nggak berjalan sebagaimana kesepakatan.',
  'Pengerjaan Sesuai Target Waktu: Proses bimbingan dilakukan secara terjadwal dan disesuaikan dengan deadline yang ditetapkan mahasiswa.',
  'Revisi Hingga ACC: Setiap layanan dilengkapi dengan revisi berkelanjutan sampai naskah dinyatakan layak untuk sidang.',
  'Keamanan & Privasi Data Terjamin: Seluruh dokumen penelitian dan data pribadi dijaga kerahasiaannya dan nggak disalahgunakan dalam bentuk apa pun.',
  'Bimbingan Intensif & Terarah: Pendampingan dilakukan secara fokus dan mendalam oleh konsultan yang kompeten sesuai bidang keilmuan.',
  'Jadwal Konsultasi Fleksibel: Waktu bimbingan dapat disesuaikan dengan aktivitas mahasiswa, termasuk bagi yang sedang bekerja.',
  'Pilihan Bimbingan Fleksibel: Tersedia layanan bimbingan per bab maupun paket lengkap sesuai kebutuhan dan kondisi penelitian.',
  'Layanan Responsif: Tim admin siap membantu dan merespons kebutuhan mahasiswa secara cepat melalui WhatsApp.',
  'Menyesuaikan Panduan Kampus: Setiap proses bimbingan disesuaikan dengan pedoman penulisan dan ketentuan akademik masing-masing perguruan tinggi.',
];

export const OLAH_DATA_INTRO_CHECKLIST = [
  'Berpengalaman di berbagai bidang penelitian',
  'Tepat waktu dan responsif',
  'Hasil rapi, sistematis, dan mudah dipahami',
  'Konsultasi hingga revisi',
];

export const OLAH_DATA_SERVICES: Array<{
  icon: IconName;
  title: string;
  items: string[];
}> = [
  {
    icon: 'bar_chart',
    title: 'Olah Data Skripsi',
    items: [
      'Uji Validitas & Reliabilitas',
      'Uji Asumsi Klasik',
      'Regresi Linear',
      'SEM (PLS / AMOS)',
      'SPSS, SmartPLS, Eviews, dll',
    ],
  },
  {
    icon: 'activity',
    title: 'Olah Data Penelitian Kuantitatif',
    items: [
      'Statistik Deskriptif',
      'Uji Hipotesis',
      'Analisis Korelasi',
      'ANOVA, MANOVA',
    ],
  },
  {
    icon: 'book',
    title: 'Olah Data Kualitatif',
    items: [
      'Coding Data Wawancara',
      'Analisis Tematik',
      'Reduksi dan Interpretasi Data',
    ],
  },
];

export const OLAH_DATA_PROCESS_STEPS = [
  {
    title: 'Konsultasi Awal',
    body: 'Kamu mengirimkan data dan kebutuhan analisis.',
  },
  {
    title: 'Analisis Data',
    body: 'Tim kita mulai mengolah data sesuai metode yang disepakati.',
  },
  {
    title: 'Review & Revisi',
    body: 'Hasil dikirim untuk ditinjau. Revisi dilakukan bila diperlukan.',
  },
  {
    title: 'Finalisasi',
    body: 'File lengkap + interpretasi siap digunakan',
  },
];

export const OLAH_DATA_WHY_LIST = [
  'Akurat & Terpercaya – Menggunakan metode ilmiah yang tepat',
  'Rahasia Terjamin – Data klien aman dan nggak disebarluaskan',
  'Harga Terjangkau – Bisa disesuaikan dengan kebutuhan',
  'Fast Response – Respon cepat setiap hari',
  'Bergaransi Revisi – Sampai klien puas',
];

export const OLAH_DATA_FAQ = [
  {
    question: 'Dataku aman, kan?',
    answer: 'Iya, seluruh data bersifat rahasia dan nggak dibagikan.',
    open: true,
  },
  {
    question: 'Berapa lama sampai beres?',
    answer: 'Tergantung tingkat kesulitan, rata-rata 2–5 hari.',
  },
  {
    question: 'Kalau butuh revisi, bisa?',
    answer: 'Bisa, revisi termasuk dalam layanan.',
  },
  {
    question: 'Boleh konsultasi dulu?',
    answer: 'Boleh banget, konsultasi awal gratis.',
  },
];

export const TEAM_MEMBERS = [
  { name: 'Everett Sandoval', role: 'Founder' },
  { name: 'Georgina Wilkinson', role: 'Co-Founder' },
  { name: 'William Taylor', role: 'Business Manager' },
  { name: 'Charlotte Webb', role: 'Marketing Manager' },
] as const;

export const ABOUT_PARAGRAPHS = [
  'Kita adalah tim profesional berpengalaman yang siap mendampingi mahasiswa S1 dalam menyelesaikan skripsi maupun artikel ilmiah. Dengan bimbingan rutin, kita membantu proses penelitian kamu menjadi lebih terarah, cepat, dan tepat waktu.',
  'Selain itu, kita ahli dalam pengolahan data menggunakan SPSS, SmartPLS, Eviews, dan software statistik lainnya untuk menghasilkan analisis yang akurat.',
  'Kita juga menyediakan layanan cek Turnitin serta parafrase profesional guna menurunkan tingkat plagiasi tanpa mengubah makna, jadi karya ilmiah kamu lebih berkualitas dan siap dipublikasikan.',
];
