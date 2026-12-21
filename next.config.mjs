/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/nornlore",
  trailingSlash: true,
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
