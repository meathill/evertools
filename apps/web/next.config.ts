import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { OG_IMAGE_CACHE_RULE } from "./lib/cache-headers";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // Next 16 默认只信任启动时打印的 origin（localhost）；用 127.0.0.1 打开时
  // /_next/* 的 dev 资源会被判跨源拦掉，HMR 连不上，连水合都不发生——
  // 页面看着正常、点啥都没反应。两个 host 都放行，避免踩这个坑。
  allowedDevOrigins: ["127.0.0.1"],
  outputFileTracingRoot: path.join(process.cwd(), "../.."),
  reactStrictMode: true,
  serverExternalPackages: ["pdfjs-dist", "pdf-lib", "@pdf-lib/fontkit"],
  async headers() {
    return [OG_IMAGE_CACHE_RULE];
  },
};

export default withNextIntl(nextConfig);
