(() => {
  const RELEASES_API = 'https://api.github.com/repos/archweft/releases/releases/latest';
  const DEMO_ORIGIN = 'https://demo.archweft.com';

  const copy = {
    en: {
      navHome: 'Home',
      navFeatures: 'Features',
      navDemo: 'Live Demo',
      navDocs: 'Docs',
      navContact: 'Contact',
      navCta: 'Download',
      copiedBtn: 'Copied',
      ctEyebrow: 'Community & Feedback',
      ctTitle: 'Questions, ideas, or bug reports? Let us know',
      ctLead: 'Every feature request and real-world architecture pain point shapes ArchWeft. Submit a structured message directly to GitHub Issues in one click, or browse our documentation.',
      ctDocsTitle: 'Documentation & Quick Start',
      ctDocsDesc: 'Read the complete guide for .arch/ YAML isolation, Prisma & Mermaid migration, shortcuts, MCP Server setup, and CI PR gates.',
      ctDocsLink: 'Read Docs →',
      ctIssuesTitle: 'Issue Tracker & Roadmap',
      ctIssuesDesc: 'Report bugs, vote on upcoming capabilities, or share how your team uses ArchWeft with Claude Code, Cursor, and Antigravity.',
      ctIssuesLink: 'Open GitHub Issues →',
      ctOrgTitle: 'Downloads & Changelogs',
      ctOrgDesc: 'Follow ArchWeft Releases for desktop installers, standalone MCP/CLI bundles, SHA-256 checksums, and version changelogs. Free for personal use.',
      ctOrgLink: 'Browse Releases →',
      fbTypeLabel: 'Feedback Type',
      fbTypeFeature: 'Feature Request',
      fbTypeBug: 'Bug Report',
      fbTypeQuestion: 'Question / Contact',
      fbTitleLabel: 'Subject',
      fbTitlePh: 'e.g. Support Drizzle ORM schema import',
      fbBodyLabel: 'Details',
      fbBodyPh: 'Describe your use case, expected behavior, or question...',
      fbContactLabel: 'Your GitHub / Email (optional)',
      fbContactPh: '@handle or name@example.com',
      fbHint: 'Opens a pre-filled GitHub Issue in a new tab',
      fbCopyMd: 'Copy Markdown',
      fbSubmit: 'Submit via GitHub →',
      footerTagline: 'Structure as warp, views as weft — local-first architecture woven into Git.',
      footerIssues: 'Issues',
      footerReleases: 'Releases',
    },
    zh: {
      navHome: '首页',
      navFeatures: '核心特性',
      navDemo: '在线 Demo',
      navDocs: '使用文档',
      navContact: '反馈联系',
      navCta: '下载客户端',
      copiedBtn: '已复制',
      ctEyebrow: '社区与反馈',
      ctTitle: '有建议、疑问或 Bug 反馈？欢迎直接留言',
      ctLead: '每一条真实工程痛点都会直接推动 ArchWeft 演进。你可以直接填写下方表单一键生成预填好的 GitHub Issue，或查阅完整中文使用文档。',
      ctDocsTitle: '完整使用文档与快速上手',
      ctDocsDesc: '系统了解 .arch/ 目录物理隔离规范、Prisma 与 Mermaid 迁移、画布快捷键、MCP Server 配置与 CI 门禁。',
      ctDocsLink: '查看使用文档 →',
      ctIssuesTitle: 'GitHub Issues 与路线图',
      ctIssuesDesc: '提交 Bug、参与需求讨论，或分享团队将 ArchWeft 接入 Claude Code / Cursor / Antigravity 的实践。',
      ctIssuesLink: '前往 GitHub Issues →',
      ctOrgTitle: '版本发布与下载',
      ctOrgDesc: '关注 ArchWeft Releases 获取桌面安装包、单文件 MCP/CLI 工具、SHA-256 校验与更新日志。个人用户免费使用。',
      ctOrgLink: '查看版本下载 →',
      fbTypeLabel: '留言类型',
      fbTypeFeature: '功能建议',
      fbTypeBug: '问题反馈',
      fbTypeQuestion: '使用咨询 / 联系',
      fbTitleLabel: '主题',
      fbTitlePh: '例如：希望支持 Drizzle ORM 表结构导入',
      fbBodyLabel: '详细说明',
      fbBodyPh: '描述你的使用场景、期望效果、遇到的问题或想交流的内容…',
      fbContactLabel: '你的 GitHub / 邮箱（可选）',
      fbContactPh: '@username 或 name@example.com',
      fbHint: '提交后将在新标签页打开预填好的 GitHub Issue，确认即可发送',
      fbCopyMd: '复制 Markdown',
      fbSubmit: '前往 GitHub 提交 →',
      footerTagline: '经纬成构，让系统架构与代码共生。',
      footerIssues: '问题反馈',
      footerReleases: '版本下载',
    },
  };

  let currentLang = 'en';
  let currentTheme = 'dark';
  let currentFbType = 'feature';

  const fbMeta = {
    feature: { prefix: '[Feature]', label: 'enhancement' },
    bug: { prefix: '[Bug]', label: 'bug' },
    question: { prefix: '[Question]', label: 'question' },
  };

  function syncDemoLinks() {
    const url = `${DEMO_ORIGIN}/?entry=canvas&lang=${currentLang}&theme=${currentTheme}`;
    ['nav-demo-link', 'footer-demo-link'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    const iconSrc = currentTheme === 'light' ? './assets/icon-light.png' : './assets/icon.png';
    const navIcon = document.getElementById('nav-brand-icon');
    const footerIcon = document.getElementById('footer-brand-icon');
    if (navIcon) navIcon.src = iconSrc;
    if (footerIcon) footerIcon.src = iconSrc;
    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    if (sun && moon) {
      sun.style.display = currentTheme === 'dark' ? 'block' : 'none';
      moon.style.display = currentTheme === 'light' ? 'block' : 'none';
    }
    syncDemoLinks();
    try { localStorage.setItem('archweft-theme', currentTheme); } catch (_) {}
  }

  function applyLang(lang) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    const dict = copy[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      currentLang === 'zh' ? '反馈与联系 — ArchWeft · 织构' : 'Contact & Feedback — ArchWeft · 织构';

    document.querySelectorAll('[data-ct-i18n]').forEach((el) => {
      const key = el.getAttribute('data-ct-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-ct-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-ct-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    syncDemoLinks();
    try { localStorage.setItem('archweft-lang', currentLang); } catch (_) {}
  }

  function buildFeedbackPayload() {
    const meta = fbMeta[currentFbType] || fbMeta.feature;
    const rawTitle = (document.getElementById('fb-title')?.value || '').trim();
    const rawBody = (document.getElementById('fb-body')?.value || '').trim();
    const rawContact = (document.getElementById('fb-contact')?.value || '').trim();
    const title = rawTitle ? `${meta.prefix} ${rawTitle}` : `${meta.prefix} ArchWeft Feedback`;
    const bodyLines = [
      rawBody || '(Please fill in details)',
      '',
      '---',
      `- **Category:** \`${currentFbType}\``,
      ...(rawContact ? [`- **Contact:** ${rawContact}`] : []),
      `- **Source:** ArchWeft Website (\`www.archweft.com/contact.html\`)`,
    ];
    return { title, body: bodyLines.join('\n'), label: meta.label };
  }

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  document.querySelectorAll('.fb-type-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFbType = btn.dataset.fbType || 'feature';
      document.querySelectorAll('.fb-type-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  document.getElementById('feedback-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = buildFeedbackPayload();
    const params = new URLSearchParams({
      title: payload.title,
      body: payload.body,
      labels: payload.label,
    });
    window.open(
      `https://github.com/archweft/releases/issues/new?${params.toString()}`,
      '_blank',
      'noopener,noreferrer',
    );
  });

  document.getElementById('fb-copy-md')?.addEventListener('click', async () => {
    const btn = document.getElementById('fb-copy-md');
    const payload = buildFeedbackPayload();
    const md = `### ${payload.title}\n\n${payload.body}`;
    try {
      await navigator.clipboard.writeText(md);
      if (btn) {
        btn.classList.add('copied');
        btn.textContent = copy[currentLang].copiedBtn;
        window.setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = copy[currentLang].fbCopyMd;
        }, 1600);
      }
    } catch (_) {}
  });

  fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && typeof data.tag_name === 'string') {
        const pill = document.getElementById('nav-version-pill');
        if (pill) {
          pill.textContent = data.tag_name;
          if (typeof data.html_url === 'string') pill.href = data.html_url;
        }
      }
    })
    .catch(() => {});

  const savedTheme = (() => {
    try { return localStorage.getItem('archweft-theme'); } catch (_) { return null; }
  })();
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  const savedLang = (() => {
    try { return localStorage.getItem('archweft-lang'); } catch (_) { return null; }
  })();
  const preferredLang =
    savedLang || (navigator.language && navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en');
  applyLang(preferredLang);
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
