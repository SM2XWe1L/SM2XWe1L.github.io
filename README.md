# 🗿 墨菲特的个人博客

一个现代科技感风格的静态个人博客，专为 GitHub Pages 部署设计。

## ✨ 特性

- 🎨 **现代科技设计** - 渐变色彩、玻璃拟态、流畅动画
- 🌓 **深色/浅色模式** - 一键切换，自动记忆偏好
- 📱 **响应式布局** - 完美适配手机、平板、桌面
- 🔍 **搜索和筛选** - 按分类、关键词快速查找文章
- 🚀 **极速加载** - 纯静态，无需构建，开箱即用
- 💬 **评论支持** - 预留 Disqus 等评论系统接口

## 📁 目录结构

```
blog-blog/
├── index.html          # 首页
├── about.html          # 关于页面
├── post.html           # 文章详情页模板
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # 交互脚本
├── data/
│   └── posts.json      # 文章数据
├── posts/              # 文章图片（可选）
├── assets/             # 其他资源
└── README.md           # 说明文档
```

## 🚀 快速部署到 GitHub Pages

### 方法一：直接推送

1. **创建 GitHub 仓库**
   ```bash
   # 在 GitHub 创建新仓库，例如：yourname.github.io
   ```

2. **推送代码**
   ```bash
   cd blog-blog
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourname/yourname.github.io.git
   git push -u origin main
   ```

3. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 `main` 分支
   - 保存后等待几分钟，你的博客就上线了！

### 方法二：拖拽部署（最简单）

1. 访问 [Netlify](https://netlify.com) 或 [Vercel](https://vercel.com)
2. 注册/登录账号
3. 直接把 `blog-blog` 文件夹拖拽到部署区域
4. 完成！获得一个免费域名

## 📝 如何添加新文章

编辑 `data/posts.json` 文件，在数组开头添加新文章：

```json
{
  "id": "your-article-id",
  "title": "文章标题",
  "category": "技术",
  "date": "2026-03-16",
  "excerpt": "文章简介，显示在首页卡片上",
  "content": "<h2>正文内容</h2><p>支持 HTML 标签...</p>",
  "tags": ["标签 1", "标签 2"],
  "image": "assets/your-image.jpg",
  "views": 0,
  "readTime": 5
}
```

### 字段说明

| 字段 | 说明 | 必填 |
|------|------|------|
| `id` | 文章唯一标识（用于 URL） | ✅ |
| `title` | 文章标题 | ✅ |
| `category` | 分类（技术/生活/效率/读书等） | ✅ |
| `date` | 发布日期（YYYY-MM-DD） | ✅ |
| `excerpt` | 简介（100 字以内最佳） | ✅ |
| `content` | 正文（支持 HTML） | ✅ |
| `tags` | 标签数组 | ✅ |
| `image` | 封面图路径（可选） | ❌ |
| `views` | 阅读数（可选） | ❌ |
| `readTime` | 预计阅读时间（分钟） | ❌ |

## 🎨 自定义样式

### 修改主题色

编辑 `css/style.css` 中的 CSS 变量：

```css
:root {
  --accent-primary: #6366f1;      /* 主色调 */
  --accent-secondary: #8b5cf6;    /* 辅助色 */
  --accent-gradient: linear-gradient(...);  /* 渐变 */
}
```

### 修改字体

在 HTML 的 `<head>` 中引入新字体，然后更新 `body` 的 `font-family`。

## 🔧 高级配置

### 启用评论系统

#### Disqus

1. 访问 [Disqus](https://disqus.com) 注册并创建站点
2. 获取 `shortname`
3. 编辑 `js/main.js` 中的 `addComments` 函数：

```javascript
function addComments(postId) {
  var disqus_config = function () {
    this.page.identifier = postId;
  };
  
  (function() {
    var d = document, s = d.createElement('script');
    s.src = 'https://YOUR_SHORTNAME.disqus.com/embed.js';
    s.setAttribute('data-timestamp', +new Date());
    (d.head || d.body).appendChild(s);
  })();
}
```

### 添加统计分析

#### Google Analytics

在 HTML 的 `<head>` 中添加：

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 自定义页脚链接

编辑 `index.html`、`about.html`、`post.html` 中的页脚部分，替换为你的社交媒体链接。

## 📱 移动端优化

博客已完全响应式，但可以进一步优化：

1. 添加 PWA 支持（离线访问）
2. 优化触摸交互
3. 添加分享到微信/微博功能

## 🐛 常见问题

### Q: 图片不显示？
A: 确保图片路径正确，相对于 HTML 文件的位置。建议使用 `assets/` 目录存放图片。

### Q: 搜索功能不工作？
A: 确保 `posts.json` 文件格式正确，没有语法错误。

### Q: 如何修改网站标题？
A: 编辑 HTML 文件中的 `<title>` 标签和 `meta` 描述。

### Q: 可以自定义域名吗？
A: 可以！在 GitHub Pages 设置中添加自定义域名，并配置 DNS。

## 📄 许可证

MIT License - 自由使用、修改、分发。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**享受你的博客之旅！** 🎉

如有问题，欢迎联系：your@email.com
