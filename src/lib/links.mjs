// Ziel ausgehender Links. Wird vom Build (src/lib/data.ts) und von scripts/validate.mjs (public/_redirects) benutzt, damit beide dasselbe Ziel liefern.
export function affiliateUrl(target, brand, site) {
  const a = (brand && brand.affiliate) || {};
  if (a.status !== 'approved') return '';
  if (a.deeplink) return String(a.deeplink).replace('{url}', encodeURIComponent(target));
  if (a.network === 'awin' && a.programId && site.affiliate.awinId)
    return `https://www.awin1.com/cread.php?awinmid=${a.programId}&awinaffid=${site.affiliate.awinId}&ued=${encodeURIComponent(target)}`;
  return '';
}
export const productDest = (p, brand, site) => (p.affiliateUrl || '').trim() || affiliateUrl(p.url, brand, site) || p.url;
export const brandDest = (brand, site) => affiliateUrl(brand.url, brand, site) || brand.url;
