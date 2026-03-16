/* ========================================
   墨菲特的个人博客 - 主脚本
   ======================================== */

// 主题管理
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('theme') || 'dark';
    this.init();
  }

  init() {
    this.applyTheme();
    this.bindEvents();
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    this.updateIcon();
  }

  updateIcon() {
    const icon = document.querySelector('.theme-toggle svg');
    if (icon) {
      if (this.theme === 'dark') {
        icon.innerHTML = '<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="currentColor" fill="none" viewBox="0 0 24 24"></path>';
      } else {
        icon.innerHTML = '<path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="currentColor" fill="none" viewBox="0 0 24 24"></path>';
      }
    }
  }

  toggle() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', this.theme);
    this.applyTheme();
  }

  bindEvents() {
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => this.toggle());
    }
  }
}

// 搜索和筛选
class SearchFilter {
  constructor(posts) {
    this.posts = posts;
    this.filteredPosts = [...posts];
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.init();
  }

  init() {
    this.bindEvents();
    this.renderCategories();
  }

  renderCategories() {
    const categories = ['all', ...new Set(this.posts.map(p => p.category))];
    const container = document.querySelector('.filter-tags');
    if (!container) return;

    container.innerHTML = categories.map(cat => `
      <button class="filter-tag ${cat === 'all' ? 'active' : ''}" data-category="${cat}">
        ${cat === 'all' ? '全部' : cat}
      </button>
    `).join('');
  }

  filter() {
    this.filteredPosts = this.posts.filter(post => {
      const matchCategory = this.activeCategory === 'all' || post.category === this.activeCategory;
      const matchSearch = !this.searchQuery || 
        post.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        post.tags.some(t => t.toLowerCase().includes(this.searchQuery.toLowerCase()));
      return matchCategory && matchSearch;
    });

    this.renderPosts();
  }

  renderPosts() {
    const container = document.querySelector('.posts-grid');
    if (!container) return;

    if (this.filteredPosts.length === 0) {
      container.innerHTML = `
        <div class="no-results" style="grid-column: 1 / -1;">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <p>没有找到相关文章</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.filteredPosts.map((post, index) => `
      <article class="post-card" style="animation-delay: ${index * 0.1}s" onclick="window.location.href='post.html?id=${post.id}'">
        <img src="${post.image || 'assets/default-post.svg'}" alt="${post.title}" class="post-card-image" onerror="this.style.background='var(--bg-secondary)'">
        <div class="post-card-content">
          <div class="post-card-meta">
            <span class="post-card-category">${post.category}</span>
            <span>•</span>
            <span>${this.formatDate(post.date)}</span>
          </div>
          <h3 class="post-card-title">${post.title}</h3>
          <p class="post-card-excerpt">${post.excerpt}</p>
        </div>
        <div class="post-card-footer">
          <div class="post-card-tags">
            ${post.tags.slice(0, 3).map(tag => `<span class="post-card-tag">${tag}</span>`).join('')}
          </div>
          <span>阅读更多 →</span>
        </div>
      </article>
    `).join('');
  }

  formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return '今天';
    if (days === 1) return '昨天';
    if (days < 7) return `${days}天前`;
    if (days < 30) return `${Math.floor(days / 7)}周前`;
    if (days < 365) return `${Math.floor(days / 30)}月前`;
    return `${Math.floor(days / 365)}年前`;
  }

  bindEvents() {
    // 分类筛选
    document.querySelector('.filter-tags')?.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-tag')) {
        document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        this.activeCategory = e.target.dataset.category;
        this.filter();
      }
    });

    // 搜索
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim();
        this.filter();
      });
    }
  }
}

// 导航栏效果
class Navbar {
  init() {
    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener('scroll', () => {
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    });
  }
}

// 回到顶部按钮
class BackToTop {
  init() {
    this.createButton();
    this.bindEvents();
  }

  createButton() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.innerHTML = `
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
    `;
    document.body.appendChild(button);
    this.button = button;
  }

  bindEvents() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        this.button?.classList.add('visible');
      } else {
        this.button?.classList.remove('visible');
      }
    });

    this.button?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// 文章数据加载
async function loadPosts() {
  try {
    const response = await fetch('data/posts.json');
    const posts = await response.json();
    return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (error) {
    console.error('加载文章失败:', error);
    return [];
  }
}

// 初始化
async function init() {
  // 初始化组件
  new ThemeManager();
  new Navbar();
  new BackToTop();

  // 加载文章
  const posts = await loadPosts();
  
  // 只在首页初始化搜索筛选
  if (document.querySelector('.posts-grid')) {
    new SearchFilter(posts);
  }

  // 文章详情页
  if (window.location.pathname.includes('post.html')) {
    loadPostDetail(posts);
  }
}

// 加载文章详情
async function loadPostDetail(allPosts) {
  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');
  
  if (!postId) {
    window.location.href = 'index.html';
    return;
  }

  const post = allPosts.find(p => p.id === postId);
  if (!post) {
    window.location.href = 'index.html';
    return;
  }

  // 更新页面内容
  document.title = `${post.title} | 墨菲特的博客`;
  
  const header = document.querySelector('.post-detail-header');
  if (header) {
    header.innerHTML = `
      <span class="post-detail-category">${post.category}</span>
      <h1 class="post-detail-title">${post.title}</h1>
      <div class="post-detail-meta">
        <span>📅 ${new Date(post.date).toLocaleDateString('zh-CN')}</span>
        <span>👁️ ${post.views || 0} 阅读</span>
        <span>⏱️ ${post.readTime || 5} 分钟</span>
      </div>
    `;
  }

  const content = document.querySelector('.post-detail-content');
  if (content) {
    content.innerHTML = post.content;
  }

  // 添加评论区域（使用 Disqus 示例）
  addComments(post.id);
}

// 添加评论
function addComments(postId) {
  const content = document.querySelector('.post-detail-content');
  if (!content) return;

  const commentsSection = document.createElement('div');
  commentsSection.style.marginTop = '4rem';
  commentsSection.style.paddingTop = '2rem';
  commentsSection.style.borderTop = '1px solid var(--border-color)';
  commentsSection.innerHTML = `
    <h2 style="color: var(--text-primary); margin-bottom: 1.5rem;">💬 评论</h2>
    <div id="disqus_thread"></div>
    <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 1rem;">
      💡 评论功能需要配置 Disqus 或其他评论系统。参考文档启用。
    </p>
  `;
  content.parentNode.appendChild(commentsSection);
}

// 启动
document.addEventListener('DOMContentLoaded', init);
