# 网页版部署指南

## 方案一：使用 Expo Tunnel（推荐，快速）

### 启动 Tunnel 模式
```bash
npx expo start --tunnel
```

### 优点
- ✅ 快速启动，无需配置
- ✅ 自动生成固定 URL（通过 ngrok）
- ✅ 可以在任何网络环境下访问
- ✅ 自动生成 QR Code

### 缺点
- ⚠️ 免费版有连接数限制
- ⚠️ URL 每次启动可能不同（除非使用付费版）

---

## 方案二：部署到静态网站托管（永久固定 URL）

### 选项 A：Vercel（推荐）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **构建 Web 版本**
   ```bash
   npx expo export:web
   ```

3. **部署**
   ```bash
   cd web-build
   vercel --prod
   ```

4. **获得固定 URL**
   - 格式：`https://your-project.vercel.app`
   - 可以自定义域名

### 选项 B：Netlify

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **构建并部署**
   ```bash
   npx expo export:web
   cd web-build
   netlify deploy --prod
   ```

3. **获得固定 URL**
   - 格式：`https://your-project.netlify.app`

### 选项 C：GitHub Pages

1. **构建 Web 版本**
   ```bash
   npx expo export:web
   ```

2. **推送到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Deploy web version"
   git remote add origin your-repo-url
   git push -u origin main
   ```

3. **在 GitHub 设置 Pages**
   - Settings → Pages
   - Source: `web-build` 文件夹
   - 获得 URL：`https://username.github.io/repo-name`

---

## 方案三：使用 ngrok 获得固定域名（付费）

1. **注册 ngrok 账号**
   - 访问：https://ngrok.com
   - 注册并获取 authtoken

2. **配置固定域名**
   ```bash
   ngrok config add-authtoken YOUR_TOKEN
   ngrok http 8081 --domain=your-fixed-domain.ngrok.io
   ```

3. **启动 Expo**
   ```bash
   npx expo start --localhost
   ```

---

## 生成固定 QR Code

### 方法一：使用脚本生成
```bash
node show-qr.js https://your-fixed-url.com
```

### 方法二：在线生成
1. 访问：https://www.qr-code-generator.com
2. 输入你的固定 URL
3. 下载 QR Code 图片
4. 可以打印或分享给老师

---

## 推荐方案

**对于快速演示：**
- 使用 `npx expo start --tunnel`
- 生成 QR Code 分享给老师

**对于长期使用：**
- 部署到 Vercel 或 Netlify
- 获得固定 URL
- 生成固定 QR Code
- 分享给所有老师

---

## 注意事项

1. **数据库问题**：Web 版本使用 IndexedDB（浏览器本地存储），数据不会同步
2. **功能限制**：某些原生功能在 Web 上可能不可用
3. **性能**：Web 版本可能比原生应用稍慢

