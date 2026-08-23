Steps to convert SVG assets to PNG

1) Install dependency:
   npm i -D @resvg/resvg-js

2) Run conversion:
   node scripts/convert-svgs-to-png.js

3) It generates PNG files next to the SVGs in:
   public/images/

4) Update any references in src/ to use the generated *.png files.

