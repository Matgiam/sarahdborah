import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

let supabaseHost: string | undefined;
try {
  supabaseHost = supabaseUrl ? new URL(supabaseUrl).hostname : undefined;
} catch {
  supabaseHost = undefined;
}

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Photos and audio files are uploaded through a Server Action.
      bodySizeLimit: "30mb",
    },
  },
  images: {
    remotePatterns: [
      // YouTube poster frames for the click-to-load video facades.
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      // Supabase Storage, where the admin uploads photos and audio.
      ...(supabaseHost
        ? [
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/object/public/**",
            },
          ]
        : []),
    ],
  },
};

export default nextConfig;
