# 🚀 博客部署指南

## 方法一：GitHub Pages（推荐）

### 步骤 1：创建 GitHub 仓库

1. 访问 [GitHub](https://github.com)
2. 点击右上角 **+** → **New repository**
3. 仓库名填写：`你的用户名.github.io`（例如：`mofeite.github.io`）
4. 选择 **Public**
5. 点击 **Create repository**

### 步骤 2：推送代码

打开终端（PowerShell 或 Git Bash），进入博客目录：

```powershell
cd C:\Users\31560\.openclaw\workspace\blog-blog

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "🎉 初始化博客"

# 重命名分支为 main
git branch -M main

# 添加远程仓库（替换为你的 GitHub 用户名）
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git

# 推送
git push -u origin main
```

### 步骤 3：启用 GitHub Pages

1. 进入仓库的 **Settings** → **Pages**
2. **Source** 选择 **GitHub Actions**（推荐）或 **Deploy from a branch**
3. 如果选择分支部署：
   - Branch: `main`
   - Folder: `/ (root)`
4. 点击 **Save**

### 步骤 4：访问你的博客

等待 2-5 分钟，然后访问：
```
https://你的用户名.github.io
```

---

## 方法二：Netlify（最简单）

### 步骤 1：注册 Netlify

访问 [Netlify](https://netlify.com) 并注册账号（可用 GitHub 登录）

### 步骤 2：拖拽部署

1. 登录后点击 **Add new site** → **Deploy manually**
2. 直接把 `blog-blog` 文件夹拖拽到上传区域
3. 等待上传完成

### 步骤 3：获取域名

部署完成后，Netlify 会给你一个免费域名：
```
https://随机名称.netlify.app
```

### 步骤 4：自定义域名（可选）

1. 进入 **Site settings** → **Domain management**
2. 点击 **Add custom domain**
3. 输入你的域名并按提示配置 DNS

---

## 方法三：Vercel

### 步骤 1：注册 Vercel

访问 [Vercel](https://vercel.com) 并注册账号

### 步骤 2：导入项目

1. 点击 **Add New** → **Project**
2. 选择 **Import Git Repository**
3. 选择你的博客仓库
4. 点击 **Deploy**

### 步骤 3：完成

等待部署完成，获得域名：
```
https://你的项目名.vercel.app
```

---

## 🎨 自定义配置

### 修改网站标题和描述

编辑 `index.html`：

```html
<title>你的博客名称 | 你的标语</title>
<meta name="description" content="你的博客描述">
```

### 修改页脚链接

编辑所有 HTML 文件中的页脚部分：

```html
<ul class="footer-links">
  <li><a href="https://github.com/你的用户名" target="_blank">GitHub</a></li>
  <li><a href="https://twitter.com/你的账号" target="_blank">Twitter</a></li>
  <li><a href="mailto:你的邮箱">Email</a></li>
</ul>
```

### 修改关于页面

编辑 `about.html`，替换为你的个人信息：

```html
<h2>👋 你好，我是 XXX</h2>
<p>你的个人简介...</p>
```

### 添加文章

编辑 `data/posts.json`，在数组**开头**添加新文章：

```json
{
  "id": "new-article",
  "title": "新文章标题",
  "category": "技术",
  "date": "2026-03-16",
  "excerpt": "文章简介...",
  "content": "<h2>正文</h2><p>内容...</p>",
  "tags": ["标签 1", "标签 2"],
  "image": "assets/default-post.svg",
  "views": 0,
  "readTime": 5
}
```

---

## 🔧 常见问题

### Q: 推送后页面没更新？
A: 等待几分钟，GitHub Pages 需要时间构建。可以查看 **Actions** 标签页查看部署状态。

### Q: 图片不显示？
A: 确保图片路径相对于 HTML 文件正确。检查文件名大小写（Linux 区分大小写）。

### Q: 如何绑定自定义域名？
A: 
1. 在域名提供商处添加 CNAME 记录指向 `你的用户名.github.io`
2. 在仓库中添加 `CNAME` 文件，内容为你的域名
3. 在 GitHub Pages 设置中确认域名

### Q: 如何启用 HTTPS？
A: GitHub Pages、Netlify、Vercel 都默认提供 HTTPS，无需额外配置。

### Q: 如何添加统计代码？
A: 在 HTML 的 `<head>` 标签内添加统计代码（如 Google Analytics、百度统计）。

---

## 📊 添加网站统计

### Google Analytics

```html
<!-- 在 <head> 中添加 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 百度统计

```html
<!-- 在 <head> 中添加 -->
<script>
var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?你的统计 ID";
  var s = document.getElementsByTagName("script")[0]; 
  s.parentNode.insertBefore(hm, s);
})();
</script>
```

---

## ✅ 部署检查清单

- [ ] 修改了网站标题和描述
- [ ] 更新了关于页面个人信息
- [ ] 替换了页脚的社交媒体链接
- [ ] 添加了至少一篇文章
- [ ] 测试了所有页面链接
- [ ] 检查了移动端显示效果
- [ ] 添加了网站统计（可选）
- [ ] 配置了自定义域名（可选）

---

**部署完成后，你的博客就上线啦！** 🎉

如有问题，欢迎查看 [README.md](README.md) 或提交 Issue。
