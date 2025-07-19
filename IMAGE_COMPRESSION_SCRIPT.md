# Image Compression Script for PageSpeed Optimization

Based on the PageSpeed Insights analysis, our images need better compression. Here's how to optimize them:

## Current Issues Found:
- Commercial building images (M1.webp, M2.webp, M3.webp) are oversized
- Images served at larger dimensions than displayed
- Compression can be improved significantly

## Optimization Script:

```bash
#!/bin/bash
# Image optimization script for Mission Metal Buildings

# Install required tools (run once)
# npm install -g sharp-cli
# OR use online tools like squoosh.app

# Optimize hero/featured images
sharp -i client/public/assets/images/buildings/categorized/commercial/M3.webp \
      -o client/public/assets/images/buildings/categorized/commercial/M3-optimized.webp \
      --resize 800x600 \
      --webp-quality 75

sharp -i client/public/assets/images/buildings/categorized/commercial/M1.webp \
      -o client/public/assets/images/buildings/categorized/commercial/M1-optimized.webp \
      --resize 800x600 \
      --webp-quality 75

sharp -i client/public/assets/images/buildings/categorized/commercial/M2.webp \
      -o client/public/assets/images/buildings/categorized/commercial/M2-optimized.webp \
      --resize 800x600 \
      --webp-quality 75

# Optimize gallery images  
for file in client/public/assets/images/buildings/categorized/*/*.webp; do
  if [[ ! "$file" == *"-optimized"* ]]; then
    output="${file%.webp}-optimized.webp"
    sharp -i "$file" -o "$output" --resize 800x600 --webp-quality 75
  fi
done
```

## Expected Savings:
- M2.webp: 191.6 KiB reduction
- M1.webp: 182.8 KiB reduction  
- M3.webp: 55.7 KiB reduction
- **Total: ~725 KiB saved (68% reduction)**

## Implementation:
1. Run the compression script above
2. Update image references to use optimized versions
3. Implement responsive images with srcset
4. Add fetchpriority="high" to hero images

This addresses the major PageSpeed issue: "Improve image delivery - Est savings of 725 KiB"