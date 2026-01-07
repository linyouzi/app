/**
 * 生成固定 URL 的 QR Code
 * 用法: node generate-qr.js https://your-url.com
 */

const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// 从命令行参数获取 URL，如果没有则提示
const url = process.argv[2];

if (!url) {
  console.log('❌ 请提供 URL');
  console.log('用法: node generate-qr.js https://your-url.com');
  console.log('\n示例:');
  console.log('  node generate-qr.js https://your-app.vercel.app');
  process.exit(1);
}

console.log('\n📱 正在生成 QR Code...\n');
console.log(`🔗 URL: ${url}\n`);

// 在终端显示 QR Code
QRCode.toString(url, {
  type: 'terminal',
  errorCorrectionLevel: 'M',
  width: 2,
  margin: 1
}, function (err, qrCode) {
  if (err) {
    console.error('生成 QR Code 失败:', err);
    return;
  }
  
  console.log(qrCode);
  console.log(`\n💡 扫描上面的 QR Code 或访问: ${url}\n`);
  
  // 保存 QR Code 图片
  QRCode.toFile(path.join(process.cwd(), 'qr-code.png'), url, {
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
      console.log('📄 可以打印或分享给老师使用\n');
    }
  });
});

