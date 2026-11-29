/** @type {import('next').NextConfig} */
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const publicHost = process.env.BASE44_PUBLIC_HOST_SUFFIX;

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Sandbox preview: Next gates dev assets and HMR by Origin. The preview origin
  // is https://3000-<public host suffix>; allow it only while BASE44_PREVIEW_MODE=1.
  allowedDevOrigins:
    previewMode && publicHost ? [`3000-${publicHost}`] : [],
};

export default nextConfig;
