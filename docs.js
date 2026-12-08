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
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      tocTitle: 'Documentation',
      toc1: '1. Quick Start',
      toc2: '2. .arch/ Layout & Isolation',
      toc3: '3. Cold Start & Migration',
      toc4: '4. Canvas & Shortcuts',
      toc5: '5. AI & MCP Server',
      toc6: '6. CLI & CI PR Gate',
      toc7: '7. Cloud Sync & Teams',
      heroKicker: 'ArchWeft · 织构 User Guide',
      heroTitle: 'Documentation',
      heroLead: 'Everything you need to install ArchWeft, weave deterministic .arch/ architecture files into Git, migrate existing repos, and connect Claude Code, Cursor, or Antigravity via MCP.',
      s1Title: '1. Quick Start',
      s1Intro: 'ArchWeft runs completely local-first with zero cloud account required. Download the desktop installer for Windows, macOS, or Linux from GitHub Releases and open any code repository directly.',
      s1Li1: '<strong>Open an existing code repo:</strong> Click <code>Open Local Repo</code> on Projects Home. If the directory has no <code>.arch/</code> folder yet, ArchWeft asks for explicit confirmation before creating a clean skeleton.',
      s1Li2: '<strong>Create in Default Workspace:</strong> New local projects save automatically into your Default Workspace Root (<code>Documents/ArchWeft</code> for new setups, configurable under Settings → Workspace &amp; Storage).',
      s1Li3: '<strong>Import existing assets directly:</strong> Click <code>Import Assets</code> on Projects Home to generate a live architecture or ER project immediately from Prisma Schema, Mermaid, Docker Compose, SQL DDL, or OpenAPI / Protobuf.',
      s1Callout: '<strong>Tip:</strong> All desktop changes write atomically (<code>tmp → sync_all → rename</code>) with SHA-256 self-echo suppression and 150ms bidirectional hot reload, so you can edit YAML in your code editor and drag cards on canvas simultaneously.',
      s2Title: '2. .arch/ Layout & Model / View Physical Isolation',
      s2Intro: 'ArchWeft enforces strict physical separation between semantic architecture truth (Warp) and visual canvas layouts (Weft). Every YAML file uses UTF-8 LF, 2-space indentation, ASCII-sorted map keys, and rounded coordinates so Git diffs stay clean and idempotent.',
      s2Rule1: 'Editing an entity\'s <code>name</code>, <code>tech</code>, <code>spec</code>, or table columns dirties <strong>only</strong> <code>model/*.yaml</code>.',
      s2Rule2: 'Dragging nodes, adjusting orthogonal waypoints, or running Auto Layout dirties <strong>only</strong> the active <code>views/*.view.yaml</code>.',
      s2Rule3: 'Panning and zooming the canvas are transient viewport actions and <strong>never</strong> trigger disk writes or Git diffs.',
      s3Title: '3. Cold Start, Repo Scanning & Migration',
      s3Intro: 'Bootstrap an architecture map from your existing repository without manual redrawing. Auto-discovered candidates land in .arch/staging/candidates.yaml with high / medium / low confidence so your formal model stays clean until reviewed.',
      tSource: 'Source Asset',
      tFiles: 'Supported Files',
      tBehavior: 'What ArchWeft Extracts',
      csRowPrisma: 'Models, enums, @id/@unique/@map/@@map columns, and @relation foreign keys. Re-imports preserve existing table Entity.id and ER coordinates.',
      csRowMermaid: 'Strips Markdown fences and migrates flowchart/graph (subgraphs → domains), erDiagram, and sequenceDiagram into live editable views.',
      csRowK8s: 'Services, datastores, caches, queues, and env-var dependency edges into Staging candidates.',
      csRowSql: 'Bidirectional PostgreSQL CREATE TABLE sync plus endpoint & Protobuf message field drift detection.',
      csRowManifest: 'Infers backend frameworks and DB/cache/MQ drivers while strictly skipping pure frontend or tooling manifests.',
      csRowSource: 'Static extraction of Spring Boot, NestJS, FastAPI, Go, and Express endpoints, downstream RPC/HTTP calls, and datastore access.',
      s4Title: '4. Canvas Modeling & Keyboard Shortcuts',
      s4Intro: 'Single-click selects a node without cluttering the viewport; double-click opens the floating inspector. Global shortcuts automatically mute whenever focus is inside any text input or editor.',
      tShortcut: 'Shortcut',
      tAction: 'Action',
      scK: 'Open global Command Palette (search entities, columns, flows, views, commands)',
      scTools: 'Switch interaction tool: Select (V) / Connect (L) / Freehand Sketch (P)',
      scN: 'Open quick create-node menu at canvas center',
      scTab: 'Spawn a connected downstream node from the selected entity',
      scF2: 'Inline rename the selected node card',
      scShift: 'Marquee multi-select on blank canvas; axis + grid lock when dragging nodes',
      scDG: 'Duplicate selected nodes (D) or wrap selected nodes in a VisualGroup (G)',
      scZ: 'Dual-track Model / View undo (Shift+Z or Cmd/Ctrl+Y to redo)',
      scNav: 'Fit view (0), toggle Left Nav ([), toggle Minimap (M), toggle Zen Mode (Z)',
      scArrows: 'Step backward / forward in Flow Lens or Sequence view',
      scX: 'Toggle hidden Routing X-Ray overlay (obstacle inflation & sparse visibility grid)',
      s5Title: '5. AI Collaboration & Local MCP Server',
      s5Intro: 'ArchWeft includes a zero-dependency local MCP Server exposing 32 architecture tools, 5 built-in Prompts, and arch:// resources. Configure transports, individual tool toggles, and per-project permissions in Desktop → Settings → MCP Server.',
      s5Callout: '<strong>Security &amp; Zero Repo Pollution:</strong> Tool switches, project visibility, and permission levels (<code>read_only</code>, <code>safe_write</code>, <code>full_access</code>) are persisted in user-level <code>~/.arch-workbench/mcp-policy.json</code> with instant hot reload and local audit logs.',
      s6Title: '6. Standalone CLI & CI PR Gate',
      s6Intro: 'Download the single-file arch-cli.mjs (~1.0 MB, zero dependencies, Node.js 18+) from GitHub Releases to automate scanning, contract validation, semantic diffs, PR reports, blast-radius analysis, and RFC doc exports in CI.',
      s7Title: '7. Cloud Sync, Team Collaboration & Self-Hosted Node',
      s7Intro: 'ArchWeft stays 100% local-first by default, with optional cloud sync and team collaboration when you sign in via GitHub OAuth or Email.',
      s7Li1: '<strong>Account &amp; Profile:</strong> Sign in with GitHub (supports multi-account selection) or Email OTP/password. Sessions renew automatically over a 30-day rolling window, and you can customize your circular avatar and display name anytime from the top-right account menu.',
      s7Li2: '<strong>Team Workspaces &amp; RBAC:</strong> Create organizations, invite teammates with scoped roles (<code>owner</code> / <code>editor</code> / <code>viewer</code>), and push workspaces with optimistic revision locking (409 conflict diff).',
      s7Li3: '<strong>Revisions, Comments &amp; Read-Only Shares:</strong> Browse cloud revision history with visual canvas diff and one-click non-destructive rollback, discuss nodes via threaded review comments, or publish read-only share links (pinned to a revision or live-tracking).',
      s7Li4: '<strong>Self-Hosted BYO Sync Node (RS256 JWKS):</strong> Configure a custom sync endpoint in <code>Settings → Workspace &amp; Storage</code>. Your self-hosted node verifies Official Auth tokens via <code>AUTH_JWKS_URL=https://cloud.archweft.com/.well-known/jwks.json</code> with zero shared secret.',
      s6NeedHelp: 'Need help or want to request a new importer / rule type? <a href="./contact.html" style="color: var(--sky); font-weight: 600;">Leave us feedback →</a>',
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
      copyBtn: '复制',
      copiedBtn: '已复制',
      tocTitle: '文档目录',
      toc1: '1. 快速开始',
      toc2: '2. .arch/ 目录与物理隔离',
      toc3: '3. 冷启动扫描与存量迁移',
      toc4: '4. 画布建模与快捷键',
      toc5: '5. AI 协作与 MCP Server',
      toc6: '6. 独立 CLI 与 CI 门禁',
      toc7: '7. 云同步、团队协作与自有源',
      heroKicker: 'ArchWeft · 织构 使用指南',
      heroTitle: '使用文档',
      heroLead: '涵盖桌面端安装、.arch/ 确定性目录规范、Prisma / Mermaid 仓库冷启动迁移、画布极速建模快捷键、32 工具本地 MCP Server 与 CI PR 门禁完整参考。',
      s1Title: '1. 快速开始',
      s1Intro: 'ArchWeft 完全本地优先运行，无需注册云端账号。从 GitHub Releases 下载对应系统安装包后，即可直接打开任意本地代码仓库。',
      s1Li1: '<strong>打开已有代码仓：</strong> 在项目主页点击 <code>打开本地目录</code>。若目录尚无 <code>.arch/</code>，织构会在你显式确认后才创建最小合法骨架，绝不静默改写文件。',
      s1Li2: '<strong>在默认工作空间新建：</strong> 桌面端新建本地项目会自动落盘至全局默认工作空间（新环境默认为 <code>Documents/ArchWeft</code>，可在「设置 → 工作区与存储」自定义）。',
      s1Li3: '<strong>从工程资产直接导入：</strong> 在主页点击 <code>导入工程资产</code>，直接粘贴或上传 Prisma Schema、Mermaid、Docker Compose、SQL DDL 或 OpenAPI / Protobuf 一键出图。',
      s1Callout: '<strong>提示：</strong> 桌面端全部写入采用 Rust 原子落盘（<code>tmp → sync_all → rename</code>）与 SHA-256 防自写回声，配合 150ms 双向热重载，支持在 IDE 改 YAML 与在画布拖拽节点实时联动。',
      s2Title: '2. .arch/ 目录规范与 Model / View 物理隔离',
      s2Intro: 'ArchWeft 严格执行语义模型（经）与排版视图（纬）的物理分仓。所有 YAML 均为 UTF-8 LF、2 空格缩进、Map 键 ASCII 升序与坐标取整，确保 Git Diff 极简且幂等。',
      s2Rule1: '修改实体的 <code>name</code>、<code>tech</code>、<code>spec</code> 或表字段时，<strong>仅脏标</strong> <code>model/*.yaml</code>。',
      s2Rule2: '拖拽节点、微调正交折线拐点或执行自动布局时，<strong>仅脏标</strong>当前 <code>views/*.view.yaml</code>。',
      s2Rule3: '画布平移与滚轮缩放属于瞬态浏览行为，<strong>永不</strong>触发写盘或产生 Git 变更。',
      s3Title: '3. 仓库冷启动扫描与存量图迁移',
      s3Intro: '不必从零重画仓库里早已存在的系统信息。自动扫描产出的候选实体与依赖会先进入 .arch/staging/candidates.yaml 并附带 high / medium / low 置信度，经人工审阅确认后再无损合入正式模型。',
      tSource: '资产来源',
      tFiles: '支持文件',
      tBehavior: '提取与同步行为',
      csRowPrisma: '解析 model、enum、@id/@unique/@map/@@map 列与 @relation 外键；增量重复导入严格复用原表 Entity.id 与 ER 视图坐标。',
      csRowMermaid: '自动剥离 Markdown 代码围栏，一键将 flowchart/graph（subgraph → 业务域）、erDiagram 与 sequenceDiagram 转为可编辑架构视图。',
      csRowK8s: '自动推断微服务、数据库、缓存、消息队列及环境变量依赖边，写入 Staging 候选审核层。',
      csRowSql: '支持 PostgreSQL CREATE TABLE 双向同步，以及 OpenAPI 3.x / Protobuf message 字段级漂移检测。',
      csRowManifest: '自动扫描 Node / Go / Java / Python 包清单识别后端框架与存储/队列驱动，严格跳过纯前端或工具包清单降噪。',
      csRowSource: '静态提取 Spring Boot / NestJS / FastAPI / Go / Express 控制器路由、下游 RPC/HTTP 调用与数据库访问关系。',
      s4Title: '4. 画布极速建模与快捷键速查',
      s4Intro: '单击节点仅做选中聚焦，双击节点打开右侧浮动检查器。当焦点位于任意输入框或文本编辑器内时，所有全局快捷键会自动静音防误触。',
      tShortcut: '快捷键',
      tAction: '功能说明',
      scK: '打开全局命令面板（检索实体、表字段、业务链路、视图与操作命令）',
      scTools: '切换画布工具：选择 (V) / 推演连线 (L) / 自由落绘草图 (P)',
      scN: '在画布中心打开快捷新建节点菜单',
      scTab: '从当前选中实体快速派生一个已连接的下游节点',
      scF2: '对当前选中卡片执行原地重命名',
      scShift: '空白处框选多节点；拖拽节点时自动开启轴向与网格锁定',
      scDG: '复制选中节点 (D) 或将选中节点编组为 VisualGroup 分组框 (G)',
      scZ: '双轨 Model / View 撤销（Shift+Z 或 Cmd/Ctrl+Y 重做）',
      scNav: '自适应视图 (0)、显隐左栏 ([)、显隐小地图 (M)、切换纯净 Zen 模式 (Z)',
      scArrows: '在链路切片（Flow Lens）或时序视图中上一步 / 下一步演进',
      scX: '切换隐藏路由透视层（Routing X-Ray：查看障碍膨胀框与稀疏可见性网格）',
      s5Title: '5. AI 协作与本地 MCP Server',
      s5Intro: 'ArchWeft 内置零依赖本地 MCP Server，暴露 32 个架构建模与治理工具、5 个内置 Prompts 及 arch:// 资源。可在桌面端「设置 → MCP Server」可视化管控接入协议、单个工具开关与项目权限。',
      s5Callout: '<strong>安全边界与零仓库污染：</strong> 工具开关、项目可见性与三态权限（<code>read_only</code> 只读 / <code>safe_write</code> 安全读写 / <code>full_access</code> 完全访问）统一存于用户目录 <code>~/.arch-workbench/mcp-policy.json</code>，支持热重载与本地调用审计日志，绝不污染业务仓库。',
      s6Title: '6. 独立 CLI 与 CI 门禁流水线',
      s6Intro: '从 GitHub Releases 获取约 1.0 MB 零依赖单文件 arch-cli.mjs（仅需 Node.js 18+），即可在本地终端或 GitHub Actions 中自动化执行资产扫描、架构契约校验、语义级 Diff、PR 架构报告与 RFC 文档导出。',
      s7Title: '7. 云端同步、团队协作与自有同步节点',
      s7Intro: 'ArchWeft 默认保持 100% 本地优先运行；登录后即可按需开启跨设备云同步、团队空间协作与只读链接分享。',
      s7Li1: '<strong>统一账号与个人资料：</strong> 支持 GitHub（弹出账号选择页）与邮箱登录，采用 30 天滑动轮换会话自动续期；点击右上角圆形头像即可随时上传自定义头像与修改昵称。',
      s7Li2: '<strong>团队空间与 RBAC 权限：</strong> 支持创建团队组织、生成邀请链接并按 <code>owner</code> / <code>editor</code> / <code>viewer</code> 角色授权，云端推送具备乐观锁（409 冲突可视化比对）防覆盖。',
      s7Li3: '<strong>历史版本回滚、评审评论与只读分享：</strong> 支持在画布上可视化对比任意历史云端版本并一键无损回滚、围绕节点/连线发表线程化架构评审评论，以及签发锁定版本或实时跟踪的只读分享链接。',
      s7Li4: '<strong>企业自有同步节点（RS256 JWKS）：</strong> 在「设置 → 工作区与存储」切换自有资源源，服务端仅需配置 <code>AUTH_JWKS_URL=https://cloud.archweft.com/.well-known/jwks.json</code> 即可零密钥共享安全验签官方登录态。',
      s6NeedHelp: '遇到问题，或希望支持新的导入格式与治理规则？<a href="./contact.html" style="color: var(--sky); font-weight: 600;">前往反馈联系页留言 →</a>',
      footerTagline: '经纬成构，让系统架构与代码共生。',
      footerIssues: '问题反馈',
      footerReleases: '版本下载',
    },
  };

  let currentLang = 'en';
  let currentTheme = 'dark';

  function syncDemoLinks() {
    const el = document.getElementById('nav-demo-link');
    if (el) el.href = `${DEMO_ORIGIN}/?entry=canvas&lang=${currentLang}&theme=${currentTheme}`;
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
    document.title = currentLang === 'zh' ? '使用文档 — ArchWeft · 织构' : 'Docs — ArchWeft · 织构';

    document.querySelectorAll('[data-doc-i18n]').forEach((el) => {
      const key = el.getAttribute('data-doc-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-doc-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-doc-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    syncDemoLinks();
    try { localStorage.setItem('archweft-lang', currentLang); } catch (_) {}
  }

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy') || '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.classList.add('copied');
        btn.textContent = copy[currentLang].copiedBtn;
        window.setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = copy[currentLang].copyBtn;
        }, 1600);
      } catch (_) {}
    });
  });

  // Active TOC highlight on scroll
  const sections = Array.from(document.querySelectorAll('.doc-section'));
  const navLinks = Array.from(document.querySelectorAll('.docs-nav-link'));
  if ('IntersectionObserver' in window && sections.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-18% 0px -65% 0px' },
    );
    sections.forEach((sec) => io.observe(sec));
  }

  // Hydrate latest version pill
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
