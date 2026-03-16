# 🏃 快速开始指南

## 本地预览

### 方法一：使用 VS Code Live Server（推荐）

1. 在 VS Code 中打开 `blog-blog` 文件夹
2. 安装 **Live Server** 扩展
3. 右键 `index.html` → **Open with Live Server**
4. 浏览器自动打开，实时预览

### 方法二：使用 Python

```powershell
cd blog-blog
python -m http.server 8080
```

然后访问：http://localhost:8080

### 方法三：使用 Node.js

```powershell
# 安装 serve
npm install -g serve

# 启动服务
serve blog-blog
```

然后访问：http://localhost:3000

---

## 添加第一篇文章

编辑 `data/posts.json`，在数组开头添加：

```json
{
  "id": "my-first-post",
  "title": "我的第一篇文章",
  "category": "技术",
  "date": "2026-03-16",
  "excerpt": "这是我的第一篇文章简介...",
  "content": "<h2>正文开始</h2><p>在这里写你的内容...</p>",
  "tags": ["标签 1", "标签 2"],
  "image": "assets/default-post.svg",
  "views": 0,
  "readTime": 5
}
```

保存后刷新页面即可看到新文章！

---

## 自定义内容

### 1. 修改个人信息

编辑 `about.html`：
- 替换个人简介
- 更新技术栈
- 修改联系方式

### 2. 修改主题色

编辑 `css/style.css`，找到 `:root` 部分：

```css
:root {
  --accent-primary: #6366f1;      /* 主色 - 改成你喜欢的颜色 */
  --accent-secondary: #8b5cf6;    /* 辅助色 */
}
```

### 3. 添加封面图片

将图片放入 `assets/` 目录，然后在 `posts.json` 中引用：

```json
"image": "assets/your-image.jpg"
```

---

## 部署上线

参考 [DEPLOY.md](DEPLOY.md) 详细部署指南。

**最快方式：**
1. 在 GitHub 创建仓库 `你的用户名.github.io`
2. 推送代码
3. 启用 GitHub Pages
4. 完成！

---

## 常用命令

```powershell
# 初始化 Git
git init
git add .
git commit -m "更新博客"

# 推送到 GitHub
git remote add origin https://github.com/用户名/用户名.github.io.git
git push -u origin main

# 查看 Git 状态
git status
```

---

**开始创作吧！** ✍️
