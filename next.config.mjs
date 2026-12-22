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
};

export default nextConfig;
