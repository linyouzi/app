/**
 * 构建 Web 版本并生成 QR Code
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

// 配置你的固定 URL（部署后替换）
const FIXED_URL = process.env.DEPLOY_URL || 'https://your-app.vercel.app';

console.log('🚀 开始构建 Web 版本...\n');

try {
  // 1. 构建 Web 版本
  console.log('📦 正在导出 Web 版本...');
  execSync('npx expo export --platform web --output-dir dist', { stdio: 'inherit' });
  
  console.log('\n✅ Web 版本构建完成！');
  console.log(`📁 输出目录: ${path.join(process.cwd(), 'dist')}\n`);
  
  // 2. 生成 QR Code
  console.log('📱 正在生成 QR Code...');
  QRCode.toString(FIXED_URL, {
    type: 'terminal',
    errorCorrectionLevel: 'M',
    width: 2,
    margin: 1
  }, function (err, qrCode) {
    if (err) {
      console.error('生成 QR Code 失败:', err);
      return;
    }
    
    console.log('\n' + qrCode);
    console.log(`\n🔗 固定 URL: ${FIXED_URL}`);
    console.log('💡 将此 URL 分享给老师，或扫描上面的 QR Code\n');
    
    // 3. 保存 QR Code 图片
    QRCode.toFile(path.join(process.cwd(), 'qr-code.png'), FIXED_URL, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    }, function (err) {
      if (err) {
        console.error('保存 QR Code 图片失败:', err);
      } else {
        console.log('✅ QR Code 图片已保存: qr-code.png');
      }
    });
  });
  
  // 4. 创建部署说明文件
  const deployInfo = `
# 部署信息

## 固定 URL
${FIXED_URL}

## 部署步骤

### Vercel 部署
1. 安装 Vercel CLI: npm install -g vercel
2. 进入 dist 目录: cd dist
3. 部署: vercel --prod

### Netlify 部署
1. 安装 Netlify CLI: npm install -g netlify-cli
2. 进入 dist 目录: cd dist
3. 部署: netlify deploy --prod

### 本地测试
1. 进入 dist 目录: cd dist
2. 安装 serve: npm install -g serve
3. 启动: serve -s .

## QR Code
已生成 QR Code 图片: qr-code.png
可以打印或分享给老师。
  `;
  
  fs.writeFileSync(path.join(process.cwd(), 'DEPLOY_INFO.md'), deployInfo);
  console.log('✅ 部署说明已保存: DEPLOY_INFO.md\n');
  
} catch (error) {
  console.error('❌ 构建失败:', error.message);
  process.exit(1);
}

