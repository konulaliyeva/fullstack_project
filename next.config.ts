/** @type {import('next').NextConfig} */
import type { Configuration as WebpackConfig } from "webpack";

// import withVideos from "next-videos";
import createNextIntlPlugin from "next-intl/plugin";
const withVideos = require("next-videos");

const withNextIntl = createNextIntlPlugin();

const baseConfig = {
  webpack(config: WebpackConfig) {
    config.module?.rules?.push({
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

export default withNextIntl(withVideos(baseConfig));
