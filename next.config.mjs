/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com", // ✅ add this
      },
      {
                protocol: "https",
        hostname: "assets.myntassets.com",
      },
      {
        protocol: "https",
        hostname: "rukminim2.flixcart.com", // ✅ Flipkart images
      },
    ],
  },
  // rewrites: async () => {
  //   return [
  //     {
  //       source: "/api/:path*",
  //       destination: `${
  //         process.env.NEXT_PUBLIC_LOCAL_API_URL
  //       }/api/:path*`,
  //     },
  //   ];
  // },
};

export default nextConfig;
