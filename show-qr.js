const QRCode = require('qrcode');

// 从命令行参数获取 URL，如果没有则使用默认值
const url = process.argv[2] || 'exp://192.168.1.100:8081';

console.log('\n📱 Expo QR Code Generator\n');
console.log('URL:', url);
console.log('\n');

// 在终端中生成二维码
QRCode.toString(url, {
  type: 'terminal',
  errorCorrectionLevel: 'M',
  width: 2,
  margin: 1
}, function (err, qrCode) {
  if (err) {
    console.error('生成二维码失败:', err);
    return;
  }
  console.log(qrCode);
  console.log('\n💡 使用 Expo Go 扫描上面的二维码\n');
});

