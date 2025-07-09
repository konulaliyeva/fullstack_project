/** @type {import('next').NextConfig} */

// import withVideos from "next-videos";
import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

const baseConfig: NextConfig = {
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
    ],
  },
};

export default withNextIntl(baseConfig);
