/** @type {import('next').NextConfig} */
const nextConfig = {
  // Локальные изображения из /public работают из коробки.
  // Если будешь подключать картинки с внешних доменов (CDN, скриншоты с другого сайта),
  // добавь их сюда:
  // images: { remotePatterns: [{ protocol: 'https', hostname: 'example.com' }] },
};

export default nextConfig;
