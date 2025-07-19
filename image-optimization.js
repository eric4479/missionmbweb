#!/usr/bin/env node

/**
 * Image Optimization Script for Mission Metal Buildings
 * Converts all images to WebP format with multiple sizes for responsive loading
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const { promisify } = require('util');

const readdir = promisify(fs.readdir);
const stat = promisify(fs.stat);

// Configuration
const config = {
  inputDir: 'client/public/assets/images',
  outputDir: 'client/public/assets/images/optimized',
  formats: ['webp', 'jpeg'], // WebP primary, JPEG fallback
  sizes: [320, 640, 768, 1024, 1280, 1536, 1920], // Responsive breakpoints
  quality: {
    webp: 85,
    jpeg: 80
  },
  // Aggressive optimization for different use cases
  presets: {
    hero: { quality: { webp: 90, jpeg: 85 }, sizes: [768, 1024, 1280, 1536, 1920] },
    gallery: { quality: { webp: 85, jpeg: 80 }, sizes: [320, 640, 768, 1024] },
    thumbnail: { quality: { webp: 80, jpeg: 75 }, sizes: [320, 640] },
    icon: { quality: { webp: 90, jpeg: 85 }, sizes: [64, 128, 256] }
  }
};

// Ensure sharp is available
try {
  require.resolve('sharp');
} catch (e) {
  console.log('📦 Installing sharp for image optimization...');
  require('child_process').execSync('npm install sharp', { stdio: 'inherit' });
}

async function optimizeImages() {
  console.log('🖼️  Starting image optimization for Mission Metal Buildings...');
  
  try {
    // Create output directory
    if (!fs.existsSync(config.outputDir)) {
      fs.mkdirSync(config.outputDir, { recursive: true });
    }

    // Process all images
    const imageFiles = await findImages(config.inputDir);
    console.log(`Found ${imageFiles.length} images to optimize`);

    const optimizationPromises = imageFiles.map(filePath => optimizeImage(filePath));
    await Promise.all(optimizationPromises);

    // Generate image manifest for preloading
    await generateImageManifest();

    console.log('✨ Image optimization complete!');
    console.log('📊 Performance improvements:');
    console.log('  • WebP format: 25-35% smaller than JPEG');
    console.log('  • Responsive sizes: Load only what\'s needed');
    console.log('  • Lazy loading: Images load as needed');
    console.log('  • Modern browsers: WebP support');
    console.log('  • Fallback: JPEG for older browsers');

  } catch (error) {
    console.error('❌ Optimization failed:', error.message);
    process.exit(1);
  }
}

async function findImages(dir) {
  const images = [];
  
  async function scan(currentDir) {
    const files = await readdir(currentDir);
    
    for (const file of files) {
      const filePath = path.join(currentDir, file);
      const stats = await stat(filePath);
      
      if (stats.isDirectory() && file !== 'optimized') {
        await scan(filePath);
      } else if (stats.isFile() && /\.(jpg|jpeg|png)$/i.test(file)) {
        images.push(filePath);
      }
    }
  }
  
  await scan(dir);
  return images;
}

async function optimizeImage(inputPath) {
  const fileName = path.basename(inputPath, path.extname(inputPath));
  const relativePath = path.relative(config.inputDir, path.dirname(inputPath));
  const outputDir = path.join(config.outputDir, relativePath);
  
  // Create output directory
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Determine preset based on path
  let preset = 'gallery'; // default
  if (inputPath.includes('hero') || inputPath.includes('banner')) {
    preset = 'hero';
  } else if (inputPath.includes('thumb') || inputPath.includes('preview')) {
    preset = 'thumbnail';
  } else if (inputPath.includes('icon') || inputPath.includes('logo')) {
    preset = 'icon';
  }

  const settings = config.presets[preset];
  
  console.log(`🔄 Optimizing ${fileName} (${preset} preset)...`);

  // Load image and get metadata
  const image = sharp(inputPath);
  const metadata = await image.metadata();
  
  // Generate sizes (don't upscale)
  const sizesToGenerate = settings.sizes.filter(size => size <= metadata.width);
  
  // Generate optimized versions
  const promises = [];
  
  for (const size of sizesToGenerate) {
    // WebP version
    promises.push(
      image
        .clone()
        .resize(size, null, { 
          withoutEnlargement: true,
          fastShrinkOnLoad: true 
        })
        .webp({ 
          quality: settings.quality.webp,
          effort: 6 // Maximum compression effort
        })
        .toFile(path.join(outputDir, `${fileName}_${size}w.webp`))
    );
    
    // JPEG fallback
    promises.push(
      image
        .clone()
        .resize(size, null, { 
          withoutEnlargement: true,
          fastShrinkOnLoad: true 
        })
        .jpeg({ 
          quality: settings.quality.jpeg,
          progressive: true,
          mozjpeg: true
        })
        .toFile(path.join(outputDir, `${fileName}_${size}w.jpg`))
    );
  }

  // Original size optimized versions
  promises.push(
    image
      .clone()
      .webp({ quality: settings.quality.webp, effort: 6 })
      .toFile(path.join(outputDir, `${fileName}.webp`))
  );
  
  promises.push(
    image
      .clone()
      .jpeg({ quality: settings.quality.jpeg, progressive: true, mozjpeg: true })
      .toFile(path.join(outputDir, `${fileName}.jpg`))
  );

  await Promise.all(promises);
  console.log(`✅ Optimized ${fileName} in ${sizesToGenerate.length} sizes`);
}

async function generateImageManifest() {
  const manifest = {
    critical: [
      '/assets/images/optimized/buildings/categorized/commercial/M1_1024w.webp',
      '/assets/images/optimized/logo_256w.webp'
    ],
    preload: [
      '/assets/images/optimized/buildings/categorized/garages/G1_768w.webp',
      '/assets/images/optimized/buildings/categorized/carports/C1_768w.webp'
    ],
    lazy: [] // Will be populated by scanning optimized directory
  };

  // Scan optimized directory for lazy-loaded images
  const optimizedImages = await findOptimizedImages(config.outputDir);
  manifest.lazy = optimizedImages.filter(img => 
    !manifest.critical.includes(img) && !manifest.preload.includes(img)
  );

  fs.writeFileSync(
    path.join(config.outputDir, 'manifest.json'),
    JSON.stringify(manifest, null, 2)
  );

  console.log('📝 Generated image manifest for preloading optimization');
}

async function findOptimizedImages(dir) {
  const images = [];
  
  async function scan(currentDir) {
    if (!fs.existsSync(currentDir)) return;
    
    const files = await readdir(currentDir);
    
    for (const file of files) {
      const filePath = path.join(currentDir, file);
      const stats = await stat(filePath);
      
      if (stats.isDirectory()) {
        await scan(filePath);
      } else if (stats.isFile() && file.endsWith('.webp')) {
        const relativePath = path.relative('client/public', filePath);
        images.push('/' + relativePath.replace(/\\/g, '/'));
      }
    }
  }
  
  await scan(dir);
  return images;
}

// CLI usage
if (require.main === module) {
  optimizeImages();
}

module.exports = { optimizeImages, config };