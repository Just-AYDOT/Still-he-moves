import type { NextConfig } from "next";

// Google sign-in runs through our own domain (/__/auth/*), proxied to Firebase's handler. Phones that block
// cross-site storage (iPhone Safari and Chrome) otherwise fail with "missing initial state".
// See https://firebase.google.com/docs/auth/web/redirect-best-practices (option 3).
const firebaseHost = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || `${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}.firebaseapp.com`;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    return [
      { source: "/__/auth/:path*", destination: `https://${firebaseHost}/__/auth/:path*` },
      { source: "/__/firebase/:path*", destination: `https://${firebaseHost}/__/firebase/:path*` },
    ];
  },
};

export default nextConfig;
