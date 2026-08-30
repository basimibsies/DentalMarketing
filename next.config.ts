import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The site is one page now. Every old offer and agent URL lands on it.
    return [
      { source: "/llm-seo", destination: "/", permanent: true },
      { source: "/reviews", destination: "/", permanent: true },
      { source: "/recall", destination: "/", permanent: true },
      { source: "/agents", destination: "/", permanent: true },
      { source: "/agents/:slug", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
