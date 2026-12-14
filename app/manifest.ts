import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LearnyBee — From learning to doing.',
    short_name: 'LearnyBee',
    description: 'Platform pembelajaran dan pengembangan bisnis untuk pelajar, mahasiswa, dan pelaku UMKM.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF9F0',
    theme_color: '#FFF9F0',
    lang: 'id',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/assets/logo.jpg', sizes: '512x512', type: 'image/jpeg', purpose: 'any' },
    ],
  };
}
