const { NextConfig } = require('next');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'disabled',
          generateStatsFile: true,
          statsFilename: 'bundle-stats.json',
        })
      );
      // Optionally, you can add custom output config here for single bundle
    }
    return config;
  },
};

module.exports = nextConfig;
