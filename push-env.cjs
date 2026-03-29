const { execSync } = require('child_process');
const fs = require('fs');

const envContent = fs.readFileSync('.env', 'utf-8');
const lines = envContent.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));

for (const line of lines) {
  const [key, ...rest] = line.split('=');
  const value = rest.join('=');
  
  if (key && value) {
    console.log(`Adding ${key}...`);
    try {
      execSync(`npx vercel env add ${key} production`, { input: value, encoding: 'utf-8', stdio: ['pipe', 'inherit', 'inherit'] });
    } catch (e) {
      console.error(`Failed to add ${key}`);
    }
  }
}
