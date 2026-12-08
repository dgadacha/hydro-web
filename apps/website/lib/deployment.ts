// Vercel sets VERCEL_ENV to production, preview or development.
// Anything other than the production deployment must not be indexed.
export function isProduction(): boolean {
  return process.env.VERCEL_ENV === "production";
}
