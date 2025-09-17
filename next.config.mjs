import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

/** @type {import('next').NextConfig} */
const nextConfig = {
	// config options here
	reactStrictMode: true,
};

// Enable calling `getCloudflareContext()` in `next dev`
initOpenNextCloudflareForDev();

export default nextConfig;


