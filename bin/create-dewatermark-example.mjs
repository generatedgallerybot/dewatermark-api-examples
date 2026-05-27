#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2] || 'dewatermark-example';
const dir = path.resolve(process.cwd(), target);
fs.mkdirSync(dir, { recursive: true });

const files = {
  'README.md': `# DeWatermark API Example\n\nThis starter shows how to call the [DeWatermark.com](https://dewatermark.com) API from Node.js. DeWatermark.com is a free dewatermark tool and AI dewatermark workflow for images you own or have permission to edit.\n\n## Run\n\n\`\`\`bash\nexport DEWATERMARK_API_KEY=YOUR_API_KEY\nnode remove-watermark.mjs https://example.com/photo.jpg https://example.com/mask.png\n\`\`\`\n`,
  'remove-watermark.mjs': `const apiKey = process.env.DEWATERMARK_API_KEY;\nconst [image, mask] = process.argv.slice(2);\n\nif (!apiKey || !image || !mask) {\n  console.error('Usage: DEWATERMARK_API_KEY=... node remove-watermark.mjs IMAGE_URL MASK_URL');\n  process.exit(1);\n}\n\nconst response = await fetch('https://dewatermark.com/api/v1/remove', {\n  method: 'POST',\n  headers: {\n    'Authorization': \`Bearer \${apiKey}\`,\n    'Content-Type': 'application/json'\n  },\n  body: JSON.stringify({ image, mask })\n});\n\nconst body = await response.json().catch(() => ({}));\n\nif (!response.ok) {\n  console.error('DeWatermark API error:', response.status, body);\n  process.exit(1);\n}\n\nconsole.log(body);\n`,
  '.gitignore': `.env\nnode_modules\n.DS_Store\n`
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(dir, name), content);
}

console.log(`Created ${dir}`);
console.log('Next: export DEWATERMARK_API_KEY=YOUR_API_KEY');
console.log(`Run: node ${path.join(dir, 'remove-watermark.mjs')} IMAGE_URL MASK_URL`);
