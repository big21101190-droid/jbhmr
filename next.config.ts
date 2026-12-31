import type { NextConfig } from 'next';

const indexingEnabled = process.env.NEXT_PUBLIC_ROBOTS_INDEX === 'true';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

// 지워진 옛 이미지 주소가 관리자 저장 내용에 남아 있어 새 파일로 연결합니다.
const legacyServiceImages = [
  ['/service-bus.png', '/service-bus.jpg'],
  ['/service-freight.png', '/service-freight.jpg'],
  ['/service-golf.png', '/service-golf.jpg'],
  ['/service-jeju.png', '/service-jeju.jpg'],
  ['/service-damas.svg', '/service-damas.jpg'],
  ['/service-jeju-sea.svg', '/service-jeju-sea.jpg'],
  ['/service-quick.svg', '/service-quick.jpg'],
  ['/service-suitcase.svg', '/service-suitcase.jpg'],
] as const;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          ...securityHeaders,
          ...(indexingEnabled
            ? []
            : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/favicon.ico',
        destination: '/favicon.svg',
      },
      ...legacyServiceImages.map(([source, destination]) => ({
        source,
        destination,
      })),
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
