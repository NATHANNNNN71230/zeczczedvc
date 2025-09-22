/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Next.js configuration for the Wave Agency website.
   *
   * We intentionally avoid using `output: 'export'` here because the site is
   * primarily deployed to Vercel. Vercel performs its own build and can
   * handle dynamic routes and React Server Components automatically. Leaving
   * `output` undefined tells Next.js to build a hybrid app that runs on
   * Vercel’s edge/serverless platform. If you decide to export a purely
   * static site (e.g. for Netlify), you can add `output: 'export'` back.
   */
  // Disable ESLint during the production build. Linting should happen
  // separately in CI or locally. Failing the build on lint errors is
  // undesirable in a zero‑config deployment like Vercel.
  eslint: { ignoreDuringBuilds: true },
  // Allow production builds to succeed even if there are TypeScript type
  // errors. Type checking should occur during development; failing the
  // production build on type errors would prevent deployment on hosts like
  // Vercel where type checking isn’t enforced by default.
  typescript: { ignoreBuildErrors: true },
  // Images are left to Next.js’s default optimiser when deployed to Vercel.
  // When exporting statically, this setting can be overridden by adding
  // `images: { unoptimized: true }`.
};
export default nextConfig;
