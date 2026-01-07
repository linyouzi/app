/**
 * Vercel 部署脚本
 * 自动完成部署流程
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

console.log('🚀 开始部署到 Vercel...\n');

// 检查 dist 目录是否存在
const distPath = path.join(process.cwd(), 'dist');
if (!fs.existsSync(distPath)) {
  console.error('❌ dist 目录不存在，请先运行: npm run build:web');
  process.exit(1);
}

// 检查是否在 dist 目录中有文件
const distFiles = fs.readdirSync(distPath);
if (distFiles.length === 0) {
  console.error('❌ dist 目录为空，请先运行: npm run build:web');
  process.exit(1);
}

console.log('✅ 找到构建文件\n');

// 创建部署说明
const deployInstructions = `
# Vercel 部署步骤

## 第一步：登录 Vercel
在终端运行：
\`\`\`bash
vercel login
\`\`\`
这会打开浏览器让你登录（如果没有账号，可以免费注册）

## 第二步：部署
在终端运行：
\`\`\`bash
cd dist
vercel --prod
\`\`\`

## 交互式设置：
- Set up and deploy? → 输入 Y 或直接回车
- Which scope? → 选择你的账号
- Link to existing project? → 输入 N（首次部署）
- What's your project's name? → 输入项目名称（例如：elementary-education-game）
- In which directory is your code located? → 直接回车
- Want to override the settings? → 输入 N

## 第三步：获取 URL
部署完成后，Vercel 会显示：
\`\`\`
✅ Production: https://your-project-name.vercel.app
\`\`\`

## 第四步：生成 QR Code
复制上面的 URL，然后运行：
\`\`\`bash
cd ..
node generate-qr.js https://your-project-name.vercel.app
\`\`\`

---

## 或者使用自动化脚本：
\`\`\`bash
node deploy-vercel-auto.js
\`\`\`
`;

fs.writeFileSync(path.join(process.cwd(), 'VERCEL_DEPLOY_STEPS.md'), deployInstructions);
console.log('📝 已创建部署说明文件: VERCEL_DEPLOY_STEPS.md\n');

console.log('📋 请按照以下步骤操作：\n');
console.log('1️⃣  登录 Vercel:');
console.log('   vercel login\n');
console.log('2️⃣  部署到 Vercel:');
console.log('   cd dist');
console.log('   vercel --prod\n');
console.log('3️⃣  复制显示的 URL，然后生成 QR Code:');
console.log('   cd ..');
console.log('   node generate-qr.js https://你的vercel-url\n');
console.log('💡 详细说明已保存到: VERCEL_DEPLOY_STEPS.md\n');

