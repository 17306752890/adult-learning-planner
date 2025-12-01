# 成人学习变现规划器

基于 React + Tailwind CSS + Gemini AI 的学习规划工具。

## 功能特性

- 📚 **基本思想** - 成人学习的核心原则
- 🎯 **目标设定** - 倒推式目标规划 + AI 智能拆解
- 🛤️ **阶段路径** - 学习变现四阶段指南
- 🔧 **变现工具** - AI 书单推荐 + 本质因数分解

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 配置 Gemini API Key

在 `src/components/AdultLearningPlanner.jsx` 中找到：

```javascript
const apiKey = ""; // 在此处填入你的 Gemini API Key
```

获取 API Key: https://aistudio.google.com/app/apikey

## 部署到 GitHub Pages

### 方法一：自动部署（推荐）

1. 在 GitHub 上创建新仓库，命名为 `adult-learning-planner`

2. 推送代码到 GitHub：
```bash
git init
git add .
git commit -m "初始化项目"
git branch -M main
git remote add origin https://github.com/你的用户名/adult-learning-planner.git
git push -u origin main
```

3. 在 GitHub 仓库设置中：
   - 进入 **Settings** → **Pages**
   - Source 选择 **GitHub Actions**
   - 等待自动部署完成

4. 访问 `https://你的用户名.github.io/adult-learning-planner/`

### 方法二：手动部署

```bash
npm run build
# 将 dist 目录内容上传到 gh-pages 分支
```

## 技术栈

- ⚛️ React 19
- 🎨 Tailwind CSS 4
- ⚡ Vite 6
- 🤖 Gemini AI API
- 💎 Lucide React Icons

## License

MIT
