/**
 * Raffaello Documentation Site - Static Frontend Application
 * Features: i18n, routing, markdown rendering, code highlighting
 * No backend required - works with static hosting (Vercel, GitHub Pages, etc.)
 */

// ============================================
// Static Document Configuration
// ============================================
const docsConfig = [
  { id: 'readme', title: 'Overview', titleZh: '概览', file: 'docs/README.md' },
  { id: 'quickstart', title: 'Quick Start', titleZh: '快速开始', file: 'docs/QUICKSTART.md' },
  { id: 'architecture', title: 'Architecture', titleZh: '架构', file: 'docs/ARCHITECTURE.md' },
  { id: 'workflows', title: 'Workflows', titleZh: '工作流', file: 'docs/WORKFLOWS.md' },
  { id: 'cli-reference', title: 'CLI Reference', titleZh: 'CLI 参考', file: 'docs/CLI-REFERENCE.md' },
  { id: 'design', title: 'Design', titleZh: '设计文档', file: 'docs/DESIGN.md' },
  { id: 'comparison', title: 'Comparison', titleZh: '对比', file: 'docs/COMPARISON.md' },
  { id: 'runbook', title: 'Runbook', titleZh: '运维手册', file: 'docs/RAFFAELLO-RUNBOOK.md' }
];

// ============================================
// Internationalization (i18n)
// ============================================
const i18n = {
  en: {
    'nav.home': 'Home',
    'nav.docs': 'Documentation',
    'hero.badge': 'AI-Powered Development',
    'hero.title1': 'Parallel Development',
    'hero.title2': 'at Scale',
    'hero.description': 'Raffaello orchestrates multiple AI agents to implement features in parallel, reducing development time from hours to minutes while maintaining code quality.',
    'hero.getStarted': 'Get Started',
    'hero.learnMore': 'Learn More',
    'features.title': 'Core Features',
    'features.parallel.title': 'Parallel Execution',
    'features.parallel.description': 'Execute multiple stories simultaneously, reducing total development time by 3-5x.',
    'features.agents.title': 'Multi-Agent System',
    'features.agents.description': 'Specialized agents for planning, coding, reviewing, and testing work together seamlessly.',
    'features.merge.title': 'Smart Merging',
    'features.merge.description': 'Intelligent conflict resolution with AUTO, AI, and MANUAL strategies.',
    'features.workflow.title': 'Flexible Workflows',
    'features.workflow.description': 'Choose from simple, standard, or full-stack workflows based on your needs.',
    'architecture.title': 'Three-Layer Architecture',
    'architecture.subtitle': 'Raffaello uses a three-layer architecture for efficient parallel processing',
    'comparison.title': 'Why Raffaello?',
    'cta.title': 'Ready to Speed Up Your Development?',
    'cta.description': 'Get started with Raffaello in minutes and experience the power of parallel AI development.',
    'cta.button': 'Read the Quick Start Guide',
    'sidebar.title': 'Documentation',
    'toc.title': 'On This Page',
    'footer.text': 'Built with AI, for AI-powered development',
    'footer.docs': 'Documentation'
  },
  zh: {
    'nav.home': '首页',
    'nav.docs': '文档',
    'hero.badge': 'AI 驱动开发',
    'hero.title1': '大规模',
    'hero.title2': '并行开发',
    'hero.description': 'Raffaello 协调多个 AI Agent 并行实现功能，将开发时间从数小时缩短到几分钟，同时保持代码质量。',
    'hero.getStarted': '快速开始',
    'hero.learnMore': '了解更多',
    'features.title': '核心特性',
    'features.parallel.title': '并行执行',
    'features.parallel.description': '同时执行多个 Story，将总开发时间减少 3-5 倍。',
    'features.agents.title': '多 Agent 系统',
    'features.agents.description': '专门的 Agent 负责规划、编码、审查和测试，无缝协作。',
    'features.merge.title': '智能合并',
    'features.merge.description': '使用 AUTO、AI 和 MANUAL 策略进行智能冲突解决。',
    'features.workflow.title': '灵活工作流',
    'features.workflow.description': '根据需求选择简单、标准或全栈工作流。',
    'architecture.title': '三层架构',
    'architecture.subtitle': 'Raffaello 使用三层架构实现高效的并行处理',
    'comparison.title': '为什么选择 Raffaello？',
    'cta.title': '准备好加速您的开发了吗？',
    'cta.description': '几分钟内开始使用 Raffaello，体验 AI 并行开发的强大功能。',
    'cta.button': '阅读快速开始指南',
    'sidebar.title': '文档',
    'toc.title': '本页目录',
    'footer.text': '为 AI 驱动开发而生',
    'footer.docs': '文档'
  }
};

// ============================================
// Application State
// ============================================
const state = {
  currentLang: localStorage.getItem('lang') || 'en',
  currentTheme: localStorage.getItem('theme') || 'light',
  currentPage: 'home',
  currentDoc: null,
  docs: docsConfig
};

// ============================================
// DOM Elements
// ============================================
const elements = {
  langSwitch: document.getElementById('langSwitch'),
  themeToggle: document.getElementById('themeToggle'),
  homeSection: document.getElementById('homeSection'),
  docsSection: document.getElementById('docsSection'),
  sidebar: document.getElementById('sidebar'),
  sidebarNav: document.getElementById('sidebarNav'),
  sidebarToggle: document.getElementById('sidebarToggle'),
  article: document.getElementById('article'),
  breadcrumb: document.getElementById('breadcrumb'),
  tocNav: document.getElementById('tocNav')
};

// ============================================
// Initialize Application
// ============================================
function init() {
  // Apply saved preferences
  applyLanguage(state.currentLang);
  applyTheme(state.currentTheme);

  // Render sidebar
  renderSidebar();

  // Setup event listeners
  setupEventListeners();

  // Handle initial route (hash-based for static hosting)
  handleRoute();
}

// ============================================
// Language Functions
// ============================================
function applyLanguage(lang) {
  state.currentLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  localStorage.setItem('lang', lang);

  // Update all i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  // Update sidebar if docs loaded
  renderSidebar();
}

function toggleLanguage() {
  const newLang = state.currentLang === 'en' ? 'zh' : 'en';
  applyLanguage(newLang);
}

// ============================================
// Theme Functions
// ============================================
function applyTheme(theme) {
  state.currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

function toggleTheme() {
  const newTheme = state.currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(newTheme);
}

// ============================================
// Navigation Functions (Hash-based for static hosting)
// ============================================
function navigate(page, docId = null) {
  state.currentPage = page;
  state.currentDoc = docId;

  // Update URL hash (works with static hosting)
  if (page === 'home') {
    window.location.hash = '';
  } else {
    window.location.hash = `#/docs/${docId || 'readme'}`;
  }

  // Update view
  updateView();
}

function handleRoute() {
  const hash = window.location.hash;

  if (!hash || hash === '#' || hash === '#/') {
    state.currentPage = 'home';
    state.currentDoc = null;
  } else if (hash.startsWith('#/docs/')) {
    state.currentPage = 'docs';
    state.currentDoc = hash.replace('#/docs/', '') || 'readme';
  } else {
    state.currentPage = 'home';
    state.currentDoc = null;
  }

  updateView();
}

function updateView() {
  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.nav === state.currentPage) {
      link.classList.add('active');
    }
  });

  if (state.currentPage === 'home') {
    elements.homeSection.style.display = 'block';
    elements.docsSection.style.display = 'none';
  } else {
    elements.homeSection.style.display = 'none';
    elements.docsSection.style.display = 'flex';
    loadDoc(state.currentDoc || 'readme');
  }

  // Scroll to top
  window.scrollTo(0, 0);
}

// ============================================
// Document Functions (Static file loading)
// ============================================
function renderSidebar() {
  const html = state.docs.map(doc => {
    const title = state.currentLang === 'zh' ? doc.titleZh : doc.title;
    const isActive = state.currentDoc === doc.id ? 'active' : '';
    return `<a href="#" class="sidebar-link ${isActive}" data-doc="${doc.id}">${title}</a>`;
  }).join('');

  elements.sidebarNav.innerHTML = html;

  // Add click listeners
  elements.sidebarNav.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = link.dataset.doc;
      navigate('docs', docId);
    });
  });
}

async function loadDoc(docId) {
  elements.article.innerHTML = '<div class="loading"></div>';

  try {
    // Find document config
    const docConfig = state.docs.find(d => d.id === docId);
    if (!docConfig) {
      elements.article.innerHTML = `<h1>Document not found</h1><p>The document "${docId}" does not exist.</p>`;
      return;
    }

    // Fetch markdown file directly
    const response = await fetch(docConfig.file);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const content = await response.text();

    // Configure marked
    marked.setOptions({
      highlight: function(code, lang) {
        if (lang && hljs.getLanguage(lang)) {
          return hljs.highlight(code, { language: lang }).value;
        }
        return hljs.highlightAuto(code).value;
      },
      breaks: true,
      gfm: true
    });

    // Render markdown
    elements.article.innerHTML = marked.parse(content);

    // Update sidebar active state
    elements.sidebarNav.querySelectorAll('.sidebar-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.doc === docId) {
        link.classList.add('active');
      }
    });

    // Update breadcrumb
    const title = state.currentLang === 'zh' ? docConfig.titleZh : docConfig.title;
    elements.breadcrumb.innerHTML = `<a href="#" data-nav="home">Home</a><span>/</span><span>${title}</span>`;

    // Generate TOC
    generateTOC();

    // Highlight code blocks
    document.querySelectorAll('pre code').forEach(block => {
      hljs.highlightElement(block);
    });

  } catch (error) {
    console.error('Failed to load document:', error);
    elements.article.innerHTML = '<h1>Error</h1><p>Failed to load document. Please try again.</p>';
  }
}

function generateTOC() {
  const headings = elements.article.querySelectorAll('h2, h3');
  const tocHtml = [];

  headings.forEach((heading, index) => {
    const id = `heading-${index}`;
    heading.id = id;
    const level = heading.tagName.toLowerCase();
    tocHtml.push(`<a href="#${id}" class="toc-${level}">${heading.textContent}</a>`);
  });

  elements.tocNav.innerHTML = tocHtml.join('');

  // Add smooth scroll
  elements.tocNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================
// Event Listeners
// ============================================
function setupEventListeners() {
  // Language switch
  elements.langSwitch.addEventListener('click', toggleLanguage);

  // Theme toggle
  elements.themeToggle.addEventListener('click', toggleTheme);

  // Navigation links
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.nav;
      const docId = link.dataset.doc;
      navigate(page, docId);
    });
  });

  // Sidebar toggle (mobile)
  if (elements.sidebarToggle) {
    elements.sidebarToggle.addEventListener('click', () => {
      elements.sidebar.classList.toggle('open');
    });
  }

  // Hash change (browser back/forward)
  window.addEventListener('hashchange', handleRoute);

  // Close sidebar when clicking outside (mobile)
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 900) {
      if (!elements.sidebar.contains(e.target) && !e.target.closest('.sidebar-toggle')) {
        elements.sidebar.classList.remove('open');
      }
    }
  });
}

// ============================================
// Start Application
// ============================================
document.addEventListener('DOMContentLoaded', init);
