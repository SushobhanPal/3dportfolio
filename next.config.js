/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: [],
    formats: ['image/webp'],
  },
  webpack: (config) => {
    // Optimize Three.js bundle
    config.resolve.alias = {
      ...config.resolve.alias,
      'three': 'three',
    };
    
    // Handle GLSL shaders
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      use: 'raw-loader',
    });

    return config;
  },
};

module.exports = nextConfig;