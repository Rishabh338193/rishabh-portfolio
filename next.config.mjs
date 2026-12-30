export default {
  experimental: { serverActions: { bodySizeLimit: "11mb" } },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries({
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "SAMEORIGIN",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Content-Security-Policy":
            "object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'",
        }).map(([key, value]) => ({ key, value })),
      },
    ];
  },
};
