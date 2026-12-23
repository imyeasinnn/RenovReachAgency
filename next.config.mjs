/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The live site uses https://www.renovreach.com. Send the bare domain there
  // so every page has one address.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "renovreach.com" }],
        destination: "https://www.renovreach.com/:path*",
        permanent: true,
      },
    ];
  },
  // Basics that every page should send. HSTS is safe because the host already
  // redirects http to https and holds a valid certificate.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
