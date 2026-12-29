# 《保险精算学》期末复习控制台 — 研发实录 (DEV_JOURNAL)

## 第 1 轮 [2026-12-29 17:10]：第 1–6 章复习控制台与分章矢量讲义首版构建、全链路 QA 排障与发布

### 1. 本轮需求与目标 (User Intent & Goal)
- **原始诉求**：基于《保险精算学》第 1–6 章教师课件 PDF（`ch1.pdf`–`ch6.pdf`、`review1_6.pdf`）、第 1–3 章预提取大纲以及第 1–6 章教授题库，独立构建一套与工作区实体书风格一致的期末复习控制台与分章高清讲义网站，并发布到 GitHub Pages (`Coolzs77/actuarial-study-console`)。
- **范围硬约束**：严格限定第 1–6 章（第一章利息理论基础、第二章确定年金、第三章生命表基础、第四章趸缴纯保费、第五章年金的精算现值、第六章期缴均衡保费与毛保费），**彻底排除**第 7–10 章（责任准备金、现金价值、多减因等）以及 MATLAB/上机实验内容。
- **工程验收目标**：
  1. 数据层：连续 ID、章节汇总与卡片逐章一致、12 道精选作业（每章 2 道）、六大题型专项 100% 携带 `sourceCategory`/`sourceLabel` 且无冗余标签泄漏、100 分模考组卷精确配平、全部 KaTeX 公式通过 `throwOnError: true`。
  2. 交互与排版层：Scheme-1 单行 28px 工具栏、T2 文件夹耳标页签、L4 统一卡片顶栏（答题/重做 `0px` 题干位移）、M2 下划线挖空（速记默认不遮挡，点击显露 `0px` 位移）、全站 `0` 原生 `<select>`、`SyncModal` Portal 挂载、纯覆层手写批注（仅本地持久化）。
  3. 讲义与导出层：7 节独立零 CDN 离线 HTML（`ch1.html`–`ch6.html` + `formula-sheet.html`，页码 `1 / 7`–`7 / 7`）+ 整本 `index.html`，纯 `<svg class="hb-stylus-svg">` 批注层（`0` `<canvas>`），`420px → 1440px` 窗口缩放尾部留白 `< 120px`；单源导出 `docs/保险精算学_期末复习全书汇总.md` 且零残留 `\(` / `==N==` / 奇数 `$`。

---

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **核心架构与 UI 壳层**：
  - [src/data/types.ts](file:///e:/workspace/actuarial-study-console/src/data/types.ts)、[src/data/chapters.ts](file:///e:/workspace/actuarial-study-console/src/data/chapters.ts)、[src/data/handbookSections.ts](file:///e:/workspace/actuarial-study-console/src/data/handbookSections.ts)、[src/data/index.ts](file:///e:/workspace/actuarial-study-console/src/data/index.ts)：统一定义 6 章元信息（36 速记 / 206 考点）与 7 节讲义注册表，并对齐 `actuarial_` 存储前缀、`actuarial_v1:` 云端命名空间、`ACTUARIAL:` 离线同步码与 `actuarial_stylus_v1:` 笔迹键名前缀。
  - [src/components/PracticeCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/PracticeCanvas.tsx)、[src/components/PracticePaperView.tsx](file:///e:/workspace/actuarial-study-console/src/components/PracticePaperView.tsx)、[src/components/MockExamCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/MockExamCanvas.tsx)、[src/components/RecitationCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/RecitationCanvas.tsx)、[src/components/HomeworkCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/HomeworkCanvas.tsx)、[src/components/HandbookCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/HandbookCanvas.tsx)、[src/components/RightSidebar.tsx](file:///e:/workspace/actuarial-study-console/src/components/RightSidebar.tsx)、[src/components/common/MarkdownViewer.tsx](file:///e:/workspace/actuarial-study-console/src/components/common/MarkdownViewer.tsx)：完成 5 模式控制台壳层、当 `multiChoiceQuestions` 为空时自动隐藏多选页签、100 分 6 题型模考面板与全站无原生 `<select>` 替换。
- **单一数据源模块**：
  - [src/data/recitation.ts](file:///e:/workspace/actuarial-study-console/src/data/recitation.ts)（36 张，每章 6 张，206 考点，428 条 KaTeX）、[src/data/homework.ts](file:///e:/workspace/actuarial-study-console/src/data/homework.ts)（12 题，每章 2 题，291 条 KaTeX）、[src/data/keywords.ts](file:///e:/workspace/actuarial-study-console/src/data/keywords.ts)（180 词精算词表）、[src/data/pptRefs.ts](file:///e:/workspace/actuarial-study-console/src/data/pptRefs.ts)。
  - [src/data/terminology.ts](file:///e:/workspace/actuarial-study-console/src/data/terminology.ts)（24 题）、[src/data/examData.ts](file:///e:/workspace/actuarial-study-console/src/data/examData.ts)（填空 24、单选 36、多选 `[]`、计算 20、证明/简答 10、综合分析 5，总计 119 道专项题 + 100 分 `generateMockExamPaper`）、[src/data/exam.ts](file:///e:/workspace/actuarial-study-console/src/data/exam.ts)。
- **离线矢量讲义与 Markdown 导出**：
  - [public/handbook/sections/ch1.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch1.html) 至 [public/handbook/sections/formula-sheet.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/formula-sheet.html) 与 [public/handbook/index.html](file:///e:/workspace/actuarial-study-console/public/handbook/index.html)：预渲染 709 条 KaTeX 公式（66 块级 + 643 行内），内置本地 `fonts/*.woff2`（20 个）与纯矢量 `<svg class="hb-stylus-svg" viewBox="0 0 1000 1000">` 批注层。
  - [scripts/export_review_md.ts](file:///e:/workspace/actuarial-study-console/scripts/export_review_md.ts) 生成 [docs/保险精算学_期末复习全书汇总.md](file:///e:/workspace/actuarial-study-console/docs/保险精算学_期末复习全书汇总.md)（182,468 字节，2,563 行，0 校验错误）。
- **自动化测试与实机 QA 套件**：
  - [tests/verifyData.ts](file:///e:/workspace/actuarial-study-console/tests/verifyData.ts)（89 项数据、范围红线、来源标签、100 分模考与 1,684 条 KaTeX `throwOnError: true` 断言）。
  - [tests/verifyHomeworkHierarchy.ts](file:///e:/workspace/actuarial-study-console/tests/verifyHomeworkHierarchy.ts)（10 项作业 4 层级与关键词审计）。
  - [tests/verifyPracticeUI.tsx](file:///e:/workspace/actuarial-study-console/tests/verifyPracticeUI.tsx)（93 项 React SSR 运行时渲染审计，含 `MathText` 标题公式、粗体混排公式与带冒号一级标题回归测试）。
  - [verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs)（85 项文件清单、7 节讲义 SVG/零 `<canvas>`/页码/零 CDN、源码防残留与导出 MD 洁净度检查）。

---

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)

1. **实机截图巡检发现组件标题/名词字段泄漏原始 `\(...\)` 公式串**
   - **问题现象**：在 headless Chrome `1440×900` 实机截取 [mock_exam_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/mock_exam_1440.png) 时，名词解释第 4 题直接输出了未渲染的原始字符串 `4. 寿险换算函数（\(D_x, C_x, M_x, R_x\)） (3分)`。
   - **根本原因 (RCA)**：`terminology.ts` 与 `examData.ts` 中共有 11 条 `.term` / `.title` 字段包含行内 KaTeX（如 `\(D_x, C_x, M_x, R_x\)`、`\(\bar{A}_x = \frac{i}{\delta} A_x\)`），而 `MockExamCanvas.tsx`（L630/881/977/1066）、`PracticeCanvas.tsx`（L1607/1623）、`PracticePaperView.tsx`（L324）、`RightSidebar.tsx`（L701）及 `RecitationCanvas.tsx`（L233）9 处直接以纯文本 JSX 插值输出，绕过了 `<MathText>`。
   - **具体解法**：先在 [tests/verifyPracticeUI.tsx](file:///e:/workspace/actuarial-study-console/tests/verifyPracticeUI.tsx) 增补 SSR 回归断言并在未修复代码上确认真实报错（`[FAIL] PracticeCanvas [terms #16]`），随后将上述 5 个组件的全部 9 处插值统一替换为 `<MathText text={...} />`，复跑 SSR（91/91）与 Chrome 实机截图确认渲染为正常斜体下标公式。

2. **实机截图巡检发现 `MarkdownViewer.tsx` 两处排版解析缺陷**
   - **问题现象**：在 [recitation_desktop_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/recitation_desktop_1440.png) 中，`**第 \(n\) 期实际利率**：` 渲染出可见星号 `**第 n 期实际利率**`；在 [homework_desktop_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/homework_desktop_1440.png) 中，`*（二）第（1）问：常利息力情形*` 渲染成深灰正文而非翡翠绿一级小标题。
   - **根本原因 (RCA)**：
     - 缺陷 A：`renderInlineFormatted` 与 `MathText` 先按 `MATH_TOKEN_REGEX` 拆分 `\(...\)`，再在非公式分片上匹配 `(\*\*[^*]+\*\*)`，导致跨越行内公式的 `**第 \(n\) 期实际利率**` 被切成三段，首尾 `**` 无法配对而原样泄漏。
     - 缺陷 B：块级解析中 `hasColonWithBody`（`/[:：].+$/`）对含内部冒号的 `*（二）第（1）问：常利息力情形*` 返回 `true`，使其跳过 `if (isSubheading && !hasColonWithBody)` 分支并跌落到普通斜体渲染。
   - **具体解法**：先在 [tests/verifyPracticeUI.tsx](file:///e:/workspace/actuarial-study-console/tests/verifyPracticeUI.tsx) 增补两条回归断言并验证在旧代码上稳定报错（`91 PASSED, 2 FAILED`）；随后在 [src/components/common/MarkdownViewer.tsx](file:///e:/workspace/actuarial-study-console/src/components/common/MarkdownViewer.tsx) 中改为先识别 `**...**` 再在粗体内部渲染行内公式，并将纯 `*...*`（不含 `**`）一级小标题识别前置到 `hasColonWithBody` 之前，同时让 `renderSubheading` 经 `<MathText>` 输出。修复后 SSR 升至 `93 PASSED, 0 FAILED`，复截桌面端图确认两处缺陷完全消除。

3. **分章讲义 KaTeX CSS 版本与构建期渲染器类名前缀不匹配**
   - **问题现象**：参考模板 `handbook-section.css` 首行包含 KaTeX `0.19.1` 样式类（`.katex-sizing`/`.katex-base`），而项目本地安装的 `katex` 为 `0.16.47`（输出 `.sizing`/`.base`）。
   - **根本原因 (RCA)**：预渲染 HTML 输出的 DOM 类名若与内嵌 CSS 版本错位，会导致分数线、积分上下限与矩阵对齐异常。
   - **具体解法**：讲义生成器改为直接内嵌本地 `node_modules/katex/dist/katex.min.css`（裁剪为仅引用本地 `../fonts/*.woff2` / `./fonts/*.woff2`），确保零 CDN 外链且 DOM 与 CSS 版本严格一致。

4. **章节汇总数据对齐与原始课件/题库数学勘误**
   - **问题现象**：初始 `chapters.ts` 占位题数（32 题/160 考点）与最终 `recitation.ts`（36 题/206 考点）存在差异；原课件存在若干打印笔误（如第 3 章剩余寿命积分上限误写、常死亡力密度漏负号抵消、第 4 章例 4.2/4.3 与第 6 章 P73/P91/P92 符号错漏）。
   - **具体解法**：同步 `chapters.ts` 逐章题数（`6/6/6/6/6/6`）与考点分值（`35/34/34/34/34/35`）；全部数值例题与原题库经 Python 复算校正，并在解析中保留原题口径说明。

---

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

#### 图 1：单一数据源、双轨输出与零 CDN 讲义整体拓扑

```mermaid
flowchart LR
    subgraph Raw["课程原始资料 (Ch1–Ch6)"]
        PDF["教师课件 PDF (ch1–ch6 + review1_6)"]
        Bank["第 1–6 章教授题库"]
        Outline["第 1–3 章精编大纲"]
    end

    subgraph SSOT["单一数据源 (src/data/)"]
        Chapters["chapters.ts (6 章元数据)<br/>handbookSections.ts (7 节注册表)"]
        RecHw["recitation.ts (36) + homework.ts (12)<br/>keywords.ts (180) + pptRefs.ts"]
        Exam["terminology.ts (24) + examData.ts (95)<br/>generateMockExamPaper (100 分)"]
    end

    subgraph Outputs["多端交付产物"]
        SPA["React 18 + Vite 6 控制台<br/>dist/assets/* (KaTeX + QRCode 拆包)"]
        MD["scripts/export_review_md.ts<br/>docs/保险精算学_期末复习全书汇总.md"]
        HB["public/handbook/sections/*.html (7 节)<br/>+ index.html + fonts/*.woff2 (20 个)"]
    end

    Raw --> SSOT
    Raw --> HB
    SSOT --> SPA
    SSOT --> MD
    HB -->|同源 iframe 按节加载| SPA
```

- **核心流向与节点拆解**：课程原始资料经人工校核与 Python 数值验算后沉淀为 `src/data/` 单一数据源，同时驱动 React SPA 交互控制台与单文件离线 Markdown 汇总；静态讲义由构建脚本使用本地 `katex.renderToString(..., { throwOnError: true })` 预渲染为 7 节独立 HTML 与整本备用页，通过 `public/handbook/` 直接随 `vite build` 静态分发。
- **条件决策与异常分支**：专项题库按 `multiChoiceQuestions.length === 0` 自动折叠多选页签，避免空列表污染导航；`export_review_md.ts` 在落盘前强制校验零残留 `\(`、零 `==N==`、零奇数 `$` 与零超纲词条，任一失败立即非零退出阻断发布。
- **底层架构收益**：公式渲染、数据变更与离线汇总共用同一份 TypeScript 数据定义，杜绝网页端与离线文档内容漂移；静态讲义首屏无需运行时解析 709 条公式且完全脱离外网 CDN。

#### 图 2：主控制台与分章讲义 `iframe` 跨上下文通信及纯矢量 SVG 批注时序

```mermaid
sequenceDiagram
    participant Host as HandbookCanvas (主控制台)
    participant Frame as sections/*.html (同源 iframe)
    participant SVG as svg.hb-stylus-svg (纯矢量覆层)
    participant Store as localStorage (actuarial_stylus_v1:*)

    Host->>Frame: 加载 handbook/sections/ch1.html
    Frame->>Store: 读取本节归一化坐标笔迹 [0..1000]
    Store-->>Frame: 返回历史 strokes JSON
    Frame->>SVG: 重绘 <path> 矢量路径 (pointer-events: none)
    Frame-->>Host: postMessage(HANDBOOK_SECTION_READY)
    Host->>Frame: postMessage(HANDBOOK_THEME_SYNC: paper/font/dark)
    Host->>Frame: postMessage(HANDBOOK_STYLUS_TOGGLE: true)
    Frame->>SVG: 切换 pointer-events: auto，开启指针采样
    SVG->>Store: 落盘新增归一化路径 (仅本地存储)
    Frame-->>Host: postMessage(HANDBOOK_STYLUS_STATE: active)
    Host->>Frame: postMessage(HANDBOOK_STYLUS_TOGGLE: false)
    Frame->>SVG: 恢复 pointer-events: none (点击穿透正文)
```

- **核心流向与节点拆解**：主控制台与分章讲义之间通过标准 `window.postMessage` 协议完成主题同步（`HANDBOOK_THEME_SYNC`）、锚点滚动（`HANDBOOK_SCROLL_TO`）、上下节跳转（`HANDBOOK_NAV`）及批注状态联动（`HANDBOOK_STYLUS_TOGGLE` / `HANDBOOK_STYLUS_STATE`）。
- **条件决策与异常分支**：退出批注模式后，`<svg class="hb-stylus-svg">` 立即切回 `pointer-events: none`，保证正文文字选择、公式横滑与上下节链接完全穿透；页面宽度从 `420px` 变化至 `1440px` 时，由于不写死像素 `style.height` 且 SVG 采用 `viewBox="0 0 1000 1000" preserveAspectRatio="none"`，画布随文档自然高度自适应，彻底规避旧版 `<canvas>` 超过 `32,767px` 丢块和窄转宽尾部留白问题。
- **底层架构收益**：手写笔迹仅按 `actuarial_stylus_v1:*` 留在本地，既实现刷新持久化与跨视口等比缩放，又不会撑爆公共 KV 同步通道。

#### 图 3：`MarkdownViewer` 粗体混排公式与四层级标题解析流水线（修复后）

```mermaid
flowchart TD
    In["原始 Markdown 文本行"] --> CheckBlock{"块级判定"}
    CheckBlock -->|"$$...$$ 多行/单行"| DisplayMath["KaTeX displayMode=true 渲染"]
    CheckBlock -->|"GFM 管道三线表"| Table["三线表渲染 (单元格经 MathText)"]
    CheckBlock -->|"根据课件 / 根据教材"| Tier4["Tier 4: Slate-500 来源导语 + 可选 ==N== 徽章"]
    CheckBlock -->|"纯 *...* 且不含 ** (前置判定)"| Tier1["Tier 1: Emerald-600 <h4> (内含 MathText)"]
    CheckBlock -->|"含冒号内联小标题"| InlineSub["拆分为 Tier 1 标题 + 子要点列表"]
    CheckBlock -->|"普通列表/段落"| InlinePipe["行内解析: 先拆分 **...** (支持内嵌公式)"]

    InlinePipe -->|"后接冒号 (前置引导词)"| Tier2["Tier 2: Indigo-700 <strong> + 内部 KaTeX"]
    InlinePipe -->|"短词粗体 / keywords[] 命中"| Tier3["Tier 3: Rose-600 关键词 / M2 下划线挖空"]
    InlinePipe -->|"纯行内 \\(...\\)"| InlineMath["KaTeX displayMode=false 渲染"]
```

- **核心流向与节点拆解**：先按块级结构剥离 `$$...$$` 展示公式与三线表，再优先匹配来源导语（Tier 4）与纯 `*...*` 翡翠绿小标题（Tier 1），最后进入行内流水线，按“先粗体 `**...**` → 后行内公式 `\(...\)` → 再关键词高亮/M2 挖空”的顺序逐层处理。
- **条件决策与异常分支**：把纯 `*...*` 小标题检测前置到 `hasColonWithBody` 之前，确保 `*（二）第（1）问：常利息力情形*` 不会因内部冒号被误判为正文；在粗体段落内部二次运行公式分词，确保 `**第 \(n\) 期实际利率**：` 不再被拆断而泄漏星号；普通货币符号（如 `$1000`、`US$500`）因仅解析显式 `\(...\)` 与 `$$...$$` 而原样保留。
- **底层架构收益**：在保持四层级教学高亮和 M2 零位移下划线挖空能力的同时，完整兼容高密度数学公式与中文标点混排场景。

---

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- **桌面端 `1440×900 @1.25 DPR` 实机量化指标**：
  - 题型专项 Scheme-1 顶栏：单行无溢出（`rowScrollW=286 <= rowClientW=286`、`topDiff=0px`）、控件高度严格 `28px`（`[28, 28, 28, 28]`）、T2 页签 6 项单行齐平。
  - L4 统一卡片顶栏：作答前 `relTop=49px`、答错后 `relTop=49px`（`deltaAnswer=0px`）、点击「重做本题」后 `relTop=49px`（`deltaRedo=0px`），且 `错 1 次` 在重做后仍保留并与 `重做本题`/`批注` 处于同一 `[data-stylus-toolbar="true"]` 行内。
  - 全书速记 M2 下划线挖空：默认 `0` 个 `data-masked="true"`；开启遮挡后点击单个挖空显露，实测 `dw=0px, dh=0px, cardDh=0px`。
  - 全本讲义响应式零留白：`420px → 1440px` 缩放后 `docScrollH=3243px, navBottom=3182px`，尾部间距 `61px`（远低于 `120px` 阈值），`0` `<canvas>`、`0` `.katex-error`。
- **移动端 `375×812` 实机指标**：
  - 讲义视图与题型专项视图均实现 `scrollWidth=375 <= innerWidth=375`（`0px` 横向溢出）；T2 页签保持单行横向滚动（`t2SingleRow=true`）；SVG 手写笔迹随屏宽等比缩放。
- **生产包体与稳定性**：
  - Vite 6 构建耗时 `5.31s`–`8.91s`，`react-vendor` `164.85 kB`（gzip `50.44 kB`）、`katex` `261.07 kB`（gzip `77.50 kB`）、主入口 `346.65 kB`（gzip `100.34 kB`）；全流程 Chrome Console / Page Error 计数均为 `0`。

---

### 6. 验证结果与可复现方法 (Verification & Reproduction)
在 `e:\workspace\actuarial-study-console\` 目录下执行以下完整验证链路：

```powershell
# 1. 类型检查与离线全书 Markdown 导出
npx tsc --noEmit
npm run export:md

# 2. 四套自动化测试与生产构建
npm run test:data
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
npm run test
npm run build
```

**实测结果摘要（全部通过，0 失败）**：
- `npx tsc --noEmit`：退出码 `0`（0 errors）。
- `npm run export:md`：`[EXPORT PASS]`，输出 `docs/保险精算学_期末复习全书汇总.md`（182,468 字节，2,563 行，0 校验错误）。
- `npm run test:data`：**89 passed, 0 failed**（1,684 条 KaTeX 公式 `throwOnError: true` 全过，0 残留 `$`，0 实验/MATLAB/Ch7–10 提及，100 分模考配平 `15+10+10+20+25+20=100`）。
- `npx tsx tests/verifyHomeworkHierarchy.ts`：**10 PASSED, 0 FAILED**（12 题逐章 2 题，全部符合 4 层级与关键词要求）。
- `npx tsx tests/verifyPracticeUI.tsx`：**93 PASSED, 0 FAILED**（含 `MathText` 标题公式、粗体混排公式、带冒号一级标题 4 项新增回归校验与 `ACTUARIAL:` 同步码往返校验）。
- `npm run test` (`verify_suite.mjs`)：**85 PASSED, 0 FAILED**（7 节讲义与 `index.html` 全检通过，全站 `0` 原生 `<select>`，0 旧课程标识泄漏）。
- 双端 headless Chrome (`1440×900 @1.25 DPR` + `375×812`) E2E 校验：**20 PASSED, 0 FAILED**，Console/Page Error = `0`，全套实机截图已归档至 `docs/images/`。
