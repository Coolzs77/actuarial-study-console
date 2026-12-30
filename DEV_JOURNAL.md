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

---

## 第 2 轮 [2026-12-29 18:15]：全本讲义零基础教材化重构（3,786 公式 / 144 助学卡片）、移动端网格溢出修复与二次发布

### 1. 本轮需求与目标 (User Intent & Goal)
- **原始诉求**：用户在审阅首版分章讲义后反馈“讲解偏简略、数学与概率基础薄弱时读不懂公式来源与符号含义”。首版 7 节讲义每节仅约 4–5k 字符、709 条公式，偏向复习提纲而非零基础自学讲义。
- **本轮重构目标**：
  1. 将全部 7 节讲义（`ch1.html`–`ch6.html`、`formula-sheet.html`）及整本 `index.html` 重写为零基础教材深度（单章 23k–50k 源字符），在每个核心概念前补充生活直觉与数学/概率速补，每个关键公式提供零跳步推导，每章提供 6–8 道分步手算例题及明确勘误避坑。
  2. 在单节内容体积放大 4–6 倍（最长章节 `ch3.html` 达 1.50 MB、高度 `17,056px`）的前提下，保持纯矢量 `<svg>` 手写批注、`420px → 1440px` 缩放零空白尾（`< 120px`）、移动端 `375×812` 严格零横向溢出与 `0` 控制台/网络报错。

---

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **7 节零基础矢量讲义与整本重编译**：
  - [public/handbook/sections/ch1.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch1.html)（`1 / 7`，989 KB，721 KaTeX，32 助学卡片）：利息本质与时间轴、名义利率/贴现率大小链证明、利息力微积分前置、7 道手算例题与 Ch1 勘误表。
  - [public/handbook/sections/ch2.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch2.html)（`2 / 7`，1.06 MB，511 KaTeX，22 助学卡片）：“第 5 年初 = `t=4`”时间轴法、期末/期初/延期/年付 `m` 次（解释“为何乘 `m`”）/变额年金与分期偿还对照。
  - [public/handbook/sections/ch3.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch3.html)（`3 / 7`，1.50 MB，765 KaTeX，26 助学卡片）：随机变量、CDF/PDF、条件概率导出 `${}_t p_x`、`f_x(t)` 下标含义、生命表各列物理意义与 UDD/CFM/Balducci 三假设推导。
  - [public/handbook/sections/ch4.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch4.html)（`4 / 7`，1.22 MB，559 KaTeX，24 助学卡片）：“趸缴”含义、i.i.d. 与经验 PMF、二倍利息力方差、分位数取对数除 `\ln v < 0` 不等号反向、两全方差协方差项、UDD `\bar{A}_x=(i/\delta)A_x` 双证法及 `R_x` 三角形求和图解。
  - [public/handbook/sections/ch5.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch5.html)（`5 / 7`，1.33 MB，557 KaTeX，20 助学卡片）：`${}_n E_x` 积木直觉、综合支付与当期支付等价性（分部积分 + Abel 求和）、`1 = d\ddot{a}_x + A_x` 存款直觉、内联 SVG 时间轴与 `h` 次给付 UDD 推导。
  - [public/handbook/sections/ch6.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch6.html)（`6 / 7`，818 KB，423 KaTeX，14 助学卡片）：亏损随机变量 `L = Z - PY` 单调性、方差常数消去、4 步分位数定价 SVG 图、均衡毛保费三步拆项法与带状费率 `R(b)`。
  - [public/handbook/sections/formula-sheet.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/formula-sheet.html)（`7 / 7`，617 KB，250 KaTeX，6 助学卡片）：精算符号“头顶 + 四角定位”矢量 SVG 解剖图、六章恒等式路线图与考场选式决策树。
  - [public/handbook/index.html](file:///e:/workspace/actuarial-study-console/public/handbook/index.html)（7.34 MB，累计 **3,786 条预渲染 KaTeX 公式**、**144 个助学卡片**）。
- **文档与实机截图同步**：
  - 更新 [README.md](file:///e:/workspace/actuarial-study-console/README.md) 至 `v1.1.0`，新增 [handbook_ch3_zerobase_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_ch3_zerobase_1440.png)、[handbook_ch4_zerobase_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_ch4_zerobase_1440.png)、[handbook_formula_zerobase_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_formula_zerobase_1440.png) 并刷新 [handbook_desktop_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_desktop_1440.png) 与 [handbook_mobile_375.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_mobile_375.png)。

---

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)

1. **`formula-sheet.html` 在移动端 `375×812` 被 CSS Grid 隐式撑宽至 `429px`**
   - **问题现象**：Round 2 Chrome 实机 E2E 在 `375×812` 移动仿真下加载 `formula-sheet.html` 时，检测到 `window.innerWidth = 429, scrollWidth = 429`（页面被横向撑宽 54px），而 `ch3`/`ch4`/`ch5` 均严格为 `375/375`。
   - **根本原因 (RCA)**：`formula-sheet.html` 中的 `<div class="formula-grid-2">` 网格子项 `.math-box` 未显式设置 `min-width: 0`，CSS Grid 默认按子项 `min-content`（内部未折行 `.katex-display` 宽度）分配轨道宽度，导致整个文档布局视口在移动端被撑大至 `429px`。
   - **具体解法**：在生成器内嵌样式中补齐 `.formula-grid-2 > *, .sec-body > div, .doc-shell .formula-grid-2 > * { min-width: 0; }`、`.math-box { max-width: 100%; overflow-x: auto; }` 以及 `@media (max-width: 720px) { .formula-grid-2 { grid-template-columns: 1fr !important; } }`，同时将移动 E2E 断言收紧为 `scrollW <= 376 && innerW <= 376`。重编译并复跑 Chrome E2E 后，`formula-sheet.html` 实测恢复为严格 `375/375`。

2. **独立打开静态分章页面触发 `/favicon.ico` 404 网络报错**
   - **问题现象**：Chrome 实机独立访问 `handbook/sections/*.html` 时，`Log.entryAdded` 捕获 1 条 `404 (Not Found) /favicon.ico`。
   - **根本原因 (RCA)**：静态讲义 HTML 模板 `<head>` 中缺少 `<link rel="icon">`，浏览器在顶层直接打开页面时自动请求根目录 `/favicon.ico`。
   - **具体解法**：在全部 8 个生成 HTML 的 `<head>` 统一注入 `<link rel="icon" href="data:," />`，复跑 Round 2 E2E 后 `console=[]`、`page=[]` 归零。

---

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

#### 图 1：零基础五类助学模块与长文档防溢出渲染结构

```mermaid
flowchart TD
    Sec["单节讲义源文件 (sec_ch1..ch6 / sec_formula)"] --> Build["build_handbook.mjs<br/>Node 静态编译"]
    Build --> Katex["katex.renderToString (throwOnError: true)<br/>3,786 条公式编译期转静态 DOM"]
    Build --> Wrap["移动端防溢出自动包装<br/>table -> .table-scroll<br/>pre / .katex-display -> overflow-x: auto<br/>.formula-grid-2 > * -> min-width: 0"]
    Build --> Cards["5 类分色助学盒 (144 个)<br/>.story-box / .math-prep / .proof-box<br/>.example-box / .pitfall-box"]
    Katex --> Out["sections/*.html (1/7..7/7) + index.html"]
    Wrap --> Out
    Cards --> Out
```

- **核心流向与节点拆解**：7 份章节源码先经构建脚本完成编译期 KaTeX 渲染与表格 `.table-scroll` 自动包裹，再注入统一样式约束（网格子项 `min-width: 0`、公式与代码横向自滚动容器、内联 `favicon` 占位）与纯矢量 `<svg class="hb-stylus-svg">` 批注层，产出可直接离线打开的 7 节独立 HTML 与整本备用页。
- **条件决策与异常分支**：任意一条公式触发 KaTeX 语法错误即在构建期抛出异常中断产物生成；当移动端屏宽 `<= 720px` 时，双列恒等式网格自动退化为单列 `1fr`，宽表格与长公式仅在各自局部容器内横向滚动，不破坏外层 `375px` 视口。
- **底层架构收益**：即使最长单节（`ch3.html`）增长至 `17,056px` / 765 条公式，依然保持零运行时公式解析开销、零 `<canvas>` 内存限制及移动端 `375/375` 严格贴合。

#### 图 2：Round 2 长页面双端实机回归验证流水线

```mermaid
flowchart LR
    Build["npm run test (85/85)<br/>+ npm run build (4.45s)"] --> Preview["vite preview (127.0.0.1:4173)"]
    Preview --> Desk["Desktop 1440×900 @1.25 DPR<br/>ch1/ch3/ch4/ch5/ch6/formula-sheet<br/>420px → 1440px 缩放尾部校验 (<120px)"]
    Desk --> Ink["ch3.html (17,056px)<br/>SVG 笔迹绘制 + 刷新持久化 + 穿透校验"]
    Ink --> Mob["Mobile 375×812 @2 DPR<br/>ch3/ch4/ch5/formula-sheet + 外层控制台<br/>严格 scrollW <= 375 & innerW <= 375"]
    Mob --> Gate{"Console/Page Errors == 0?"}
    Gate -->|是 (13/13 PASS)| Deploy["npm run deploy -> gh-pages<br/>+ Live HTTP 200 校验"]
    Gate -->|否| Fix["定位根因回传负责模块修复"]
```

- **核心流向与节点拆解**：静态断言与生产打包通过后，启动本地 `vite preview` 并由 headless Chrome 通过 CDP 依次执行桌面端六大长章节缩放留白校验、最长页 SVG 手写批注持久化校验及移动端 `375px` 严格视口宽度校验，最后统一汇总控制台与页面异常。
- **条件决策与异常分支**：只有当全部静态断言、13 项 Round 2 实机 E2E 与 `0` 控制台报错全部满足时才允许放行部署；发现 `formula-sheet.html` `429px` 撑宽与 `favicon.ico` 404 后立即阻断发布、回传修复并全量重测。
- **底层架构收益**：把“长讲义放量后极易复发的移动端撑宽、缩放留白与手写层失效”纳入自动化实机门禁，保证每次内容扩充都有客观 DOM 度量兜底。

---

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- **内容深度量化提升**：静态预渲染 KaTeX 公式由 Round 1 的 `709` 条扩充至 **`3,786` 条**（`+434%`）；新增 **144 个零基础分色助学卡片**（39 `.story-box`、21 `.math-prep`、27 `.proof-box`、41 `.example-box`、16 `.pitfall-box`）及多幅响应式内联 SVG 教学图解。
- **双端实机度量全部达标**：
  - 桌面端 `1440×900 @1.25 DPR`：`ch1`（`H=17,663px`）、`ch3`（`H=17,056px`）、`ch4`（`H=13,908px`）、`ch5`（`H=12,959px`）、`ch6`（`H=10,414px`）、`formula-sheet`（`H=5,019px`）经 `420px → 1440px` 缩放后底部留白均为 **`61px`**（远低于 `120px` 上限），`0` `<canvas>`、`0` `.katex-error`、`0` 横向溢出。
  - 移动端 `375×812`：`ch3.html`、`ch4.html`、`ch5.html`、`formula-sheet.html` 与外层控制台全部实测 `scrollW=375, innerW=375`；全会话 Console / Page / Network 报错均为 **`0`**。

---

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
npx tsc --noEmit
npm run test:data
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
npm run test
npm run build
```

**实测结果摘要（全部通过，0 失败）**：
- 静态与 SSR 校验：`npx tsc --noEmit`（0 errors）、`verifyData.ts`（**89/89**）、`verifyHomeworkHierarchy.ts`（**10/10**）、`verifyPracticeUI.tsx`（**93/93**）、`verify_suite.mjs`（**85/85**）、`vite build`（`4.45s`，0 errors）。
- Round 2 双端 Chrome 实机 E2E（`browser_qa_r2.py`）：**13 PASSED, 0 FAILED**（`ch1`–`ch6` & `formula-sheet` 全检通过，`ch3.html` SVG 笔迹绘制+刷新持久化+点击穿透通过，`375×812` 全员 `375/375`，0 控制台/页面报错）。

---

## 第 3 轮 [2026-12-29 19:20]：讲义严格对齐《复习第一至六章.ppt》官方大纲与去比喻精简重构（v1.2.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- **原始诉求**：用户审阅 `v1.1.0` 讲义后给出明确反馈：“是否按官方复习大纲编写？感觉大纲有所自由发挥，当前篇幅偏长且不需要生活比喻。”
- **重构目标**：
  1. **100% 对齐官方复习大纲**：全部 6 章小节结构严格对应 `复习第一至六章.ppt`（P1–P136），删除全部大纲外拓展（如 72 法则、价值方程单列、分期偿还表与偿债基金、选择与终极生命表、递归方程、100 人 CLT 偿付能力、分位数定价长篇展开）。
  2. **彻底清除比喻与故事**：全站讲义 `0` 个 `.story-box`，保留形式化数学前置（`.math-prep`）、零跳步代数/微积分推导（`.proof-box`）、每章 2–4 道课件原例（`.example-box`）与勘误/符号规范（`.pitfall-box`）。
  3. **篇幅瘦身至约 `v1.1.0` 的 1/3**：单章控制在 11.8k–14.6k 源字符（附录 8.5k），并同步更新静态与实机 E2E 门禁及 GitHub Pages 线上站点。

---

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **7 节讲义与整本大纲精编重编译**：
  - [public/handbook/sections/ch1.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch1.html)（`1 / 7`，421 KB，`11,840` 源字符，215 KaTeX，严格对应 P1–P9 六节，0 `story-box`）。
  - [public/handbook/sections/ch2.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch2.html)（`2 / 7`，569 KB，`14,039` 源字符，203 KaTeX，严格对应 P10–P35 六节，0 `story-box`）。
  - [public/handbook/sections/ch3.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch3.html)（`3 / 7`，635 KB，`14,345` 源字符，268 KaTeX，严格 4 节 `sec3_1`–`sec3_4`，0 `story-box`）。
  - [public/handbook/sections/ch4.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch4.html)（`4 / 7`，639 KB，`14,597` 源字符，225 KaTeX，严格 4 节 `sec4_1`–`sec4_4`，0 `story-box`）。
  - [public/handbook/sections/ch5.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch5.html)（`5 / 7`，634 KB，`13,323` 源字符，175 KaTeX，严格 4 节 `sec5_1`–`sec5_4`，0 `story-box`）。
  - [public/handbook/sections/ch6.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch6.html)（`6 / 7`，511 KB，`12,322` 源字符，186 KaTeX，严格 4 节 `sec6_1`–`sec6_4`，0 `story-box`）。
  - [public/handbook/sections/formula-sheet.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/formula-sheet.html)（`7 / 7`，405 KB，`8,505` 源字符，127 KaTeX，纯速查表格，0 `story-box`）。
  - [public/handbook/index.html](file:///e:/workspace/actuarial-study-console/public/handbook/index.html)（3.61 MB，累计 **1,399 条预渲染 KaTeX 公式**，`0` `story-box`，封面元数据与大纲同步）。
- **门禁与文档更新**：
  - [verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs)：在 7 节讲义与 `index.html` 静态审计中新增 `0 story-box` 强制断言。
  - [README.md](file:///e:/workspace/actuarial-study-console/README.md)：升级至 `v1.2.0`，同步精编讲义规模、实机截图与变更日志。

---

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **内容定位偏差复盘**：
  - **问题现象**：`v1.1.0` 为降低理解门槛引入 39 处生活比喻（`.story-box`）与 6 项复习 PPT 之外的补充小节，导致单章高度达 `17,663px`、整本 `7.34 MB`，偏离考前按大纲快速复盘的诉求。
  - **根本原因 (RCA)**：未将教师 `复习第一至六章.ppt` 逐页目录作为唯一硬约束，允许章节作者在教学完整性与复习聚焦度之间偏向教科书式发散。
  - **具体解法**：以提取出的 136 页 `review1_6_outline.txt` 逐页索引为唯一结构基准重写 7 份章节源码，并在 `verify_suite.mjs` 与 Chrome E2E 中固化 `story-box === 0` 检查，使整本讲义体积从 `7.34 MB` 降至 `3.61 MB`（`-50.8%`）、单章高度从 `17k px` 降至 `4k–5k px`。

---

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

#### 图 1：《复习第一至六章.ppt》136 页官方大纲到 7 节讲义的严格映射

```mermaid
flowchart LR
    PPT["复习第一至六章.ppt<br/>(136 页官方大纲)"] --> C1["ch1.html (P1–P9)<br/>6 节 · 215 公式"]
    PPT --> C2["ch2.html (P10–P35)<br/>6 节 · 203 公式"]
    PPT --> C3["ch3.html (P36–P66)<br/>4 节 · 268 公式"]
    PPT --> C4["ch4.html (P67–P94 + 换算)<br/>4 节 · 225 公式"]
    PPT --> C5["ch5.html (P95–P119 + h次)<br/>4 节 · 175 公式"]
    PPT --> C6["ch6.html (P120–P136 + 半连/m次)<br/>4 节 · 186 公式"]
    C1 & C2 & C3 & C4 & C5 & C6 --> F["formula-sheet.html (7/7)<br/>纯表格速查 · 127 公式"]
```

- **核心流向与节点拆解**：所有章节小节均一一回溯至 `复习第一至六章.ppt` 的页码区间，Ch3–Ch6 统一收敛为 4 节清晰结构，附录回归纯表格速查（`symbols`、`commutation`、`identities`）。
- **条件决策与异常分支**：删除任何不在大纲范围内的延伸专题和生活类比，仅保留直接服务于公式推导的 `.math-prep`、零跳步 `.proof-box`、课件原例 `.example-box` 与勘误 `.pitfall-box`。
- **底层架构收益**：既保留零跳步推导的可读性，又使复习路径与教师考试复习课件 100% 重合，大幅缩短考前定位时间。

#### 图 2：Round 3 (`v1.2.0`) 自动化防回归门禁与部署链路

```mermaid
flowchart LR
    Check1["verify_suite.mjs (85/85)<br/>强制 0 story-box / 0 canvas / 0 katex-error"] --> Build["vite build (6.97s)"]
    Build --> E2E["Chrome 双端 E2E (13/13)<br/>1440px 留白 61px + 375px 严格 375/375<br/>+ ch3 SVG 笔迹持久化 + 0 story-box"]
    E2E --> Deploy["npm run deploy -> gh-pages<br/>+ 线上 HTTP 200 & 0 story-box 核验"]
```

- **核心流向与节点拆解**：静态测试先拦住 `story-box` 回归、KaTeX 报错与超纲词条，随后经真实双端 Chrome 复测页面高度、缩放尾部留白、移动端 375px 贴合度与 SVG 笔迹持久化，最终自动推送并校验线上内容。
- **条件决策与异常分支**：任一章节在桌面或移动端触发溢出、`story-box > 0` 或控制台报错即非零退出阻断上线。
- **底层架构收益**：确保后续任意内容微调都不会破坏大纲约束与双端布局稳定性。

---

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- **体积与阅读效率显著提升**：整本 `index.html` 从 `7.34 MB` 精简至 `3.61 MB`（`-50.8%`）；各章桌面端高度收敛至 `ch1 4,583px`、`ch3 5,045px`、`ch4 4,259px`、`ch5 4,345px`、`ch6 3,986px`、`formula-sheet 2,640px`。
- **双端零回归**：6 章 + 附录经 `420px → 1440px` 缩放后底部留白全部保持 `61px`（`< 120px`）；移动端 `375×812` 全员严格 `scrollW=375, innerW=375`；全会话 Console / Page / Network 报错均为 `0`。

---

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
npm run test
npm run build
```
- `verify_suite.mjs`：**85 PASSED, 0 FAILED**（含 7 节讲义与 `index.html` 的 `0 story-box` 检查）。
- `vite build`：`6.97s`，0 errors。
- 双端实机 Chrome E2E（`browser_qa_r2.py`）：**13 PASSED, 0 FAILED**（全部章节 `story=0`、`tail=61px`、移动端 `375/375`、Console/Page Error = `0`）。

---

## 第 4 轮 [2026-12-29 20:35]：全本讲义升级 Style 1（舒展纸感版 + 十色语义高亮法则、正文/例题严格分离与第 4 章零换算函数，v1.3.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- **原始诉求**：用户审定 **Style 1（计量精粹·舒展纸感版 + 10 色语义高亮法则）** 视觉风格，并明确本轮内容规则：
  1. 以各章独立课件（`ch1.pdf`–`ch6.pdf`）与每周课堂进度为基准编排目录；
  2. 全量启用 Style 1 语义排版组件（`.chapter-header`、折叠 `.hl-legend`、`.formula-card`、`.derivation`、克制 1–2 句 `.intuition-note`、`.errata-note`），彻底清除旧版 5 类盒式卡片（`.story-box`/`.math-prep`/`.proof-box`/`.example-box`/`.pitfall-box`）；
  3. 第 1–6 章严格实行**正文与例题分离**（「第一部分·正文精讲」不含任何例题，章末统一为「第二部分·本章例题精讲」`#examples`）；
  4. **第 4 章严格不含换算函数**（`换算函数`/`D_x`/`C_x`/`M_x`/`R_x`/`N_x`/`S_x`），第 5、6 章与附录按课堂授课完整保留换算函数；
  5. 完整兼容控制台 7 套纸张/字体主题、动态字号、夜间模式（含 10 色语义高亮深色对比度适配）与纯 SVG 手写批注层。

---

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **7 节 Style 1 分章讲义与整本 `index.html` 重编译**：
  - [public/handbook/sections/ch1.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch1.html)（`1 / 7`，297 KB，149 KaTeX，10/10 `hl-*`，`sec1_1`–`sec1_2` + `#examples` 4 题）。
  - [public/handbook/sections/ch2.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch2.html)（`2 / 7`，389 KB，136 KaTeX，`sec2_1`–`sec2_4` + `#examples` 4 题）。
  - [public/handbook/sections/ch3.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch3.html)（`3 / 7`，528 KB，249 KaTeX，10/10 `hl-*`，`sec3_1`–`sec3_3` 含选择与终极生命表 + `#examples` 4 题）。
  - [public/handbook/sections/ch4.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch4.html)（`4 / 7`，526 KB，241 KaTeX，10/10 `hl-*`，`sec4_1`–`sec4_4` + `#examples` 4 题，**0 换算函数**）。
  - [public/handbook/sections/ch5.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch5.html)（`5 / 7`，556 KB，201 KaTeX，`sec5_1`–`sec5_4` 保留 `D_x, N_x, S_x` + `#examples` 4 题）。
  - [public/handbook/sections/ch6.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch6.html)（`6 / 7`，398 KB，194 KaTeX，`sec6_1`–`sec6_4` 保留 `D_x, C_x, M_x, R_x, N_x` + `#examples` 4 题）。
  - [public/handbook/sections/formula-sheet.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/formula-sheet.html)（`7 / 7`，331 KB，121 KaTeX，10/10 `hl-*`，`symbols` / `commutation` / `identities`）。
  - [public/handbook/index.html](file:///e:/workspace/actuarial-study-console/public/handbook/index.html)（2.75 MB，1,291 条静态 KaTeX，整本自动将 `#examples` 消歧为 `examples_ch1`–`examples_ch6`，0 重复 ID）。
- **自动化 QA 与文档更新**：
  - [verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs)：新增 `v1.3.0` 专项断言（0 旧版 5 类盒式类、0 第 4 章换算函数词条、`examples-section` 存在性、10/10 `hl-*` 类渲染覆盖与 0 重复 DOM ID）。
  - [README.md](file:///e:/workspace/actuarial-study-console/README.md)：升级至 `v1.3.0`，补充 Style 1 明暗双态与移动端实机截图（[handbook_ch4_style1_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_ch4_style1_1440.png)、[handbook_ch4_dark_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_ch4_dark_1440.png)、[handbook_ch3_style1_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_ch3_style1_1440.png)、[handbook_formula_style1_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_formula_style1_1440.png)）。

---

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **Round 4 Chrome E2E 尾部留白探针误选页顶 `<nav class="chapter-outline">`**：
  - **问题现象**：首跑 `browser_qa_r4.py` 时，所有章节底部实测出现 `tail=4416px–7210px` 假失败，而实机视觉截图并无空白尾。
  - **根本原因 (RCA)**：Style 1 在章节顶部新增了 `<nav class="chapter-outline">` 锚点导航，而 E2E 探针中的回退选择器 `nav:last-of-type` 命中了页顶的 `.chapter-outline` 而非底部分页栏 `.sec-nav`。
  - **具体解法**：将尾部基线选择器明确改为 `.sec-pager, .section-nav, .sec-nav, footer`，复跑后全部 7 节经 `420px → 1440px` 缩放后的真实底部间距均为 **`105px`（`< 120px`）**，15 项 E2E 断言全绿。

---

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

#### 图 1：Style 1 十色语义高亮与主控制台主题/夜间联动机制

```mermaid
flowchart LR
    Host["主控制台 Header / RightSidebar<br/>7 套纸张 + 7 套字体 + 夜间切换 + 字号"] -->|postMessage HANDBOOK_THEME_SYNC| Frame["Style 1 分章 iframe<br/>html[data-paper][data-font][data-dark]"]
    Frame --> Tokens["CSS 变量层 (--hb-bg / --hb-ink / --hb-surface)"]
    Tokens --> HL["10 色语义高亮自适应<br/>5 底色 (.hl-bg-yellow/blue/red/green/purple)<br/>5 前景色 (.hl-fg-blue/teal/green/orange/magenta)"]
    Tokens --> Layout["两段式纸感排版<br/>Part I 正文精讲 -> Part II 本章例题精讲 (#examples)"]
```

- **核心流向与节点拆解**：主控制台切换纸张纹理、字体或夜间模式时通过 `HANDBOOK_THEME_SYNC` 同步写入 `iframe` 根节点的 `data-paper`、`data-font`、`data-dark` 属性，CSS 变量联动重绘纸面背景、公式卡、推导折页、答案框及全部 10 种高亮色的明暗对比度。
- **条件决策与异常分支**：当 `data-dark="true"` 激活时，浅色荧光底色自动切为低饱和深色底与高对比前景字（实机测得 `body` 背景 `rgb(18, 17, 15)`），保证夜间阅读不刺眼且 10 类语义区分依然清晰。
- **底层架构收益**：既保留传统纸书克制留白与分色速览效率，又完全融入主控制台的外观定制与无障碍对比度体系。

#### 图 2：v1.3.0 讲义双层内容约束与全链路自动化门禁

```mermaid
flowchart TD
    Authors["3 路章节源文件<br/>Ch1–2 / Ch3–4 / Ch5–6+附录"] --> Build["build_handbook.mjs<br/>KaTeX 静态编译 + index.html #examples 消歧"]
    Build --> Static["verify_suite.mjs (86/86)<br/>• 0 旧版 5 类盒式卡片<br/>• Ch4 0 换算函数 / Ch5–6 保留<br/>• 10/10 hl-* 覆盖 + 0 重复 ID"]
    Static --> E2E["Chrome 双端实机 E2E (15/15)<br/>• 1440px 留白 105px & 夜间同步<br/>• ch3 SVG 笔迹持久化<br/>• 375px 全章严格 375/375 & 0 报错"]
    E2E --> Live["npm run deploy -> gh-pages<br/>+ 线上 HTTP 200 & Style 1 校验"]
```

- **核心流向与节点拆解**：三路并行完成的 7 份章节源码先经统一编译器产出分章页与无冲突 ID 的整本页，随后串联静态门禁（86 项）与双端实机 Chrome E2E（15 项），最后自动部署并回测线上静态资源。
- **条件决策与异常分支**：一旦第 4 章出现任何换算函数符号、旧版盒式类名残留、重复 DOM ID 或移动端宽度超过 `375px`，门禁立即阻断发布。
- **底层架构收益**：把教学范围边界（第 4 章零换算函数）与排版规范全部下沉为可执行断言，防止后续维护回退。

---

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- **体量与性能再收敛**：整本 `index.html` 从 `v1.2.0` 的 `3.61 MB` 进一步精简至 **`2.75 MB`**（1,291 条静态 KaTeX），各单节维持 `297 KB–556 KB`，iframe 切换流畅无卡顿。
- **实机全指标验证**：
  - 桌面端 `1440×900 @1.25 DPR`：`ch1`、`ch3`、`ch4`、`ch5`、`ch6`、`formula-sheet` 全部满足 `0` 旧盒、`10/10` 语义高亮类、`tail=105px (<120px)`、`0 <canvas>`、`0 .katex-error`；夜间模式 `HANDBOOK_THEME_SYNC` 联动验证通过（`iframeDark=true, bg=rgb(18, 17, 15)`）；`ch3.html` 纯 SVG 笔迹绘制+刷新持久化+点击穿透通过。
  - 移动端 `375×812`：`ch3`/`ch4`/`ch5`/`ch6`/`formula-sheet` 与外层控制台全部严格 **`scrollW=375, innerW=375`**；Console / Page / Network 报错 = **`0`**。

---

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
npm run test
npm run build
```
- `verify_suite.mjs`：**86 PASSED, 0 FAILED**（含 `v1.3.0` 零旧盒、Ch4 零换算函数、10/10 `hl-*` 类覆盖与 0 重复 ID 断言）。
- `vite build`：`5.13s`，0 errors。
- 双端实机 Chrome E2E（`browser_qa_r4.py`）：**15 PASSED, 0 FAILED**（Console/Page Error = `0`）。


## 第 5 轮 [2026-12-29 21:38]：全六章讲义补齐零基础“先讲后表+简短比喻+符号拆解”并修正两全险 KaTeX 角标渲染（v1.4.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户反馈第四章等章节**「光弄个表格又看不懂，简短的讲解是需要有的，不能光一个表格总结，需要一些比喻来引入理解，也不要太长，现在的偏精简离零基础很远」**，并附上了第四章 §4.3 汇总表截图。
- 截图同时暴露出一个关键 KaTeX 渲染 bug：`n` 年期两全保险被渲染成 `A^1_{x:\overline{n}|} + A^1_{x:\overline{n}|}`（两项看起来一模一样）。
- 本轮目标：
  1. 对第 1–6 章全部核心表格与抽象概念统一执行 **「简短生活比喻（1–3 句）→ 人话拆解与角标解读 → 三线汇总表」** 的平衡写法（保留 Style 1 留白，不恢复旧式堆叠彩框）；
  2. 全局修复定期寿险与纯生存险的 KaTeX 角标写法（`\overset{1}{x}` vs `\overset{1}{\overline{n}|}`）；
  3. 同步更新 `/course-study-console` 技能中的零基础平衡守则；
  4. 重编译、通过自动化门禁与真机双视口 Chrome 阅图校验、更新文档并重新部署上线。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **复制并升级讲义源文件**（`actuarial_hb/*.mjs`）：
  - **Ch1**：补充存钱罐累积函数比喻、年底结账 vs 预先扣息（`i` vs `d`）比喻、折现因子人话解释、四种计息方式 4 条短分点、名义利率按月复利与连续利息力比喻、不同年份货币结算日比喻。
  - **Ch2**：补充月底房贷 vs 月初房租（期末/期初付）比喻、现值/终值人话含义、延期与永续年金比喻、年付 `m` 次与水龙头连续滴水比喻、等差拆分“底薪+阶梯”比喻。
  - **Ch3**：补充蜡烛余寿比喻（`X, F(x), S(x), T(x), K(x)`）、概率角标速读口诀与具体年龄示例（`${}_{5|2}q_{30}$`）、死亡效力“瞬时车速”比喻、4 大参数模型短句概括、10 万人年度点名册比喻（生命表要素）、体检新车选择期比喻及分数年龄三假设短分点。
  - **Ch4（重点重构，零换算函数）**：新增“造公式三步法”与“头顶 1 谁先发生”角标口诀；§4.2 六种连续险种逐条先讲人话+场景（租房式/买断式/等待期/反着赌/生死两保）再列汇总表；§4.3 手把手拆解 `Σ v^{k+1} {}_k p_x q_{x+k}` 每一项（`k=0..n-1`、`v^{k+1}`、`{}_k p_x q_{x+k}`），逐一解释 6 个离散险种由来（含 `(IA)_x` 与 `(DA)` 从 `k=1` 起数的检验法），再放修复角标后的汇总表。
  - **Ch5（保留换算函数）**：补充退休金 vs 房贷对比、双重打折系数 `{}_n E_x`、综合/当期支付分组点名比喻、连续年金“切时间段”引导、速查累加账本（`D_x, N_x, S_x`）及月发退休金近似折算引入。
  - **Ch6（保留换算函数）**：补充全款买房 vs 按揭月供比喻、完全连续/完全离散/半连续命名逻辑、分子看险种分母看缴费期口诀、按月缴费贵两原因及外卖打包配送费（固定保单费 `c` 摊薄）比喻。
- **全局修复两全险角标**：在 `sec_ch4.mjs`、`sec_ch5.mjs`、`sec_ch6.mjs` 与 `sec_formula.mjs` 中将 `A_{x:\overline{n}|}^{\;1}` / `A_{x:\overline{n}|}^{\;\;1}` / `P_{x:\overline{n}|}^{\;1}` / `P_{x:\overline{n}|}^{\;\;1}` 全部改为 **`A_{\overset{1}{x}:\overline{n}|}`** 与 **`A_{x:\overset{1}{\overline{n}|}}`**（具体年龄例题如 `30:10`、`35:5`、`25:40` 同步修复）。
- **十色图例网格与技能规范**：
  - `build_handbook.mjs` 中 `.hl-legend-grid` 改为 `repeat(2, minmax(0, 1fr))`（2×5 对称无孤行）。
  - 更新 [handbook-style1-spec.md](file:///C:/Users/86166/.gemini/config/skills/course-study-console/references/handbook-style1-spec.md)，新增第 6 节「先讲后表 + 克制比喻 + 符号拆解」规则与 KaTeX `\overset` 角标警示。
- **文档更新**：更新 [README.md](file:///e:/workspace/actuarial-study-console/README.md)（`v1.4.0` 徽标、1,500 公式统计、新增 4 张截图及更新日志）。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题 1：用户截图中两全保险公式显示为 `A^1_{x:\overline{n}|} + A^1_{x:\overline{n}|}`**
  - **RCA**：原 LaTeX 使用 `A_{x:\overline{n}|}^{\;1}` 与 `A_{x:\overline{n}|}^{\;\;1}` 试图通过空格偏移区分右上标，但 KaTeX 渲染时将上标统一挂在 `A` 的右上方，导致定期寿险与纯生存险肉眼完全相同。
  - **解法**：改用 `\overset{1}{x}` 将 `1` 精准置顶在 `x` 正上方（死先发生），用 `\overset{1}{\overline{n}|}` 将 `1` 精准置顶在 `\overline{n}|` 正上方（活满先发生）。经 Chrome 实机截图确认二者泾渭分明。
- **问题 2：编辑 `sec_ch4.mjs` 时两处 `\(\overline{n}|` 误输反引号 `` ` ``**
  - **RCA**：手工输入 LaTeX 分隔符时混入 Markdown 反引号。
  - **解法**：在构建前自检并立即修正为 `\(\overline{n}|\)`，随后 `build_handbook.mjs` 全量 1,500 条公式 `throwOnError: true` 一次通过。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    M["1. 简短生活比喻<br/>(.intuition-note, 1–3 句)"] --> E["2. 人话拆解与角标解读<br/>(短段/分点，讲清由来与边界)"]
    E --> T["3. 三线速查汇总表<br/>(.table-wrap > .spec-table)"]
    T --> Ex["4. 章末例题精讲<br/>(.examples-section)"]
```

**机制解析**：把原本“直接甩表格”的压缩结构还原为符合零基础认知顺序的四段式节奏：先建直觉，再拆符号与求和下标，最后用三线表收口作复习速查，章末集中演练例题，兼顾易读性与考试检索效率。

```mermaid
flowchart LR
    Old1["旧: A_{x:\\overline{n}|}^{\\;1}<br/>(KaTeX 均挂在 A 右上)"] -.->|肉眼混淆| Dup["A^1 + A^1"]
    New1["新: A_{\\overset{1}{x}:\\overline{n}|}"] --> Term["1 顶在 x 正上方<br/>(n 年内先死才赔)"]
    New2["新: A_{x:\\overset{1}{\\overline{n}|}}"] --> Endow["1 顶在 n̅| 正上方<br/>(先活满 n 年才赔)"]
```

**机制解析**：通过 `\overset` 把优先级数字绑定在具体符号（年龄 `x` 或年限 `\overline{n}|`）之上，彻底消除 KaTeX 中用空格微调上标导致的信息丢失问题。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 全书编译公式由 `1,291` 增至 **`1,500` 条**（`91` 块级 + `1,409` 行内），10 类语义高亮全部均衡命中（`hl-bg-blue: 93`, `hl-bg-purple: 69`, `hl-fg-teal: 61`, `hl-fg-blue: 45`, `hl-fg-green: 44`, `hl-bg-red: 41`, `hl-fg-magenta: 35`, `hl-bg-yellow: 28`, `hl-fg-orange: 28`, `hl-bg-green: 12`）。
- 严格保留原有红线：第 4 章 `0` 换算函数，全书 `0` MATLAB/实验/第 7–10 章内容，`0` 旧版 5 类盒式卡片。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
node "C:\Users\86166\.gemini\antigravity\brain\0ce36a4f-2c51-453d-a433-a55f753bd4aa\scratch\actuarial_hb\build_handbook.mjs"
Set-Location "e:\workspace\actuarial-study-console"
npx tsc --noEmit
.\node_modules\.bin\tsx.cmd tests\verifyData.ts
node verify_suite.mjs
npm run build
```
- `build_handbook.mjs`：PASS（7 节 + `index.html` 2,932,793 bytes，1,500 条公式，0 error）
- `tsc --noEmit` / `verifyData.ts` / `verify_suite.mjs` / `npm run build`：全部 PASS（exit 0，`vite build` 5.28s）
- 真实无头 Chrome 双视口 E2E（桌面 `1440×900` + CDP 真手机 `375×812`）：全 7 节 `katexErr=0`、`canvases=0`、`legacy=0`；手机端 `ch4`/`ch5`/`ch6` 均为 `scrollW=375 === innerW=375`；两端控制台 SEVERE 报错均为 `[]`；已人工阅图确认 `ch4-sec4_3-zerobase.png`、`ch4-sec4_3-table-fixed.png`、`ch3-sec3_1-zerobase.png`、`mobile-ch4-table-fixed.png`。


---

## 第 6 轮 [2026-12-30 12:48]：全本讲义公式升级为两级紧贴细框排版（方案 1，v1.4.1）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户在《计量经济学》讲义启用“方案 1（紧贴细框，两级公式区分）”后明确要求：“保险精算学和宏观经济学也是加框”。
- 目标：将《保险精算学》7 个分章讲义与 `index.html` 中的绿底 `.formula-card` 全部移除，普通推导与例题公式保持素颜居中（`.eq-plain`），仅对核心必背公式套上紧贴 `1px solid` 细框（`.eq-key`），同时保证两套既有 KaTeX 压缩 CSS（外链 `0.19.1` 与内联 `0.16.47`）以及全部预渲染公式节点零变化，完成静态门禁、双视口浏览器核验与部署上线。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 新增幂等升级脚本 [upgrade_formula_tier.py](file:///e:/workspace/actuarial-study-console/scripts/upgrade_formula_tier.py)：采用纯文本/正则替换策略定位 `<div class="(?:formula-card|eq-plain|eq-key)">`，避免 HTML 解析器重排 KaTeX span 或转义 `<script>` 内容。
- 更新外部样式 [handbook-section.css](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-section.css) 及全部 7 个分章与 [index.html](file:///e:/workspace/actuarial-study-console/public/handbook/index.html) 的内联 `<style>`：
  - 新增 `--hb-key-line`（浅色 `#475569` / 暗色 `#64748b`）；
  - 移除 `#dcfce7`、`#f2fbf5`、`#15803d`、`#143222`、`#22c55e`、`rgba(21, 128, 61, 0.14)` 与 `.formula-card` 规则（行内高亮 `.hl-bg-green` 保留不动）；
  - 定义 `.hl-eq-box-chip`、`.eq-plain` 与 `.eq-key`（桌面 `width: fit-content; padding: 10px 22px;`，移动端 `<=720px` 为 `width: 100%; padding: 10px 12px;`）；
  - 44 个编号公式分布：`ch1` 3/6、`ch2` 5/7、`ch3` 2/4、`ch4` 4/8、`ch5` 5/9、`ch6` 4/9、`formula-sheet` 1/1，合计 **`24 eq-key + 20 eq-plain`**（叠加既有 47 个推导/例题素颜公式，共 91 个展示公式中 `26.4%` 加框）。
- 更新门禁脚本 [verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs)：禁用 `#f2fbf5`、`#15803d`、`rgba(21, 128, 61` 与 `class="formula-card"`，强制断言全 7 节及 `index.html` 均为 `24 eq-key / 20 eq-plain`。
- 更新版本 [package.json](file:///e:/workspace/actuarial-study-console/package.json)（`1.0.0` → `1.4.1`，与 README 版本对齐）与 [README.md](file:///e:/workspace/actuarial-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：早期检查发现 `index.html` 中“柔绿底 核心公式结论”图例出现 8 次（封面 1 处 + 7 个分章各 1 处），且外链 CSS 与各 HTML 内联 `<style>` 同时存在 KaTeX `0.19.1` 与 `0.16.47` 两套压缩规则。
- **根本原因 (RCA)**：脚本若仅替换 `.hl-legend-item` 外壳会漏掉封面处的 `<div>` 图例，若误覆盖 KaTeX 压缩行则会导致字体指标失真。
- **具体解法**：针对图例内层 `<span class="hl-bg-green">柔绿底</span> 核心公式结论` 做精确替换（命中全部 8 处）；对 CSS 首行/压缩行建立断言校验，确保修改前后逐字一致。此外，Windows 下 Chrome `--window-size=375,812` 会被系统夹紧到 `512px`，因此验证脚本改用 CDP `Emulation.setDeviceMetricsOverride` 实测真实 `375×812` 视口。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Old["旧版绿底公式卡<br/>.formula-card (#f2fbf5 / #dcfce7)"] --> Script["upgrade_formula_tier.py<br/>正则无损替换 (幂等)"]
    Script --> Key["核心必背公式 .eq-key (24)<br/>width: fit-content · 1px solid var(--hb-key-line)"]
    Script --> Plain["常规/推导公式 .eq-plain (20)<br/>透明底 · 无边框居中"]
    Script --> Keep["保留项<br/>KaTeX 0.19.1 / 0.16.47 压缩行<br/>1,500 个公式节点 · .hl-bg-green 行内高亮"]
```

**机制解析**：脚本绕开 DOM 重序列化，直接对 `<div class="(?:formula-card|eq-plain|eq-key)">` 与图例文本做精确替换，保证两级公式样式切换的同时 100% 保留原有 KaTeX 节点、锚点 ID 与 SVG 手写批注逻辑。

```mermaid
flowchart TD
    CSS["--hb-key-line 变量"] --> Light["浅色模式: #475569"]
    CSS --> Dark["暗色模式: #64748b"]
    Light --> Desk["桌面 1440px: fit-content 居中紧贴公式与编号"]
    Dark --> Desk
    Light --> Mob["移动 <=720px: width 100% + .eq-main 横滑"]
    Mob --> Zero["页面 scrollWidth = 375 (零溢出)"]
```

**机制解析**：通过 CSS 自定义属性联动浅/暗主题边框对比度；桌面端由 `fit-content` 紧密贴合精算公式与右端编号，小屏端自动铺满容器宽度并将溢出限制在 `.eq-main` 内部，避免整页横向抖动。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 清除全部 44 处大面积绿底公式背景，仅保留约四分之一的必背公式做细框突出，视觉层次更接近纸质教材。
- 实测刷新 [handbook_ch4_style1_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_ch4_style1_1440.png)、[handbook_ch4_style1_dark_1440.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_ch4_style1_dark_1440.png) 与 [handbook_mobile_375.png](file:///e:/workspace/actuarial-study-console/docs/images/handbook_mobile_375.png)，浅/暗模式与手机端排版均清晰完整。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
python 'e:\workspace\actuarial-study-console\scripts\upgrade_formula_tier.py'
Set-Location 'e:\workspace\actuarial-study-console'
npx tsc --noEmit
.\node_modules\.bin\tsx.cmd tests/verifyData.ts
.\node_modules\.bin\tsx.cmd tests/verifyHomeworkHierarchy.ts
.\node_modules\.bin\tsx.cmd tests/verifyPracticeUI.tsx
.\node_modules\.bin\tsx.cmd verify_suite.mjs
npm run build
```
- `upgrade_formula_tier.py` 连续运行两次结果完全一致：`24 .eq-key + 20 .eq-plain`（`index.html` 同为 `24 / 20`），`.katex`（1,500）与 `.katex-display`（91）零变动。
- `tsc --noEmit` PASS；`verifyData`: `89 passed, 0 failed`；`verifyHomeworkHierarchy`: `10 PASSED, 0 FAILED`；`verifyPracticeUI`: `93 PASSED, 0 FAILED`；`verify_suite.mjs`: `88 PASSED, 0 FAILED`；`vite build` `16.02s`。
- 无头 Chrome 双端 QA：桌面 `ch1`/`ch2`/`ch4`/`ch5`/`ch6`/`formula-sheet`/`index.html` 全部 `greenCards=0`、`katexErr=0`、`plainBad=0`、`keyBad=0`；暗色 `ch4` 边框色实测 `1px solid rgb(100, 116, 139)`；SVG 批注刷新持久化 `paths_after_reload=1`；真 CDP `375×812` 移动端 `ch1`/`ch4`/`ch5` 均为 `scrollW=375 === innerW=375`；零 `SEVERE` 控制台报错。


## 第 7 轮 [2026-12-30 13:45]：讲义上线 5 套可切换主题与工具栏「主题」下拉按钮（v1.5.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 将经离线预览确认的 5 套讲义主题（默认 `hobonichi` ほぼ日方格图二原版、`washi` 暖和纸胶带图一原版、`minimal` 红绿蓝三色学术极简、`mildliner` 5 色斑马划线、`classic10` 原版十色）与工具栏「主题」下拉按钮同步上线至《保险精算学》备考控制台（7 节分章 + 整本 `index.html`）。
- 严格保留 `v1.4.1` 的两级紧贴细框公式（`24 eq-key + 20 eq-plain`、零绿底卡片）、纯矢量 `<svg>` 手写批注层与第 4 章无换算函数等课程边界。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 新增 [src/data/handbookThemes.ts](file:///e:/workspace/actuarial-study-console/src/data/handbookThemes.ts)、[public/handbook/handbook-themes.css](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-themes.css) 与 [public/handbook/handbook-themes.js](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-themes.js)。
- 幂等注入全部 7 节 [public/handbook/sections/*.html](file:///e:/workspace/actuarial-study-console/public/handbook/sections/ch1.html)（含内联 `<style>` 后加载 `handbook-themes.css` 以确保覆盖优先级）与 [public/handbook/index.html](file:///e:/workspace/actuarial-study-console/public/handbook/index.html)。
- 修改 [src/components/HandbookCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/HandbookCanvas.tsx)：右侧工具栏新增「主题 · 方格」下拉按钮（`localStorage` 键 `study_handbook_theme_v1`），同步发送 `HANDBOOK_THEME_SYNC` 与 `ACTUARIAL_THEME_SYNC`。
- 更新 [tests/verifyPracticeUI.tsx](file:///e:/workspace/actuarial-study-console/tests/verifyPracticeUI.tsx)、[verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs)、[package.json](file:///e:/workspace/actuarial-study-console/package.json)（`1.4.1` → `1.5.0`）与 [README.md](file:///e:/workspace/actuarial-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象（精算学内联 `<style>` 层叠覆盖风险）**：`actuarial` 每节 HTML 在 `<link href="../handbook-section.css">` 后还内联了 Style 1 样式块。
  - **根本原因 (RCA)**：若将主题样式写在内联 `<style>` 之前，同权重选择器会被内联样式覆盖。
  - **具体解法**：在 `</head>` 正前方引入 `<link rel="stylesheet" href="../handbook-themes.css" />`，且使用 `html[data-hb-theme="..."]` 提高优先级，实测在分章与整本模式下均稳定生效。
- **问题现象（E2E 测试 `offsetParent` 判断偏差）**：与计量库共用验收脚本时发现 `position: fixed` 的独立悬浮钮 `offsetParent` 为 `null`，改用 `display` + `getBoundingClientRect()` 验证后通过。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    T["src/data/handbookThemes.ts"] --> HC["HandbookCanvas.tsx"]
    HC --> MSG["HANDBOOK_THEME_SYNC / ACTUARIAL_THEME_SYNC"]
    MSG --> JS["handbook-themes.js"]
    JS --> DOM["html[data-hb-theme] + hl-legend 缓存/切换"]
    DOM --> CSS["handbook-themes.css (紧贴 </head> 最后加载)"]
    CSS --> OUT["7 节分章 & index.html 纸纹/胶带/暗色/打印"]
```

**图 1 解析**：
- **加载顺序**：`handbook-themes.css` 置于 `handbook-section.css` 与各节内联 `<style>` 之后，确保 5 套主题样式对 `.sec-shell`、`.doc-shell`、`.intuition-note` 与高亮语义类具备最高覆盖权。
- **兼容性**：未改动正文任何 KaTeX 预渲染公式及 `actuarial_stylus_v1:` SVG 笔迹存储键。

```mermaid
sequenceDiagram
    participant U as 用户
    participant Bar as 工具栏「主题」按钮
    participant Iframe as ch1.html / index.html
    U->>Bar: 切换「暖和纸胶带」
    Bar->>Iframe: postMessage(handbookTheme="washi")
    Iframe->>Iframe: 渲染 32px 横线纸 + 顶部条纹胶带 + 贴胶黄便利贴
    U->>Bar: 开启暗色模式 + 切「ほぼ日方格」
    Bar->>Iframe: postMessage(handbookTheme="hobonichi", isDark=true)
    Iframe->>Iframe: 渲染暗炭方格纸 + 高对比暖粉「比喻」卡
```

**图 2 解析**：
- **实时联动**：浅/暗模式切换与 5 套主题切换正交解耦，任意组合均可即时刷新且零白屏闪烁。
- **实机验证**：在 `e2e_actuarial-study-console_washi.png` 与 `e2e_actuarial-study-console_dark.png` 中已直观确认顶部粉白胶带、黄色便利贴「比喻」卡及暗色方格纸均正常渲染。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 保持 `24 eq-key + 20 eq-plain` 两级公式透明底透出纸纹，无任何旧式绿底卡片回退。
- 手机端 `375×812` 外层 `375/375`、讲义 `iframe` 内部 `331/331`，零横向溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 命令与真实输出：
  ```powershell
  Set-Location e:\workspace\actuarial-study-console
  npx tsc --noEmit                         # 退出码 0
  npx tsx tests/verifyData.ts              # Summary: 89 passed, 0 failed.
  npx tsx tests/verifyHomeworkHierarchy.ts # Summary: 10 PASSED, 0 FAILED
  npx tsx tests/verifyPracticeUI.tsx       # PRACTICE UI AUDIT: 94 PASSED, 0 FAILED
  node verify_suite.mjs                    # QA Suite Finished: 93 PASSED, 0 FAILED
  npm run build                            # built in 3.88s
  ```
- 无头 Chrome E2E（`verify_all3_themes.py`）：default `hobonichi` ✅、`washi` (`localStorage: washi`) ✅、`minimal` ✅、full-book `minimal` 继承 ✅、full-book dark `hobonichi` ✅、standalone FAB visible `True`、`SEVERE logs: []`、mobile `outer=[375, 375]` / `iframe=[331, 331]`。


## 第 8 轮 [2026-12-30 13:58]：解绑讲义 5 套配色风格与顶部 7 纸张 / 7 字体（v1.5.1）

### 1. 本轮需求与目标 (User Intent & Goal)
- 根据用户反馈，将《保险精算学》讲义的 **5 套配色/装饰风格（`data-hb-theme`）** 与顶部 **7 套纸张质感（`data-paper`）**、**7 套阅读字体（`data-font`）** 彻底解绑，恢复顶部纸张与字体切换在讲义内的全部能力。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 更新 [public/handbook/handbook-themes.css](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-themes.css)（删除全部 `--hb-bg` / `--hb-page` / `--hb-paper-pattern` / `--hb-paper-size` / `font-family` 覆盖）。
- 更新 [src/data/handbookThemes.ts](file:///e:/workspace/actuarial-study-console/src/data/handbookThemes.ts)、[public/handbook/handbook-themes.js](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-themes.js) 与 [src/components/HandbookCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/HandbookCanvas.tsx)。
- 在 [verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs) 新增防耦合正则门禁，同步更新 [tests/verifyPracticeUI.tsx](file:///e:/workspace/actuarial-study-console/tests/verifyPracticeUI.tsx)、[package.json](file:///e:/workspace/actuarial-study-console/package.json)（`1.5.0` → `1.5.1`）与 [README.md](file:///e:/workspace/actuarial-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **根本原因 (RCA)**：`v1.5.0` 的 `html[data-hb-theme="..."][data-paper]` 选择器权重高于 `handbook-section.css` 中的 `html[data-paper="..."]`，覆盖了纸张变量并锁定了标题衬线字体。
- **解法**：完全移除纸张与字体覆写，保留纯配色/装饰/高亮职责，并加入防回退测试。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    P["顶部 data-paper (7种纸张)"] --> SHELL[".sec-shell / .doc-shell"]
    F["顶部 data-font (7种字体)"] --> SHELL
    H["工具栏 data-hb-theme (5种风格)"] --> SHELL
```

**图 1 解析**：
- 纸张、字体与配色风格三层正交，任意切换互不干扰，同时保持 `24 eq-key + 20 eq-plain` 两级公式透明底透出纸纹。

```mermaid
sequenceDiagram
    participant U as 用户
    participant TB as 顶部外观菜单
    participant IF as ch1.html / index.html
    U->>TB: 切「横线稿纸」+「和纸胶带」
    TB->>IF: data-paper="lined" + data-hb-theme="washi"
    IF-->>U: #fcfaf3 蓝横线稿纸 + 粉白和纸胶带 + 贴胶黄便利贴
```

**图 2 解析**：
- 在 `ortho_actuarial_washi_lined.png` 实测中，蓝横线稿纸、顶部斜条纹胶带与贴胶黄色「比喻」卡自然叠加，视觉层次清晰。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 虚线边框与 `.ans-block` 底色改引 `var(--hb-border)` / `var(--hb-surface)`，自动适应所有 7 种纸张。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 自动化校验：`tsc` 通过、`verifyData` 89/89、`verifyHomeworkHierarchy` 10/10、`verifyPracticeUI` 94/94、`verify_suite` 93/93、`vite build` 4.10s。
- 无头 Chrome 正交 E2E（`verify_all3_themes.py`）：`hobonichi + ivory/sage/grid`、`washi + lined`、`minimal + parchment + kai`、full-book 继承与暗色、`SEVERE logs: []`、移动端 `outer=[375, 375]` / `iframe=[331, 331]` 全通过。


## 第 9 轮 [2026-12-30 14:36]：去重合并手账纸张为 9 套全局纸张，并打通顶部「正文字号」实时联动讲义（v1.6.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 将原 4 种手账主题纸张与控制台 7 套 `PAPER_THEMES` 去重合并为 9 套全局纸张质感，同时覆盖外层刷题界面与 7 节/整本矢量讲义。
- 打通顶部「正文字号」（`14–24px`，默认 `17px`）对讲义字体的实时缩放，并彻底解决《保险精算学》分章讲义内联 `10.6pt` / `22pt` / `9.6pt` 固定字号不随 `fontSize` 同步变化的问题。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [appearance.ts](file:///e:/workspace/actuarial-study-console/src/data/appearance.ts)：在 `PaperThemeId` 与 `PAPER_THEMES` 中保留原有 7 个 ID，去重归并 `minimal` / `mildliner` 白纸至 `default`，新增 `hobonichi-grid`（ほぼ日方格）与 `warm-lined`（暖纸横线），共 9 套纸张。
- [Header.tsx](file:///e:/workspace/actuarial-study-console/src/components/Header.tsx)：菜单计数改为动态渲染 `纸张质感 ({PAPER_THEMES.length})` 与 `阅读字体 ({FONT_THEMES.length})`。
- [index.css](file:///e:/workspace/actuarial-study-console/src/index.css) 与 [handbook-section.css](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-section.css)：新增 `hobonichi-grid`（`18px 18px` 暖灰微格，亮 `#faf8f2` / 暗 `#1d1a16`）与 `warm-lined`（`100% 32px` 暖棕横线，亮 `#fefbf4` / 暗 `#1e1a16`）。
- [App.tsx](file:///e:/workspace/actuarial-study-console/src/App.tsx) 与 [HandbookCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/HandbookCanvas.tsx)：透传 `fontSize={fontSize}`（可选 prop 默认 `FONT_SIZE_DEFAULT`），在 `postThemeSync` 中同步发送 `fontSize`。
- [handbook-themes.js](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-themes.js)、[handbook-themes.css](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-themes.css) 与 [handbookThemes.ts](file:///e:/workspace/actuarial-study-console/src/data/handbookThemes.ts)：统一实现 `applyFontSize`、`study_handbook_fontsize_v1` 持久化以及 `html[data-hb-font-scaled="true"]` 下的 `--hb-user-font-size` 缩放规则（加 `!important` 覆写内联固定 `pt`）。
- [verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs) 与 [verifyPracticeUI.tsx](file:///e:/workspace/actuarial-study-console/tests/verifyPracticeUI.tsx)：新增 9 套纸张、新纸纹、字号缩放与解绑守卫断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：此前 `sections/*.html` 内联 `<style>` 对 `.sec-body` 写了固定 `font-size: 10.6pt`，且 `App.tsx` 未传 `fontSize` 给 `HandbookCanvas`，导致调节顶栏字号时讲义正文与大标题不跟随缩放。
- **根本原因 (RCA)**：`fontSize` 状态停留在 `Header`，未接入 `HandbookCanvas` 消息协议；旧有 `shell.style.fontSize` 也无法覆盖子元素 `.sec-body` 的固定 `pt` 声明。
- **具体解法**：在 `HandbookCanvas` 中将 `fontSize` 纳入 `HANDBOOK_THEME_SYNC` / `ACTUARIAL_THEME_SYNC` 消息体，并由 `handbook-themes.css` 的 `html[data-hb-font-scaled="true"]` 规则统一接管 `.sec-body`、`.hb-full-section`、`.chapter-title`、`.chapter-lead`、`.sec-head h2` 与 `.spec-table`。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    T["4 种手账主题纸张"] --> D{"是否与 default 极简白重复?"}
    D -- "minimal #ffffff / mildliner #fcfcfa" --> Default["归并至 default 极简白纸"]
    D -- "hobonichi 18px 暖格" --> HG["新增 hobonichi-grid"]
    D -- "washi 32px 暖线" --> WL["新增 warm-lined"]
    HG --> All["统一 9 套 PAPER_THEMES（控制台 + 讲义）"]
    WL --> All
    Default --> All
```
- **图解说明**：通过显式去重判定保留了视觉差异明显的微格纸与暖横线纸，删减重复白纸选项，让顶部菜单保持简洁清晰的 9 套纸张。

```mermaid
sequenceDiagram
    participant H as Header (A-/A/A+)
    participant A as App.tsx
    participant C as HandbookCanvas.tsx
    participant I as sections/ch1.html (iframe)
    H->>A: onChangeFontSize(22)
    A->>C: fontSize={22}
    C->>I: postMessage({ fontSize: 22, paperTheme, fontTheme, handbookTheme, isDark })
    I->>I: handbook-themes.js 设置 --hb-user-font-size: 20.2px
    I-->>H: .sec-body=20.2px, .chapter-title=36.764px（覆写内联 10.6pt/22pt）
```
- **图解说明**：消息链路与字体覆写规则确保了精算讲义内嵌的 KaTeX 公式与正文同步放大/缩小，并在新标签页打开时经 `localStorage` 自动延续用户字号。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 经截图 `v160_actuarial_warm_lined_22px.png` 人工核验：和纸胶带主题 + `warm-lined` 暖纸横线 + `22px` 大字号下，`§1.1 利息的度量` 正文、角标公式（`K`、`i`、`t`、`A(t)=Ka(t)`）、胶带装饰与便利贴边注对齐自然，零裁切。
- 移动端 `375×812` 在 `22px` 大字号下外层 `[375, 375]`、iframe `[331, 331]`，零横向溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 复现命令：
  ```powershell
  npx tsc --noEmit
  npx tsx tests/verifyData.ts
  npx tsx tests/verifyPracticeUI.tsx
  node verify_suite.mjs
  npm run build
  python "C:\Users\86166\.gemini\antigravity\brain\0ce36a4f-2c51-453d-a433-a55f753bd4aa\scratch\verify_all3_themes.py"
  ```
- 实测结果：`verifyData` `89 passed, 0 failed`；`verifyPracticeUI` `97 PASSED, 0 FAILED`；`verify_suite.mjs` `94 PASSED, 0 FAILED`；`vite build` 通过（`index-DreieHr5.js`）；Chrome E2E 全部通过（`SEVERE logs: []`，`22→20.2px` / `14→12.2px` / `17→15.2px`）。


---

## 第 10 轮 [2026-12-30 15:36]：讲义上线划词批注系统（2. 右侧眉批纸 + 柔彩 Mildliner，v1.7.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户确认离线原型方案后，要求将 **「2. 右侧眉批纸 + 柔彩 (Mildliner)」** 划词批注系统同步接入《保险精算学》控制台并部署。
- 要求覆盖 7 个分章 HTML 与整本 `index.html`，支持跨行内 KaTeX 等高划词、纯 SVG 符号工具栏、无边框单一纸面输入卡、章节化右侧眉批纸及与手写批注层的互斥共存。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 新增 [handbook-annotations.css](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-annotations.css)（`23,439B`）与 [handbook-annotations.js](file:///e:/workspace/actuarial-study-console/public/handbook/handbook-annotations.js)（`51,651B`），设置 `COURSE_ID = 'actuarial'`，存储键按 `hb_text_anno_v1:actuarial:<pageKey>` 隔离。
- 幂等注入 `public/handbook/index.html` 与 `public/handbook/sections/*.html`（7 节，共 8 页），未改动 `handbook-themes.css`。
- 更新 [HandbookCanvas.tsx](file:///e:/workspace/actuarial-study-console/src/components/HandbookCanvas.tsx) 新增「划词」按钮与 `HANDBOOK_ANNO_STATE` / `HANDBOOK_ANNO_DRAWER_TOGGLE` 消息同步。
- 更新 [verify_suite.mjs](file:///e:/workspace/actuarial-study-console/verify_suite.mjs)、[verifyPracticeUI.tsx](file:///e:/workspace/actuarial-study-console/tests/verifyPracticeUI.tsx)、[package.json](file:///e:/workspace/actuarial-study-console/package.json)（`1.7.0`）与 [README.md](file:///e:/workspace/actuarial-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：首轮 `verify_suite.mjs` 断言字面量 `hb_text_anno_v1:actuarial:` 失败。
- **根本原因 (RCA)**：运行脚本按 `'hb_text_anno_v1:' + COURSE_ID + ':' + pageKey` 动态构造存储键。
- **具体解法**：调整断言为校验 `COURSE_ID = 'actuarial'` 与前缀 `hb_text_anno_v1:`，并校验 `index.html` 注入与消息常量。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    UI["HandbookCanvas.tsx<br/>「划词 (N)」工具栏"] <-->|"postMessage"| JS["handbook-annotations.js<br/>COURSE_ID = actuarial"]
    JS --> DOM["mark.u-anno + 零宽角标"]
    JS --> Rail["右侧眉批纸<br/>● §1.1 利息的度量"]
    JS --> Drawer["按章节分组抽屉<br/>+ Markdown 导出"]
    JS --> LS["localStorage<br/>hb_text_anno_v1:actuarial:*"]
```

- **核心流向与节点拆解**：控制台与讲义 iframe 通过双向 `postMessage` 同步批注计数与抽屉状态，正文渲染与右侧眉批卡片分别更新。
- **条件决策与异常分支**：手写批注开启时自动禁用划词监听；无文字眉批时隐藏右侧栏，避免影响原版居中版式；窄屏 `< 1020px` 自动降级为角标提示。
- **底层架构收益**：独立于 `handbook-themes.css`，支持与 5 套主题、9 套纸张、7 套字体及顶部字号缩放同步重排。

```mermaid
stateDiagram-v2
    [*] --> Idle: 无眉批（居中单栏）
    Idle --> Selecting: 拖选正文
    Selecting --> ToolbarOpen: 合并等高选区 + 弹出工具条
    ToolbarOpen --> Editing: 点击写眉批（无边框输入卡）
    Editing --> WithMargin: Ctrl+Enter 保存（>=1020px 展开右侧栏）
    WithMargin --> WithMargin: ResizeObserver / 字号变化自动重排
    ToolbarOpen --> Idle: Esc / 点击空白
```

- **核心流向与节点拆解**：从居中阅读态经划词弹出工具条、展开单一纸面输入框，到保存后切换为带右侧眉批纸的双栏态。
- **条件决策与异常分支**：若存在 `Esc` 或外部点击则回退关闭浮层；保存后若无任何眉批，保持原居中单栏。
- **底层架构收益**：状态迁移清晰，避免多套弹窗叠放与字体加载引起的卡片偏移。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 全部 7 节精算讲义与整本 `index.html` 均已验证零 `katex-error`、零 `legacy` 绿底公式框。
- 实测默认桌面布局下 iframe 宽度 `1098px`，右侧眉批纸直接展开且对齐误差 `-4px`。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 执行命令：
  ```powershell
  Set-Location "e:\workspace\actuarial-study-console"
  npx tsc --noEmit; npx tsx tests/verifyData.ts; npx tsx tests/verifyPracticeUI.tsx; npx tsx verify_suite.mjs; npm run build
  python "C:\Users\86166\.gemini\antigravity\brain\0ce36a4f-2c51-453d-a433-a55f753bd4aa\scratch\verify_all3_annotations.py"
  ```
- 实测结果：`verify_suite.mjs` `98 PASSED, 0 FAILED`；`vite build` 完成（`index-YSLBQgVT.js`、`HandbookCanvas-Cf7z0rUc.js`）；Chrome E2E 实测 `iframeW=1098px`、细框批注零位移 `dx=0.0px, dy=0.0px`、眉批对齐 `deltaY=-4px`、`drawer: ['§1.1 利息的度量1']`、刷新恢复 `划词 (1)`、`SEVERE logs: []`、移动端 `375×812` 零溢出（外 `[375, 375]`、内 `[331, 331]`）。
