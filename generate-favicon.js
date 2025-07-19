
#!/usr/bin/env node

/**
 * Generate favicon.ico from SVG logo
 */

const fs = require('fs');
const path = require('path');

// Create a simple ICO file generator
function createIcoFromSvg() {
  const svgContent = `<svg width="32" height="32" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M28.5 5L5 20V40H52V20L28.5 5Z" fill="#13315C" stroke="#ffffff" stroke-width="1"/>
  <path d="M29 15L15 24V40H43V24L29 15Z" fill="#134074" stroke="#ffffff" stroke-width="1"/>
</svg>`;

  // For now, we'll create a simple HTML file that can be used to generate the ICO
  // In a production environment, you'd use a tool like sharp or imagemagick
  const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <title>Favicon Generator</title>
    <style>
        body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
        .favicon-preview { width: 32px; height: 32px; border: 1px solid #ccc; margin: 10px 0; }
        .instructions { background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0; }
    </style>
</head>
<body>
    <h1>Mission Metal Buildings - Favicon Generator</h1>
    <div class="favicon-preview">${svgContent}</div>
    
    <div class="instructions">
        <h3>To create favicon.ico:</h3>
        <ol>
            <li>Right-click on the icon above and "Save image as" → save as PNG</li>
            <li>Go to <a href="https://www.favicon.cc/" target="_blank">favicon.cc</a> or <a href="https://realfavicongenerator.net/" target="_blank">realfavicongenerator.net</a></li>
            <li>Upload the PNG file</li>
            <li>Download the generated favicon.ico</li>
            <li>Place it in client/public/favicon.ico</li>
        </ol>
        <p><strong>Or use this SVG directly - modern browsers support SVG favicons!</strong></p>
    </div>
    
    <div style="display: none;">${svgContent}</div>
</body>
</html>`;

  fs.writeFileSync('favicon-generator.html', htmlContent);
  console.log('✅ Created favicon-generator.html');
  console.log('📝 Open favicon-generator.html in your browser to generate ICO file');
  console.log('🎨 SVG favicon already created at client/public/favicon.svg');
}

createIcoFromSvg();
