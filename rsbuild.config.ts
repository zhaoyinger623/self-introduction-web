import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginLess } from "@rsbuild/plugin-less";

export default defineConfig({
  plugins: [pluginReact(), pluginLess()],
  html: {
    template: "./public/index.html",
    favicon: "./public/logo-y.svg",
    title: "赵莹玥 · AI 应用与前端产品工程师",
    meta: {
      description: "赵莹玥的个人作品集：AI Agent 产研落地、前端架构与 UI/UX 工程实践",
    },
  },
  server: {
    port: 8899,
  },
  output: {
    distPath: {
      root: "build",
      js: "static/js",
      css: "static/css",
      media: "static/media",
    },
  },
  performance: {
    chunkSplit: {
      strategy: "split-by-module",
    },
  },
  tools: {
    cssLoader: {
      modules: {
        auto: true,
        localIdentName: "[local]_[hash:base64:5]",
      },
    },
    lightningcss: {
      drafts: {
        customMedia: true,
      },
    },
  },
  source: {
    define: {
      "process.env.PUBLIC_URL": JSON.stringify("/self-introduction-web/"),
    },
  },
});
