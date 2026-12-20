# ANTAO 最小询盘网站 · 框架设计文档

> 版本：v0.2 · 2026-12-19
> 状态：方向已确认（见下方「已确认的决策」）；待补产品素材与联系方式
> 对标：bharatskytech.com（印度农用无人机配件电商）· toknavgnss.com（GNSS 测绘设备品牌站）
> 现有资产：Astro 7 静态站骨架、首页初版（`src/pages/index.astro`）、`询盘网站设计.docx` 设计稿

---

## 0. 已确认的决策（2026-12-19）

| 决策项 | 已确认 |
| --- | --- |
| 首版范围 | **极简多页**：首页 + 产品列表 + 产品详情 + 关于 + 联系/询盘；News 放到二期 |
| 语言 | **英文单语** |
| 产品素材 | **部分可用**：先挑 3–6 个主打型号做真实内容，其余后续补 |
| 询盘接收 | **表单转邮件 + WhatsApp 直连**（表单推荐先用 Formspree 类服务） |
| 域名与托管 | **都还没有**：先本地做好，部署方案后定 |

尚未确认、需要你补充的空位：

- 先上哪 3–6 个主打型号（型号名、图片、关键参数）。
- 销售收件邮箱、WhatsApp 号码。
- 产品粒度保持「型号级详情页」的推荐方案（见第 4.3、5 节），如无异议就按此实施。

---

## 1. 一句话定位

给海外农业无人机买家（组装厂、维修商、经销商）一个**能快速确认「有没有我要的件、能不能拿到好价格、找谁问」的最小网站**。

它是**询盘站**，不是电商站：不追求把 SKU 摆满，而是让有采购意向的人在 2 次点击内把需求发给我们。

### MVP 要达成的结果

- 访客 30 秒内看懂：我们卖什么、为谁服务、凭什么信我们。
- 每个核心产品都有独立详情页，并能一键把「这个型号」带进询盘表单。
- 询盘提交后，销售邮箱能收到完整信息（产品、数量、国家、联系方式），并能回复。
- 手机端可用，加载快，页面里没有占位文案和假大空的宣传语。

### 本期明确不做

购物车 / 在线支付 / 会员登录 / 多语言 / 复杂筛选搜索 / 经销商门户 / 在线聊天 SDK / 完整新闻系统 / 多品牌解决方案矩阵。

> 这些能力对标站有，但对「拿到第一批有效询盘」不是必要条件。等有稳定流量再加。

---

## 2. 对标分析：看什么、不照搬什么

| 维度 | Bharat Skytech | TOKNAV GNSS | ANTAO 首版借鉴 |
| --- | --- | --- | --- |
| 定位 | 「印度可信赖的农用无人机配件商店」，卖 SIYI、Hobbywing、EFT 等合作品牌 | GNSS / 测绘设备品牌站，按作业场景和产品线组织 | 做「中国源头配件 + 本地化服务」的可信窗口，不做全品类大卖场 |
| 首页结构 | 促销条 → 大图 Hero → 信任条 → 6 大分类 → 主打型号 → 客户评价 → 品牌背书/活动 → FAQ → 批量询价 CTA | Hero → 场景入口 → 主打型号 → 选型/资料/询盘/支持 → 对比与下载 | 首屏 + 6 大分类 + 3 个理由 + 3 个主打型号 + 3 步流程 + FAQ + 询盘 CTA |
| 转化方式 | 商品加入购物车、批量订单表单、联系方式 | Get Quote、WhatsApp、邮件、产品页深链询盘、Become a Dealer | 每个产品页 / CTA 都指向同一个 `/contact?product=…`，产品自动带入 |
| 产品页 | 长文卖点 + 参数表 + 价格 + 加入购物车 + FAQ | 卖点 → 应用场景 → 选型问答 → 参数 → 下载/视频 → 实测 → FAQ → 配置询价 | 标题 + 图 + 一句话 + 关键参数 + 兼容机型 + 资料下载 + 询价 CTA |
| 强项可学 | 信任状（认证、合作品牌、7 天换货）、分类清晰、批量询价入口 | 帮用户选型（Which setup do I need?）、资料下载、询盘带产品/页面/UTM 上下文 | 选型求助 + 带上下文的询盘 + 可信的规格资料 |
| 不照搬 | 电商全链路、首页内容过密、活动与评价堆叠 | 多语言、Solutions 矩阵、型号对比器、大量视频 | 内容量控制在首版能维护的范围内 |

**两家共同的转化公式（值得抄）：**

> 一眼看懂卖什么（分类 / 型号） → 建立可信感（真实品牌、真实参数、真实服务承诺） → 每个页面都有一个明确的「Get a Quote」。

**给 ANTAO 的差异化：** 设计稿里已经定下的三句优势（一站式方案、原厂技术支持与必要时上门、连接中国一线配件厂与买家）比任何抽象 slogan 都有说服力。首版就用这几条，不要写 "empowering the future" 之类的空话。

---

## 3. 信息架构（页面地图）

```
/                          首页
/products                  产品列表（6 大分类 + 型号卡片）
/products/[slug]           产品详情（型号级）
/about                     关于我们 / 服务方式
/contact                   联系我们 + 询盘表单（?product=slug 可预填）
/thank-you                 提交成功页（noindex）
```

首版共 **5 个页面模板 + 1 个状态页**。

可选、放到二期：`/news`（行业资讯 / 新品，至少 3 篇真实内容再开）、分类独立落地页 `/products/[category]`、多语言、对比页、Dealer 页。

按钮命名统一用：**Get a Quote / Check Stock & Price**，不要同一个东西叫三个名字。

### 导航

- 桌面：`ANTAO` logo ｜ Products ｜ About ｜ Contact ｜ 右侧实心按钮 **Get a Quote**
- 移动：logo + 汉堡菜单 + 始终可见的 **Get a Quote**
- `News` 首版先不放进导航（设计稿里有，但没有真实内容时是死链/空页）；有 3 篇内容后再加。
- 页脚：logo、slogan、页面链接、邮箱、WhatsApp、隐私政策。

---

## 4. 页面模板（逐页框架）

### 4.1 首页 `/`

```
┌ Header：ANTAO ｜ Products ｜ About ｜ Contact ｜ [Get a Quote] ─┐
│ Hero：H1 现成 slogan + 一句说明 + [Get a Quote] [Browse Products] │
│        背景：真实整机 / 核心部件的拆解感主图                       │
│ Trust strip：4 条真实可证的承诺（库存、报价、技术支持、发货）        │
│ Categories：6 张分类卡（3×2 桌面 / 1 列移动）                      │
│ Why ANTAO：3 个理由（一次性配套、原厂技术支持、直连一线工厂）         │
│ Featured：2–4 个真实型号（图 + 型号 + 一句话 + 状态 + 链接）        │
│ How it works：Tell us what you need → Get price & lead time → Ship │
│ FAQ：4 条（MOQ、交期、原装、支持哪些机型）                          │
│ CTA band：Send us your model number, we'll check stock & price     │
│ Footer                                                              │
└────────────────────────────────────────────────────────────────────┘
```

要点：

- 首屏 CTA 是 **Get a Quote**（去 `/contact`），而不是只做锚点滚动。
- 分类 6 项沿用设计稿：AutoPilot / Link & Controller / Propulsion System / Gimbal Camera / Battery & Power / Spraying & Accessories。
- Trust strip 只写能兑现的；没有认证、没有客户评价就先不放。
- 首页任何产品卡都指向详情页，而不是 `#anchor`。

### 4.2 产品列表 `/products`

- H1 + 一行说明（总共能供应什么、可按机型/需求帮选）。
- 顶部 6 个分类跳转（锚点或筛选）。
- 按分类分组的型号卡片：图片、型号名（如 `SIYI A8 mini`）、所属分类、一句话、状态标签（`In stock` / `Lead time` / `Ask`）、`View details`。
- 底部 CTA：`Can't find your part? Ask us.`
- 首版不做复杂搜索；卡片的 `name/model/brand` 字段留出，后续可加。

### 4.3 产品详情 `/products/[slug]`（最重要的模板）

上到下：

1. Breadcrumb：`Home / Products / {category} / {model}`
2. 左图右文：产品图（真实照片优先）、H1 = 型号名、一行摘要
3. 状态 + 主 CTA：`Get Price & Lead Time` → `/contact?product={slug}`；次按钮 `Ask a question`（同表单，类型预选 Technical）
4. Quick facts：Brand / Model / Compatibility / Condition（New, original）/ MOQ
5. Description（2–4 句，具体，别堆形容词）
6. Key features（3–6 条，每条一句）
7. Specifications 表格（已确认的参数才写；拿不准的留空，统一写 `Contact us`）
8. Compatibility / applications（适配哪些 Agras 机型）
9. Downloads：Datasheet / Manual PDF（有就放，没有不占位）
10. FAQ（2–3 条）
11. Related products（同分类 2–3 个）
12. 移动端底部固定 CTA 条：`Get a Quote`

> 可复用设计稿里的说明：「Help me choose」——如果用户不知道型号，指引到 `/contact` 并提示「发一张照片或整机型号给我们」。

### 4.4 关于 `/about`

- 我们是谁（简短、真实、可核实）。
- 我们提供什么：供应 + 原厂技术支持 + 必要时现场支持。
- 为什么通过我们：连接一线工厂、更快响应具体需求。
- 不写虚构团队照片、不写没有出处的数字。

### 4.5 联系 / 询盘 `/contact`

- H1：`Tell us what part you need.`
- 表单（见第 7 节）。
- 直接联系方式：邮箱、WhatsApp（有就放）、电话/微信（按实际目标市场取舍）。
- 响应承诺（例：within 1 business day）和一句隐私说明。
- 支持 `/contact?product=siyi-a8-mini`：打开后产品字段自动预填，页面顶部提示 `Enquiry about: SIYI A8 mini`。

---

## 5. 内容模型（Astro Content Collections）

沿用设计稿的结构，首版只做 `products`，`news` 留到二期。

```
src/
├── content/
│   ├── products/*.md          # 每个型号一个文件
│   └── news/*.md              # 二期
├── data/categories.ts         # 6 大分类：id / name / blurb / icon
├── layouts/BaseLayout.astro   # head / SEO / nav / footer / 全局 token
├── components/                # 组件复用清单见第 6 节
├── pages/
│   ├── index.astro
│   ├── products/index.astro
│   ├── products/[slug].astro
│   ├── about.astro
│   ├── contact.astro
│   └── thank-you.astro
└── assets/                    # 产品图（build 时优化）
```

### 产品 frontmatter 建议字段

```yaml
---
name: "SIYI A8 mini"
slug: "siyi-a8-mini"            # 也可直接用文件名
category: "gimbal-camera"        # 对应 categories.ts 的 id
brand: "SIYI"
model: "A8 mini"
status: "in-stock"               # in-stock | lead-time | ask
summary: "4K 8MP 三轴云台相机，适配……"
image: "../../assets/products/a8-mini.webp"
gallery: []
features:
  - "…"
specs:
  - label: "Weight"
    value: "…"
compatibility: ["Agras T40", "…"]
datasheet: "/downloads/siyi-a8-mini.pdf"   # 可空
faq:
  - question: "…"
    answer: "…"
featured: true
draft: false
---
正文 Markdown：详细描述（可选）
```

- 未确认字段可以不填并用 `?` 表示；**不要编造参数**。
- 分类固定 6 个，写在 `categories.ts`，避免产品文件里出现拼写不一致。
- 每个产品至少要有：真实图片、型号、一句话、1 个可确认参数/规格、询盘入口。

### 新闻（二期，先定义不实现）

`title / date / category(insight|news) / summary / cover / draft`。有了 3 篇真实内容再开 `/news` 和 `NewsCard`，否则导航里不放。

---

## 6. 组件清单（可复用）

| 组件 | 用在哪 | 备注 |
| --- | --- | --- |
| `BaseLayout.astro` | 所有页面 | SEO、favicon、全局样式 token、语言 |
| `SiteHeader.astro` | 所有页面 | 导航 + Get a Quote |
| `SiteFooter.astro` | 所有页面 | 链接、邮箱、WhatsApp |
| `Hero.astro` | 首页 | 图 + 标题 + 2 CTA |
| `TrustStrip.astro` | 首页 | 3–4 条可证承诺 |
| `CategoryGrid.astro` | 首页 | 6 分类卡 |
| `ProductCard.astro` | 首页、列表、Related | 图、型号、摘要、状态、链接 |
| `SpecTable.astro` | 详情 | 参数表 |
| `FAQList.astro` | 首页、详情 | `<details>` 实现即可 |
| `CTABand.astro` | 首页、列表、详情 | 统一询价横幅 |
| `ProcessSteps.astro` | 首页、关于 | 3 步流程 |
| `InquiryForm.astro` | `/contact` | 带隐藏上下文；可切换后端 |
| `Breadcrumbs.astro` | 详情 | |
| `SEO.astro` / JSON-LD | 所有页面 | title / description / OG / Product schema |

二期：`NewsCard.astro`、`CompareTable.astro`。

---

## 7. 询盘链路（首版的核心）

### 用户路径

```
搜索 / 社媒 / 直接访问
        ↓
产品详情页 ──(Get Price & Lead Time)──→ /contact?product=xxx（自动预填）
        ↓                                    ↓
     Ask a question ─────────────────────→  提交
                                             ↓
                              /thank-you + 邮件通知销售
                                             ↓
                                  1 个工作日内回复
```

次级入口：首页 Hero CTA、分类卡片、CTABand、WhatsApp / 邮箱直接联系。

### 表单字段（首版）

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| Name | ✅ | |
| Email | ✅ | |
| Country | ✅ | 便于判断配置与运输 |
| Company |  | 可选 |
| Phone / WhatsApp |  | 可选 |
| Product / Model |  | 从 URL 自动带入，可修改 |
| Quantity |  | 可选，可写 `1 set / 50 pcs` |
| Request type |  | `Price` / `Stock` / `Technical question` / `Other`，带产品进入时可预选 Price |
| Message | ✅ | 「型号、数量、目的国，或任何问题」占位提示 |
| hidden：_source_page / utm / timestamp / honeypot |  | 反垃圾 + 归因 |

- 字段越少越好：**首版控制在 5–8 个必填/可见字段**，长表单会掉转化。
- 反垃圾：蜜罐字段 + 时间戳，先不上验证码。
- 提交成功：跳转 `/thank-you`，写清「已收到，我们会在 1 个工作日内回复」。
- 通知：所有提交发到一个销售邮箱（可加 CC）；可加自动回复（可选）。
- 已确认「表单转邮件」，具体后端待域名/托管确定后选用；候选如下：

| 方案 | 成本 | 优 | 缺 | 适合 |
| --- | --- | --- | --- | --- |
| Formspree / 同类表单服务 | 免费额度（约 50 条/月） | 零后端，配好收件邮箱即可 | 第三方依赖、免费额度有限 | **推荐首版** |
| Netlify Forms | 随托管 | 不需额外账号 | 只能在 Netlify 托管 | 若部署在 Netlify |
| Cloudflare Pages Function + Resend | 近乎免费 | 完全可控、可接 CRM | 需配域名与邮件 | 有定制/长期需求 |
| 自建 API / 现有 CRM | 视情况 | 直接进 CRM | 开发与维护成本 | 已有 CRM 时 |

> 表单 UI 与后端解耦，将来换服务只改一个提交函数。

### 转化追踪

- 事件：`form_submit`、`whatsapp_click`、`email_click`（GA4 或 Plausible / Umami）。
- 询盘里带 `source_page` 和 UTM，能回答「哪个产品带来了询盘」。
- 看板（手工也行）：每天询盘数、来源产品、国家。

---

## 8. 设计方向

沿用当前首页的视觉体系，不推倒重来：

- 颜色：navy `#10233f` / deep `#0b1a30` / accent `#192cd7` / 背景 `#f4f6f9` / 文字 `#16202e`。
- 字体：Manrope（正文、标题）+ IBM Plex Mono（标签、编号、参数小字）。
- 版式：清晰的分区、留白、真实产品照片为主角；卡片浅边框、少阴影、少渐变。
- 「少 AI 味」的具体做法：
  - 写型号、写数字、写能兑现的承诺；不写空泛形容词。
  - 用真实图片；没有就留白或简单图标，不用 AI 生成的假产品图。
  - 不放假的客户 logo、假评价、假认证。
  - 文案短句，直接说「你能得到什么」。
- 移动端优先：CTA 始终可见，表格可横向滚动。
- 无障碍：语义标签、alt 文案、对比度、键盘可用的 `<details>` 菜单。

---

## 9. 技术框架

- **框架**：继续用 Astro 7 静态站（已有）。首版不需要 React/Vue、不需要数据库。
- **内容**：Content Collections（Markdown + frontmatter）；图片用 `astro:assets` 自动转 WebP、响应式尺寸。
- **SEO**：每页唯一 `title` / `description`；canonical；OG 图；`sitemap.xml`；`robots.txt`；Product / Organization JSON-LD。
- **性能**：真实图片压缩、懒加载、字体自托管或子集化；目标移动端 Lighthouse 性能 ≥ 90。
- **分析**：GA4 或隐私友好的 Plausible/Umami，首版只埋 3 个事件。
- **部署**：Vercel / Netlify / Cloudflare Pages 均可（静态输出）；需要域名与 HTTPS。
- **安全**：表单无密钥暴露在前端；邮箱以表单服务方式转发，不在页面明文暴露（可提供 info@ 邮箱）。
- **浏览器**：现代 Chrome / Safari / Edge / 手机浏览器。

---

## 10. 实施顺序与验收

### 建议的实施顺序

1. **内容盘点**：先把 3–6 个主打型号的真实图片、型号、参数、目标客户确认下来。
2. **骨架**：BaseLayout + Header/Footer + 设计 token（把现有首页拆成布局和组件）。
3. **产品**：content collection 定义 → 产品列表页 → 产品详情页 → 3 个主打型号先上线。
4. **询盘**：表单 → 邮箱通知 → thank-you → 反垃圾 → 埋点。
5. **关于 / 联系页 + SEO + 移动端检查 + 部署**。

### MVP 验收清单（Definition of Done）

- [ ] 5 个页面都能打开，导航与页脚链接无死链。
- [ ] 首页 6 个分类可见；≥ 3 个真实型号卡可点进详情。
- [ ] 每个产品详情有：真实图、型号、摘要、规格、状态、询盘 CTA。
- [ ] 任一页面的 CTA 都能到 `/contact`，产品带入不丢。
- [ ] 表单提交成功：收到通知邮件 + 看到 thank-you 页；无垃圾提交（蜜罐生效）。
- [ ] 手机 375px 宽度下无横向滚动、CTA 易点。
- [ ] 没有占位文案（lorem ipsum、Slogan 标签、图标占位）。
- [ ] 有基本 SEO（title / description / OG / sitemap）。
- [ ] 有转化埋点：提交、WhatsApp 点击、邮件点击。
- [ ] 隐私政策页可访问；联系邮箱可收到邮件。

---

## 11. 待补充的信息（下一步）

已确认的 5 项见第 0 节。要进入实施，还差这些输入：

| # | 需要你提供 / 确认 | 用途 |
| --- | --- | --- |
| 1 | 先上哪 **3–6 个主打型号**：型号名、品牌、真实图片、关键参数、适配机型 | 填充产品内容模型，做首批详情页 |
| 2 | **销售收件邮箱** | 表单通知收件人 |
| 3 | **WhatsApp 号码**（含国家码） | 页面直连按钮 |
| 4 | 是否同意「**型号级详情页**」的产品粒度（推荐） | 定 URL 与内容模型；若无异议按推荐执行 |
| 5 | 投放域名（或先不定） | 决定 canonical、表单服务的域名配置与部署 |

> 提供 1–3 后即可开始实施；4、5 可按推荐默认推进。
