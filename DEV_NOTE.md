# DEV_NOTE

开发过程中积累、需要长期关注的基建/框架知识，避免重复踩坑。

## HTML 外壳在 `app/[locale]/layout.tsx`，不在根布局

`<html>` / `<body>`（含字体变量、AdSense、GA）由 **`app/[locale]/layout.tsx`** 渲染，
`app/layout.tsx` 只 `return children`。原因：`<html lang>` 必须按 locale 取值（本站 7 语言），
而根布局在 `[locale]` 之上、渲染顺序也在它之前，拿不到 locale——之前就是这样漏掉 lang 的，
7 个语言的页面全都没有 `lang` 属性。

- 改根布局时记得：新增的全局 `<head>`/`<body>` 内容要加到 `[locale]/layout.tsx`，加到根布局不会生效。
- `app/` 下除 `[locale]` 外只有 route handler（`api/`）和 `robots.ts`，
  都不需要 HTML 外壳，所以这样拆是安全的。sitemap 不走这条路由，见下文。

## 抓取入口：静态 sitemap、favicon、IndexNow（issue #6）

- **sitemap 是 `public/sitemap.xml`，不是 `app/sitemap.ts`**。以前的路由在 Worker 里每次 `new Date()`，
  响应带 `vary: rsc`，带 `RSC: 1` 时还会 307 到 `?_rsc`。Yandex 要的是稳定的 200 XML。
  静态文件跟 favicon 一样走 Assets，不进 Worker。不写 `lastmod`：页面没有独立更新时间，
  写了只会让每条 URL 每次构建都像刚改过。改工具或转换配对后跑 `generate:sitemap`。
- **favicon 必须是 Yandex 认的尺寸**：`public/icon.png` 120×120（`image/png`），
  `public/favicon.ico` 32×32。不要再把 256px PNG 改名成 `.ico` 并标 `image/x-icon`，
  爬虫按 ICO 解就会判「找不到 favicon」。链接写在 `siteIcons`，不要用 `app/icon` 那套带 hash 的 URL。
- **IndexNow**：密钥 `lib/indexnow.ts` 的 `INDEXNOW_KEY`，文件 `public/<key>.txt` 内容就是密钥本身，
  不能多一个换行。部署之后跑 `pnpm --filter web indexnow`（`--dry-run` 只打印条数）。
  密钥还没上线时脚本会失败，这是预期。
- **GA 用 `next/script` 的 `lazyOnload`**，不要用 `@next/third-parties` 的 `GoogleAnalytics`
  （它固定 `afterInteractive`，算进 TBT）。AdSense 自动广告的 CLS 没法在代码里预留高度，
  只能在 AdSense 后台关掉插入正文的 in-page 广告；锚点/叠层可以留。

## Biome 抑制注释的位置规则

`// biome-ignore <rule>: <理由>` 必须是**紧邻诊断行的上一行**，中间隔一条 `// TODO` 都会失效
（失效时 biome 反过来报 `suppressions/unused`）。另外诊断锚点不统一：
`useAnchorContent`、`noDangerouslySetInnerHtml` 锚在**属性**上（注释放属性上方），
`useSemanticElements`、`noStaticElementInteractions` 锚在**元素**上（注释要放 `<div` 上方）。
写完跑一次 `npx biome check .` 确认没有 `suppressions/unused`。

`lint/performance/noImgElement` 在 `biome.json` 里全局关掉了：本站的 `<img>` 要么是
blob:/data: 预览与任意远端 URL（`next/image` 优化不了），要么是带固定宽高的小图标，
而且 OpenNext/Cloudflare 默认没接 Next 图片优化器。

## Tailwind v4 + 设计系统接线（重要）

设计系统定义在 `apps/web/app/globals.css`。有几个 v4 的坑直接决定"代码写了到底有没有生效"：

### 1. 只有 `@theme` 里的 token 才会生成 utility 类

Tailwind v4 **只为 `@theme` 块里声明的 token 生成 utility**。仅写在 `:root` 的自定义属性
不会产生 utility——`class="bg-yellow"` / `shadow-press-ink` / `border-ink` / `font-display`
会**静默失效**（编译产物里根本没有这条规则），元素回退到默认样式，但不会报错。

- 新增品牌色 / 阴影 / 字体时，**必须**在 `@theme` 里注册，否则对应 utility 不存在。
- 本仓库沿用 `--font-sans` 的 inline 自引用写法：`@theme inline { --color-x: var(--color-x); }`，
  这样 utility 引用 `var(--color-x)`，dark 仍由 `.dark{}` 覆盖同名变量实现。
- 例外：Tailwind 自带默认 token 名（`--text-2xl`、`--shadow-sm`、`--font-sans/mono`、`--radius-*`）
  即使只在 `:root` 覆盖值也生效，因为默认 utility 已经 `var()` 引用了这些名字。品牌自定义名
  （`yellow`/`paper-deep`/`press-*`/`display`）不在此列。
- **改完务必验证**：`pnpm --filter web build` 后 grep `.next` 里是否出现
  `.bg-yellow{` / `.shadow-press-ink{` / `.font-display{` 等规则。

### 2. 未分层的基础元素样式会盖过 utility

`globals.css` 里直接写的 `h1..h6 { font-family: ... }`、`a { color: ... }`、`p { color: ... }`
是 **unlayered** 的，优先级高于 Tailwind 的 `@layer utilities`。所以在元素上写 `font-display`、
`text-ink` 这类 utility 可能被基础元素规则盖掉。

- 现状：基础 `h1..h6` 不再硬编码 `font-family`，默认继承 body 的 Nunito；营销标题靠
  `.font-display` / `.h-hero` 显式切到 Fraunces（brand=衬线，app/工具内=无衬线）。
- 给元素加 utility 不生效时，先查是不是被 unlayered 的基础元素规则盖了。
- **典型触发场景**：把一整块 UI（如 `ToolCard`）通过 `render={<Link />}` 整体渲染成 `<a>`
  时，会连带吃到全局 `a{ color; text-decoration: underline }`，`text-ink`/`no-underline`
  这类 utility 因为 layer 优先级更低而不生效，必须加 `!` 后缀（`text-ink!`、`no-underline!`）
  才能压过去；改完要**整页刷新**（非 HMR）才能看到新样式生效。

### 3. 暗色模式：品牌 token 自动翻转，别再手写 `dark:`

`.dark{}` 已经把每个品牌 token 翻到暗色值（`bg-cream`/`text-ink` 等自动适配明暗）。
**不要**再给品牌色加 `dark:` 覆盖——`text-ink` 在暗色下本就是浅色，`dark:text-cream`
反而把它压回深色（不可见）。`dark:bg-ink` 同理会把头部反成亮色。

### 4. mui-mark.png 自带白底

吉祥物素材是白底，明色背景下融合、暗色下会出现刺眼白块。大尺寸装饰用它时按主题处理
（首页 hero 的吉祥物用 `dark:lg:hidden` 暗色下隐藏）。

## 新增一个工具的标准步骤

工具页的样板（metadata、结构化数据、hero/内容卡布局）已抽成共享件，新增工具按约定走即可：

1. **注册工具**：在 `lib/content.ts` 新增 `getXxxTool(content)`，填好
   `totalTime` / `stepsTitle` 等字段，并加进 `getTools()`。
2. **建页面**：`app/[locale]/tools/<slug>/page.tsx` 里，`generateMetadata` 一行委托给
   `generateToolPageMetadata`（`lib/tool-page.ts`），页面体调 `buildToolStructuredData`
   并渲染 `ToolPageLayout`（`components/tool-page/`），把工具的客户端组件作为 children 传入。
   页面只需提供三处差异：第三个 badge、scenarios 的图标+文案行、infoCard（privacy 或 limits）。
3. **分层**：客户端交互组件放 `components/tools/`，纯逻辑（解析/格式化/错误映射）放 `lib/` 便于单测。
4. **补全 7 国文案**：`messages/*.ts` 为 `zh/en/ja/th/vi/es/pt` 全部补齐；类型以 `zh.ts` 为准
   （`LocaleContent = DeepWiden<typeof zhMessages>`），漏翻会直接类型报错。
5. **锁 SEO 输出**：结构化数据/metadata 统一由 `lib/tool-page.ts` 产出，改动后跑
   `lib/tool-page.test.ts`，它锁定了四个 schema.org 块的键序与字段（即 `JSON.stringify` 的字节序）。

### 工具页结构化数据别用 SoftwareApplication

工具页曾用 `SoftwareApplication` 标注，被 Ahrefs 判 "Google rich results validation error"
（56 个页面全中）。原因：Google 的 Software App 富结果**强制要求 `aggregateRating` 或 `review`
至少有其一**，我们没有真实评分，伪造评分违反 Google 政策，所以这个类型注定过不了校验。

- **`WebApplication` / `MobileApplication` / `VideoGame` 是 `SoftwareApplication` 的子类型，
  同样受这条校验管**，换过去没用——issue #2 里提到的"换成 WebApplication"方案不成立。
- 现在首块降级为 `WebPage`（Google 不对它做富结果校验），保留 name/description/inLanguage
  和 `isPartOf` 指向 WebSite 的语义归属；`featureList`/`offers`/`applicationCategory` 一并去掉
  （只为旧类型服务，留着就是死数据）。
- `lib/tool-page.test.ts` 有回归用例断言输出里不含这几个类型，别再加回来。
- FAQPage / BreadcrumbList 保留；**HowTo 已在 issue #6 删除**（Google 2023 年起不再展示 HowTo 富结果，留着只增加无效结构化数据）。
- 首页 Organization JSON-LD 需带 `logo`（`/mui-mark.png` 绝对 URL）；`meathill-brand` 的 `getOrganizationJsonLd()` 暂不带 logo，由 `lib/home-structured-data.ts` 补上。

## pdfjs-dist 锁定 4.10.38

更高版本的 `getTextContent` 会崩溃，故锁在 4.10.38。升级前务必先跑通 PDF 文本编辑器的解析路径。
worker 文件由 `pnpm copy:pdf-worker` 拷到 `public/pdf/`，`dev` / `build` 脚本已自动带上，别手动改。

## 图片转换器 HEIC 支持（heic-to）

- **浏览器原生 `<img>` 只有 Safari 能解码 HEIC**。`lib/image-converter.ts` 的 `loadImage()` 用
  `new Image()`，Chrome/Firefox/Edge 遇 HEIC 会 `onerror`，所以**不能**让 canvas 直接吃 HEIC。
- 方案：`normalizeSourceFile()` 在选文件时检测 HEIC（MIME 或 `.heic/.heif` 后缀——很多系统
  `file.type` 为空，必须后缀兜底），用 **heic-to**（`await import("heic-to")` 动态加载）解码成
  JPEG `File`，之后下游预览/canvas/转换完全按普通图片处理。HEIC **仅作输入**（canvas 跨浏览器
  无法编码 HEIC）。
- **动态 import 是硬要求**：heic-to 自带 libheif WASM（~3MB），必须只在上传 HEIC 时加载独立
  chunk，别在模块顶层 import。它内部用 Web Worker + Blob 内联 WASM，无需额外 Next 资源配置，
  也不卡主线程。若遇 CSP `unsafe-eval` 报错，改用 `heic-to/csp`。
- 中间格式用 JPEG q0.92：HEIC 本就有损、典型输出也有损，二次压缩不可感知；好处是内存低，且
  归一化后 `image.type==="image/jpeg"` → 默认输出自动落 JPG（适合照片）。

## xxx-to-ooo 转换落地页（/tools/[conversion]）

- 为「heic to jpg」等高搜索词建的专属 SEO 落地页，配对配置在 `lib/conversions.ts`（18 个）。
- 路由 `app/[locale]/tools/[conversion]/page.tsx` 与静态工具目录**同级共存**：Next 静态段优先，
  `image-converter` 等不被遮蔽；`generateStaticParams` 预渲染白名单，页面内 `parseConversionSlug`
  守卫让未知 slug `notFound()`。
- ⚠️ **本路由绝对不能加 `export const dynamicParams = false`**（issue #1 的根因，全站 63 个内链 404）：
  它会把 prerender-manifest 里本路由的 `fallback` 置为 `false`（`FallbackMode.NOT_FOUND`），而
  `base-server.getStaticPaths()` 返回的 `staticPaths` 恒为 `undefined`（Next 假定「查磁盘缓存时已命中」）。
  我们的 `open-next.config.ts` 没有配 `incrementalCache`，Worker 里每次请求都是 `x-nextjs-cache: MISS`，
  Next 无从确认路径预渲染过 → **连白名单 slug 也一律 404**。
  静态段路由（`/tools/image-converter` 等）不走这个 fallback 判定，所以只有动态段中招，
  `next build` 和 `next dev` 都看不出问题，**只有 `pnpm --filter web preview`（workerd）能复现**。
  回归护栏在 `lib/conversions.test.ts`（源码级断言）。
- 落地页正文按配对**组合**而非整段复用（整段复用 = 重复内容，白建 18×7 个页面）：
  `lib/conversions.ts` 的 `FORMAT_TRAITS`（hasAlpha / isAnimated / isLossy）推导出 `conversionNoteKeys()`，
  `lib/conversion-content.ts` 再把「来源格式痛点 + 目标格式收益 + 推导出的注意事项」拼成每页独有的
  features / steps / faq / hero 场景卡；只有格式名走 `{from}/{to}` 插值。
- 新增配对只需往 `CONVERSION_PAIRS` 加一行，路由 / sitemap / 站内链接（`ConversionLinks`）/ 文案组合自动覆盖。
  sitemap 本体是 `public/sitemap.xml`（`pnpm --filter web generate:sitemap`，`build` 会先跑它）；
  `lib/sitemap-document.test.ts` 锁着提交的文件和生成结果一致，漏跑会在测试里失败。
  新增**格式**还要在 `CONVERSION_FORMAT_LABELS`、`FORMAT_TRAITS`、各 locale 的 `conversions.sourceNotes`
  里补一行，以及 `ACCEPTED_IMAGE_TYPES` 放开输入。
- 输入格式放开到 AVIF / GIF / BMP：浏览器 `<img>` 原生能解码，走的还是既有 canvas 管线，零额外依赖；
  输出仍只有 PNG/JPEG/WebP（`canvas.toBlob` 只保证这三种，AVIF 编码 Safari/Firefox 不支持，不做）。
  动图（GIF / 动画 WebP / 动画 AVIF）只取第一帧，文案里已明确告知。

## 服务端抓取 / 后端路由（OG 校验器引入）

本项目首个后端能力，抽成可复用层供日后工具共用，别再为单个功能现写抓取：

- **共享抓取核心 `lib/http/safe-fetch.ts`**：所有「抓取用户提供 URL」的功能都走它。
  `safeFetch(url, opts, fetchImpl=fetch)` 做 SSRF 守卫 + 手动逐跳跟随重定向（**每跳重跑** IP 筛查，
  防 302 跳内网）+ `AbortController` 超时 + 按 `maxBytes` 流式截断读取。`fetch` 注入便于单测（传 fake，
  无需 stub 全局）。返回的 `bytes` 显式标注 `Uint8Array<ArrayBuffer>`——否则 TS 5.7 起 `Response`
  body 的 `BufferSource` 类型对不上。
- **SSRF 能挡什么/挡不住什么（诚实）**：字面量 IP（私有/环回/`169.254.169.254` 云元数据/IPv4-mapped）
  与 `localhost` 都拦。**挡不住 DNS-rebinding**——workerd 上无法自解析 DNS 或拿到实际命中 IP，
  域名解析到内网无法在 Worker 内封堵；当前无私有源站可被渗透，残余风险低，作为已知项接受。
- **响应助手 `lib/http/response.ts`**：`HttpError(code,status)` + `jsonOk/jsonError` + `corsHeaders`。
  CORS **只回显本站源**（`siteConfig.url` + localhost），不开放 `*`，免得 Worker 被当公共代理；
  同源 GET 不带 `Origin` 头、也就没有 ACAO，属正常（同源本不需要 CORS）。
- **三个路由**：`/api/og`（抓取→解析→图片元信息→校验，返回结构化报告）、`/api/sitemap`
  （抓取→解析→按 sitemaps.org 协议校验，返回结构化报告）与 `/api/fetch`（通用代理，带 CORS
  回传原始内容，供将来客户端工具跨域取数）。均 `GET`，**不写 `export const runtime`**：
  OpenNext 把所有 server 面打进一个 worker 跑在 workerd，`runtime="edge"` 是 Vercel 专用、在此
  no-op。短缓存 `s-maxage=60`，配 UI「重新检测」(`fresh` 参数) 强制刷新。

### workerd 下的库选型（已实测通过 `opennextjs-cloudflare preview`）

- **HTML 解析用 `node-html-parser` 而非原生 `HTMLRewriter`**：项目没装 `@cloudflare/workers-types`，
  用 `HTMLRewriter` 要补类型且可能与 `lib.dom` 的 `Response`/`fetch` 冲突。`node-html-parser` 自带类型、
  纯 JS、`nodejs_compat` 下可跑，且能写成纯函数 `parseHeadTags(html, base)` 直接单测。接口稳定，
  日后要换回流式解析只换实现不改签名。
- 同一个 `node-html-parser` 也够用来解析 sitemap XML（`<urlset>`/`<sitemapindex>`），**没有再引入
  专门的 XML 解析依赖**。代价是它对 XML 较宽容、不校验良构性，所以 sitemap 校验只能做「结构存在性
  + 字段合法性」判断，不是严格的 XML well-formedness 校验——已知限制，够用即可。
- **图片尺寸用 `image-size` v2**：v2 是 buffer-only（`imageSize(uint8array)`，**绝不能传文件路径**，
  否则会摸 `fs`），正好契合 workerd。配 ranged GET `Range: bytes=0-65535` 只取头部读宽高，体积优先
  解析 `Content-Range` 总量（206 的 `Content-Length` 是分片大小，不能当全量）。
- **校验规则集中在 `lib/og/validator.ts`（纯函数，前后端共用）**：网址模式（服务端）与上传模式
  （客户端 `createImageBitmap` 读尺寸）走同一套 `OG_SPEC` 与 check 函数，判定一致。各平台尺寸/体积/
  格式阈值集中此处，注释标了官方依据，规格漂移时只改这里。

### Sitemap 校验器（`lib/sitemap/validator.ts` + `/api/sitemap`）

- **范围只做结构/规范校验，不抽检链接可访问性**——刻意取舍：抽检需要对 sitemap 里列出的每条 URL
  再发起请求，条目一多就是「单次校验触发大量对外抓取」，成本和执行时间都不可控。如需要，应该是
  独立开关而非默认行为。
- **`<sitemapindex>` 不递归抓取子 sitemap**：只校验索引本身和每个子 sitemap 的 `<loc>` 是否合法，
  不深入抓取子文件——同样是避免无界扇出请求。
- 抓取上限设 10MB（`FETCH_MAX_BYTES`），比协议允许的 50MB 保守很多；命中上限不是静默截断，report
  里会带 `content-truncated` 提示。gzip 压缩的 sitemap（`.xml.gz`）**暂不支持**，用响应体前两字节
  的 gzip magic number（`0x1f 0x8b`）识别后直接在报告里标 `gzip-unsupported`，不强行当文本解析。

### PDF 去密码（`lib/pdf-password-remover/*` + `/tools/pdf-password-remover`）

- **解密引擎选 `@neslinesli93/qpdf-wasm@0.3.0`**：qpdf `--decrypt` 是字节级保真的标准解密，包为
  ISC + qpdf 本体 Apache-2.0（无 AGPL 风险，mupdf 因此被排除）。仅作 devDependency 装，供集成
  测试在 Node 里跑真 wasm；**运行时不打包、走 CDN 懒加载**。
- **懒加载走 CDN、不自托管**：只在用户选文件后才拉 `qpdf.js`(43KB)+`qpdf.wasm`(1.3MB)，主
  jsDelivr / 备 unpkg，版本锁定 URL 带 `immutable` 一年强缓存，用户只下一次。加载期间弹进度
  Dialog。这样工具页首屏零额外负载。
- **glue 是 UMD，用 `new Function` 求值取工厂，别用 `<script>`+`window.Module`**：后者依赖 onload
  时序且要清理全局，在 React 严格模式并发挂载下不可靠（实测卡死）。fetch 源码 → `new Function(
  'module','exports',src)` → 取 `module.exports.default`，确定性强，无 CSP 问题（Next 默认允许）。
- **qpdf 12.2.0 wasm 构建的退出码与官方文档不符，务必以实测为准**：所有 "invalid password" 都直接
  `exit 2`，不走文档里的特殊码。实测矩阵：`--decrypt` 空密码→无密码文件 0 / 仅权限密码 0 / 需要密码 2；
  `--is-encrypted`（仅文件可打开时可靠）→加密 0 / 未加密 2；`--requires-password` 带密码→正确 3 / 错误或未加密 2。
  据此 `detectAndUnlock` 用「空密码试解 + `--is-encrypted` 二次判别」区分 未加密 / 仅权限密码 / 需要密码。
- **抑制 qpdf 的 console.error 噪声**：此 glue 不支持 `printErr` 选项，qpdf 把 "invalid password"
  写到 `console.error`，且 Emscripten 在**实例化时**就绑定了当时的 `console.error` 引用——所以要
  从 `factory()` 到 `callMain()` 全程临时接管 `console.error`（只包 callMain 无效），否则检测阶段的
  预期报错会污染控制台并触发 Next 报错浮层。
- **content-length 是 gzip 压缩后大小**：CDN 对 wasm 开了 gzip，流式下载统计的是解压后字节
  (1.33MB)，而 `content-length` 是压缩后 (~441KB)，故进度百分比要 `Math.min(100, …)` 封顶。

## 简繁转换（`lib/chinese-converter.ts` + `/tools/chinese-converter`）

- **转换引擎选 `opencc-js`**：纯 JS 实现，无需 WASM，MIT + Apache-2.0 双协议。本地依赖走 bundler
  自动分包，不是 qpdf 那种 CDN 方案（opencc-js 是纯 JS，Next.js/Turbopack 能直接对动态 import
  分包，没有 WASM 那样需要外部托管的理由）。
- **按方向拆两个动态 import，不要用包根路径**：`opencc-js/cn2t`（cn→繁，未压缩 1.09MB /
  传输约 0.45MB）与 `opencc-js/t2cn`（繁→cn，未压缩 0.10MB / 传输约 0.05MB）。包根
  `opencc-js` 是 full 包（未压缩 1.18MB / 传输约 0.49MB），两个方向打进同一分包，繁→简会白下
  约 9 倍体积。体积主体是 STPhrases（49K 条词组，约 1MB），无法裁剪；两个方向都用过的用户
  总下载量与 full 包持平。
- **`getConverter()` 缓存的是构建 Promise**：按 `from:to` 缓存，并发调用合并成一次构建；失败时
  移除缓存，下次可重试。
- **务必用顶层 `Converter({from,to})`，不要用 `opencc-js/core`+`opencc-js/preset` 手搓**：
  官方 README 建议树摇用法（`import * as OpenCC from "opencc-js/core"` 手动拼
  `ConverterFactory(...)`），但实测发现地区变体（`twp`/`hkp`）的高质量转换依赖内部
  `configs` 表里预先算好的 `segmentation`（分词边界）+ `conversionChain` 组合——`opencc-js/preset`
  导出的 `from`/`to` 只是原始字典分片，**不含 `configs`**，手搓等于重新实现分词逻辑，容易在
  地区惯用词转换上出细节偏差。顶层 `Converter()` 内部按 `{from,to}` 自动映射到正确的具名
  config（如 `cn→twp` 映射到 `s2twp`，`twp→cn` 映射到 `tw2sp`）并应用完整的
  normalization/segmentation/conversion 链，正确性优先于分包体积，就用它。方向子路径包
  （`opencc-js/cn2t`、`opencc-js/t2cn`）同样导出顶层 `Converter()`，configs 齐全，符合这条原则。
- **首次加载用「挂载即预取」而不是纯懒加载（issue #10）**：词典只在用户输入后才加载时，4G
  移动端首次转换要等 3–5s。现在客户端组件挂载后立即 `preloadChineseConverter()`（`useEffect`
  在首屏绘制后执行），方向/地区切换同样预取，输入区 `onFocus`/`onPointerDown` 立即加载；
  `navigator.connection.saveData` 为 true 时跳过主动预取。**不要用 `requestIdleCallback` 调度
  预取**：实测 4 倍 CPU 降速的手机上主线程一直忙，idle 回调每次都是 1.2s 超时才触发，等于凭空
  多等 1.2s；立即预取（低优先级 async script）不影响 LCP。4G 模拟实测首转等待：立即输入
  5.2s→2.7s，停顿 2s 后输入 3.0s→0.9–2.0s，LCP 1.85s 级别不变。
- **加载态文案带体积提示**：`DICTIONARY_SIZE_HINT` 按方向给近似传输体积（0.5MB / 50KB），
  7 语言文案里用 `{size}` 占位符，说明是一次性下载、之后走缓存。
- **预取期间显示「词典准备中…」状态芯片**：放在工具栏右侧 select 的左边，用 `absolute right-full`
  定位、不进文档流——芯片出现/消失不挤动 select，实测 CLS 从 0.0078 回到 0。芯片用
  `role="status"` + `aria-live="polite"`，Spinner 加 `aria-hidden` 避免重复播报。
- **方向+地区 → locale 对照**：`cn`（简体）↔ `t`（标准繁体，OpenCC 中间形式）/ `twp`（台湾正体，
  含地区惯用词）/ `hkp`（港澳繁体，含地区惯用词）。`t` 不建议作为最终展示用的"任意繁体"，但作为
  "不带地区倾向的标准繁体"选项对用户是合理的。
- **繁体→简体也要传对应的地区 locale（而非统一用 `t`）**：`twp→cn`/`hkp→cn` 会把台湾/港澳惯用词
  （如"軟體"）正确转换回对应简体词（"软件"），而不是走字符级直译；UI 上的"繁体地区"选择器对两个
  方向都生效，不只是"简→繁"时才有意义。

## Markdown 渲染必须过 DOMPurify（`lib/markdown-to-pdf.ts`）

- **marked 自 v5 起不再净化输出**，`marked(source)` 会把原始 HTML 原样透传。实测
  `<script>`、`<img onerror>`、`<div onmouseover>`、甚至 Markdown 链接语法
  `[x](javascript:…)` 生成的 `href="javascript:…"` 全部照单全收。工具页把结果喂给
  `dangerouslySetInnerHTML`，用户从陌生仓库下个 README 丢进来就是 XSS。
- **选 DOMPurify 而不是覆写 marked 的 `html` renderer**：后者把原始 HTML 一律转义，会连
  `<details>`/`<br>`/内联表格一起废掉——而这些对「Markdown 转 PDF」是真实需求（折叠块、
  强制换行、手写表格）。DOMPurify 只摘掉危险标签和属性，合法内联 HTML 全留。
- **用默认配置，不要加 `USE_PROFILES: { html: true }`**：那会顺手禁掉 SVG/MathML，而
  用户手写内联 SVG 画图是合理用法，DOMPurify 默认配置本来就能安全处理 SVG。
- **`renderMarkdown()` 因此是「仅浏览器」函数**：DOMPurify 在没有 DOM 的环境下
  `isSupported === false`，且**根本不挂载 `sanitize` 方法**（`typeof sanitize === 'undefined'`），
  调用会直接抛 TypeError——是硬失败，不会静默放行未净化的 HTML，这点可以放心。
  但也因此别在 server component / Route Handler 里调它。不用 `isomorphic-dompurify`：
  它会把 jsdom 拖进 bundle，Cloudflare Workers 跑不了。
  模块顶层 `import DOMPurify` 本身在无 DOM 环境是安全的（不抛错），所以 SSR/SSG 预渲染正常。
- **`lib/markdown-to-pdf.test.ts` 必须声明 `// @vitest-environment jsdom`**：全局 vitest
  environment 是 `node`，不加这行净化相关用例会全部 TypeError。

## marked 18 任务列表与「方言」（`lib/markdown-to-pdf.ts`）

- **marked 18 的 GFM 任务列表只输出 `<li><input disabled type="checkbox">`，不带 GitHub 规范 class**：
  GitHub 规范结构是 `ul.contains-task-list` / `li.task-list-item` / `input.task-list-item-checkbox`。
  不要在打印 CSS 里写 `ul.contains-task-list` 选择器——marked 永远不输出它（此前 shadcn-typeset
  的 checkbox 样式一直没生效就是这个原因）。用 DOM post-process 补全：
  `DOMParser` 解析净化后的 HTML → 找 `li > input[type="checkbox"]` → 逐级加 class → 序列化
  `doc.body.innerHTML` 返回。注意 jsdom/浏览器序列化属性顺序是**插入顺序**，
  `classList.add()` 的结果会出现在 `disabled="" type="checkbox"` 之后，测试断言别写死属性顺序。
- **checkbox 打印样式用自绘方框**（`appearance: none` + `border` + `:checked::after` 画 45° 勾）：
  原生 input 在打印时跨浏览器表现不可控。勾的尺寸要跟着方框走（`width: 0.3em` 量级），
  四套样式（classic / tailwind-typography / shadcn-typeset / md-preview + typeset.css）同一套写法。
- **「方言」= marked 的 per-call options**：全局 `marked.use({ gfm: true })` 改成
  `marked(source, { gfm: dialect === "github" })`。marked 18 原生只支持 CommonMark / GFM 两档
  （gfm on/off 控制表格、删除线、任务列表、autolink），footnote **不内置**（`[^1]` 会被当普通
  链接）。方言选项在 UI 上是独立于「样式」的 Select，两者正交：方言管解析，样式管排版。

## 缓存策略（issue #3）

OpenNext 部署在 Workers，静态资源与运行时响应的缓存策略分三档（实测确认）：

- **`/_next/static/*` 走 `public/_headers` 设 `public,max-age=31536000,immutable`**：Workers
  Assets 的默认头是 `public, max-age=0, must-revalidate`（浏览器每次重验证），`_headers` 文件
  由 OpenNext 原样拷进 `.open-next/assets`，规则对 asset 响应生效。静态产物 URL 带内容 hash，
  可安全 immutable。这是 `opennextjs-cloudflare migrate` 的官方推荐写法。
- **OG 图片全部是运行时渲染**（`opengraph-image.tsx` 不预渲染，走 worker 的 route handler），
  响应默认 `max-age=0`。URL 带源文件内容 hash（`next-metadata-image-loader` 的
  `[contenthash]`），**但渲染内容依赖 messages 文案**——文案更新时 URL 不变，所以不能
  immutable。在 `next.config.ts` `headers()` 里给 `/:path*/opengraph-image` 设
  `public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800`（1 天 + 7 天 SWR，
  与文案低频更新节奏匹配）。配置抽在 `lib/cache-headers.ts`，纯逻辑可单测。
- **运行时动态结果保持短缓存不碰**：`/api/og`、`/api/sitemap`、`/api/fetch` 继续
  `s-maxage=60 + stale-while-revalidate=300`；页面 HTML 继续 `s-maxage=31536000`；
  `public/pdf/*`（pdfjs worker）保持 `max-age=0`（URL 无 hash，升级即换内容，不宜长缓存）。

用户上传/转换结果全部在浏览器本地（WASM），服务端响应不含用户内容，无 no-store 需求。

## 图片裁切器（`lib/image-cropper.ts` + `hooks/use-image-cropper.ts`）

- **分层沿用转换器约定**：百分比↔像素矩形、比例预设、导出等纯函数放 `lib/image-cropper.ts`；
  hook 只做选框/缩放/键盘微调的状态编排。`PercentCropRect` 自持类型（单位 0-100），
  不直接依赖 `react-image-crop` 的类型，避免纯函数层被组件库污染。
- `computeCropPixelRect` 先 round 再钳制：`sx/sy >= 0`、`sWidth/sHeight >= 1` 且不越界，
  结果可直接喂 `drawImage`，调用方不用二次校验。
- 复用 `image-converter` 的 `loadImage` / `canvasToBlob` / 错误码体系，不另起管线；
  新增管线需求先看转换器里有没有现成的。

## 网页内容转 Markdown（`lib/html-to-markdown*.ts`）

- **解析复用 `node-html-parser`**（与 OG 解析同库，不新增依赖）。
  `SKIPPED_TAGS` 丢脚本/样式/嵌入内容与完整文档粘贴时的 head 噪音；
  `BLOCK_TAGS` 白名单决定哪些标签独立成块，未列出的标签一律按内联透传处理。
- **转义分两层**：`escapeMarkdownText` 管位置无关字符，`escapeLineStartMarkers` 只管行首
  （标题/列表/引用）。调用方必须先转义原始文本、再拼接自己生成的语法前缀，
  否则会把自己生成的符号也转义掉。
- `parse` 配置**故意不写 `pre` key**：这个 key 只要存在（不论值），`<pre>` 内部就被整段当字符串，
  `<code class="language-x">` 解析不出子元素，代码语言检测直接失效。

## 图片转换器 JPEG 底色与首帧提示

- JPEG 不支持透明，canvas 导出前按底色 `fillRect`，默认白。
  `normalizeBackgroundColor` 只认 `#rrggbb`，其余回默认；`ResultImage.backgroundColor`
  参与批量管线的过期判定（换底色即视为需重新生成）。
- **动图只取第一帧是 canvas 管线的固有语义**，不是 bug。徽标只打给 GIF
 （`isFirstFrameOnlySource`）：AVIF/WebP 动静在浏览器侧无法低成本判定，不做误报。
- 转换 hub、裁切器、18 个转换落地页经 `RelatedTools` 互链；es/pt/vi 落地页标题带
  `gratis`/`grátis`/`miễn phí` 承接本地查询词。
- **上传大框空状态整框可点**：`components/ui/drop-zone.tsx` 的 `clickable + onBrowseClick`，
  点空白处直达文件选择框，点内部按钮不重复触发；有内容后保持不可点防误触。
  5 个上传卡（转换器/裁切器/PDF 编辑器/PDF 去密码/OG 校验）统一走这个约定。
- **转换设置持久化**：`stores/image-converter-store.ts` 经 zustand `persist` 存
  `evertools:image-converter-settings:v1`（格式/缩放/质量/底色/裁切锚点/宽高全记，读回时逐项
  校验）。上传首图不再重置设置（只在宽高为空时回填原图尺寸），「清空」按钮只清图片不洗设置；
  落地页 `preferredOutputFormat` 仍优先覆盖。

## 首页 SEO title 品牌规则（issue #4）

- 品牌统一为 **Meathill Studio Tools**，`EverTools` 不再出现在用户可见文案中。
- title 以品牌开头、≤75 字符（SERP 截断线）、与 H1 分工：title 承担品牌 + 主要工具意图，
  H1 承担价值主张；layout 的 `defaultTitle` 不含品牌，避免 `name | defaultTitle` 重复拼接。
- 回归护栏在 `lib/home-metadata.test.ts`（7 locale 全覆盖 + 无残留 EverTools 断言）。

## Next/OpenNext prefetch 与 observability（issue #5）

- Next 16.3 + OpenNext cache interception 会触发无限 `_rsc`/segment 预取跑量：
  `open-next.config.ts` 显式 `enableCacheInterception: false`
 （上游 `opennextjs-cloudflare#1348` 未合并前保持关闭），全站 `Link` 加 `prefetch={false}`。
- `wrangler.jsonc` 里 `observability.enabled = false`，停止日志额度消耗。
  这两处都是成本开关，改动前先确认 Worker 请求量/日志账单的影响。

## 工具页移动端首屏：工具必须排在场景卡之前（issue #9）

- **场景卡的桌面/移动位置是两套 DOM**。hero 与工具区是两个 section，HTML 顺序没法用 CSS
  `order` 跨 section 调整，所以 `ToolPageLayout` 用 `ScenariosCard` 渲染两份同一 props 的卡：
  hero 里那份 `hidden lg:flex`，工具区那份 `mt-10 lg:hidden`。别为了「去重」合并回一份，
  否则 390×844 首屏又只剩 hero 文案 + 场景卡，工具被挤到 y≈878（issue #9 的原始现象）。
- **移动端首屏预算**：390×844 下 header 57、hero（badges+H1+描述）约 273、工具区 padding 40。
  2026-11 实测把 `chinese-converter` 的输入框从 y≈1070 拉到 y≈562。
  - 面包屑在 `<sm` 隐藏（header 里已有产品切换，省 44px）；hero 竖向 padding 移动端 `py-10`。
  - header 从 125 降到 57：品牌合成单行、徽标删除、三个控件进汉堡菜单（见下节）。
- **验收口径**：输入区（或上传区）< 844，全站 70 个 locale×工具组合已全部达标（最差 787）。
- 回归护栏：`components/tool-page/tool-page-layout.test.ts` 断言两份卡的 DOM 顺序与断点显隐。

## 移动端 header：单行品牌 + 汉堡菜单

- 原来 390 宽下 header 是两排：studio 小字 + 产品名 + 「本地处理」徽标挤一列，三个控件换行到第二行，
  合计 125px——比整屏的 1/7 还多，直接吃掉工具的首屏位置。
- 现在：品牌单行 `Meathill Studio Tools`，`<md` 时产品网络 / 语言 / 主题收进右侧汉堡的 Popover
  （`components/site-header.tsx`），`≥md` 平铺。默认语言 `zh` 的路径不带前缀，验收要用
  `/tools/<slug>` 而不是 `/zh/tools/<slug>`（后者 307）。
- 品牌名全站统一为 `Meathill Studio Tools`（2026-11 决定）：`siteConfig.name`、`siteTitle`、
  首页 title/description、结构化数据里的工具列表名、12 个 OG 图、header 全部一致。
  更长带来两个约束：es/pt 的首屏 title 已删掉 `online` 才压进 75 字符；面包屑和产品网络的
  站点名来自 meathill-brand 的清单，已在 brand 仓库把 evertools 条目改名并发布 0.2.1
  （本站依赖 ^0.2.1），再改品牌名要两个仓库一起动。
- **「本地处理」徽标不要再加回 header**：hero badges 里已有「浏览器本地处理」。
  i18n 的 `header.localProcessing` 已换成 `header.menuLabel`（汉堡的 aria-label）。
- **base-ui 1.4.1 的坑**：受控 Popover（传 `open` + `onOpenChange`）必须把同一个 id 同时给
  `Popover` 的 `triggerId` 和 `PopoverTrigger` 的 `id`，否则点击完全没反应、也不报错。
- **dev 下点不开任何东西的真凶**是 `next.config.ts` 的 `allowedDevOrigins`：Next 16 只信任启动时
  打印的 origin（`localhost`），用 `127.0.0.1` 打开时 `/_next/*` 的 dev 资源被判跨源，
  服务端日志只有一行 `Blocked cross-origin request`，客户端表现为 HMR websocket 握手失败、
  整页不水合。已把 `127.0.0.1` 加进白名单；再遇到「页面正常但点不动」，先看 dev server 日志。
- 回归护栏：`components/site-header.test.ts`（单行品牌、无徽标、`md:` 断点显隐）。
