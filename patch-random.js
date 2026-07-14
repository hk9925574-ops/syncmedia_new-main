const fs = require('fs');
const path = require('path');

const filesToPatch = [
  "src/components/effects/Particles.tsx",
  "src/components/particles/Particles.tsx",
  "src/components/scenes/Scene10Measurement.tsx",
  "src/components/scenes/Scene11Solutions.tsx",
  "src/components/scenes/Scene2Universe.tsx",
  "src/components/worlds/FloatingDust.tsx"
];

for (const file of filesToPatch) {
  const fullPath = path.join(process.cwd(), file);
  if (!fs.existsSync(fullPath)) continue;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  if (content.includes('Math.random')) {
    content = content.replace(/Math\.random/g, 'rand');
    // Add import right after use client or at the top
    if (content.includes('"use client";')) {
      content = content.replace('"use client";', '"use client";\nimport { rand } from "@/lib/math";');
    } else {
      content = 'import { rand } from "@/lib/math";\n' + content;
    }
    fs.writeFileSync(fullPath, content);
    console.log(`Patched ${file}`);
  }
}
