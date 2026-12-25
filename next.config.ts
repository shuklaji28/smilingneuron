import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // beforeFiles rules chain: each one sees the previous result, so all of them skip /md.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/index.md", destination: "/md" },
        { source: "/:path((?!md/).+)\\.md", destination: "/md/:path" },
        {
          source: "/",
          has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
          destination: "/md",
        },
        {
          source: "/:path((?!md(?:/|$)|_next/)[^.]+)",
          has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
          destination: "/md/:path",
        },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
