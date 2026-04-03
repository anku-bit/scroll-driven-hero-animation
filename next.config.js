/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // disable to avoid GSAP double-init in dev
  images: {
    domains: ['paraschaturvedi.github.io'],
  },
}

module.exports = nextConfig
