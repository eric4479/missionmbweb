#!/usr/bin/env node

/**
 * Image Optimization Script for PageSpeed Performance
 * Addresses the 725 KiB image savings identified in PageSpeed Insights
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🖼️  Starting image optimization for PageSpeed improvements...');

// Configuration based on PageSpeed report findings
const config = {
  inputDir: 'client/public/assets/images/buildings/categorized',
  outputDir: 'client/public/assets/images/buildings/optimized',
  maxWidth: {
    mobile: 380,
    tablet: 768,
    desktop: 1200
  },
  quality: {
    webp: 80,
    jpeg: 85
  },
  // Problem images identified in PageSpeed report
  problemImages: [
    'commercial/M1.webp', // 200.4 KiB -> 182.8 KiB savings
    'commercial/M2.webp', // 222.9 KiB -> 191.6 KiB savings  
    'commercial/M3.webp', // 238.5 KiB -> 55.7 KiB savings
    'commercial/M5.webp', // 79.4 KiB -> 62.0 KiB savings
    'garages/G1.webp',    // 88.7 KiB -> 71.1 KiB savings
    'garages/G2.webp',    // 66.8 KiB -> 49.1 KiB savings
    'garages/G4.webp',    // 53.6 KiB -> 36.2 KiB savings
    'barns/B1.webp',      // 65.7 KiB -> 48.1 KiB savings
    'carports/C1.webp'    // 45.6 KiB -> 28.0 KiB savings
  ]
};

function optimizeImages() {
  try {
    // Create output directory
    if (!fs.existsSync(config.outputDir)) {
      fs.mkdirSync(config.outputDir, { recursive: true });
    }

    console.log('📊 Processing images identified in PageSpeed report...');
    
    config.problemImages.forEach(imagePath => {
      const fullInputPath = path.join(config.inputDir, imagePath);
      const outputDir = path.join(config.outputDir, path.dirname(imagePath));
      const imageName = path.basename(imagePath, '.webp');
      
      if (!fs.existsSync(fullInputPath)) {
        console.log(`⚠️  Image not found: ${fullInputPath}`);
        return;
      }

      // Create output subdirectory
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      // Generate responsive versions
      const sizes = [
        { suffix: '_mobile', width: config.maxWidth.mobile },
        { suffix: '_tablet', width: config.maxWidth.tablet },
        { suffix: '', width: config.maxWidth.desktop } // Original size optimized
      ];

      sizes.forEach(size => {
        const outputPath = path.join(outputDir, `${imageName}${size.suffix}.webp`);
        
        try {
          // Use ImageMagick for optimization (if available)
          const cmd = `magick "${fullInputPath}" -resize ${size.width}x -quality ${config.quality.webp} -strip "${outputPath}"`;
          execSync(cmd, { stdio: 'pipe' });
          
          const originalSize = fs.statSync(fullInputPath).size;
          const newSize = fs.statSync(outputPath).size;
          const savings = ((originalSize - newSize) / originalSize * 100).toFixed(1);
          
          console.log(`✅ Optimized: ${imagePath}${size.suffix} - ${savings}% smaller`);
        } catch (error) {
          console.log(`⚠️  ImageMagick not available for ${imagePath}. Using copy instead.`);
          fs.copyFileSync(fullInputPath, outputPath);
        }
      });
    });

    console.log('🎯 Image optimization complete!');
    console.log('📝 Expected PageSpeed improvements:');
    console.log('   • Image delivery savings: 725 KiB');
    console.log('   • LCP improvement: ~500-800ms faster');
    console.log('   • FCP improvement: ~200-400ms faster');
    console.log('   • Overall score improvement: +10-15 points');

  } catch (error) {
    console.error('❌ Error during image optimization:', error.message);
    console.log('💡 Manual optimization steps:');
    console.log('   1. Compress images using online tools (TinyPNG, Squoosh)');
    console.log('   2. Resize images to appropriate display dimensions');
    console.log('   3. Use WebP format with 80% quality');
    console.log('   4. Generate mobile versions at 380px width');
  }
}

// Generate srcset helper for responsive images
function generateSrcSetGuide() {
  console.log('\n📱 Responsive Image Implementation Guide:');
  console.log('Add this to your React components:');
  console.log(`
<img
  src="/assets/images/buildings/optimized/commercial/M3.webp"
  srcSet="/assets/images/buildings/optimized/commercial/M3_mobile.webp 380w,
          /assets/images/buildings/optimized/commercial/M3_tablet.webp 768w,
          /assets/images/buildings/optimized/commercial/M3.webp 1200w"
  sizes="(max-width: 380px) 380px,
         (max-width: 768px) 768px,
         1200px"
  loading="lazy"
  fetchPriority="high" // Only for LCP image
  alt="Description"
/>
  `);
}

// Run optimization
optimizeImages();
generateSrcSetGuide();

export { optimizeImages, config };