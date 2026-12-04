export const SITE = {
  name: 'tugasakhir dibenerin',
  url: 'https://tugasakhir.dibenerin.com',
  email: 'tugasakhir@dibenerin.com',
  whatsappNumber: '6285111488388',
  whatsappDisplay: '+62 851-1148-8388',
  hours: '24/7',
  location: 'Yogyakarta, Indonesia',
  defaultDescription:
    'Tugas akhir bikin pusing? Sini, dibenerin. Bimbingan skripsi, olah data, karya tulis ilmiah, dan parafrase. Konsultasi awal gratis.',
  themeColor: '#102a20',
} as const;

const DEFAULT_WA_GREETING =
  'Halo kak, mau konsultasi terkait tugasakhir.dibenerin.com dong!';

export function waLink(topic?: string): string {
  const message = topic?.trim() || DEFAULT_WA_GREETING;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/skripsi-tesis/', label: 'Bimbingan' },
  { href: '/olah-data/', label: 'Olah data' },
  { href: '/harga/', label: 'Harga' },
  { href: '/testimoni/', label: 'Testimoni' },
] as const;

export const FOOTER_LINKS = [
  { href: '/tentang-kami/', label: 'Tentang kami' },
  { href: '/harga/', label: 'Paket & harga' },
  { href: '/artikel/', label: 'Artikel' },
  { href: '/testimoni/', label: 'Testimoni' },
  { href: '/kontak/', label: 'Kontak' },
] as const;

export const SEARCH_INDEX = [
  {
    label: 'Beranda',
    href: '/',
    keywords: 'bimbingan skripsi olah data konsultasi tugas akhir',
  },
  {
    label: 'Bimbingan skripsi',
    href: '/skripsi-tesis/',
    keywords: 'proposal bab penelitian judul mentor sidang skripsi',
  },
  {
    label: 'Olah data',
    href: '/olah-data/',
    keywords: 'SPSS SmartPLS AMOS Eviews statistik regresi kuantitatif kualitatif',
  },
  {
    label: 'Paket & harga',
    href: '/harga/',
    keywords: 'biaya skripsi karya tulis ilmiah parafrase paket',
  },
  {
    label: 'Testimoni',
    href: '/testimoni/',
    keywords: 'pengalaman mahasiswa cerita lulus',
  },
  {
    label: 'Tentang kami',
    href: '/tentang-kami/',
    keywords: 'tim pendampingan konsultan',
  },
  {
    label: 'Kontak',
    href: '/kontak/',
    keywords: 'WhatsApp email jam layanan alamat',
  },
  {
    label: 'Artikel',
    href: '/artikel/',
    keywords: 'tulisan newsletter',
  },
] as const;
