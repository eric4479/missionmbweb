#!/usr/bin/env node

/**
 * Static Site Generation Script for Mission Metal Buildings
 * Converts the React app to static HTML files for cost-effective hosting
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🏗️  Building static website for Mission Metal Buildings...');

// Configuration
const config = {
  buildDir: 'dist/public',
  publicDir: 'client/public',
  routes: [
    '/',
    '/products',
    '/contact', 
    '/gallery',
    '/about',
    '/faq',
    '/metal-garages',
    '/carports',
    '/commercial-buildings',
    '/agricultural-barns',
    '/privacy-policy',
    '/terms-of-service',
    '/accessibility'
  ],
  baseUrl: 'https://missionmb.com'
};

async function buildStatic() {
  try {
    // Step 1: Build the React app
    console.log('📦 Building React application...');
    execSync('npm run build', { stdio: 'inherit' });

    // Step 2: Generate static HTML for each route
    console.log('🎯 Generating static pages...');
    
    // Read the built index.html as template
    const templatePath = path.join(config.buildDir, 'index.html');
    let template = fs.readFileSync(templatePath, 'utf8');

    // Generate pages for each route
    for (const route of config.routes) {
      const routePath = route === '/' ? '/index' : route;
      const outputPath = path.join(config.buildDir, `${routePath}.html`);
      
      // Create directory if needed
      const dir = path.dirname(outputPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      // Customize HTML for each route
      let pageHtml = template;
      
      // Update meta tags based on route
      const metaData = getRouteMetaData(route);
      pageHtml = updateMetaTags(pageHtml, metaData);
      
      // Write the page
      fs.writeFileSync(outputPath, pageHtml);
      console.log(`✅ Generated ${route} -> ${outputPath}`);
    }

    // Step 3: Copy public assets
    console.log('📋 Copying static assets...');
    copyRecursive(config.publicDir, config.buildDir);

    // Step 4: Generate deployment files
    console.log('🚀 Generating deployment configuration...');
    generateDeploymentFiles();

    console.log('✨ Static build complete! Ready for deployment to:');
    console.log('  • Netlify (drag & drop dist folder)');
    console.log('  • Vercel (vercel --prod)');
    console.log('  • GitHub Pages (upload dist contents)');
    console.log('  • Any static hosting service');
    console.log('\n💰 Cost: $0-5/month vs $15-50/month for server hosting');

  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

function getRouteMetaData(route) {
  const metaMap = {
    '/': {
      title: 'Mission Metal Buildings | Premium Steel Structures in Florida',
      description: 'Custom steel buildings, carports, garages, and commercial structures in Florida. Quality construction, competitive pricing, and expert installation.',
      keywords: 'metal buildings florida, steel structures, carports, garages, commercial buildings'
    },
    '/products': {
      title: 'Metal Building Products | Steel Structures Florida',
      description: 'Explore our range of metal buildings including garages, carports, commercial structures, and agricultural barns in Florida.',
      keywords: 'metal garages, steel carports, commercial buildings, agricultural barns'
    },
    '/contact': {
      title: 'Contact Mission Metal Buildings | Get Free Quote',
      description: 'Contact us for a free quote on your metal building project. Expert consultation and competitive pricing in Florida.',
      keywords: 'metal building quote, contact, florida steel buildings'
    },
    '/gallery': {
      title: 'Metal Building Gallery | Completed Projects Florida',
      description: 'View our portfolio of completed metal building projects including garages, carports, and commercial structures.',
      keywords: 'metal building gallery, completed projects, florida steel structures'
    },
    '/about': {
      title: 'About Mission Metal Buildings | Steel Construction Experts',
      description: 'Learn about Mission Metal Buildings, Florida\'s premier steel construction company with years of experience.',
      keywords: 'about mission metal buildings, steel construction company, florida'
    }
  };

  return metaMap[route] || metaMap['/'];
}

function updateMetaTags(html, metaData) {
  return html
    .replace(/<title>.*?<\/title>/, `<title>${metaData.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/g, `$1${metaData.description}$2`)
    .replace(/(<meta name="keywords" content=")[^"]*(")/g, `$1${metaData.keywords}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/g, `$1${metaData.title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/g, `$1${metaData.description}$2`);
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const files = fs.readdirSync(src);
    files.forEach(file => {
      copyRecursive(path.join(src, file), path.join(dest, file));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

function generateDeploymentFiles() {
  // Netlify _redirects file for SPA routing
  const redirects = `
# Netlify redirects for Mission Metal Buildings
/*    /index.html   200

# Force HTTPS
http://missionmb.com/*    https://missionmb.com/:splat  301!
http://www.missionmb.com/*    https://missionmb.com/:splat  301!

# API redirects (if needed for forms)
/api/contact    https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse  302
`.trim();

  fs.writeFileSync(path.join(config.buildDir, '_redirects'), redirects);

  // Vercel configuration
  const vercelConfig = {
    "version": 2,
    "builds": [
      {
        "src": "**/*",
        "use": "@vercel/static"
      }
    ],
    "routes": [
      {
        "src": "/(.*)",
        "dest": "/index.html"
      }
    ]
  };

  fs.writeFileSync(
    path.join(config.buildDir, 'vercel.json'), 
    JSON.stringify(vercelConfig, null, 2)
  );

  // GitHub Pages workflow
  const ghPages = `
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: node static-build.js
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
`.trim();

  const workflowDir = path.join(config.buildDir, '.github', 'workflows');
  if (!fs.existsSync(workflowDir)) {
    fs.mkdirSync(workflowDir, { recursive: true });
  }
  fs.writeFileSync(path.join(workflowDir, 'deploy.yml'), ghPages);

  console.log('📝 Generated deployment files:');
  console.log('  • _redirects (Netlify)');
  console.log('  • vercel.json (Vercel)');
  console.log('  • .github/workflows/deploy.yml (GitHub Pages)');
}

// Run the build
buildStatic();