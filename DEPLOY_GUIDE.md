# 🚀 部署指南 - 生成固定网页和 QR Code

## ✅ 已完成
- ✅ Web 版本已构建完成（`dist` 目录）
- ✅ QR Code 生成工具已准备就绪

## 📋 部署步骤

### 第一步：登录 Vercel

在终端中运行：
```bash
vercel login
```

这会：
1. 打开浏览器让你登录 Vercel 账号
2. 如果没有账号，可以免费注册：https://vercel.com

### 第二步：部署到 Vercel

```bash
cd dist
vercel --prod
```

**交互式设置：**
- `Set up and deploy?` → 输入 `Y` 或直接回车
- `Which scope?` → 选择你的账号
- `Link to existing project?` → 输入 `N`（首次部署）
- `What's your project's name?` → 输入项目名称（例如：`elementary-education-game`）
- `In which directory is your code located?` → 直接回车（当前目录）
- `Want to override the settings?` → 输入 `N`

### 第三步：获取固定 URL

部署完成后，Vercel 会显示：
```
✅ Production: https://your-project-name.vercel.app
```

**复制这个 URL！**

### 第四步：生成固定 QR Code

返回项目根目录：
```bash
cd ..
```

使用你的固定 URL 生成 QR Code：
```bash
node generate-qr.js https://your-project-name.vercel.app
```

这会：
- ✅ 在终端显示 QR Code
- ✅ 生成 `qr-code.png` 图片文件
- ✅ 可以打印或分享给老师

---

## 🎯 快速命令总结

```bash
# 1. 登录（只需一次）
vercel login

# 2. 部署
cd dist
vercel --prod

# 3. 复制显示的 URL，然后生成 QR Code
cd ..
node generate-qr.js https://你的vercel-url.vercel.app
```

---

## 📱 分享给老师

部署完成后，你可以：

1. **分享 URL**：直接发送 `https://your-project-name.vercel.app` 给老师
2. **分享 QR Code**：发送 `qr-code.png` 图片，老师扫描即可访问
3. **打印 QR Code**：打印 `qr-code.png`，老师用手机扫描

---

## 🔄 更新部署

如果修改了代码，重新部署：

```bash
# 1. 重新构建
npm run build:web

# 2. 重新部署
cd dist
vercel --prod
```

---

## 💡 提示

- **免费额度**：Vercel 免费版足够使用
- **固定 URL**：部署后的 URL 是永久的，不会改变
- **自动 HTTPS**：Vercel 自动提供 HTTPS 支持
- **全球 CDN**：自动分发到全球，访问速度快

---

## 🆘 如果遇到问题

1. **登录问题**：确保已注册 Vercel 账号
2. **部署失败**：检查 `dist` 目录是否存在
3. **URL 无法访问**：等待几分钟让部署完成

---

## 📞 需要帮助？

如果部署过程中遇到任何问题，告诉我具体的错误信息，我会帮你解决！

