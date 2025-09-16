import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer, dev }) => {
    if (!isServer) {
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: "disabled",
          generateStatsFile: true,
          statsFilename: "bundle-stats.json",
        })
      );
    }
    return config;
  },
  experimental: {
    outputFileTracingRoot: "/Users/praffulkumarsahu/Downloads/chatui 2",
  },
};

export default nextConfig;
