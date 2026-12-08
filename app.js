(() => {
  const RELEASES_API = 'https://api.github.com/repos/archweft/releases/releases/latest';
  const RELEASES_FALLBACK = 'https://github.com/archweft/releases/releases/latest';
  const DEMO_ORIGIN = 'https://demo.archweft.com';

  const copy = {
    en: {
      navFeatures: 'Features',
      navColdStart: 'Cold Start',
      navAiMcp: 'AI & MCP',
      navDemo: 'Live Demo',
      navDocs: 'Docs',
      navContact: 'Contact',
      navCta: 'Download',
      headline: 'Architecture truth,<br /><span class="grad-text">woven into Git.</span>',
      tagline: 'Structure as warp, views as weft — local-first architecture woven into Git.',
      subtagline: '经纬成构，让系统架构与代码共生。',
      ctaPrimary: 'Download ArchWeft',
      ctaDemo: 'Try Live Demo',
      ctaSecondary: 'Star on GitHub',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      wbTabArch: 'L1/L2 Topology',
      wbTabEr: 'ER & Prisma',
      wbTabSeq: 'Sequence Flow',
      wbTabDiff: 'Visual Git Diff',
      liveDemoEnter: 'Interactive Demo',
      liveDemoExit: 'Back to Screenshots',
      liveDemoFullscreen: 'Fullscreen ↗',
      liveOverlayBtn: 'Click to Play Interactive Canvas',
      bentoKicker: 'Engineered Different',
      bentoTitle: 'Designed like a precision IDE, not a disposable whiteboard',
      bentoLead: 'Every pixel, algorithm, and file boundary in ArchWeft is engineered so your architecture diagrams stay fast, deterministic, and trustworthy alongside your codebase.',
      b1Title: 'Strict Model / View Physical Isolation',
      b1Desc: 'Semantics live in .arch/model/*.yaml. Coordinates and waypoints live in .arch/views/*.view.yaml. Click an action below to see which file actually changes in Git.',
      isoActRename: 'Edit SLA / Tech',
      isoActDrag: 'Drag Node / Waypoint',
      isoActPan: 'Pan & Zoom Canvas',
      b2Title: '~5.5 MB Native Desktop App',
      b2Desc: 'Zero Electron bloat. Pure Rust file engine with 150ms hot reload, SHA-256 self-echo suppression, atomic writes, and reverse rollback on error.',
      b2Electron: 'Typical Electron Diagram App',
      b3Title: 'One Shared Architecture Map for Humans & AI Agents',
      b3Desc: 'Built-in local MCP Server (stdio & 127.0.0.1 Streamable HTTP) gives Claude Code, Cursor, Antigravity, and Windsurf direct access to topology, ER schemas, blast radius, and fitness rules with 3-tier per-project permissions.',
      b4Title: 'Zero-Bloat Orthogonal A*',
      b4Desc: 'Sparse visibility-grid A* with obstacle inflation, port stubs, channel bundling, and 60fps dragging — no ReactFlow or ELK dependency.',
      b4Metric: 'Per-edge orthogonal route on 50-node views',
      b5Title: 'Diff Architecture Visually Against Any Commit',
      b5Desc: 'Overlay added, modified, and deleted nodes directly on canvas against HEAD, branches, or tags — and save isolated .arch/ snapshots without touching business code.',
      b6Title: 'ER Tables, Redis Keyspaces & Kafka Schemas',
      b6Desc: 'Model relational columns (PK/FK/UQ), Redis structures & TTL policies, and MQ topics & DLQs with synchronized views and bidirectional SQL DDL sync.',
      b7Title: 'Optional Cloud Sync, Team RBAC & Self-Hosted BYO Nodes',
      b7Desc: 'Stay 100% local-first or sign in with GitHub / Email to sync across devices, collaborate in Team Workspaces with RBAC, diff & roll back cloud revisions, post threaded canvas comments, share read-only links, or connect a self-hosted sync node via RS256 JWKS.',
      b8Title: 'Sugiyama / BK Auto-Layout & Editorial Blueprint',
      b8Desc: 'Brandes-Köpf balanced hierarchical layout with crossing minimization, smart edge z-ordering, and a crisp Editorial Blueprint aesthetic for publication-grade architecture maps.',
      csEyebrow: '60-Second Cold Start',
      csTitle: 'Import what your repo already knows — zero manual redrawing',
      csLead: 'Ingest Prisma schemas, Mermaid diagrams, Docker Compose, Kubernetes, SQL DDL, OpenAPI/Protobuf, backend source code (Spring / NestJS / FastAPI / Go / Express), and package manifests into a safe confidence-scored Staging layer.',
      csInputTag: 'Repo Asset',
      mcpEyebrow: 'AI-Native Governance',
      mcpTitle: 'Connect your AI coding assistant in 10 seconds',
      mcpLead: 'Stop pasting stale screenshots into prompts. Expose live topology, data contracts, blast radius, and fitness rules over standard MCP JSON-RPC 2.0.',
      cap1Title: 'Pre-Change Brief & Blast Radius',
      cap1Desc: 'Returns upstream callers, downstream stores, P0 flows, PII contracts, linked ADRs, and active rules in a single tool call before editing code.',
      cap2Title: 'Zero-Pollution Permission Control',
      cap2Desc: 'Configure Read-Only, Safe Write, or Full Access globally and per project in Settings → MCP Server with instant hot reload and local audit logs.',
      cap3Title: 'Declarative Fitness Rules in CI',
      cap3Desc: 'Block gateway-to-DB bypasses, require P0 owner/SLA metadata, forbid synchronous dependency cycles, and enforce rules on every PR.',
      dlTitle: 'Start weaving architecture into Git today',
      dlLead: 'Free for personal use. Download the lightweight native desktop IDE for Windows, macOS, or Linux — or grab the standalone 1 MB MCP Server & CLI bundles.',
      dlWinDesc: 'Borderless modern installer (14.4 MB, bundles MCP Server & CLI), plus lightweight 5.5 MB MSI package.',
      dlWinSetup: 'Download Setup (.exe)',
      dlMacDesc: 'Native Tauri 2.0 desktop build with instant local repo hot reload & Git baseline diff.',
      dlMacArm: 'Apple Silicon (.dmg)',
      dlLinuxDesc: 'Pure Rust local host with zero Electron memory overhead. Available as .deb (7.0 MB), .rpm, and AppImage.',
      cliBoxMcp: 'Standalone MCP Server (1.0 MB · zero dependencies)',
      cliBoxCli: 'Standalone Architecture CLI (1.0 MB · CI ready)',
      dlBundleBtn: 'Download',
      footerTagline: 'Structure as warp, views as weft — local-first architecture woven into Git.',
      footerIssues: 'Issues',
      footerReleases: 'Releases',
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
    },
    zh: {
      navFeatures: '核心特性',
      navColdStart: '冷启动迁移',
      navAiMcp: 'AI 与 MCP',
      navDemo: '在线 Demo',
      navDocs: '使用文档',
      navContact: '反馈联系',
      navCta: '下载客户端',
      headline: '<span class="grad-text">经纬成构</span>，<br />让系统架构与代码共生。',
      tagline: 'Structure as warp, views as weft — local-first architecture woven into Git.',
      subtagline: 'Architecture truth, woven into Git.',
      ctaPrimary: '下载 ArchWeft 桌面端',
      ctaDemo: '在线体验 Demo',
      ctaSecondary: '下载中心',
      copyBtn: '复制',
      copiedBtn: '已复制',
      wbTabArch: 'L1/L2 系统拓扑',
      wbTabEr: 'ER 与 Prisma',
      wbTabSeq: '时序链路',
      wbTabDiff: '画布 Git Diff',
      liveDemoEnter: '开启实时交互',
      liveDemoExit: '切回高清实景',
      liveDemoFullscreen: '全屏体验 ↗',
      liveOverlayBtn: '点击直接进入实时交互画布',
      bentoKicker: '工程级架构工作台',
      bentoTitle: '像现代 IDE 一样精密，而非两周即过期的白板',
      bentoLead: '从纯 Rust 文件引擎到零依赖自研 SVG 路由内核，ArchWeft 的每一层设计都只为一件事：让系统架构在你的 Git 仓库里保持高速、确定、可信。',
      b1Title: '严格的 Model / View 物理分仓隔离',
      b1Desc: '语义模型存于 .arch/model/*.yaml，坐标与拐点存于 .arch/views/*.view.yaml。点击下方不同操作，实时查看 Git 实际脏标的文件。',
      isoActRename: '修改 SLA / 技术栈',
      isoActDrag: '拖拽节点 / 拐点',
      isoActPan: '平移与缩放画布',
      b2Title: '仅 ~5.5 MB 的原生桌面端',
      b2Desc: '零 Electron 内存开销。纯 Rust 文件引擎提供 150ms 热重载、SHA-256 防自写回声、原子落盘与多文件异常逆序回滚。',
      b2Electron: '常见 Electron 图表工具',
      b3Title: '让人和 AI 编程助手共用同一张实时地图',
      b3Desc: '内置零依赖本地 MCP Server（stdio 与 127.0.0.1 Streamable HTTP），向 Claude Code、Cursor、Antigravity 与 Windsurf 暴露拓扑、数据契约、影响面与架构规则，支持项目级三态权限管控。',
      b4Title: '零重型依赖的自研 A* 正交路由',
      b4Desc: '基于障碍膨胀与端口 Stub 的稀疏可见性网格 A*、通道捆绑与 60fps 拖拽——无 ReactFlow、无 ELK 臃肿依赖。',
      b4Metric: '50 节点视图下单条避障正交路由耗时',
      b5Title: '画布内直视任意提交的架构 Git Diff',
      b5Desc: '直接对比 HEAD、分支或标签，在画布叠加翠绿 +NEW、琥珀 ~MOD 与玫瑰红 -DEL 残影；支持隔离式 .arch/ 快照提交，绝不夹带业务代码。',
      b6Title: 'ER 表结构、Redis 键空间与 Kafka 契约',
      b6Desc: '统一建模关系型主外键列、Redis 数据结构与 TTL 策略、MQ Topic 与死信队列，支持 SQL DDL 双向同步与视图树实时联动。',
      b7Title: '可选云端同步、团队 RBAC 与自有同步节点',
      b7Desc: '默认 100% 本地离线优先；登录后可跨设备云同步、创建团队空间与 RBAC 成员权限、可视化对比历史版本并一键回滚、发起画布评审评论、生成只读分享链接，或通过 RS256 JWKS 接入企业自有同步节点。',
      b8Title: 'Sugiyama / BK 智能分层排版与工程蓝图风',
      b8Desc: '内置 Brandes-Köpf 居中对齐分层排版、交叉最小化与智能边层级调度，搭配克制清透的 Editorial Blueprint 视觉风格，让架构图开箱即达出版级观感。',
      csEyebrow: '60 秒仓库冷启动',
      csTitle: '直接摄取仓库里已有的事实，拒绝重复手绘',
      csLead: '自动解析 Prisma Schema、Mermaid 存量图、Docker Compose、Kubernetes、SQL DDL、OpenAPI / Protobuf、后端源码（Spring / NestJS / FastAPI / Go / Express）及包清单，写入带置信度标注的 Staging 审核层。',
      csInputTag: '仓库工程资产',
      mcpEyebrow: 'AI 原生架构治理',
      mcpTitle: '10 秒接入你的 AI 编程助手与 CI 门禁',
      mcpLead: '告别往对话框粘贴过期架构截图。通过标准 MCP JSON-RPC 2.0，让 AI 改代码前先读取真实依赖、契约字段与架构红线。',
      cap1Title: '变更前简报与影响面半径',
      cap1Desc: '一次调用即返回上下游调用方、波及的 P0 核心链路、PII 敏感字段、关联 ADR 与生效规则，帮 AI 避开隐性破坏。',
      cap2Title: '零仓库污染的细粒度权限管控',
      cap2Desc: '在桌面端「设置 → MCP Server」按项目配置只读 / 安全读写 / 完全访问，策略存于用户目录，热重载免重启并记录本地审计日志。',
      cap3Title: 'CI 声明式架构适应度规则门禁',
      cap3Desc: '禁止网关/外部系统直连 DB、强制 P0 服务声明 owner/sla、阻断服务层同步成环，在每次 PR 合并前自动把关。',
      dlTitle: '今天就把系统架构编织进你的 Git 仓库',
      dlLead: '个人用户免费使用。下载轻量全平台原生桌面客户端，或直接获取 1 MB 零依赖单文件 MCP Server 与 CLI 工具。',
      dlWinDesc: '无边框深黑曜石现代安装向导（14.4 MB，内置 MCP Server 与 CLI），同时提供 5.5 MB 轻量 MSI 安装包。',
      dlWinSetup: '下载安装程序 (.exe)',
      dlMacDesc: '原生 Tauri 2.0 桌面体验，内置本地目录双向热重载与 Git 基线集成。',
      dlMacArm: 'Apple Silicon (.dmg)',
      dlLinuxDesc: '纯 Rust 本地宿主零 Electron 开销，提供 7.0 MB .deb、.rpm 与 AppImage 安装包。',
      cliBoxMcp: '零依赖单文件 MCP Server（~1.0 MB）',
      cliBoxCli: '零依赖单文件架构 CLI（~1.0 MB · CI 就绪）',
      dlBundleBtn: '下载单文件',
      footerTagline: '经纬成构，让系统架构与代码共生。',
      footerIssues: '问题反馈',
      footerReleases: '版本下载',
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
    },
  };

  const showcaseShots = {
    arch: {
      src: './assets/shot-arch.png',
      alt: 'ArchWeft L1 System Architecture Topology',
      viewParam: '',
      footnote: {
        en: 'L1 System Topology · Trade Domain boundary, orthogonal A* routing, protocol pills & Flow Lens.',
        zh: 'L1 系统架构拓扑 · Trade Domain 域边界、正交 A* 避障路由、协议胶囊与底部链路切片栏。',
      },
    },
    er: {
      src: './assets/shot-er.png',
      alt: 'ArchWeft Prisma ER Data Model View',
      viewParam: '&view=er',
      footnote: {
        en: 'Prisma / SQL ER Model · PK/FK constraints, N:1 foreign keys & idempotent Entity.id preservation.',
        zh: 'Prisma / SQL ER 数据模型 · PK/FK 主外键约束、N:1 基数连线与表 ID / 坐标幂等复用。',
      },
    },
    seq: {
      src: './assets/shot-seq.png',
      alt: 'ArchWeft Interactive Sequence Flow View',
      viewParam: '',
      footnote: {
        en: 'Interactive Sequence Diagram · Concurrent PAR fragments, sync/SQL/Kafka arrows & step-by-step playback.',
        zh: '交互式时序链路视图 · 并发 PAR 片段、同步/SQL/Kafka 语义连线与底部步进演进。',
      },
    },
    diff: {
      src: './assets/shot-diff.png',
      alt: 'ArchWeft Visual Git Architecture Diff',
      viewParam: '',
      footnote: {
        en: 'Canvas Visual Git Diff · Compare against HEAD, branches or snapshots with +NEW / ~MOD / -DEL overlays.',
        zh: '画布可视化 Git Diff · 对比任意分支或基线快照，高亮 +NEW / ~MOD / -DEL 语义变更。',
      },
    },
  };

  let currentLang = 'en';
  let currentTheme = 'dark';
  let currentWb = 'arch';
  let liveDemoActive = false;
  let currentIso = 'rename';
  let currentSource = 'prisma';
  let currentMcp = 'claude';

  const coldStartDemos = {
    prisma: {
      inLabel: 'prisma/schema.prisma',
      outLabel: '.arch/model/schemas.yaml + views/view_er_prisma.view.yaml',
      badge: { en: 'Idempotent ER Sync', zh: '表 ID 与坐标幂等复用' },
      inCode: `datasource db { provider = "postgresql" }

model User {
  id             String       @id @default(uuid())
  email          String       @unique
  organizationId String       @map("organization_id")
  organization   Organization @relation(fields: [organizationId], references: [id])
  @@map("users")
}`,
      outCode: `entities:
  tbl_users:
    kind: table
    name: users
    parentId: db_prisma_primary
    members:
      - { id: col_id, kind: column, name: id, dataType: uuid, constraints: [PK] }
      - { id: col_email, kind: column, name: email, dataType: varchar, constraints: [UQ] }
      - { id: col_organization_id, kind: column, name: organization_id, constraints: [FK] }
relations:
  rel_fk_users_org: { kind: foreign_key, cardinality: "N:1" }`,
      summary: {
        en: 'Parses datasource, enums, @id, @unique, @map, @@map, and @relation foreign keys. Re-importing reuses existing Entity.id and preserves your manual ER canvas layout.',
        zh: '完整解析 datasource、enum、@id/@unique/@map/@@map 与 @relation 外键；增量重复导入严格复用已有表 Entity.id 与 ER 视图坐标。',
      },
    },
    mermaid: {
      inLabel: 'docs/architecture.md (```mermaid)',
      outLabel: '.arch/model/* + views/*.view.yaml',
      badge: { en: 'Flowchart · ER · Sequence', zh: '三图种一键无损迁移' },
      inCode: `sequenceDiagram
  actor User as Web Client
  participant Gateway as API Gateway
  participant OrderSvc as Order Service
  participant Kafka as Kafka Bus
  User->>Gateway: POST /v1/orders
  Gateway->>OrderSvc: CreateOrder (gRPC)
  OrderSvc-->>Kafka: OrderCreated Event`,
      outCode: `# Auto-migrated into structured .arch/ workspace
entities:  [ext_user, gw_gateway, svc_ordersvc, mq_kafka]
relations: [rel_sync_post_orders, rel_sync_createorder, rel_async_ordercreated]
flows:
  flow_mermaid_seq:
    name: Migrated Mermaid Sequence
    steps: [step_1, step_2, step_3(async)]
views:
  view_seq_mermaid: { kind: flow, flowId: flow_mermaid_seq }`,
      summary: {
        en: 'Automatically strips Markdown code fences and migrates existing Mermaid flowchart/graph (subgraphs → domains), erDiagram, and sequenceDiagram into live editable models.',
        zh: '自动剥离 Markdown 代码块围栏，将存量 Mermaid flowchart（subgraph → 业务域）、erDiagram 与 sequenceDiagram 一键转为可演进架构模型。',
      },
    },
    compose: {
      inLabel: 'docker-compose.yml / deploy/k8s/*.yaml',
      outLabel: '.arch/staging/candidates.yaml',
      badge: { en: 'Confidence Staging', zh: '置信度审核层' },
      inCode: `services:
  order-api:
    image: ghcr.io/acme/order-api:v2.4
    depends_on: [postgres, redis, kafka]
    environment:
      DATABASE_URL: postgres://postgres:5432/orders
      REDIS_ADDR: redis:6379`,
      outCode: `candidates:
  - id: cand_svc_order_api
    confidence: high
    source: docker-compose.yml
    entity: { kind: service, name: order-api }
  - id: cand_rel_order_pg
    confidence: high
    relation: { kind: data_rw, protocol: PostgreSQL }
# Review in UI drawer or run: arch review --accept high`,
      summary: {
        en: 'Infers workloads, datastores, caches, queues, and env-var dependencies into Staging without touching production model/*.yaml until you review and accept.',
        zh: '自动推断服务、存储、缓存、队列与环境变量依赖边，先写入 Staging 候选审核层（high/medium/low），确认后再无损合入正式模型。',
      },
    },
    sqlapi: {
      inLabel: 'migrations/*.sql · proto/*.proto · openapi.yaml',
      outLabel: 'Bidirectional Sync & Drift Detection',
      badge: { en: 'Contract Drift Guard', zh: '接口与表结构漂移检测' },
      inCode: `service OrderService {
  rpc CreateOrder (CreateOrderReq) returns (CreateOrderResp);
  rpc CancelOrder (CancelOrderReq) returns (CancelOrderResp);
}

CREATE TABLE orders (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id)
);`,
      outCode: `# arch drift --fail-on-drift
[DRIFT] svc_order.members:
  + rpc CancelOrder (found in proto/order.proto, missing in .arch)
[SYNC]  tbl_orders:
  ✓ 2 columns & 1 foreign_key match migrations/001_init.sql`,
      summary: {
        en: 'Bidirectional PostgreSQL DDL sync plus OpenAPI 3.x & Protobuf message-level drift detection keep API endpoints and database columns aligned with real code.',
        zh: '支持 PostgreSQL DDL 正反向同步，以及 OpenAPI 3.x 与 Protobuf message 字段级漂移检测，确保接口与表结构永不脱离真实代码。',
      },
    },
    manifests: {
      inLabel: 'package.json · go.mod · pom.xml · pyproject.toml',
      outLabel: 'Noise-Filtered Service & Infra Discovery',
      badge: { en: '4 Languages · Zero Noise', zh: '四语言清单静默降噪' },
      inCode: `// services/billing/go.mod
module github.com/acme/billing-svc
go 1.23
require (
  github.com/gin-gonic/gin v1.10.0
  github.com/jackc/pgx/v5 v5.7.1
  github.com/redis/go-redis/v9 v9.6.1
)`,
      outCode: `candidates:
  - entity: { kind: service, name: billing-svc, tech: [Go, Gin] }
  - infra:  [PostgreSQL, Redis]
  - relations: [billing-svc -> PostgreSQL, billing-svc -> Redis]
# Pure frontend package.json without backend/DB drivers -> skipped cleanly.`,
      summary: {
        en: 'Scans Node.js, Go, Java/Maven, and Python manifests to infer backend frameworks and datastore/queue drivers while strictly skipping pure frontend or tooling packages.',
        zh: '自动扫描 Node.js、Go、Java/Maven 与 Python 清单识别后端框架与数据/缓存/消息队列驱动，严格跳过纯前端/工具包清单避免噪声污染。',
      },
    },
  };

  const mcpDemos = {
    claude: {
      code: `{
  "mcpServers": {
    "archweft": {
      "command": "node",
      "args": ["/path/to/arch-mcp-server.mjs", "--hub"]
    }
  }
}`,
      note: {
        en: 'Recommended: click "Auto-Configure" in ArchWeft Desktop → Settings → MCP Server to write the exact bundled path automatically.',
        zh: '推荐在 ArchWeft 桌面端「设置 → MCP Server」一键自动写入本机内置路径，无需手写路径。',
      },
    },
    cursor: {
      code: `{
  "mcpServers": {
    "archweft": {
      "command": "node",
      "args": ["/path/to/arch-mcp-server.mjs", "--workspace", "/path/to/repo"]
    }
  }
}`,
      note: {
        en: 'Works in single-repo mode (--workspace) or multi-project Hub mode (--hub) with per-repo Read-Only / Safe Write controls.',
        zh: '支持单仓库直连（--workspace）或多项目 Hub 模式（--hub），按项目独立管控只读 / 安全读写权限。',
      },
    },
    antigravity: {
      code: `{
  "mcpServers": {
    "archweft": {
      "serverUrl": "http://127.0.0.1:38410/mcp",
      "headers": {
        "Authorization": "Bearer <your-local-token>"
      }
    }
  }
}`,
      note: {
        en: 'Supports loopback Streamable HTTP (127.0.0.1 + Bearer token) as well as local stdio transport — zero cloud relay.',
        zh: '同时支持本机回环 Streamable HTTP（127.0.0.1 + Bearer Token）与本地 stdio 双协议，数据绝不出本机。',
      },
    },
    ci: {
      code: `# .github/workflows/arch-pr-gate.yml
- name: Run ArchWeft PR Architecture Gate
  run: |
    node arch-cli.mjs pr-report . --base origin/main --canvas-lint --out ./arch-pr-report.md`,
      note: {
        en: 'Blocks hard contract errors, rule violations, and layout regressions directly in pull requests.',
        zh: '在 PR 流水线中自动阻断契约硬错误、架构规则违规与画布可读性退化，并生成语义级架构 Diff 评论。',
      },
    },
  };

  function buildDemoUrl(viewParam = '') {
    return `${DEMO_ORIGIN}/?entry=canvas&lang=${currentLang}&theme=${currentTheme}${viewParam}`;
  }

  function syncDemoLinks() {
    const baseUrl = buildDemoUrl();
    ['nav-demo-link', 'hero-demo-cta', 'fullscreen-demo-link', 'footer-demo-link'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = baseUrl;
    });
  }

  function renderWorkbench() {
    const shot = showcaseShots[currentWb] || showcaseShots.arch;
    const viewport = document.getElementById('showcase-viewport');
    const img = document.getElementById('showcase-img');
    const iframe = document.getElementById('showcase-iframe');
    const toggleBtn = document.getElementById('toggle-live-demo-btn');
    const toggleLabel = document.getElementById('toggle-live-demo-label');

    if (img) {
      img.src = shot.src;
      img.alt = shot.alt;
    }

    if (viewport) {
      viewport.classList.toggle('is-live', liveDemoActive);
    }

    if (toggleBtn && toggleLabel) {
      toggleBtn.classList.toggle('live-active', liveDemoActive);
      toggleLabel.textContent = liveDemoActive
        ? copy[currentLang].liveDemoExit
        : copy[currentLang].liveDemoEnter;
    }

    if (liveDemoActive && iframe && !iframe.getAttribute('src')) {
      iframe.setAttribute('src', buildDemoUrl(shot.viewParam));
    }

    const foot = document.getElementById('wb-footnote');
    if (foot) {
      foot.textContent = liveDemoActive
        ? currentLang === 'zh'
          ? '实时沙盒模式已开启：可直接拖拽节点、双击编辑属性、切换视图或点击右上角全屏体验。'
          : 'Live sandbox active: drag nodes, double-click to inspect, switch views, or open Fullscreen.'
        : shot.footnote[currentLang];
    }

    document.querySelectorAll('.ide-tab').forEach((btn) => {
      const active = !liveDemoActive && btn.dataset.wb === currentWb;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    syncDemoLinks();
  }

  function renderIsoDemo() {
    const modelEl = document.getElementById('iso-model-state');
    const viewEl = document.getElementById('iso-view-state');
    const isDirtyModel = currentIso === 'rename';
    const isDirtyView = currentIso === 'drag';
    modelEl.textContent = isDirtyModel ? 'DIRTY' : 'CLEAN';
    modelEl.className = `file-state ${isDirtyModel ? 'dirty' : 'clean'}`;
    viewEl.textContent = isDirtyView ? 'DIRTY' : 'CLEAN';
    viewEl.className = `file-state ${isDirtyView ? 'dirty' : 'clean'}`;
    document.querySelectorAll('.iso-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.iso === currentIso);
    });
  }

  function renderColdStart() {
    const d = coldStartDemos[currentSource];
    document.getElementById('cs-in-label').textContent = d.inLabel;
    document.getElementById('cs-out-label').textContent = d.outLabel;
    document.getElementById('cs-out-badge').textContent = d.badge[currentLang];
    document.getElementById('cs-in-code').textContent = d.inCode;
    document.getElementById('cs-out-code').textContent = d.outCode;
    document.getElementById('cs-summary').textContent = d.summary[currentLang];
    document.querySelectorAll('.pill-tab').forEach((btn) => {
      const active = btn.dataset.source === currentSource;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderMcp() {
    const d = mcpDemos[currentMcp];
    document.getElementById('mcp-code').textContent = d.code;
    document.getElementById('mcp-note').textContent = d.note[currentLang];
    document.getElementById('mcp-copy-btn').setAttribute('data-copy', d.code);
    document.querySelectorAll('.mcp-tab').forEach((btn) => {
      const active = btn.dataset.mcp === currentMcp;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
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
    try {
      localStorage.setItem('archweft-theme', currentTheme);
    } catch (_) {}
  }

  function applyLang(lang) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    const dict = copy[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      currentLang === 'zh'
        ? 'ArchWeft · 织构 — 经纬成构，让系统架构与代码共生。'
        : 'ArchWeft · 织构 — Architecture truth, woven into Git.';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    renderWorkbench();
    renderIsoDemo();
    renderColdStart();
    renderMcp();

    try {
      localStorage.setItem('archweft-lang', currentLang);
    } catch (_) {}
  }

  // Bind interactions
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  document.querySelectorAll('.ide-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentWb = btn.dataset.wb;
      liveDemoActive = false;
      renderWorkbench();
    });
  });

  document.getElementById('toggle-live-demo-btn')?.addEventListener('click', () => {
    liveDemoActive = !liveDemoActive;
    renderWorkbench();
  });

  document.getElementById('overlay-live-btn')?.addEventListener('click', () => {
    liveDemoActive = true;
    renderWorkbench();
  });

  document.querySelectorAll('.iso-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentIso = btn.dataset.iso;
      renderIsoDemo();
    });
  });

  document.querySelectorAll('.pill-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSource = btn.dataset.source;
      renderColdStart();
    });
  });

  document.querySelectorAll('.mcp-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMcp = btn.dataset.mcp;
      renderMcp();
    });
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

  // Feedback form (pre-filled GitHub Issue + copy markdown)
  let currentFbType = 'feature';
  const fbMeta = {
    feature: { prefix: '[Feature]', label: 'enhancement' },
    bug: { prefix: '[Bug]', label: 'bug' },
    question: { prefix: '[Question]', label: 'question' },
  };

  document.querySelectorAll('.fb-type-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFbType = btn.dataset.fbType || 'feature';
      document.querySelectorAll('.fb-type-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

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
      `- **Source:** ArchWeft Website (\`www.archweft.com\`)`,
    ];
    return { title, body: bodyLines.join('\n'), label: meta.label };
  }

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

  // Cursor spotlight tracking on Bento cards
  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Scroll reveal
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  // Highlight visitor's OS download card
  const ua = navigator.userAgent || '';
  const winCard = document.getElementById('dl-card-win');
  const macCard = document.getElementById('dl-card-mac');
  const linuxCard = document.getElementById('dl-card-linux');
  if (/Mac OS X|Macintosh/i.test(ua) && macCard && winCard) {
    winCard.classList.remove('featured');
    macCard.classList.add('featured');
  } else if (/Linux/i.test(ua) && !/Android/i.test(ua) && linuxCard && winCard) {
    winCard.classList.remove('featured');
    linuxCard.classList.add('featured');
  }

  // Hydrate latest GitHub Release links dynamically
  async function hydrateLatestRelease() {
    try {
      const res = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return;
      const data = await res.json();
      const tag = typeof data.tag_name === 'string' ? data.tag_name : null;
      const htmlUrl = typeof data.html_url === 'string' ? data.html_url : RELEASES_FALLBACK;
      if (tag) {
        const pill = document.getElementById('nav-version-pill');
        if (pill) {
          pill.textContent = tag;
          pill.href = htmlUrl;
        }
      }
      const assets = Array.isArray(data.assets) ? data.assets : [];
      const findAsset = (re) => assets.find((a) => typeof a.name === 'string' && re.test(a.name));
      const fmtMb = (a) => (a && typeof a.size === 'number' ? `${(a.size / 1048576).toFixed(1)} MB` : null);

      const winSetup = findAsset(/x64-setup\.exe$/i);
      const winMsi = findAsset(/\.msi$/i);
      const macArm = findAsset(/(aarch64|arm64).*\.dmg$/i);
      const macIntel = findAsset(/(x64|x86_64).*\.dmg$/i);
      const linuxAppImage = findAsset(/\.AppImage$/i);
      const linuxDeb = findAsset(/\.deb$/i);
      const mcpBundle = findAsset(/^arch-mcp-server\.mjs$/i);
      const cliBundle = findAsset(/^arch-cli\.mjs$/i);

      const map = [
        ['dl-win-setup', winSetup?.browser_download_url],
        ['dl-win-msi', winMsi?.browser_download_url],
        ['dl-mac-arm', macArm?.browser_download_url],
        ['dl-mac-intel', macIntel?.browser_download_url],
        ['dl-linux-appimage', linuxAppImage?.browser_download_url],
        ['dl-linux-deb', linuxDeb?.browser_download_url],
        ['dl-mcp-bundle', mcpBundle?.browser_download_url],
        ['dl-cli-bundle', cliBundle?.browser_download_url],
      ];
      for (const [id, url] of map) {
        const el = document.getElementById(id);
        if (el && url) el.href = url;
      }

      const msiMb = fmtMb(winMsi);
      const setupMb = fmtMb(winSetup);
      const macMb = fmtMb(macArm);
      const debMb = fmtMb(linuxDeb);
      if (msiMb) {
        const bentoSize = document.getElementById('bento-size-weft');
        if (bentoSize) bentoSize.textContent = msiMb;
      }
      if (setupMb && msiMb) {
        const el = document.getElementById('dl-meta-win');
        if (el) el.textContent = `x64 · ${setupMb} / ${msiMb}`;
      }
      if (macMb) {
        const el = document.getElementById('dl-meta-mac');
        if (el) el.textContent = `Apple Silicon & Intel · ${macMb}`;
      }
      if (debMb) {
        const el = document.getElementById('dl-meta-linux');
        if (el) el.textContent = `x64 · ${debMb} .deb / AppImage`;
      }
    } catch (_) {}
  }

  // Init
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
  void hydrateLatestRelease();
})();
