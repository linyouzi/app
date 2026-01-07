# Web 构建问题解决方案

## 问题
`expo-sqlite` 在 Web 平台上需要 `wa-sqlite.wasm` 文件，但构建时找不到该文件。

## 解决方案

### 方案一：使用 Tunnel 模式（推荐，快速演示）

这是最简单的方法，不需要构建 Web 版本：

```bash
npx expo start --tunnel
```

这会：
- ✅ 生成一个可以通过任何网络访问的 URL
- ✅ 自动显示 QR Code
- ✅ 老师可以在手机上用 Expo Go 扫描查看
- ✅ 不需要构建 Web 版本

**生成固定 QR Code：**
```bash
# 启动 tunnel 后，复制显示的 URL
node generate-qr.js https://your-tunnel-url.ngrok.io
```

---

### 方案二：修复 Web 构建（需要手动处理）

如果确实需要 Web 版本，需要：

1. **检查 expo-sqlite 版本**
   ```bash
   npm list expo-sqlite
   ```

2. **可能需要降级或使用其他 SQLite 库**
   - 考虑使用 `@expo/metro-runtime` 的 Web 支持
   - 或使用 `idb` (IndexedDB) 作为 Web 的替代方案

3. **创建 Web 适配层**
   - 为 Web 平台创建使用 IndexedDB 的 StorageManager
   - 在 `App.tsx` 中根据平台选择不同的 StorageManager

---

### 方案三：使用 Expo EAS Build（生产环境）

对于生产环境，建议使用 Expo 的 EAS Build：

```bash
npm install -g eas-cli
eas build --platform web
```

---

## 推荐方案

**对于演示给老师看：**
- ✅ 使用 `npx expo start --tunnel`
- ✅ 生成 QR Code 分享
- ✅ 老师用手机扫描即可查看

**对于正式部署：**
- 考虑使用 Expo EAS Build
- 或修复 Web 构建问题后部署到 Vercel/Netlify

