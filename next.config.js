/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "images.prismic.io",
      "cdn.unicfcead.com.br",
      "dashboard.mundipagg.com",
      "api.pagar.me",
    ],
  },
};

module.exports = nextConfig;
