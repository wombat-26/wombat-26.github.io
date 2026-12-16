/** Static export. Set BASE_PATH=/repo-name when the site lives below a domain root (GitHub project pages). */
const basePath = process.env.BASE_PATH ?? '';

export default {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: {NEXT_PUBLIC_BASE_PATH: basePath},
  images: {unoptimized: true},
  experimental: {globalNotFound: true, optimizePackageImports: ['@astryxdesign/core']},
};
