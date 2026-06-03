# MyMusic - 汽水音乐风格播放器

基于 [lx-music-mobile](https://github.com/lyswhut/lx-music-mobile) 二次开发的音乐播放器。

## 项目目标

- **UI 样式**：参考汽水音乐的设计风格
- **核心功能**：完全复用 lx-music-mobile 的音乐源、播放器、数据同步等功能
- **双平台**：Android（优先）+ iOS（后续）

## 技术栈

- React Native 0.73
- Redux（状态管理）
- react-native-navigation（导航）
- react-native-track-player（播放器）

## 开发环境设置

```bash
cd E:\workspace\AndroidStudioProjects\lx-music-custom
npm install

# Android
npm run dev        # 开发模式
npm run pack:android  # 打包 release

# 清理
npm run clear
```

## 项目结构（重点改造区域）

```
src/
├── theme/               # 🎨 主题系统（改色重点）
│   ├── Colors.js        # 颜色常量
│   ├── themes/
│   │   ├── createThemes.js  # 主题定义（新增汽水音乐主题）
│   │   └── themes.ts        # 自动生成的主题数据
│   └── Typography.js    # 字体排版
├── screens/             # 📱 页面（UI 改造重点）
│   ├── Home/            # 主页（搜索、排行、歌单、我的）
│   ├── PlayDetail/      # 播放详情页
│   ├── SonglistDetail/  # 歌单详情
│   └── Comment/         # 评论页
├── components/          # 🧩 公共组件
├── core/                # ⚙️ 核心逻辑（不改）
│   ├── player/          # 播放器核心
│   └── ...
├── store/               # 📦 Redux store
├── plugins/             # 🔌 音乐源插件
├── navigation/          # 🧭 导航配置
└── utils/               # 🔧 工具函数
```

## 改造范围

### ✅ 需要改的（UI 层）
- [x] 新增汽水音乐主题配色（`createThemes.js`）
- [ ] 应用名/包名
- [ ] 主页底部导航改为 Tab 式（汽水风格）
- [ ] 播放详情页布局改为全屏沉浸式
- [ ] 搜索页面样式
- [ ] 歌单列表卡片式布局
- [ ] 播放控制栏迷你播放器样式
- [ ] 颜色圆角等细节

### ❌ 不改的（核心功能层）
- 音乐源插件系统（`src/plugins/`）
- 播放器核心（`src/core/`）
- 数据同步（`src/store/`）
- 网络请求/音频处理
- 自定义源导入功能

## 汽水音乐设计参考

### 配色
- 主色：`#FF5E48`（活力橙红）
- 背景：`#FFF8F5`（暖白色）
- 文字：`#333333`（深灰）
- 次要文字：`#999999`
- 分割线：`#F0F0F0`
- 强调色：`#FF8C42`（橙色）、`#FFD166`（黄色）

### 布局特点
- 底部 Tab 导航（发现、我的、视频→可改为排行）
- 圆角卡片式列表
- 大圆角按钮
- 全屏播放页（唱片旋转动画）
- 渐变色背景

## 当前状态

- [x] 项目 clone 到 `E:\workspace\AndroidStudioProjects\lx-music-custom`
- [x] 新增汽水音乐主题配色
- [ ] npm install 完成后生成主题
- [ ] 首次 Android 编译测试
- [ ] UI 逐步改造

## iOS 支持说明

lx-music-mobile 官方不支持 iOS，部分原生模块没有 iOS 实现：
- `react-native-file-system`（作者 fork 版）
- `react-native-local-media-metadata`（作者 fork 版）

要做 iOS 版本需要：
1. 在 Mac 上开发（Xcode）
2. 替换/补齐不支持 iOS 的原生模块
3. 配置 iOS 签名和权限

**建议**：先完成 Android 版本，再处理 iOS。
