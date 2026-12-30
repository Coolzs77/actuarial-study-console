# 《保险精算学》期末复习控制台与分章矢量讲义

![Version](https://img.shields.io/badge/version-1.7.0-2563eb)
![Updated](https://img.shields.io/badge/updated-2026--12--30-059669)
![Stack](https://img.shields.io/badge/React_18-Vite_6_%2B_TypeScript_%2B_KaTeX-0f766e)
![License](https://img.shields.io/badge/license-Private_Study-64748b)

面向《保险精算学》课程教学大纲第 1–6 章（利息理论基础、确定年金、生命表基础、趸缴纯保费、年金的精算现值、期缴均衡保费与毛保费）的期末复习控制台。项目同时提供**四维交互刷题与 100 分模拟考场**、**内置 7 节零外链分章矢量讲义（`iframe` 按需加载）**、**题卡与讲义纯净覆层手写批注（仅本地持久化）**以及**单文件离线全书 Markdown 导出**。

- 在线站点：[https://coolzs77.github.io/actuarial-study-console/](https://coolzs77.github.io/actuarial-study-console/)
- 整本讲义入口：[https://coolzs77.github.io/actuarial-study-console/handbook/index.html](https://coolzs77.github.io/actuarial-study-console/handbook/index.html)
- 离线全书汇总：[docs/保险精算学_期末复习全书汇总.md](docs/保险精算学_期末复习全书汇总.md)（182 KB，2,563 行，167 道/张内容）
- 讲义静态源：[public/handbook/sections/](public/handbook/sections/)（7 个独立分章 HTML + 整本备用 `index.html` + 20 个本地 KaTeX `.woff2` 字体）

---

## 核心功能

| 模块 | 内容规模 | 关键能力 |
| :--- | :--- | :--- |
| **全书速记** | 6 章 / 36 张（206 考点） | 覆盖第 1–6 章全部核心定义、公式、恒等式、UDD 与换算函数（每章 6 张）；默认完整显示不遮挡，支持开启 M2 下划线挖空背诵（点击显露 `0px` 版面位移）、四层级视觉高亮与 180 词精算核心词表 |
| **平时作业本** | 12 题（每章 2 道示范题） | 从第 1–6 章课堂例题与老师题库精选 12 道代表性计算与证明题（`2/2/2/2/2/2`），覆盖变利息力积分、复合利率等价、生命表函数推演、趸缴纯保费方差、生存年金恒等式与均衡毛保费；附 Markdown 三线表与纯净手写批注 |
| **六大题型专项** | 119 题 | 名词解释 24、填空题 24、单选题 36、计算题 20、证明/简答 10、综合分析 5（不含多选题空页签）；100% 标注 **`历年真题 / 老师题库 / 老师案例 / 教材核心`** 来源筛选，支持**「单题 / 整卷」视图切换**、**防剧透「考场模式」**、L4 单行卡片顶栏（答题与重做 `0px` 题干位移）与错题次数累计持久化 |
| **100 分期末模考** | 32 题 / 120 分钟 | 严格按 `名词解释 5×3(15) + 单选 10×1(10) + 填空 10×1(10) + 计算 2×10(20) + 证明与简答 4(6+6+6+7=25) + 综合分析 1×20(20) = 100 分` 组卷；顶部提供「返回模考封面」（暂存草稿 / 放弃重置）与左上角 Logo 返回首页，全站 `0` 原生 `<select>` |
| **全本讲义（第 5 模式）** | 7 节 Style 1 纸感精排版 HTML（1,500 公式 · 十色语义高亮） | 严格对照第 1–6 章各章独立课件与每周课次编排 `ch1.html`–`ch6.html` 与 `formula-sheet.html`（页码 `1 / 7`–`7 / 7`），采用「计量精粹·舒展纸感版 + 10 色语义高亮法则」与**「先讲后表」零基础节奏**（每张汇总表前均附 1–3 句生活比喻、人话拆解与角标解读）；每章严格分离「第一部分·正文精讲」与「第二部分·本章例题精讲」，**第 4 章严格不含换算函数**（第 5、6 章与附录完整保留换算函数）；两全险采用 `\overset{1}{x}` / `\overset{1}{\overline{n}|}` 精确区分死亡险与纯生存险；1,500 条公式构建期经 `katex.renderToString(..., { throwOnError: true })` 静态预渲染且内置本地 KaTeX 字体（零 CDN）；采用纯矢量 `<svg class="hb-stylus-svg">` 批注层（`0` `<canvas>`） |
| **手写批注与进度同步** | 全题卡 + 全 7 节讲义 | 题卡采用被动贴合 `StylusOverlay`，讲义采用纯矢量 `<svg>` 覆层，支持细/中画笔、荧光高亮、橡皮擦、5 色墨水、撤销与清空，按 `actuarial_stylus_v1:*` 仅存本机 `localStorage`；学习进度支持 `ACTUARIAL:` 离线同步码、移动端扫码直达链接与 `dweet.cc` 云端同步 |

---

## 实机界面演示

| 全书速记（四层级高亮 + 默认不遮挡 + 筛选在导航上方） | 平时作业本（12 道章节示范题 + KaTeX 多行推导） |
| :---: | :---: |
| ![全书速记桌面视图](docs/images/recitation_desktop_1440.png) | ![平时作业本桌面视图](docs/images/homework_desktop_1440.png) |

| 题型专项（Scheme-1 单行工具栏 + L4 统一顶栏零位移） | 题型专项（整卷视图 + 防剧透考场模式 + 笔迹持久化） |
| :---: | :---: |
| ![题型专项单题与L4顶栏](docs/images/practice_choice_l4_1440.png) | ![题型专项整卷考场模式](docs/images/practice_paper_exam_1440.png) |

| 100 分期末模考（顶部返回封面 + 公式标题渲染） | 全本讲义（`1 / 7` 本地 KaTeX + 纯矢量 SVG 批注） |
| :---: | :---: |
| ![期末模考桌面视图](docs/images/mock_exam_1440.png) | ![全本讲义SVG批注视图](docs/images/handbook_desktop_1440.png) |

| 第 4 章 §4.3 零基础讲解与求和式拆解（先讲后表） | 第 4 章 §4.3 修正后汇总表（`overset` 精确区分两全险角标） |
| :---: | :---: |
| ![第4章零基础拆解](docs/images/ch4-sec4_3-zerobase.png) | ![第4章角标修正表](docs/images/ch4-sec4_3-table-fixed.png) |

| 第 3 章 §3.1 蜡烛比喻与寿命分布 | 移动端 `375×812` 第 4 章汇总表（`375/375` 零溢出） |
| :---: | :---: |
| ![第3章蜡烛比喻](docs/images/ch3-sec3_1-zerobase.png) | ![移动端第4章修正表](docs/images/mobile-ch4-table-fixed.png) |

| 全本讲义第四章 Style 1（十色语义高亮 + 零换算函数 + 正文/例题分离） | 全本讲义第四章夜间模式（`HANDBOOK_THEME_SYNC` 深色纸感与高亮联动） |
| :---: | :---: |
| ![全本讲义第四章Style1视图](docs/images/handbook_ch4_style1_1440.png) | ![全本讲义第四章夜间模式视图](docs/images/handbook_ch4_style1_dark_1440.png) |

| 全本讲义附录 `7 / 7`（Style 1 国际精算符号与换算函数速查） | 移动端 `375×812` 全本讲义第四章（Style 1 十色高亮 + `375/375` 零溢出） |
| :---: | :---: |
| ![全本讲义附录Style1视图](docs/images/handbook_formula_style1_1440.png) | ![移动端全本讲义375px](docs/images/handbook_mobile_375.png) |

| 移动端 `375×812` 题型专项（T2 单行横滑页签 + 零横向溢出） | 全本讲义第三章 Style 1（寿命分布与生命表构造） |
| :---: | :---: |
| ![移动端题型专项375px](docs/images/practice_mobile_375.png) | ![全本讲义第三章Style1视图](docs/images/handbook_ch3_style1_1440.png) |

---

## 系统架构与数据流转

```mermaid
flowchart LR
    Src["课程原始资料<br/>第 1–6 章教师课件 PDF<br/>+ 复习课课件 + 第 1–6 章题库<br/>（严格剔除第 7–10 章与实验）"] --> Data["单一数据源 src/data/*<br/>36 速记 / 12 作业 / 119 专项 / 100 分模考<br/>（1,684 条 KaTeX 校验通过）"]
    Src --> Handbook["7 节 Style 1 分章 HTML + 整本备用<br/>1,291 条构建期静态预渲染 KaTeX 公式<br/>（十色语义高亮 + 正文/例题分离 + 夜间/纸张同步 + 纯 SVG 批注）"]

    Data --> Web["React 18 + Vite 6 + TypeScript + KaTeX<br/>Scheme-1 控件 + StylusOverlay + Portal SyncModal"]
    Data --> Export["scripts/export_review_md.ts<br/>docs/保险精算学_期末复习全书汇总.md"]
    Handbook --> Static["public/handbook/sections/*.html<br/>+ index.html + fonts/*.woff2 (20 个)"]

    Static -->|按需 iframe + postMessage 主题/滚动/批注联动| Web
    Web --> Sync["localStorage 持久化 (actuarial_study_console_v1)<br/>+ ACTUARIAL: 离线同步码<br/>+ dweet.cc 云端同步<br/>（手写笔迹仅本地存储）"]
```

---

## 课程范围与诚实边界

1. **严格限定第 1–6 章**：全部速记、作业、题库、模考与讲义仅覆盖《保险精算学》第 1–6 章，**不包含**第 7–10 章（如责任准备金、现金价值、多减因模型等）以及任何 MATLAB/上机实验内容。
2. **课件与题库已知勘误**：构建前已通过 Python 数值复算核验并修正原始课件与题库中的已知笔误（包括剩余寿命积分上限 `\omega - x`、第 3 章常死亡力密度符号、第 4 章例 4.2/4.3 及离散变额寿险下标、第 5 章 `a_x=(1-A_x)/d-1`、第 6 章 P73/P91/P92 分子与符号、第 1 章 Q8/Q12 与第 6 章 Q11 数值），并在对应解析中说明原题口径。
3. **云端同步服务边界**：`src/services/syncService.ts` 使用公共免鉴权 KV 服务 `dweet.cc`（`application/x-www-form-urlencoded`），通过 `actuarial_v1_` + 纯 JS SHA-256 哈希映射键名并做写入回读校验。公共服务不承诺长期 SLA，建议重要进度定期复制 `ACTUARIAL:` 离线同步码本地备份。手写批注数据（`actuarial_stylus_v1:*`）仅保存在本机浏览器 `localStorage`，不上传云端。
4. **同源与跨源打印**：`HandbookCanvas` 中的「打印」按钮在同源托管（本地预览与 GitHub Pages）下直接调用 `iframe` 打印；如处于跨源环境则回退为新窗口打开打印。

---

## 快速上手与验证命令

```powershell
# 安装依赖
npm install

# 本地开发
npm run dev

# 导出单文件离线 Markdown 全书汇总
npm run export:md

# 运行完整类型检查、数据/层级/UI/架构校验与生产构建
npx tsc --noEmit
npm run test:data
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
npm run test
npm run build

# 部署到 GitHub Pages（需本机 git credential manager 已保存 github.com 凭据）
npm run deploy
```

---

## 📝 更新日志 (Changelog)

| 版本 | 日期 | 变更摘要 |
| :--- | :--- | :--- |
| `v1.7.0` | 2026-12-30 | **讲义上线划词批注系统（2. 右侧眉批纸 + 柔彩 Mildliner 亮/暗双态 5 色）**：支持跨行内 KaTeX 公式等高划词、纯 SVG 图标暖纸工具条（荧光笔/实下划线/双下划线/波浪线/圆角细框/眉批/复制）、零位移标记（`text-decoration` / `box-shadow` / 零宽角标）、无边框单一纸面输入框（`Ctrl+↵` 保存 / `Esc` 取消）、宽屏右侧章节化眉批纸（`>=1020px`，无眉批时自动隐藏保持原居中排版；窄屏折叠为角标）、按章节分组抽屉与 Markdown 导出；控制台工具栏新增「划词」按钮并与手写批注层互斥共存，`localStorage` 按课程与章节隔离持久化。 |
| `v1.6.0` | 2026-12-30 | **去重合并手账纸张为 9 套全局纸张质感，并打通顶部「正文字号」实时控制讲义字体大小**：将 `hobonichi-grid`（18px 暖灰微格）与 `warm-lined`（32px 暖棕横线）去重并入 `PAPER_THEMES`（`minimal`/`mildliner` 白纸归入 `default` 极简白纸），同步覆盖主控制台与 7 节/整本讲义（亮暗双色）；打通 `App.tsx → HandbookCanvas → handbook-themes.js` 字号联动（覆盖内联 `10.6pt`/`22pt`/`9.6pt` 固定字号，`14–24px` 映射 `12.2–22.2px`）。 |
| `v1.5.1` | 2026-12-30 | **彻底解绑讲义 5 套配色风格与顶部 7 套纸张质感 / 7 套阅读字体**：移除 `handbook-themes.css` 对 `--hb-bg` / `--hb-page` / `--hb-paper-pattern` / `--hb-font` / `font-family` 的覆盖，让 7 纸张 × 7 字体 × 5 配色装饰自由组合；在 `verify_suite.mjs` 新增防耦合断言并通过 Chrome 实测。 |
| `v1.5.0` | 2026-12-30 | 全本讲义上线 **5 套可切换主题**（工具栏新增「主题」下拉按钮 + 独立新窗口悬浮钮，默认 `ほぼ日方格`）：完整还原 `hobonichi`（18px 暖米方格 + 砖红点缀 + 暖粉边注）与 `washi`（32px 横线纸 + 顶部条纹胶带 + 贴胶黄便利贴），升级 `minimal` 为严格红/绿/蓝三色学术风，并保留 `mildliner`（5色）与 `classic10`（10色 + 原版 7 纸张联动）；同步适配暗色模式、动态图例与打印洁白模式，保持两级紧贴细框公式与 375px 零溢出。 |
| `v1.4.1` | 2026-12-30 | 移除全本讲义 7 节与 `index.html` 的绿底 `.formula-card` 样式（`#f2fbf5` / `#15803d` / `#dcfce7`），改为与《计量经济学》一致的**两级公式排版（方案 1：紧贴细框）**：44 个编号公式拆分为 **24 个 `.eq-key` 细框核心公式**与 **20 个 `.eq-plain` 素颜居中公式**（叠加 47 个既有推导/例题素颜公式，共 91 个展示公式中 `26.4%` 加框），新增幂等脚本 `scripts/upgrade_formula_tier.py` 与 `verify_suite.mjs` 防回退门禁，刷新浅/暗色与移动端 `375×812` 实机截图并同步部署。 |
| `v1.4.0` | 2026-12-29 | 全六章讲义补齐**零基础「先讲后表 + 简短生活比喻 + 角标逐块拆解」**（每张汇总表前均配有 1–3 句直观比喻与人话解释，保持 Style 1 留白且不含旧式彩框），并修复两全保险 KaTeX 角标渲染 bug（`A_{x:\overline{n}|}^{\;1} + A_{x:\overline{n}|}^{\;\;1}` → `A_{\overset{1}{x}:\overline{n}|} + A_{x:\overset{1}{\overline{n}|}}`）；展开十色图例改为 2×5 对称网格；共编译 1,500 条预渲染公式（91 块级 + 1,409 行内），通过 `verify_suite.mjs` 与双视口 Chrome E2E（含真机 `375×812` CDP 验证）。 |
| `v1.3.0` | 2026-12-29 | 全本讲义 7 节（`ch1.html`–`ch6.html` 与 `formula-sheet.html`）及整本 `index.html` 全面升级为 **Style 1（计量精粹·舒展纸感版 + 十色语义高亮法则）**：按第 1–6 章各章独立课件重构目录，每章严格拆分「第一部分·正文精讲」与「第二部分·本章例题精讲」（`#examples`，整本模式自动去重为 `examples_ch1`–`examples_ch6`），清除全部旧版盒式卡片（`0` `.story-box`/`.math-prep`/`.proof-box`/`.example-box`/`.pitfall-box`）；全量落地 10 色语义高亮（5 底色 + 5 前景色）与折叠式图例，适配 7 套纸张/字体主题与夜间深色模式实时同步；严格保证第 4 章不含换算函数、第 5/6 章与附录完整保留换算函数；经 `verify_suite.mjs`（86/86）与双端实机 Chrome E2E（15/15，含夜间模式联动、SVG 笔迹持久化、`420px → 1440px` 尾部 `105px < 120px` 及全章移动端 `375/375` 零溢出）验收后上线。 |
| `v1.2.0` | 2026-12-29 | 按《复习第一至六章.ppt》136 页官方复习大纲全面精简重构 7 节讲义与整本 `index.html`：彻底删除全部生活比喻、故事卡片（`0` `.story-box`）及大纲外拓展（72 法则、分期偿还/偿债基金、选择与终极生命表、递归方程、100 人 CLT、分位数定价展开），单章篇幅压缩至约 11.8k–14.6k 源字符（附录 8.5k），保留 1,399 条静态预渲染 KaTeX 公式、7 处形式化数学前置、20 处零跳步推导、19 道课件原例与 7 处勘误表；在 `verify_suite.mjs` 与 Chrome E2E 中新增 `0 story-box` 自动化红线，双端实机 13/13 通过并重新部署上线。 |
| `v1.1.0` | 2026-12-29 | 将全本讲义 7 节（`ch1.html`–`ch6.html` 与 `formula-sheet.html`）及整本 `index.html` 全面重写为零基础教材版：静态预渲染公式由 709 条扩充至 **3,786 条**（317 块级 + 3,469 行内），新增 **144 个分色助学卡片**（39 生活直觉、21 数学/概率速补、27 零跳步推导、41 手算例题、16 避坑与勘误）及 Ch5/Ch6/附录响应式内联 SVG 图解；补齐移动端表格 `.table-scroll` 包装、`.formula-grid-2` 网格 `min-width: 0` 防撑宽约束与内联 `favicon` 占位，经双端实机 Chrome 验收（`ch1`–`ch6` 与附录 `420px → 1440px` 尾部留白均为 `61px`，移动端全部严格 `375/375` 零溢出，0 控制台错误）。 |
| `v1.0.0` | 2026-12-29 | 首个完整版本发布：完成《保险精算学》第 1–6 章 36 张全书速记（206 考点、180 词核心词表）、12 道章节精选作业、119 道六大题型专项题库（100% 来源分类与标签、单题/整卷切换、防剧透考场模式）、100 分全真模考引擎（顶部返回模考封面、全站 `0` 原生 `<select>`）、7 节零 CDN 分章矢量讲义与整本备用（709 条预渲染 KaTeX 公式、纯矢量 `<svg>` 手写批注层）、单文件 Markdown 全书导出（182 KB）、自动化测试套件（277 项静态/SSR 断言 + 20 项双端实机浏览器 E2E 校验）及 GitHub Pages 部署。 |
