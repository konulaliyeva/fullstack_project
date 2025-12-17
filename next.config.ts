import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

const baseConfig: NextConfig = {
  output: 'standalone',
  
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
  
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
  
  images: {
    dangerouslyAllowSVG: true,
    domains: ["picsum.photos", "media.istockphoto.com"],
    remotePatterns: [
      {
        hostname: "picsum.photos",
      },
      {
        hostname: "media.istockphoto.com",
      },
    ],
  },
};

export default withNextIntl(baseConfig);