# 小學三年級教育遊戲 App

## 專案概述
這是一個針對小學三年級學生的教育遊戲應用程式，包含數學和英文學習內容，支援康軒和南一版本的教材。

## 功能需求
1. **教材版本**：康軒、南一版本
2. **學習內容**：小學三年級數學、英文
3. **平台**：App版本（支援iOS和Android）
4. **離線功能**：完整離線支援，無需網路連線即可使用

## 🚀 快速開始：如何使用 Cursor 獲得架構建議

### 📖 完整指南
**👉 請先閱讀：[如何請 Cursor 給出架構和建議](./docs/how-to-ask-cursor.md)**

這個文件包含：
- ✅ 針對你專案的**現成提問範例**（可直接複製使用）
- ✅ 架構設計、遊戲設計、技術實作等各類問題範例
- ✅ 提問技巧和最佳實踐
- ✅ 實際操作步驟

### 快速方法

#### 方法一：使用 AI 對話 (Ctrl+L / Cmd+L)
1. **按 `Ctrl+L`** (Windows) 或 **`Cmd+L`** (Mac) 開啟對話
2. **複製以下問題**，貼上並發送：

```
我正在開發一個小學三年級教育遊戲app，需求如下：
1. 支援康軒、南一兩個版本的教材
2. 包含數學和英文兩個科目
3. 必須支援完整離線功能
4. 目標使用者是8-9歲兒童

請幫我設計整體技術架構，包括：
- 推薦的技術棧（框架、資料庫、狀態管理）
- 系統分層架構
- 各模組的職責劃分
- 離線儲存方案
- 教材版本管理策略

請提供具體的實作建議和程式碼範例。
```

#### 方法二：使用 Composer (Ctrl+I / Cmd+I)
1. **選取相關文件**（如 `docs/architecture.md`）
2. **按 `Ctrl+I`** 開啟 Composer
3. **輸入**：
   ```
   請分析這個專案的架構，並提供優化建議
   ```

#### 方法三：在程式碼中留下註解
```typescript
// TODO: 如何優化這個離線資料儲存機制？
// 需要考慮：資料同步、快取策略、版本控制
```
然後選取這段程式碼，按 `Ctrl+L` 詢問 Cursor。

## 專案結構
```
app/
├── docs/                      # 文件資料夾
│   ├── architecture.md        # 架構設計文件
│   ├── requirements.md        # 需求文件
│   └── how-to-ask-cursor.md   # ⭐ 如何請 Cursor 給建議（必讀！）
├── src/                       # 原始碼
│   ├── core/                  # 核心功能
│   ├── games/                 # 遊戲模組
│   ├── content/               # 教材內容
│   └── storage/               # 離線儲存
├── tests/                     # 測試檔案
└── README.md                  # 本文件
```

## 技術架構建議

### 前端框架選擇
- **React Native** 或 **Flutter**：跨平台開發，一套程式碼支援iOS和Android
- **Expo** (React Native生態系)：快速開發和部署

### 離線儲存方案
- **SQLite**：結構化資料儲存（題目、答案、進度）
- **AsyncStorage** (React Native) 或 **SharedPreferences** (Flutter)：簡單鍵值對儲存
- **Realm**：更強大的離線資料庫

### 教材內容管理
- JSON格式儲存題目和答案
- 版本控制：區分康軒和南一版本
- 內容更新機制：支援未來擴充

## 開發階段

### 階段一：需求分析與架構設計
- [x] 建立專案結構
- [ ] 詳細需求文件
- [ ] 技術架構設計
- [ ] UI/UX設計

### 階段二：核心功能開發
- [ ] 離線儲存系統
- [ ] 教材內容管理系統
- [ ] 遊戲引擎基礎架構

### 階段三：遊戲開發
- [ ] 數學遊戲模組
- [ ] 英文遊戲模組
- [ ] 進度追蹤系統

### 階段四：測試與優化
- [ ] 單元測試
- [ ] 整合測試
- [ ] 效能優化
- [ ] 使用者測試

## 如何與 Cursor 討論和優化

### 1. 提出具體問題
不要只說「這個不好」，要說：
- 「這個函數的效能可以優化嗎？目前處理1000筆資料需要3秒」
- 「這個離線儲存機制在資料量大時會變慢，有什麼更好的方案？」

### 2. 要求程式碼審查
```
請審查這個檔案，找出：
- 潛在的bug
- 效能問題
- 程式碼品質問題
- 安全性問題
```

### 3. 要求重構建議
```
這個模組的程式碼太複雜了，請建議如何重構：
- 如何拆分函數
- 如何改善可讀性
- 如何提升可維護性
```

### 4. 要求最佳實踐
```
請告訴我在React Native中實現離線功能的最佳實踐：
- 資料同步策略
- 錯誤處理
- 使用者體驗考量
```

## 🎮 已實現的功能

### ✅ 核心架構
- [x] 離線儲存系統（SQLite）
- [x] 內容管理系統（支援康軒/南一版本）
- [x] 遊戲引擎基礎架構
- [x] 數學遊戲引擎
- [x] 英文遊戲引擎
- [x] 遊戲化機制（關卡、獎勵、進度追蹤）
- [x] 狀態管理（Zustand）
- [x] 示例資料（康軒和南一版本）

### 📦 專案結構

```
src/
├── core/                    # 核心模組
│   ├── StorageManager.ts   # 離線儲存管理
│   ├── ContentManager.ts   # 內容管理
│   ├── GameEngine.ts       # 遊戲引擎基礎
│   ├── GameManager.ts      # 遊戲化管理
│   └── AppInitializer.ts   # 應用程式初始化
├── games/                   # 遊戲模組
│   ├── MathGame.ts         # 數學遊戲
│   └── EnglishGame.ts      # 英文遊戲
├── store/                   # 狀態管理
│   └── gameStore.ts        # Zustand store
├── data/                    # 資料
│   └── sampleQuestions.ts  # 示例題目
└── types/                   # 類型定義
    └── index.ts
```

## 🚀 快速開始

### 📱 查看界面（推薦）

**最快的方式 - 使用 Expo Go：**

1. **安裝 Expo Go App**
   - iOS: App Store 搜尋 "Expo Go"
   - Android: Google Play 搜尋 "Expo Go"

2. **安裝依賴並啟動**
   ```bash
   npm install
   npm start
   ```

3. **掃描 QR Code**
   - 使用 Expo Go App 掃描終端機顯示的 QR Code
   - 等待應用程式載入

4. **查看界面**
   - 主選單：選擇開始遊戲、查看進度、設定
   - 遊戲畫面：選擇科目、回答題目、查看分數
   - 進度畫面：查看學習統計和星星數
   - 設定畫面：切換教材版本、調整音效

**詳細說明請查看下方「快速開始」章節**

### 💻 程式碼使用

```typescript
import { AppInitializer } from './src/core/AppInitializer';

const app = new AppInitializer();
await app.initialize();
```

詳細使用說明請查看 [架構設計文件](./docs/architecture.md)

## 📚 文件

- [架構設計](./docs/architecture.md) - 詳細的架構設計
- [需求文件](./docs/requirements.md) - 完整的需求規格
- [如何提問 Cursor](./docs/how-to-ask-cursor.md) - 學習如何有效使用 Cursor

## 🔧 技術棧

- **框架**: React Native + Expo
- **語言**: TypeScript
- **資料庫**: SQLite (expo-sqlite)
- **狀態管理**: Zustand
- **導航**: React Navigation

## ✨ 特色功能

1. **完整離線支援** - 所有資料儲存在本地，無需網路
2. **雙版本支援** - 同時支援康軒和南一教材
3. **遊戲化設計** - 關卡系統、獎勵機制、進度追蹤
4. **高效能查詢** - 使用多層索引和快取優化查詢速度
5. **模組化架構** - 易於擴充和維護

## 📝 下一步行動

1. **🏗️ 檢視架構文件**：查看 [`docs/architecture.md`](./docs/architecture.md) 了解詳細架構
2. **💻 開始開發 UI**：根據架構開始實作 React Native 介面
3. **🔄 持續優化**：使用 Cursor 的 AI 功能持續討論和優化
4. **📱 測試 App**：在實際裝置上測試功能

## 💬 與 Cursor 討論和優化

使用 Cursor 的 AI 功能進行討論：
- 在對話中提出問題（按 `Ctrl+L`）
- 在程式碼中留下註解詢問
- 使用 Composer（按 `Ctrl+I`）進行大規模重構討論

查看 [`docs/how-to-ask-cursor.md`](./docs/how-to-ask-cursor.md) 學習如何有效提問。
