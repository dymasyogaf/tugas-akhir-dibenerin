export interface PricingPackage {
  title: string;
  description?: string;
  price: string;
  priceNote?: string;
  ctaLabel: string;
  ctaTopic?: string;
  recommended?: boolean;
  features?: string[];
  compactMulti?: boolean;
}

export const HOME_PRIMARY_PACKAGES: PricingPackage[] = [
  {
    title: 'Bimbingan skripsi',
    description:
      'Nikmati layanan penuh dalam bimbingan skripsi yang dirancang khusus untuk membantu kamu mencapai tujuan akademis.',
    price: 'Rp 4.000.000',
    priceNote: 'tergantung tingkat kesulitan penyusunan',
    ctaLabel: 'Aku mau bimbingan skripsi',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info bimbingan skripsi, dong.',
    recommended: true,
    features: [
      'Konsultasi judul penelitian',
      'Draft Latar Belakang s.d. Kesimpulan',
      'Revisi-revisi',
      'Media presentasi Power Point',
      'Bantuan Pembuatan Instrumen Penelitian',
      'Konsultasi Pengambilan Data',
      'Pengolahan Data dan Analisis',
      'Sitasi/Dapus Otomatis menggunakan Mendeley',
    ],
  },
  {
    title: 'Karya tulis ilmiah',
    description:
      'Membantu penyusunan format karya tulis ilmiah sesuai dengan format yang telah ditentukan tempat penerbitan jurnal',
    price: 'Rp. 500.000',
    ctaLabel: 'Aku mau bimbingan KTI',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info bimbingan karya tulis ilmiah, dong.',
    features: [
      'Panjang maksimal 15 halaman',
      'Sistematika penulisan sesuai dengan kaidah yang ditentukan',
      'Penggunaan bahasa dan cara penulisan yang berkualitas',
    ],
  },
];

export const HOME_SECONDARY_PACKAGES: PricingPackage[] = [
  {
    title: 'Olah data SPSS & SmartPLS',
    description:
      'Untuk Skripsi kita menawarkan layanan konsultasi mengolah dan menganalisis data.',
    price: 'Rp 350.000',
    ctaLabel: 'Bantu olah data skripsiku',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info olah data skripsiku, dong.',
    compactMulti: true,
  },
  {
    title: 'Parafrase manual',
    description:
      'Layanan parafrase manual kita membantu mengurangi persentase plagiarisme dalam draft naskah ilmiah seperti skripsi, karya ilmiah, dan artikel.\n\nTim kita akan mengubah secara manual susunan kata, kalimat, dan paragraf dari sumber tulisan tanpa mengubah maknanya jadi nggak melakukan kecurangan dan bisa dicek keasliannya.',
    price: 'Rp 100.000',
    ctaLabel: 'Aku mau parafrase manual',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info parafrase manual, dong.',
  },
  {
    title: 'Karya tulis ilmiah',
    description:
      'Membantu penyusunan format karya tulis ilmiah sesuai dengan format yang telah ditentukan tempat penerbitan jurnal',
    price: 'Rp. 500.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info paket karya tulis ilmiah, dong.',
    features: [
      'Panjang maksimal 15 halaman',
      'Sistematika penulisan sesuai dengan kaidah yang ditentukan',
      'Penggunaan bahasa dan cara penulisan yang berkualitas',
    ],
  },
];

export const HARGA_PRIMARY_PACKAGES: PricingPackage[] = [
  {
    title: 'Bimbingan skripsi',
    description:
      'Nikmati layanan penuh dalam bimbingan skripsi yang dirancang khusus untuk membantu kamu mencapai tujuan akademis.',
    price: 'Rp 3.000.000',
    priceNote: 'tergantung tingkat kesulitan penyusunan',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info paket bimbingan skripsi, dong.',
    recommended: true,
    features: [
      'Konsultasi judul penelitian',
      'Draft Latar Belakang s.d. Kesimpulan',
      'Free revisi sampai ACC',
      'Media presentasi Power Point',
      'Bantuan Pembuatan Instrumen Penelitian',
      'Konsultasi Pengambilan Data',
      'Pengolahan Data dan Analisis',
      'Sitasi/Dapus Otomatis menggunakan Mendeley',
    ],
  },
  {
    title: 'Karya tulis ilmiah',
    description:
      'Membantu penyusunan format karya tulis ilmiah sesuai dengan format yang telah ditentukan tempat penerbitan jurnal',
    price: 'Rp. 500.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info paket karya tulis ilmiah, dong.',
    features: [
      'Panjang maksimal 15 halaman',
      'Sistematika penulisan sesuai dengan kaidah yang ditentukan',
      'Penggunaan bahasa dan cara penulisan yang berkualitas',
    ],
  },
];

export const HARGA_SECONDARY_PACKAGES: PricingPackage[] = [
  {
    title: 'Olah data SPSS & SmartPLS',
    description:
      'Untuk Skripsi kita menawarkan layanan konsultasi mengolah dan menganalisis data.',
    price: 'Rp 350.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info paket olah data, dong.',
  },
  {
    title: 'Parafrase manual',
    description:
      'Layanan parafrase manual kita membantu mengurangi persentase plagiarisme dalam draft naskah ilmiah seperti skripsi, karya ilmiah, dan artikel.\n\nTim kita akan mengubah secara manual susunan kata, kalimat, dan paragraf dari sumber tulisan tanpa mengubah maknanya jadi nggak melakukan kecurangan dan bisa dicek keasliannya.',
    price: 'Rp 100.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info paket parafrase manual, dong.',
  },
  {
    title: 'Karya tulis ilmiah',
    description:
      'Membantu penyusunan format karya tulis ilmiah sesuai dengan format yang telah ditentukan tempat penerbitan jurnal',
    price: 'Rp. 500.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau info paket karya tulis ilmiah, dong.',
    features: [
      'Panjang maksimal 15 halaman',
      'Sistematika penulisan sesuai dengan kaidah yang ditentukan',
      'Penggunaan bahasa dan cara penulisan yang berkualitas',
    ],
  },
];

export const OLAH_DATA_PACKAGES: PricingPackage[] = [
  {
    title: 'Paket Basic',
    price: 'Rp 350.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau tanya Paket Basic olah data.',
    features: ['Statistik Deskriptif', 'Output SPSS', 'Interpretasi', 'Revisi 1x'],
  },
  {
    title: 'Paket Standard',
    price: 'Rp 500.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau tanya Paket Standard olah data.',
    recommended: true,
    features: [
      'Uji Validitas & Reliabilitas',
      'Regresi / Korelasi',
      'Interpretasi',
      'Revisi 1x',
    ],
  },
  {
    title: 'Paket Premium',
    price: 'Rp 1.000.000',
    ctaLabel: 'Aku mau paket ini',
    ctaTopic: 'Halo tugasakhir dibenerin! Aku mau tanya Paket Premium olah data.',
    features: [
      'SEM / SPSS/ Analisis Lanjutan Lainnya',
      'Full Bab IV',
      'Revisi 1x',
    ],
  },
];

export const SKRIPSI_SWITCHER_PACKAGES = [
  {
    title: 'Paket Proposal (Bab I–III)',
    tabLabel: 'Proposal (Bab I–III)',
    body: 'Paket ini ditujukan bagi mahasiswa yang berada pada tahap awal penelitian. Layanan meliputi pendampingan penyusunan Pendahuluan (Bab I), Tinjauan Pustaka (Bab II), dan Metodologi Penelitian (Bab III) secara sistematis dan sesuai kaidah akademik kampus. Paket ini membantu menghasilkan proposal yang jelas, logis, dan siap diajukan untuk persetujuan dosen pembimbing.',
  },
  {
    title: 'Paket Finishing (Bab IV–V)',
    tabLabel: 'Finishing (Bab IV–V)',
    body: 'Paket ini diperuntukkan bagi mahasiswa yang proposal penelitiannya telah di-ACC. Pendampingan difokuskan pada penyusunan hasil penelitian, pembahasan, kesimpulan, dan saran secara runtut dan mendalam. Dirancang untuk membantu mahasiswa menyajikan hasil penelitian yang kuat, mudah dipahami, dan siap dipertanggungjawabkan dalam sidang.',
  },
  {
    title: 'Paket Full Bab (Bab I–V)',
    tabLabel: 'Full Bab (Bab I–V)',
    body: 'Paket pendampingan lengkap dari awal hingga akhir penelitian. Layanan mencakup penyusunan proposal, pelaksanaan penelitian, pengolahan dan analisis data, hingga revisi akhir menjelang sidang. Paket ini cocok bagi mahasiswa yang membutuhkan bimbingan intensif dan terarah hingga tugas akhir dinyatakan layak dan lulus.',
  },
  {
    title: 'Paket Konsultasi Penelitian',
    tabLabel: 'Konsultasi Penelitian',
    body: 'Paket ini bersifat konsultatif dan fleksibel untuk kebutuhan akademik tertentu di luar paket utama. Konsultasi meliputi penentuan dan pematangan judul, identifikasi research gap, pemilihan metode penelitian, serta pendampingan olah data kuantitatif, kualitatif, maupun mixed method.',
  },
  {
    title: 'Paket Bimbingan Per Bab',
    tabLabel: 'Bimbingan Per Bab',
    body: 'Paket ini ditujukan bagi mahasiswa yang hanya membutuhkan pendampingan pada bab tertentu, baik Bab I, Bab II, Bab III, Bab IV, maupun Bab V. Bimbingan disesuaikan dengan kebutuhan dan kendala yang dihadapi, jadi lebih fokus, efisien, dan tepat sasaran.',
  },
] as const;
