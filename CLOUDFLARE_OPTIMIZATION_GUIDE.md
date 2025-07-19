# Cloudflare Optimization Guide for Mission Metal Buildings

## Overview
This guide provides step-by-step instructions for configuring Cloudflare to maximize PageSpeed performance and achieve the targeted improvements from the recent optimization work.

## Expected Performance Gains
- **PageSpeed Score**: 69 → 85+ (Mobile)
- **LCP**: 6.3s → 3.5s (-2.8s improvement)
- **FCP**: 3.2s → 1.8s (-1.4s improvement)
- **Cache Hit Ratio**: Increase to 95%+
- **Bandwidth Savings**: 40-60% reduction

## Critical Cloudflare Settings

### 1. Speed Optimizations
Navigate to **Speed > Optimization** in your Cloudflare dashboard:

**Auto Minify** (Enable All):
- ✅ JavaScript
- ✅ CSS  
- ✅ HTML

**Brotli Compression**:
- ✅ Enable (provides 15-25% better compression than gzip)

**Rocket Loader**:
- ⚠️ **DISABLE** (can interfere with React hydration)

**Mirage**:
- ✅ Enable (optimizes images for mobile)

**Polish**:
- ✅ Enable "Lossy" (compresses images by 35-50%)

### 2. Caching Configuration
Navigate to **Caching > Configuration**:

**Browser Cache TTL**:
- Set to **1 year** (matches our netlify.toml settings)

**Development Mode**:
- ✅ Ensure this is **OFF** for production

**Always Online**:
- ✅ Enable (serves cached version if origin is down)

### 3. Page Rules (Critical)
Navigate to **Rules > Page Rules** and create these rules in order:

**Rule 1: Static Assets (Highest Priority)**
- Pattern: `missionmb.com/*.css`
- Settings:
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 year
  - Browser Cache TTL: 1 year
  - Disable Security

**Rule 2: JavaScript Files**
- Pattern: `missionmb.com/*.js`
- Settings:
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 year
  - Browser Cache TTL: 1 year

**Rule 3: Image Files**
- Pattern: `missionmb.com/*.webp`
- Settings:
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 year
  - Browser Cache TTL: 1 year
  - Polish: Lossy

**Rule 4: Font Files**
- Pattern: `missionmb.com/*.woff2`
- Settings:
  - Cache Level: Cache Everything
  - Edge Cache TTL: 1 year
  - Browser Cache TTL: 1 year

### 4. Network Optimization
Navigate to **Network**:

**HTTP/3 (with QUIC)**:
- ✅ Enable (faster connection establishment)

**0-RTT Connection Resumption**:
- ✅ Enable (faster repeat visits)

**IPv6 Compatibility**:
- ✅ Enable

**Pseudo IPv4**:
- ✅ Add header (compatibility)

### 5. Security Settings (Performance Impact)
Navigate to **Security > Settings**:

**Security Level**:
- Set to "Medium" (High can slow down legitimate traffic)

**Challenge Passage**:
- Set to "30 minutes" (reduces repeated challenges)

**Browser Integrity Check**:
- ✅ Enable (but monitor for false positives)

### 6. Transform Rules (Advanced)
Navigate to **Rules > Transform Rules**:

**HTTP Response Header Modifications**:
Create a rule with these headers:
```
Cache-Control: public, max-age=31536000, immutable
Vary: Accept-Encoding
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
```

### 7. DNS Configuration
Navigate to **DNS > Records**:

**Proxy Status**:
- ✅ Ensure main domain (A/AAAA records) show "Proxied" (orange cloud)
- ✅ Ensure www subdomain is "Proxied"

**CNAME Flattening**:
- ✅ Enable "Flatten all CNAMEs"

### 8. Analytics & Monitoring
Navigate to **Analytics & Logs**:

**Web Analytics**:
- ✅ Enable to monitor Core Web Vitals

**Real User Monitoring (RUM)**:
- ✅ Enable for detailed performance metrics

## Advanced Performance Rules

### Transform Rule for Resource Hints
Create a transform rule to add performance headers:

**Rule Name**: "Performance Headers"
**Field**: `http.request.uri.path`
**Operator**: `equals`
**Value**: `/`

**Action**: Modify response header
**Header name**: `Link`
**Value**: 
```
</assets/images/buildings/categorized/commercial/M3.webp>; rel=preload; as=image; fetchpriority=high, <https://fonts.gstatic.com/s/montserrat/v30/JTUSjIg1_i6t8kCHKm459WlhyyTh89Y.woff2>; rel=preload; as=font; type=font/woff2; crossorigin=anonymous
```

### Custom Cache Keys
For dynamic content optimization:

**Rule Name**: "Static Cache Key"
**Field**: `http.request.uri.path`
**Operator**: `contains`
**Value**: `/assets/`

**Action**: Custom cache key
**Cache key**: Ignore query string

## Validation Checklist

After implementing these settings, verify:

1. **Cache Hit Ratio** (Analytics > Caching):
   - Target: 95%+ hit ratio
   - Check after 24-48 hours

2. **Speed Test Results**:
   - Run PageSpeed Insights again
   - Expect scores: Mobile 85+, Desktop 90+

3. **Response Headers** (Browser Dev Tools):
   ```
   cf-cache-status: HIT
   cf-ray: [unique-id]
   cache-control: public, max-age=31536000, immutable
   ```

4. **Performance Metrics** (Cloudflare Analytics):
   - Origin response time: <200ms
   - Edge response time: <50ms
   - Bandwidth savings: 40-60%

## Troubleshooting

### Common Issues:

**Purge Cache if needed**:
- Navigate to **Caching > Configuration**
- Click "Purge Everything" if you see stale content

**Development Mode**:
- Temporarily enable for testing
- Remember to disable for production

**Page Rule Conflicts**:
- Ensure rules are in correct priority order
- More specific patterns should be higher priority

### Monitor These Metrics:
- Cache hit ratio (target: 95%+)
- Origin requests (should decrease significantly)
- Bandwidth usage (should reduce by 40-60%)
- Page load times (should improve by 2-3 seconds)

## Expected Timeline
- **Immediate**: Cache headers and compression take effect
- **1-4 hours**: Global CDN cache population
- **24-48 hours**: Full performance metrics available
- **72 hours**: PageSpeed scores should reflect all optimizations

## Support
If you encounter issues:
1. Check Cloudflare dashboard "Events" for errors
2. Use "Test Speed" tool in Speed > Optimization
3. Monitor Real User Monitoring data
4. Contact Cloudflare support if needed

## Next Steps
After 48 hours, run another PageSpeed Insights test and compare:
- Mobile score should be 85+
- Desktop score should be 90+
- LCP should be under 3.5s
- FCP should be under 2.0s

The combination of our code optimizations + these Cloudflare settings should achieve the target performance improvements.