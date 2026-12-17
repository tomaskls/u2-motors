/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statinis eksportas: `next build` sugeneruoja ./out katalogą (Cloudflare Workers)
  output: 'export',
  images: {
      // Next.js vaizdų optimizavimas reikalauja serverio; CldImage tada pats sudaro Cloudinary URL
      unoptimized: true,
      remotePatterns: [
          {
              protocol: 'https',
              hostname: 'img.youtube.com',
              port: '',
              pathname: '/**',
          },
      ],
  },
};

module.exports = nextConfig;
