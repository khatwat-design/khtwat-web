import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /** يثبت جذر المشروع عند وجود package-lock في مجلد أعلى (يقلل تحذيرات Next وأخطاء تجميع غريبة) */
  outputFileTracingRoot: path.join(process.cwd()),
};

export default nextConfig;
