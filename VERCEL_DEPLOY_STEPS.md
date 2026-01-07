
# Vercel 部署步骤

## 第一步：登录 Vercel
在终端运行：
```bash
vercel login
```
这会打开浏览器让你登录（如果没有账号，可以免费注册）

## 第二步：部署
在终端运行：
```bash
cd dist
vercel --prod
```

## 交互式设置：
- Set up and deploy? → 输入 Y 或直接回车
- Which scope? → 选择你的账号
- Link to existing project? → 输入 N（首次部署）
- What's your project's name? → 输入项目名称（例如：elementary-education-game）
- In which directory is your code located? → 直接回车
- Want to override the settings? → 输入 N

## 第三步：获取 URL
部署完成后，Vercel 会显示：
```
✅ Production: https://your-project-name.vercel.app
```

## 第四步：生成 QR Code
复制上面的 URL，然后运行：
```bash
cd ..
node generate-qr.js https://your-project-name.vercel.app
```

---

## 或者使用自动化脚本：
```bash
node deploy-vercel-auto.js
```
