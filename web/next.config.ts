import type { NextConfig } from 'next';
import { legacyRedirects } from './src/lib/legacy-routes.mjs';
const config: NextConfig = { poweredByHeader: false, async redirects() { return legacyRedirects; } };
export default config;
