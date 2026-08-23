#!/usr/bin/env node
/*
  Converts SVGs in public/images to PNGs.
  Uses @resvg/resvg-js to rasterize SVG reliably without system binaries.
*/

const fs = require('fs');
const path = require('path');

async function main() {
  const svgDir = path.join(process.cwd(), 'public', 'images');
  const outDir = svgDir;

  if (!fs.existsSync(svgDir)) {
    console.error(`Missing directory: ${svgDir}`);
    process.exit(1);
  }

  const { Resvg } = require('@resvg/resvg-js');

  const files = fs.readdirSync(svgDir).filter((f) => f.toLowerCase().endsWith('.svg'));
  if (files.length === 0) {
    console.log('No SVG files found in public/images');
    return;
  }

  const width = 512;


  for (const file of files) {
    const svgPath = path.join(svgDir, file);
    const pngName = file.replace(/\.svg$/i, '.png');
    const pngPath = path.join(outDir, pngName);

    let svg = fs.readFileSync(svgPath, 'utf8');

    // Fix common malformed entity issues that can break resvg.
    // Example: `Community & Social` uses raw '&' instead of `&amp;`.
    svg = svg.replace(/&(?![a-zA-Z]+;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;');

    const resvg = new Resvg(
      svg,
      {
        fitTo: {
          mode: 'width',
          value: width,
        },
      }
    );


    const pngData = resvg.render();
    fs.writeFileSync(pngPath, pngData.asPng());

    console.log(`Converted: ${file} -> ${pngName}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

