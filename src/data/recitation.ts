import type { RecitationQuestion } from './types';

// 《保险精算学》全书速记（严格限定第 1–6 章，每章 6 张核心卡片，共 36 题）
export const recitationQuestions: RecitationQuestion[] = [
  // ==================== 第一章 利息理论基础 (1–6) ====================
  {
    id: 1,
    chapterId: 1,
    chapterTitle: '第一章 利息理论基础',
    sectionId: '1.1',
    sectionTitle: '利息的度量',
    title: '积累函数、贴现函数与基本利息度量 (p1_16-21)',
    points: 6,
    isCore: true,
    keywords: ['本金', '积累函数', '贴现函数', '实际利率', '实际贴现率'],
    content: `*（一）利息定义与三要素*
  - **利息本质**：利息是资金使用者付给资金所有者的租金，用以补偿所有者在租借期内放弃资金支配权的损失。
  - **影响三要素**：决定利息大小的三要素为**本金** \\(K\\)、利率 \\(i\\) 和时期长度 \\(t\\)。

*（二）积累函数与贴现函数*
  - **核心函数定义**：单位**积累函数** \\(a(t)\\) 表示 0 时刻投入 1 元在时刻 \\(t\\) 的价值，满足 \\(a(0)=1\\)；总额积累函数为 \\(A(t) = K\\cdot a(t)\\)；**贴现函数**为 \\(a^{-1}(t) = \\frac{1}{a(t)}\\)。
  - **第 \\(n\\) 期利息**：第 \\(n\\) 期产生的利息定义为 \\(I_n = A(n) - A(n-1)\\)。

*（三）期末计息与期初计息*
  - **第 \\(n\\) 期实际利率**：在期末支付利息的衡量口径，以期初余额为基数：
$$i_n = \\frac{I_n}{A(n-1)} = \\frac{A(n)-A(n-1)}{A(n-1)}$$
  - **第 \\(n\\) 期实际贴现率**：在期初预付利息的衡量口径，以期末余额为基数：
$$d_n = \\frac{I_n}{A(n)} = \\frac{A(n)-A(n-1)}{A(n)}$$

根据课件：第1章第1节利息的度量（p16–p21）。`,
  },
  {
    id: 2,
    chapterId: 1,
    chapterTitle: '第一章 利息理论基础',
    sectionId: '1.2',
    sectionTitle: '积累方式对比',
    title: '单利、复利、单贴现与复贴现及其比较 (p1_29-33)',
    points: 6,
    isCore: true,
    keywords: ['单利', '复利', '单贴现', '复贴现', '积累函数'],
    content: `*（一）四种基本积累方式公式*
  - **线性积累方式**：**单利**下 \\(a(t) = 1 + it\\)，第 \\(n\\) 期实际利率 \\(i_n = \\frac{i}{1+(n-1)i}\\) 逐期递减；**单贴现**下 \\(a^{-1}(t) = 1 - dt\\)，第 \\(n\\) 期实际贴现率 \\(d_n = \\frac{d}{1-(n-1)d}\\) 逐期递增。
  - **指数积累方式**：**复利**下 \\(a(t) = (1+i)^t\\)，每期实际利率恒等于 \\(i\\)；**复贴现**下 \\(a^{-1}(t) = (1-d)^t\\)，即 \\(a(t) = (1-d)^{-t}\\)，每期实际贴现率恒等于 \\(d\\)。

*（二）单复利积累值大小比较*
  - **短期区间（\\(0 < t < 1\\)）**：在相同利率参数下，**单利**产生的**积累函数**大于**复利**，即 \\(1 + it > (1+i)^t\\)，故短期业务常采用单利计息。
  - **长期区间（\\(t > 1\\)）**：**复利**产生的积累值大于单利，即 \\((1+i)^t > 1 + it\\)，且 \\(t=0,1\\) 时二者相等，故长期寿险精算均采用复利计息。
  - **贴现情形**：在 \\(0<d<1\\) 且 \\(dt<1\\) 时，相同参数下复贴现积累值 \\((1-d)^{-t}\\) 与单贴现 \\((1-dt)^{-1}\\) 的比较在 \\(t=1\\) 处翻转。

根据课件：第1章第1节利息度量二——积累方式不同（p29–p33）。`,
  },
  {
    id: 3,
    chapterId: 1,
    chapterTitle: '第一章 利息理论基础',
    sectionId: '1.3',
    sectionTitle: '利率与贴现率换算',
    title: '实际利率、实际贴现率与贴现因子的等价恒等式 (p1_34-35)',
    points: 6,
    isCore: true,
    keywords: ['实际利率', '实际贴现率', '贴现因子', '折现函数', '利息理论'],
    content: `*（一）基本定义与贴现因子*
  - **核心关系**：在**利息理论**中，定义**贴现因子** \\(v = \\frac{1}{1+i} = 1 - d\\)，\\(t\\) 年期的**折现函数**为 \\(v^t = (1+i)^{-t} = (1-d)^t\\)。

*（二）高频换算恒等式*
  - **互换公式集合**：在单年复利度量下，**实际利率** \\(i\\)、**实际贴现率** \\(d\\) 与 \\(v\\) 满足下列恒等式：
$$\\begin{aligned}
d &= \\frac{i}{1+i} = i\\,v = 1 - v \\\\
i &= \\frac{d}{1-d} \\\\
i - d &= i\\,d
\\end{aligned}$$
  - **精算直观解释**：期初借入 \\(1\\) 元，期末需偿还本息 \\(1+i\\) 元；若改为期初预扣利息，则 \\(d\\) 恰好等于期末利息 \\(i\\) 折现回期初的现值 \\(iv\\)，故 \\(i - d = id\\) 即为利息差的时间价值。

根据课件：第1章实际利率与实际贴现率关系（p34–p35）。`,
  },
  {
    id: 4,
    chapterId: 1,
    chapterTitle: '第一章 利息理论基础',
    sectionId: '1.3',
    sectionTitle: '名义利率与名义贴现率',
    title: '名义利率与名义贴现率换算及大小排序 (p1_36-39)',
    points: 6,
    isCore: true,
    keywords: ['名义利率', '名义贴现率', '利息转换期', '实际利率', '利息力'],
    content: `*（一）一年计息 \\(m\\) 次的换算公式*
  - **名义利率定义**：一年有 \\(m\\) 个**利息转换期**且每期利率为 \\(i^{(m)}/m\\) 时，**名义利率** \\(i^{(m)}\\) 与年**实际利率** \\(i\\) 的关系为：
$$1 + i = \\left(1 + \\frac{i^{(m)}}{m}\\right)^m \\implies i^{(m)} = m\\left[(1+i)^{1/m} - 1\\right]$$
  - **名义贴现率定义**：每期贴现率为 \\(d^{(m)}/m\\) 时，**名义贴现率** \\(d^{(m)}\\) 与年实际贴现率 \\(d\\) 的关系为：
$$1 - d = \\left(1 - \\frac{d^{(m)}}{m}\\right)^m \\implies d^{(m)} = m\\left[1 - (1-d)^{1/m}\\right]$$
  - **二者互换关系**：由同一元本金年末积累值相等得 \\(\\left(1 + \\frac{i^{(m)}}{m}\\right)^m = \\left(1 - \\frac{d^{(m)}}{m}\\right)^{-m}\\)，化简为 \\(i^{(m)} - d^{(m)} = \\frac{i^{(m)} d^{(m)}}{m}\\)。

*（二）经典单调排序不等式（高频考点）*
  - **严格大小顺序**：对任意等价的利率体系及整数 \\(m > 1\\)，**实际利率**、**名义利率**、**利息力** \\(\\delta\\) 与**名义贴现率**满足：
$$i > i^{(2)} > i^{(4)} > \\cdots > i^{(m)} > \\delta > d^{(m)} > \\cdots > d^{(4)} > d^{(2)} > d$$
  - **极限关系**：当转换频率 \\(m \\to \\infty\\) 时，\\(\\lim_{m\\to\\infty} i^{(m)} = \\lim_{m\\to\\infty} d^{(m)} = \\delta\\)。

根据课件：第1章名义利率与名义贴现率（p36–p39）及题库第1章第6题。`,
  },
  {
    id: 5,
    chapterId: 1,
    chapterTitle: '第一章 利息理论基础',
    sectionId: '1.4',
    sectionTitle: '利息力与连续复利',
    title: '利息力（利息强度）的定义、积分公式与连续复利 (p1_40-48)',
    points: 6,
    isCore: true,
    keywords: ['利息力', '利息强度', '连续复利', '常数利息力', '变利息力'],
    content: `*（一）利息力的微积分定义*
  - **瞬时利率度量**：**利息力**（又称**利息强度**）衡量资金在任意时刻 \\(t\\) 的瞬时积累速度，定义为：
$$\\delta_t = \\frac{A'(t)}{A(t)} = \\frac{a'(t)}{a(t)} = \\frac{\\mathrm{d}}{\\mathrm{d}t}\\ln a(t)$$

*（二）变利息力与常数利息力公式*
  - **变利息力通用公式**：由微积分基本定理，**变利息力**下的积累函数与贴现因子分别为：
$$a(t) = \\exp\\!\\left(\\int_0^t \\delta_s\\,\\mathrm{d}s\\right),\\qquad a^{-1}(t) = \\exp\\!\\left(-\\int_0^t \\delta_s\\,\\mathrm{d}s\\right)$$
  - **常数利息力情形**：在**连续复利**（**常数利息力** \\(\\delta_t = \\delta\\)）下：
$$a(t) = e^{\\delta t},\\quad v = e^{-\\delta},\\quad 1 + i = e^{\\delta},\\quad \\delta = \\ln(1+i) = -\\ln(1-d)$$

*（三）区间利息计算技巧*
  - **任意区间积累因子**：资金从时刻 \\(t_1\\) 到 \\(t_2\\) 的积累因子为 \\(\\frac{a(t_2)}{a(t_1)} = \\exp\\!\\left(\\int_{t_1}^{t_2} \\delta_s\\,\\mathrm{d}s\\right)\\)，在分段变利息力问题中可直接将各子区间指数相加。

根据课件：第1章利息强度与等价公式（p40–p48）。`,
  },
  {
    id: 6,
    chapterId: 1,
    chapterTitle: '第一章 利息理论基础',
    sectionId: '1.5',
    sectionTitle: '等价方程与求解原则',
    title: '利息问题四要素、时间参照点与等价方程 (p1_53-63)',
    points: 5,
    isCore: false,
    keywords: ['利息问题四要素', '时间参照点', '等价方程', '本金', '现值'],
    content: `*（一）利息问题四要素*
  - **基本变量**：任何利息计算问题均围绕**利息问题四要素**展开——原始投资**本金** \\(K\\)、投资期限 \\(n\\)、实际利率 \\(i\\)（或贴现率/利息力）以及到期积累值 \\(A(n)\\)，知三求一。

*（二）等价方程与时间参照点原则*
  - **核心解题原则**：求解现金流问题的本质是选定统一的**时间参照点** \\(t^*\\)，将所有投入与回收（或借入与偿还）款项按复利积累或贴现至 \\(t^*\\)，列出**等价方程**：
$$\\sum_j C_j\\,\\frac{a(t^*)}{a(t_j)} = \\sum_k D_k\\,\\frac{a(t^*)}{a(t_k)}$$
  - **参照点无关性**：在复利假设下，选定任意时刻（如 \\(t^*=0\\) 求**现值**或 \\(t^*=n\\) 求终值）得到的方程完全等价，求解结果不受 \\(t^*\\) 影响；但在单利假设下，结果会随参照点变化，故必须按题目约定选取基准日。

根据课件：第1章第2节利息问题求解原则（p53–p63）。`,
  },

  // ==================== 第二章 确定年金 (7–12) ====================
  {
    id: 7,
    chapterId: 2,
    chapterTitle: '第二章 确定年金',
    sectionId: '2.1',
    sectionTitle: '年金概念与分类',
    title: '确定年金的定义与五大分类维度 (p2_5-6)',
    points: 5,
    isCore: false,
    keywords: ['确定年金', '确定型年金', '不确定型年金', '期末付年金', '期初付年金'],
    content: `*（一）年金定义与现实应用*
  - **基本概念**：年金是指按相等时间间隔支付的一系列款项，典型应用包括房贷按揭、养老金发放及分期缴纳保费。

*（二）五大分类维度*
  - **按确定性分类**：付款期数固定的为**确定型年金**（即本章研究的**确定年金**）；以被保险人生存为支付条件的为**不确定型年金**（即第五章的生存年金）。
  - **按每次支付额分类**：每期金额相等为等额年金，金额随期数变化为变额年金（如递增、递减年金）。
  - **按支付时点分类**：每期期末支付为**期末付年金**（延付年金），每期期初支付为**期初付年金**（初付年金）。
  - **按支付期限分类**：有限期数为定期年金，无限持续支付为永续年金。
  - **按连续性分类**：按离散间隔支付为离散型年金，按时间连续流动支付为连续型年金。

根据课件：第2章年金的定义与类型（p5–p6）。`,
  },
  {
    id: 8,
    chapterId: 2,
    chapterTitle: '第二章 确定年金',
    sectionId: '2.1',
    sectionTitle: '期末付年金',
    title: '期末付定期年金现值、终值与核心恒等式 (p2_7-19)',
    points: 6,
    isCore: true,
    keywords: ['期末付年金', '年金现值', '年金终值', '贴现因子', '偿还额'],
    content: `*（一）期末付定期年金现值与终值*
  - **现值公式**：在 \\(n\\) 个付款期内每期期末支付 1 元，在时刻 0 的**年金现值**为：
$$a_{\\overline{n}|i} = v + v^2 + \\cdots + v^n = \\frac{1 - v^n}{i}$$
  - **终值公式**：在第 \\(n\\) 期末的**年金终值**（积累值）为：
$$s_{\\overline{n}|i} = 1 + (1+i) + \\cdots + (1+i)^{n-1} = \\frac{(1+i)^n - 1}{i}$$

*（二）核心换算与倒数恒等式*
  - **现终值联系**：利用**贴现因子** \\(v = (1+i)^{-1}\\)，有 \\(s_{\\overline{n}|} = (1+i)^n a_{\\overline{n}|}\\)。
  - **本息分解式**：\\(i\\,a_{\\overline{n}|} + v^n = 1\\)（期初存入 1 元，每年末取利息 \\(i\\)，第 \\(n\\) 年末收回本金 1 元）。
  - **偿还额与偿债基金关系**：\\(\\frac{1}{a_{\\overline{n}|}} - \\frac{1}{s_{\\overline{n}|}} = i\\)，其中 \\(\\frac{1}{a_{\\overline{n}|}}\\) 是贷款 1 元每期末等额本息的**偿还额**。

根据课件：第2章2.1期末付年金（p7–p19）。`,
  },
  {
    id: 9,
    chapterId: 2,
    chapterTitle: '第二章 确定年金',
    sectionId: '2.2',
    sectionTitle: '期初付年金',
    title: '期初付定期年金现值、终值及与期末付的转换 (p2_22-37)',
    points: 6,
    isCore: true,
    keywords: ['期初付年金', '期末付年金', '年金现值', '年金终值', '实际贴现率'],
    content: `*（一）期初付定期年金现值与终值*
  - **现值公式**：在 \\(n\\) 个付款期内每期期初（时刻 \\(0,1,\\dots,n-1\\)）支付 1 元，时刻 0 的**年金现值**以**实际贴现率** \\(d\\) 表示为：
$$\\ddot{a}_{\\overline{n}|i} = 1 + v + \\cdots + v^{n-1} = \\frac{1 - v^n}{d}$$
  - **终值公式**：在第 \\(n\\) 期末的**年金终值**为：
$$\\ddot{s}_{\\overline{n}|i} = (1+i) + (1+i)^2 + \\cdots + (1+i)^n = \\frac{(1+i)^n - 1}{d}$$

*（二）与期末付年金的互换关系*
  - **整体平移关系**：每期提前 1 期付款等价于整体乘以 \\((1+i)\\)：
$$\\ddot{a}_{\\overline{n}|} = (1+i)\\,a_{\\overline{n}|},\\qquad \\ddot{s}_{\\overline{n}|} = (1+i)\\,s_{\\overline{n}|}$$
  - **边界加减项关系**（区分**期初付年金**与**期末付年金**的速记口诀）：
$$\\ddot{a}_{\\overline{n}|} = 1 + a_{\\overline{n-1}|},\\qquad \\ddot{s}_{\\overline{n}|} = s_{\\overline{n+1}|} - 1$$
  - **倒数恒等式**：\\(\\frac{1}{\\ddot{a}_{\\overline{n}|}} - \\frac{1}{\\ddot{s}_{\\overline{n}|}} = d\\)。

根据课件：第2章2.2期初付年金公式小结（p22–p37）。`,
  },
  {
    id: 10,
    chapterId: 2,
    chapterTitle: '第二章 确定年金',
    sectionId: '2.3',
    sectionTitle: '延期年金',
    title: '延期 m 年的 n 年期确定年金（期末付与期初付） (p2_39-44)',
    points: 5,
    isCore: true,
    keywords: ['延期年金', '延期期', '付款期', '期末付年金', '期初付年金'],
    content: `*（一）延期期末付年金*
  - **时间轴定位**：**延期期**为 \\(m\\) 年、**付款期**为 \\(n\\) 年的**延期年金**，在时刻 \\(m+1, m+2, \\dots, m+n\\) 末各支付 1 元。
  - **现值与终值公式**：
$$\\begin{aligned}
{}_{m|}a_{\\overline{n}|} &= v^m a_{\\overline{n}|} = a_{\\overline{m+n}|} - a_{\\overline{m}|} \\\\
{}_{m|}s_{\\overline{n}|} &= (1+i)^{m+n}\\,{}_{m|}a_{\\overline{n}|} = s_{\\overline{n}|}
\\end{aligned}$$

*（二）延期期初付年金*
  - **时间轴定位**：在时刻 \\(m, m+1, \\dots, m+n-1\\) 初各支付 1 元（共 \\(n\\) 次）。
  - **现值与终值公式**：区分**期末付年金**与**期初付年金**的起始付款点：
$$\\begin{aligned}
{}_{m|}\\ddot{a}_{\\overline{n}|} &= v^m \\ddot{a}_{\\overline{n}|} = \\ddot{a}_{\\overline{m+n}|} - \\ddot{a}_{\\overline{m}|} \\\\
{}_{m|}\\ddot{s}_{\\overline{n}|} &= (1+i)^{m+n}\\,{}_{m|}\\ddot{a}_{\\overline{n}|} = \\ddot{s}_{\\overline{n}|}
\\end{aligned}$$
  - **要点提示**：延期不会改变付款结束时刻的终值，因为前 \\(m\\) 年并无资金投入。

根据课件：第2章2.3延期 m 年的 n 年期年金（p39–p44）。`,
  },
  {
    id: 11,
    chapterId: 2,
    chapterTitle: '第二章 确定年金',
    sectionId: '2.4',
    sectionTitle: '高频率与连续年金',
    title: '年付 m 次确定年金与连续年金公式体系 (p2_45-57, p2_74)',
    points: 6,
    isCore: true,
    keywords: ['连续年金', '名义利率', '名义贴现率', '利息力', '年金现值'],
    content: `*（一）一年支付 \\(m\\) 次的年金*
  - **给付约定**：每年总给付额为 1 元，分 \\(m\\) 次支付，每次给付 \\(1/m\\) 元，共持续 \\(n\\) 年（共 \\(mn\\) 次）。
  - **期末付公式**（分母为**名义利率** \\(i^{(m)}\\)）：
$$a_{\\overline{n}|}^{(m)} = \\frac{1 - v^n}{i^{(m)}} = \\frac{i}{i^{(m)}}\\,a_{\\overline{n}|},\\qquad s_{\\overline{n}|}^{(m)} = \\frac{(1+i)^n - 1}{i^{(m)}} = \\frac{i}{i^{(m)}}\\,s_{\\overline{n}|}$$
  - **期初付公式**（分母为**名义贴现率** \\(d^{(m)}\\)）：
$$\\ddot{a}_{\\overline{n}|}^{(m)} = \\frac{1 - v^n}{d^{(m)}} = \\frac{d}{d^{(m)}}\\,\\ddot{a}_{\\overline{n}|},\\qquad \\ddot{s}_{\\overline{n}|}^{(m)} = \\frac{(1+i)^n - 1}{d^{(m)}} = \\frac{d}{d^{(m)}}\\,\\ddot{s}_{\\overline{n}|}$$

*（二）连续年金（\\(m \\to \\infty\\)）*
  - **极限推导**：令 \\(m \\to \\infty\\)，分母趋于**利息力** \\(\\delta\\)，得到**连续年金**的**年金现值**与终值：
$$\\bar{a}_{\\overline{n}|} = \\int_0^n v^t\\,\\mathrm{d}t = \\frac{1 - v^n}{\\delta} = \\frac{i}{\\delta}\\,a_{\\overline{n}|},\\qquad \\bar{s}_{\\overline{n}|} = \\frac{(1+i)^n - 1}{\\delta}$$
  - **排序关系**：相同 \\(n,i\\) 下，\\(a_{\\overline{n}|} < a_{\\overline{n}|}^{(m)} < \\bar{a}_{\\overline{n}|} < \\ddot{a}_{\\overline{n}|}^{(m)} < \\ddot{a}_{\\overline{n}|}\\)。

根据课件：第2章2.4年付 m 次年金与2.6连续年金（p45–p57, p74）。`,
  },
  {
    id: 12,
    chapterId: 2,
    chapterTitle: '第二章 确定年金',
    sectionId: '2.5',
    sectionTitle: '变额与永续年金',
    title: '标准递增/递减年金与永续年金公式 (p2_62-78)',
    points: 6,
    isCore: true,
    keywords: ['标准递增年金', '标准递减年金', '永续年金', '等差年金', '年金现值'],
    content: `*（一）标准递增与递减年金（期末付）*
  - **标准递增年金**（各期末给付 \\(1,2,\\dots,n\\)）：采用错位相减法推得：
$$(Ia)_{\\overline{n}|} = \\frac{\\ddot{a}_{\\overline{n}|} - n v^n}{i},\\qquad (Is)_{\\overline{n}|} = \\frac{\\ddot{s}_{\\overline{n}|} - n}{i}$$
  - **标准递减年金**（各期末给付 \\(n,n-1,\\dots,1\\)）：利用对称和 \\((Ia)_{\\overline{n}|} + (Da)_{\\overline{n}|} = (n+1)a_{\\overline{n}|}\\) 得：
$$(Da)_{\\overline{n}|} = \\frac{n - a_{\\overline{n}|}}{i},\\qquad (Ds)_{\\overline{n}|} = \\frac{n(1+i)^n - s_{\\overline{n}|}}{i}$$
  - **期初付转换**：将分母 \\(i\\) 换为 \\(d\\) 即得期初付形式，如 \\((I\\ddot{a})_{\\overline{n}|} = \\frac{\\ddot{a}_{\\overline{n}|} - nv^n}{d}\\)、\\((D\\ddot{a})_{\\overline{n}|} = \\frac{n - a_{\\overline{n}|}}{d}\\)。
  - **一般等差年金分解**：首期付 \\(P\\)、每期递增 \\(Q\\) 的**等差年金**可拆为 \\(P\\,a_{\\overline{n}|} + Q\\,(Ia)_{\\overline{n-1}|}\\,v\\)。

*（二）永续年金（\\(n \\to \\infty\\)）*
  - **等额永续年金**：\\(a_{\\overline{\\infty}|} = \\frac{1}{i}\\)，\\(\\ddot{a}_{\\overline{\\infty}|} = \\frac{1}{d}\\)，\\(\\bar{a}_{\\overline{\\infty}|} = \\frac{1}{\\delta}\\)，延期 \\(m\\) 年为 \\({}_{m|}a_{\\overline{\\infty}|} = \\frac{v^m}{i}\\)。
  - **递增永续年金**：期末付递增**永续年金**的**年金现值**为 \\((Ia)_{\\overline{\\infty}|} = \\frac{1}{i} + \\frac{1}{i^2} = \\frac{1}{id}\\)，期初付为 \\((I\\ddot{a})_{\\overline{\\infty}|} = \\frac{1}{d^2}\\)。

根据课件：第2章2.4–2.7标准递增递减与永续年金（p62–p78）。`,
  },

  // ==================== 第三章 生命表基础 (13–18) ====================
  {
    id: 13,
    chapterId: 3,
    chapterTitle: '第三章 生命表基础',
    sectionId: '3.1',
    sectionTitle: '寿命分布与剩余寿命',
    title: '死亡年龄、生存函数与剩余寿命精算符号 (p3_6-17)',
    points: 6,
    isCore: true,
    keywords: ['死亡年龄', '生存函数', '剩余寿命', '死亡概率', '延期死亡概率'],
    content: `*（一）新生儿死亡年龄与生存函数*
  - **分布与生存函数**：记新生儿**死亡年龄**为随机变量 \\(X\\)，分布函数 \\(F(x) = \\Pr(X \\le x)\\)，**生存函数** \\(S(x) = \\Pr(X > x) = 1 - F(x)\\)，满足 \\(S(0)=1, S(\\omega)=0\\) 且非增。
  - **概率密度函数**：\\(f(x) = F'(x) = -S'(x)\\)；区间死亡概率为 \\(\\Pr(x < X \\le z) = S(x) - S(z)\\)。

*（二）剩余寿命与核心精算符号*
  - **剩余寿命定义**：已活到 \\(x\\) 岁的人（记为 \\((x)\\)）未来还能存活的时间 \\(T(x) = X - x\\)，其分布函数与生存函数为：
$$\\begin{aligned}
{}_t q_x &= \\Pr(T(x) \\le t) = \\frac{S(x) - S(x+t)}{S(x)} \\\\
{}_t p_x &= \\Pr(T(x) > t) = \\frac{S(x+t)}{S(x)}
\\end{aligned}$$
  - **乘法规则与延期死亡概率**：\\({}_{t+u}p_x = {}_t p_x \\cdot {}_u p_{x+t}\\)；**延期死亡概率**（\\((x)\\) 在 \\(x+t\\) 至 \\(x+t+u\\) 岁之间死亡）为：
$$ {}_{t|u}q_x = {}_t p_x - {}_{t+u}p_x = {}_t p_x \\cdot {}_u q_{x+t}$$
  - **概率密度**：**剩余寿命** \\(T(x)\\) 的密度为 \\(f_T(t) = -\\frac{S'(x+t)}{S(x)} = {}_t p_x \\cdot \\mu_{x+t}\\)；当 \\(t=1\\) 时下标省略，简记 \\(p_x, q_x\\)。

根据课件：第3章第1节寿命分布（p6–p17）。`,
  },
  {
    id: 14,
    chapterId: 3,
    chapterTitle: '第三章 生命表基础',
    sectionId: '3.1',
    sectionTitle: '整值剩余寿命与平均余寿',
    title: '整值剩余寿命、预期剩余寿命与方差公式 (p3_20-23)',
    points: 5,
    isCore: true,
    keywords: ['整值剩余寿命', '预期剩余寿命', '平均余命', '期望整值剩余寿命', '延期死亡概率'],
    content: `*（一）整值剩余寿命及其概率函数*
  - **定义**：**整值剩余寿命** \\(K(x) = \\lfloor T(x) \\rfloor\\) 表示 \\((x)\\) 未来存活的完整年数（取值 \\(0,1,2,\\dots\\)）。
  - **概率分布**：等价于整数年**延期死亡概率**：
$$\\Pr(K(x) = k) = \\Pr(k \\le T(x) < k+1) = {}_k p_x - {}_{k+1}p_x = {}_k p_x \\cdot q_{x+k} = {}_{k|}q_x$$

*（二）期望与方差（分部积分与求和技巧）*
  - **连续型平均余命**：**预期剩余寿命**（简称**平均余命**）及方差为：
$$\\mathring{e}_x = E[T(x)] = \\int_0^{\\omega-x} {}_t p_x\\,\\mathrm{d}t,\\qquad \\mathrm{Var}(T(x)) = 2\\int_0^{\\omega-x} t\\,{}_t p_x\\,\\mathrm{d}t - \\left(\\mathring{e}_x\\right)^2$$
  - **离散型平均余寿**：**期望整值剩余寿命**及方差为：
$$e_x = E[K(x)] = \\sum_{k=1}^{\\omega-x} {}_k p_x,\\qquad \\mathrm{Var}(K(x)) = \\sum_{k=1}^{\\omega-x} (2k-1)\\,{}_k p_x - e_x^2$$
  - **近似关系**：在 UDD 假设下，\\(\\mathring{e}_x = e_x + \\frac{1}{2}\\)。

根据课件：第3章整值剩余寿命与期望方差（p20–p23）。`,
  },
  {
    id: 15,
    chapterId: 3,
    chapterTitle: '第三章 生命表基础',
    sectionId: '3.1',
    sectionTitle: '死亡效力（死力）',
    title: '死亡效力（死力）的定义及其与生存函数的互换 (p3_24-28)',
    points: 6,
    isCore: true,
    keywords: ['死亡效力', '死力', '生存函数', '概率密度函数', '剩余寿命'],
    content: `*（一）死亡效力的定义与直观含义*
  - **瞬时死亡率**：**死亡效力**（简称**死力**）表示在 \\(x\\) 岁仍然存活的个体在 \\(x\\) 时刻的瞬时死亡率，形式上与第一章利息力高度对偶：
$$\\mu_x = \\lim_{\\Delta x \\to 0^+} \\frac{{}_{\\Delta x}q_x}{\\Delta x} = -\\frac{S'(x)}{S(x)} = -\\frac{\\mathrm{d}}{\\mathrm{d}x}\\ln S(x)$$

*（二）核心等价关系*
  - **与生存函数互换**：已知**死力**可反求**生存函数**与生存概率：
$$S(x) = \\exp\\!\\left(-\\int_0^x \\mu_s\\,\\mathrm{d}s\\right),\\qquad {}_t p_x = \\exp\\!\\left(-\\int_0^t \\mu_{x+s}\\,\\mathrm{d}s\\right)$$
  - **与概率密度函数关系**：\\(f(x) = S(x)\\mu_x\\)；对**剩余寿命** \\(T(x)\\) 则有 \\(f_T(t) = {}_t p_x \\mu_{x+t}\\)，且满足归一化条件 \\(\\int_0^{\\omega-x} {}_t p_x \\mu_{x+t}\\,\\mathrm{d}t = 1\\)。
  - **常数死力特例**：若 \\(\\mu_x = \\mu\\) 恒定，则 \\(T(x) \\sim \\mathrm{Exp}(\\mu)\\)，\\({}_t p_x = e^{-\\mu t}\\)，\\(\\mathring{e}_x = 1/\\mu\\)，体现无记忆性。

根据课件：第3章死亡效力（p24–p28）。`,
  },
  {
    id: 16,
    chapterId: 3,
    chapterTitle: '第三章 生命表基础',
    sectionId: '3.1',
    sectionTitle: '寿命分布参数模型',
    title: '四大寿命分布参数模型（De Moivre、Gompertz、Makeham、Weibull） (p3_29-34)',
    points: 5,
    isCore: true,
    keywords: ['De Moivre模型', 'Gompertz模型', 'Makeham模型', 'Weibull模型', '死力'],
    content: `*（一）经典寿命分布解析模型汇总*
  - **De Moivre模型**（1729，均匀寿命假设）：设定极限年龄 \\(\\omega\\)，适合解析求积分与考试手算：
$$S(x) = 1 - \\frac{x}{\\omega},\\qquad \\mu_x = \\frac{1}{\\omega - x},\\qquad \\mathring{e}_x = \\frac{\\omega - x}{2}\\quad (0 \\le x < \\omega)$$
  - **Gompertz模型**（1825，指数递增死力）：刻画衰老引起的死亡率指数增长：\\(\\mu_x = Bc^x\\)（\\(B>0, c>1\\)）。
  - **Makeham模型**（1860，叠加意外常数项）：在 Gompertz 基础上加入与年龄无关的意外死力 \\(A\\)：
$$\\mu_x = A + Bc^x,\\qquad S(x) = \\exp\\!\\left[-Ax - \\frac{B}{\\ln c}(c^x - 1)\\right]$$
  - **Weibull模型**（1939，幂律死力）：\\(\\mu_x = kx^n\\)（\\(k>0, n>0\\)），\\(S(x) = \\exp\\!\\left(-\\frac{k}{n+1}x^{n+1}\\right)\\)。

*（二）局限性与现实选择*
  - **参数模型的不足**：上述解析式难以同时精准拟合婴幼儿高死亡率、青年意外峰与高龄衰老段，因此保险实务中广泛采用基于大样本统计的经验生命表。

根据课件：第3章有关寿命分布的参数模型（p29–p34）。`,
  },
  {
    id: 17,
    chapterId: 3,
    chapterTitle: '第三章 生命表基础',
    sectionId: '3.2',
    sectionTitle: '经验生命表的构造',
    title: '经验生命表的构成要素、递推关系与选择/终极表 (p3_37-49)',
    points: 6,
    isCore: true,
    keywords: ['经验生命表', '生存人数', '死亡人数', '选择与终极生命表', '极限年龄'],
    content: `*（一）生命表基本特征与类型*
  - **经验生命表**：以表格形式刻画整数年龄人群的生存与死亡规律；按数据来源分为国民生命表与**经验生命表**（保险业编纂）。
  - **选择与终极生命表**：核保体检筛选会在投保初期形成较低死亡率（选择效应），持续若干年（选择期）后趋同于一般投保群体（终极期），由此编制**选择与终极生命表**。

*（二）核心构成要素与递推公式*
  - **基数与人数关系**：设 0 岁期初总人数为 \\(l_0\\)（基数），\\(x\\) 岁**生存人数** \\(l_x = l_0 S(x)\\)，1 年内**死亡人数** \\(d_x = l_x - l_{x+1}\\)，\\(n\\) 年内死亡人数 \\({}_n d_x = l_x - l_{x+n}\\)，到达**极限年龄** \\(\\omega\\) 时 \\(l_\\omega = 0\\)（或表中末行 \\(q_x = 1\\)）。
  - **概率表达式**：
$$q_x = \\frac{d_x}{l_x},\\quad p_x = \\frac{l_{x+1}}{l_x},\\quad {}_n p_x = \\frac{l_{x+n}}{l_x},\\quad {}_{m|n}q_x = \\frac{l_{x+m} - l_{x+m+n}}{l_x}$$

根据课件：第3章第2节生命表的构造（p37–p49）。`,
  },
  {
    id: 18,
    chapterId: 3,
    chapterTitle: '第三章 生命表基础',
    sectionId: '3.3',
    sectionTitle: '分数年龄假设',
    title: '分数年龄三大插值假设对比（UDD、常数死力、Balducci） (p3_52-72)',
    points: 6,
    isCore: true,
    keywords: ['分数年龄', 'UDD假设', '常数死力假设', 'Balducci假设', '死亡效力'],
    content: `*（一）三大插值假设的设定出发点*
  - **使用背景**：生命表只提供整数年龄数据，处理年内死亡赔付、年付 \\(h\\) 次年金或**分数年龄**概率时需在 \\([x, x+1]\\)（\\(0 \\le t \\le 1\\)）内插值。
  - **线性插值（UDD假设）**：假设年龄内死亡均匀分布，\\(l_{x+t} = (1-t)l_x + t l_{x+1}\\)。
  - **几何插值（常数死力假设）**：假设年内**死亡效力**为常数 \\(\\mu = -\\ln p_x\\)，\\(l_{x+t} = l_x (p_x)^t\\)。
  - **调和插值（Balducci假设）**：假设 \\(1/l_{x+t}\\) 线性插值，即 \\({}_{1-t}q_{x+t} = (1-t)q_x\\)。

*（二）核心函数对比与勘误*
  - **公式对比表**（常数死力下密度函数修正为正值 \\(\\mu e^{-\\mu t}\\)，原课件 p72 误印负号）：

| 函数 | **UDD假设** | **常数死力假设** | **Balducci假设** |
| :--- | :---: | :---: | :---: |
| \\({}_t q_x\\) | \\(t q_x\\) | \\(1 - e^{-\\mu t}\\) | \\(\\frac{t q_x}{1-(1-t)q_x}\\) |
| \\({}_t p_x\\) | \\(1 - t q_x\\) | \\(e^{-\\mu t}\\) | \\(\\frac{p_x}{1-(1-t)q_x}\\) |
| \\(\\mu_{x+t}\\) | \\(\\frac{q_x}{1-t q_x}\\) | \\(\\mu\\) | \\(\\frac{q_x}{1-(1-t)q_x}\\) |
| \\(f_T(t)\\) | \\(q_x\\) | \\(\\mu e^{-\\mu t}\\) | \\(\\frac{p_x q_x}{[1-(1-t)q_x]^2}\\) |

  - **死力形态记忆**：UDD 下死力年内递增，常数死力下恒定，Balducci 下年内递减（不符合人类衰老规律但早期便于手算）。

根据课件：第3章第3节三种假定下的生命表函数（p52–p72，勘误修正）。`,
  },

  // ==================== 第四章 趸缴纯保费 (19–24) ====================
  {
    id: 19,
    chapterId: 4,
    chapterTitle: '第四章 趸缴纯保费',
    sectionId: '4.1',
    sectionTitle: '厘定原理与分类',
    title: '人寿保险特征、厘定三大假定与保费净均衡原则 (p4_7-13)',
    points: 5,
    isCore: true,
    keywords: ['趸缴纯保费', '净均衡原则', '独立同分布', '预定利率', '精算现值'],
    content: `*（一）人寿保险的分类与三大性质*
  - **广义与狭义区分**：狭义寿险只以死亡为给付标的；广义寿险还包含纯生存保险与两全保险（生死合险）。
  - **三大核心特征**：保障具有长期性（必须计入利息因素）、赔付金额与时间不确定（依赖剩余寿命随机变量）、被保障人群具大数性（可借助概率论预测风险）。

*（二）三大定价假定与净均衡原则*
  - **三大基础假定**：同性别、同年龄、同时参保者的剩余寿命**独立同分布**；剩余寿命分布由经验生命表拟合；保险公司可预测未来投资收益即**预定利率**。
  - **保费净均衡原则**：**净均衡原则**要求保费收入的期望现时值等于未来保险赔付金的期望现时值。因此，一次缴清的**趸缴纯保费**在数值上等于未来赔付金在签单时的**精算现值** \\(E(Z)\\)，其中给付现值随机变量为 \\(Z = b_T v^T\\)。

根据课件：第4章第1节趸缴纯保费厘定原理（p7–p13）。`,
  },
  {
    id: 20,
    chapterId: 4,
    chapterTitle: '第四章 趸缴纯保费',
    sectionId: '4.2',
    sectionTitle: '死亡即刻赔付型',
    title: '死亡即刻赔付基本险种的精算现值与方差 (p4_15-49)',
    points: 6,
    isCore: true,
    keywords: ['死亡即刻赔付', '定期寿险', '终身寿险', '两全保险', '二倍利息力'],
    content: `*（一）四大基本险种的趸缴纯保费（保额 1 元）*
  - **定期寿险**（\\(n\\) 年内死亡给付，否则为 0）：
$$\\bar{A}_{x:\\overline{n}|}^{\\;1} = \\int_0^n v^t\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t$$
  - **终身寿险**（注意积分上限为剩余寿命上限 \\(\\omega - x\\)，非 \\(\\omega\\)）：
$$\\bar{A}_x = \\int_0^{\\omega-x} v^t\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t$$
  - **延期 \\(m\\) 年终身寿险**：\\({}_{m|}\\bar{A}_x = \\int_m^{\\omega-x} v^t\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t = {}_m E_x\\,\\bar{A}_{x+m} = \\bar{A}_x - \\bar{A}_{x:\\overline{m}|}^{\\;1}\\)。
  - **两全保险**（死亡给付与满期生存给付之和）：\\(\\bar{A}_{x:\\overline{n}|} = \\bar{A}_{x:\\overline{n}|}^{\\;1} + A_{x:\\overline{n}|}^{\\;\\;\\;1}\\)，其中纯生存险 \\(A_{x:\\overline{n}|}^{\\;\\;\\;1} = {}_n E_x = v^n\\,{}_n p_x\\)。

*（二）方差公式与课件勘误*
  - **二倍利息力规则**：对所有保额为 1 元的定额寿险（定期、终身、延期、两全），\\(Z^2\\) 恰好等价于以**二倍利息力** \\(2\\delta\\) 折现，故统一满足：
$$\\mathrm{Var}(Z) = {}^2\\bar{A} - (\\bar{A})^2$$
  - **典型勘误提示**：原课件例 4.2 分子漏写负号，正确应为 \\(\\bar{A}_x = \\frac{1-e^{-60\\delta}}{60\\delta}\\) 与 \\({}^2\\bar{A}_x = \\frac{1-e^{-120\\delta}}{120\\delta}\\)；例 4.3 延期 10 年死亡概率正确应为 \\(1 - e^{-0.4}\\)（而非 \\(1-e^4\\)）。

根据课件：第4章第2节死亡即刻赔付（p15–p49，勘误修正）。`,
  },
  {
    id: 21,
    chapterId: 4,
    chapterTitle: '第四章 趸缴纯保费',
    sectionId: '4.2',
    sectionTitle: '变额受益寿险',
    title: '递增终身寿险与递减定期寿险公式（上限修正） (p4_50-57)',
    points: 5,
    isCore: false,
    keywords: ['递增终身寿险', '递减定期寿险', '变额受益保险', '死亡即刻赔付', '死亡年末赔付'],
    content: `*（一）死亡即刻赔付型变额寿险*
  - **递增终身寿险**（**变额受益保险**代表，第 \\(k\\) 年内死亡赔付 \\(k\\)，积分上限修正为 \\(\\omega-x\\)）：
$$(I\\bar{A})_x = \\int_0^{\\omega-x} \\lfloor t+1 \\rfloor\\,v^t\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t = \\sum_{k=1}^{\\omega-x} k \\int_{k-1}^k v^t\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t$$
  - **连续递增终身寿险**（赔付函数 \\(b_t = t\\)）：\\((\\bar{I}\\bar{A})_x = \\int_0^{\\omega-x} t\\,v^t\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t\\)。
  - **递减定期寿险**（第 \\(k\\) 年内死亡赔付 \\(n - k + 1\\)）：
$$(D\\bar{A})_{x:\\overline{n}|}^{\\;1} = \\sum_{k=1}^n (n - k + 1)\\int_{k-1}^k v^t\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t$$

*（二）死亡年末赔付型与互补恒等式*
  - **离散变额寿险**（注意死亡概率下标为 \\(q_{x+k-1}\\)，不可误写为 \\(q_{x+k}\\)）：
$$\\begin{aligned}
(IA)_x &= \\sum_{k=1}^{\\omega-x} k\\,v^k\\,{}_{k-1}p_x\\,q_{x+k-1} \\\\
(DA)_{x:\\overline{n}|}^{\\;1} &= \\sum_{k=1}^n (n-k+1)\\,v^k\\,{}_{k-1}p_x\\,q_{x+k-1}
\\end{aligned}$$
  - **对称互补关系**：\\((IA)_{x:\\overline{n}|}^{\\;1} + (DA)_{x:\\overline{n}|}^{\\;1} = (n+1)\\,A_{x:\\overline{n}|}^{\\;1}\\)。

根据课件：第4章递增与递减寿险（p50–p57，勘误修正）。`,
  },
  {
    id: 22,
    chapterId: 4,
    chapterTitle: '第四章 趸缴纯保费',
    sectionId: '4.3',
    sectionTitle: '死亡年末赔付型',
    title: '死亡年末赔付型寿险、自然保费与生存者利益 (p4_59-72)',
    points: 6,
    isCore: true,
    keywords: ['死亡年末赔付', '自然保费', '生存者利益', '生者利', '储蓄利息利益'],
    content: `*（一）基本险种的离散型精算现值*
  - **终身与定期寿险**：在**死亡年末赔付**假设下，以整值剩余寿命 \\(K(x)\\) 求期望（保额 1 元）：
$$\\begin{aligned}
A_x &= \\sum_{k=0}^{\\omega-x-1} v^{k+1}\\,{}_k p_x\\,q_{x+k} \\\\
A_{x:\\overline{n}|}^{\\;1} &= \\sum_{k=0}^{n-1} v^{k+1}\\,{}_k p_x\\,q_{x+k}
\\end{aligned}$$
  - **两全保险**：\\(A_{x:\\overline{n}|} = A_{x:\\overline{n}|}^{\\;1} + v^n\\,{}_n p_x\\)。
  - **自然保费**：当 \\(n=1\\) 时，一年期定期寿险保费 \\(A_{x:\\overline{1}|}^{\\;1} = v q_x\\) 称为**自然保费**，随年龄增长而递增，体现当期死亡风险成本。

*（二）生存者利益（生者利）原理*
  - **概念与来源**：投保纯生存保险时，\\(l_x\\) 人同时缴费，\\(n\\) 年后死亡的 \\(l_x - l_{x+n}\\) 人不能领回保险金也不退保费，其所缴保费及利息由尚存的 \\(l_{x+n}\\) 人分享，称为**生存者利益**（简称**生者利**）。
  - **与银行储蓄的对比**：购买纯生存保险既获得**储蓄利息利益**（复利因子 \\(v^n\\)），又获得**生者利**（生存概率因子 \\({}_n p_x < 1\\)），因此其期初投入低于同终值银行储蓄，但承担早期身故本金损失风险。

根据课件：第4章第3节死亡年末赔付（p59–p72）。`,
  },
  {
    id: 23,
    chapterId: 4,
    chapterTitle: '第四章 趸缴纯保费',
    sectionId: '4.4',
    sectionTitle: 'UDD 下的两种赔付转换',
    title: '死亡即刻赔付与死亡年末赔付在 UDD 下的转换定理 (p4_76-81)',
    points: 6,
    isCore: true,
    keywords: ['UDD假设', '死亡年末赔付', '两全保险', '提前半年赔付', '转换公式'],
    content: `*（一）终身与定期寿险的核心转换公式*
  - **定理结论**：在 **UDD假设**（每个整数年龄年内死亡均匀分布）下，设 \\(T(x) = K(x) + S\\)，其中整数剩余寿命 \\(K\\) 与死亡之年分数 \\(S \\sim U(0,1)\\) 相互独立，则：
$$\\begin{aligned}
\\bar{A}_x &= E\\left[v^{K+S}\\right] = E\\left[v^{K+1}\\right]\\cdot E\\left[(1+i)^{1-S}\\right] = \\frac{i}{\\delta}\\,A_x \\\\
\\bar{A}_{x:\\overline{n}|}^{\\;1} &= \\frac{i}{\\delta}\\,A_{x:\\overline{n}|}^{\\;1}
\\end{aligned}$$
  - **系数计算验证**：\\(E[(1+i)^{1-S}] = \\int_0^1 e^{\\delta(1-s)}\\,\\mathrm{d}s = \\frac{e^{\\delta}-1}{\\delta} = \\frac{i}{\\delta}\\)。当 \\(i=6\\%\\) 时，\\(\\frac{i}{\\delta} = \\frac{0.06}{\\ln 1.06} \\approx 1.029709\\)，约相当于提前半年赔付（近似式 \\(\\bar{A}_x \\approx (1+i)^{1/2} A_x\\)）。

*（二）两全保险的转换（高频陷阱）*
  - **仅死亡部分乘以 \\(i/\\delta\\)**：由于**两全保险**的满期生存给付本就发生在第 \\(n\\) 年末，**不**受赔付时点提前影响，故：
$$\\bar{A}_{x:\\overline{n}|} = \\frac{i}{\\delta}\\,A_{x:\\overline{n}|}^{\\;1} + A_{x:\\overline{n}|}^{\\;\\;\\;1}$$
  - **年付 \\(h\\) 次赔付推广**：在死亡那个 \\(1/h\\) 年末赔付时，系数替换为 \\(\\frac{i}{i^{(h)}}\\)，即 \\(A_x^{(h)} = \\frac{i}{i^{(h)}} A_x\\)。

根据课件：第4章第4节死亡即付寿险与死亡年末赔付关系（p76–p81）。`,
  },
  {
    id: 24,
    chapterId: 4,
    chapterTitle: '第四章 趸缴纯保费',
    sectionId: '4.5',
    sectionTitle: '换算函数（计算基数）',
    title: '换算函数 D、C、M、R 与离散趸缴纯保费速算 (p4_84-96)',
    points: 6,
    isCore: true,
    keywords: ['换算函数', '计算基数', '趸缴纯保费', '定期寿险', '递增终身寿险'],
    content: `*（一）四大寿险换算函数定义（注意 C 与 M 的贴现指数）*
  - **生存与死亡基数**：为简化查表计算引入**换算函数**（又称**计算基数**）：
$$\\begin{aligned}
D_x &= v^x l_x,\\qquad N_x = \\sum_{k=0}^{\\omega-x-1} D_{x+k} \\\\
C_x &= v^{x+1} d_x,\\qquad M_x = \\sum_{k=0}^{\\omega-x-1} C_{x+k} = \\sum_{k=0}^{\\omega-x-1} v^{x+k+1} d_{x+k} \\\\
R_x &= \\sum_{k=0}^{\\omega-x-1} M_{x+k}
\\end{aligned}$$
  - **递推与恒等式**：\\(C_x = v D_x - D_{x+1}\\)，\\(M_x = v N_x - N_{x+1} = D_x - d N_x\\)。特别提醒：\\(M_x\\) 定义中是 \\(v^{x+k+1}\\) 而非 \\(v^{x+k}\\)（修正第6章课件 p91 笔误）。

*（二）常用险种的换算函数公式*
  - **纯生存与基本寿险**：
$$\\begin{aligned}
{}_n E_x &= A_{x:\\overline{n}|}^{\\;\\;\\;1} = \\frac{D_{x+n}}{D_x},\\qquad A_x = \\frac{M_x}{D_x} \\\\
A_{x:\\overline{n}|}^{\\;1} &= \\frac{M_x - M_{x+n}}{D_x},\\qquad A_{x:\\overline{n}|} = \\frac{M_x - M_{x+n} + D_{x+n}}{D_x}
\\end{aligned}$$
  - **延期与递增寿险**：延期**定期寿险** \\({}_{m|}A_{x:\\overline{n}|}^{\\;1} = \\frac{M_{x+m} - M_{x+m+n}}{D_x}\\)；**递增终身寿险** \\((IA)_x = \\frac{R_x}{D_x}\\)；递减 \\(n\\) 年定期寿险 \\((DA)_{x:\\overline{n}|}^{\\;1} = \\frac{nM_x - (R_{x+1} - R_{x+n+1})}{D_x}\\)。

根据课件：第4章第5节用换算函数表示趸缴纯保费（p84–p96）。`,
  },

  // ==================== 第五章 年金的精算现值 (25–30) ====================
  {
    id: 25,
    chapterId: 5,
    chapterTitle: '第五章 年金的精算现值',
    sectionId: '5.1',
    sectionTitle: '生存年金与纯生存险',
    title: '生存年金概念、与确定年金的区别及纯生存险 E (p5_6-11)',
    points: 5,
    isCore: false,
    keywords: ['生存年金', '确定年金', '纯生存险', '精算折现因子', '可乘性'],
    content: `*（一）生存年金与确定年金的联系与区别*
  - **定义**：**生存年金**是指以被保险人存活为给付条件、按相等时间间隔支付的一系列款项（广泛用于养老金、抚恤金、分期保费缴纳）。
  - **核心区别**：二者均为等间隔现金流，但**确定年金**的支付期数确定，仅需考虑利息折现；**生存年金**的支付期数不确定，必须同时考虑利息折现与生存概率。

*（二）与生存相关联的一次性支付（纯生存险）*
  - **精算折现因子**：现龄 \\(x\\) 岁在 \\(n\\) 年后生存才给付 1 元的**纯生存险**，记为 \\({}_n E_x\\)（即**精算折现因子**），满足：
$$ {}_n E_x = A_{x:\\overline{n}|}^{\\;\\;\\;1} = v^n\\,{}_n p_x = \\frac{v^{x+n} l_{x+n}}{v^x l_x} = \\frac{D_{x+n}}{D_x}$$
  - **可乘性（半群性质）**：\\({}_n E_x = {}_t E_x \\cdot {}_{n-t}E_{x+t}\\)，表示从 \\(x\\) 岁折现到 \\(x+n\\) 岁可经任意中间年龄 \\(x+t\\) 分段完成。

根据课件：第5章第1节生存年金简介（p6–p11）。`,
  },
  {
    id: 26,
    chapterId: 5,
    chapterTitle: '第五章 年金的精算现值',
    sectionId: '5.2',
    sectionTitle: '连续生存年金',
    title: '连续生存年金的综合支付与当期支付技巧及与寿险关系 (p5_13-20)',
    points: 6,
    isCore: true,
    keywords: ['综合支付技巧', '当期支付技巧', '方差公式', '常死力特例', '恒等式'],
    content: `*（一）两种精算现值求解技巧*
  - **综合支付技巧（总额支付法）**：先写出死亡发生在 \\(T\\) 时已领年金的总现值 \\(Y = \\bar{a}_{\\overline{T}|} = \\frac{1-v^T}{\\delta}\\)，再对剩余寿命分布求期望：
$$\\bar{a}_x = E\\left[\\bar{a}_{\\overline{T}|}\\right] = \\int_0^{\\omega-x} \\bar{a}_{\\overline{t}|}\\,{}_t p_x \\mu_{x+t}\\,\\mathrm{d}t$$
  - **当期支付技巧（现时支付法）**：直接将未来每时刻 \\(t\\) 存活可领取的 1 元折现并按生存概率加权积分：
$$\\bar{a}_x = \\int_0^{\\omega-x} v^t\\,{}_t p_x\\,\\mathrm{d}t$$
  - **二者等价性**：对**综合支付技巧**执行一次分部积分即可严格推导出**当期支付技巧**。

*（二）与终身寿险的恒等式及方差*
  - **核心恒等式**：由 \\(Y = \\frac{1 - v^T}{\\delta} = \\frac{1 - Z}{\\delta}\\) 直接取期望得：
$$\\bar{a}_x = \\frac{1 - \\bar{A}_x}{\\delta} \\iff \\delta\\,\\bar{a}_x + \\bar{A}_x = 1$$
  - **方差公式**：
$$\\mathrm{Var}(Y) = \\mathrm{Var}\\!\\left(\\frac{1-Z}{\\delta}\\right) = \\frac{\\mathrm{Var}(Z)}{\\delta^2} = \\frac{{}^2\\bar{A}_x - (\\bar{A}_x)^2}{\\delta^2}$$
  - **常死力特例**：若 \\(\\mu_x = \\mu\\) 恒定，则 \\(\\bar{a}_x = \\int_0^\\infty e^{-(\\mu+\\delta)t}\\,\\mathrm{d}t = \\frac{1}{\\mu+\\delta}\\)。

根据课件：第5章第2节连续给付型年金（p13–p20）。`,
  },
  {
    id: 27,
    chapterId: 5,
    chapterTitle: '第五章 年金的精算现值',
    sectionId: '5.2',
    sectionTitle: '定期与延期连续年金',
    title: '连续定期与延期生存年金精算现值及关系 (p5_25-33)',
    points: 5,
    isCore: true,
    keywords: ['定期生存年金', '延期终身生存年金', '延期定期生存年金', '方差公式', '随机变量'],
    content: `*（一）定期连续生存年金*
  - **两种表达式与与两全险关系**：\\(n\\) 年期**定期生存年金**（最多给付至 \\(\\min(T,n)\\)）：
$$\\bar{a}_{x:\\overline{n}|} = \\int_0^n v^t\\,{}_t p_x\\,\\mathrm{d}t = \\frac{1 - \\bar{A}_{x:\\overline{n}|}}{\\delta}$$
  - **方差公式**：因随机变量 \\(Y = \\bar{a}_{\\overline{\\min(T,n)|}} = \\frac{1 - Z_{\\text{两全}}}{\\delta}\\)，故：
$$\\mathrm{Var}(Y) = \\frac{{}^2\\bar{A}_{x:\\overline{n}|} - \\left(\\bar{A}_{x:\\overline{n}|}\\right)^2}{\\delta^2}$$

*（二）延期连续生存年金*
  - **延期终身生存年金**：\\({}_{m|}\\bar{a}_x = \\int_m^{\\omega-x} v^t\\,{}_t p_x\\,\\mathrm{d}t = {}_m E_x\\,\\bar{a}_{x+m} = \\bar{a}_x - \\bar{a}_{x:\\overline{m}|} = \\frac{\\bar{A}_{x:\\overline{m}|} - \\bar{A}_x}{\\delta}\\)。
  - **延期定期生存年金**：\\({}_{m|}\\bar{a}_{x:\\overline{n}|} = \\int_m^{m+n} v^t\\,{}_t p_x\\,\\mathrm{d}t = {}_m E_x\\,\\bar{a}_{x+m:\\overline{n}|} = \\bar{a}_{x:\\overline{m+n}|} - \\bar{a}_{x:\\overline{m}|}\\)。

根据课件：第5章定期与延期连续生存年金（p25–p33）。`,
  },
  {
    id: 28,
    chapterId: 5,
    chapterTitle: '第五章 年金的精算现值',
    sectionId: '5.3',
    sectionTitle: '离散型生存年金',
    title: '离散期初付与期末付生存年金（换算函数体系） (p5_36-52)',
    points: 6,
    isCore: true,
    keywords: ['离散生存年金', '换算函数', '延期生存年金', '期末付', '期初付'],
    content: `*（一）期初付离散生存年金（保费缴纳常用）*
  - **终身与定期表达式**（以**换算函数** \\(D_x, N_x\\) 表示）：
$$\\begin{aligned}
\\ddot{a}_x &= \\sum_{k=0}^{\\omega-x-1} v^k\\,{}_k p_x = \\frac{N_x}{D_x} \\\\
\\ddot{a}_{x:\\overline{n}|} &= \\sum_{k=0}^{n-1} v^k\\,{}_k p_x = \\frac{N_x - N_{x+n}}{D_x}
\\end{aligned}$$
  - **延期生存年金**：\\({}_{m|}\\ddot{a}_x = {}_m E_x\\,\\ddot{a}_{x+m} = \\frac{N_{x+m}}{D_x}\\)；\\({}_{m|}\\ddot{a}_{x:\\overline{n}|} = \\frac{N_{x+m} - N_{x+m+n}}{D_x}\\)。

*（二）期末付离散生存年金（养老给付常用）*
  - **终身与定期表达式**：
$$\\begin{aligned}
a_x &= \\sum_{k=1}^{\\omega-x-1} v^k\\,{}_k p_x = \\frac{N_{x+1}}{D_x} \\\\
a_{x:\\overline{n}|} &= \\sum_{k=1}^{n} v^k\\,{}_k p_x = \\frac{N_{x+1} - N_{x+n+1}}{D_x}
\\end{aligned}$$
  - **延期形式**：\\({}_{m|}a_x = \\frac{N_{x+m+1}}{D_x}\\)；\\({}_{m|}a_{x:\\overline{n}|} = \\frac{N_{x+m+1} - N_{x+m+n+1}}{D_x}\\)。

*（三）期初付与期末付换算关系*
  - **首尾项差值**：\\(\\ddot{a}_x = 1 + a_x\\)；\\(\\ddot{a}_{x:\\overline{n}|} = 1 + a_{x:\\overline{n-1}|}\\)，故 \\(a_{x:\\overline{n}|} = \\ddot{a}_{x:\\overline{n}|} - 1 + {}_n E_x\\)。

根据课件：第5章第3节离散生存年金（p36–p52）。`,
  },
  {
    id: 29,
    chapterId: 5,
    chapterTitle: '第五章 年金的精算现值',
    sectionId: '5.3',
    sectionTitle: '离散年金与寿险恒等式',
    title: '离散生存年金与寿险精算现值的恒等式及方差 (p5_39-48)',
    points: 6,
    isCore: true,
    keywords: ['方差公式', '两全保险', '期初付终身', '期末付终身', '核心恒等式'],
    content: `*（一）与寿险精算现值的核心恒等式*
  - **期初付终身**：由 \\(Y = \\ddot{a}_{\\overline{K+1}|} = \\frac{1 - v^{K+1}}{d}\\) 得：
$$\\ddot{a}_x = \\frac{1 - A_x}{d} \\iff d\\,\\ddot{a}_x + A_x = 1$$
  - **期初付定期**：利用**两全保险** \\(A_{x:\\overline{n}|}\\) 得：
$$\\ddot{a}_{x:\\overline{n}|} = \\frac{1 - A_{x:\\overline{n}|}}{d} \\iff d\\,\\ddot{a}_{x:\\overline{n}|} + A_{x:\\overline{n}|} = 1$$
  - **期末付推导**：代入 \\(a_x = \\ddot{a}_x - 1\\) 得 \\(a_x = \\frac{1 - (1+i)A_x}{i}\\)（当期初付为 \\(Y = \\frac{1-v^K}{i}\\) 时亦满足 \\(i a_x + (1+i)A_x = 1\\)）。

*（二）离散生存年金的方差公式*
  - **期初付终身与定期方差**：
$$\\mathrm{Var}(\\ddot{a}_{\\overline{K+1}|}) = \\frac{{}^2 A_x - A_x^2}{d^2},\\qquad \\mathrm{Var}\\!\\left(\\ddot{a}_{\\overline{\\min(K+1,n)|}}\\right) = \\frac{{}^2 A_{x:\\overline{n}|} - A_{x:\\overline{n}|}^2}{d^2}$$
  - **期末付终身方差**：因为 \\(a_{\\overline{K}|} = \\ddot{a}_{\\overline{K+1}|} - 1\\)（仅平移常数 1），方差完全相同：\\(\\mathrm{Var}(a_{\\overline{K}|}) = \\mathrm{Var}(\\ddot{a}_{\\overline{K+1}|}) = \\frac{{}^2 A_x - A_x^2}{d^2}\\)。

根据课件：第5章离散生存年金与寿险关系（p39–p48）。`,
  },
  {
    id: 30,
    chapterId: 5,
    chapterTitle: '第五章 年金的精算现值',
    sectionId: '5.4',
    sectionTitle: '年付 h 次生存年金',
    title: '年付 h 次生存年金：UDD 下的 α(h)、β(h) 与近似公式 (p5_54-65)',
    points: 6,
    isCore: true,
    keywords: ['UDD假设', '精确公式', '近似公式', '名义贴现率', 'Woolhouse'],
    content: `*（一）基本定义与一般恒等式*
  - **期初付年付 \\(h\\) 次**：每次期初支付 \\(1/h\\) 元，在一般分布下恒满足 \\(d^{(h)}\\ddot{a}_x^{(h)} + A_x^{(h)} = 1\\)（其中分母为**名义贴现率** \\(d^{(h)}\\)）。

*（二）UDD 假设下的精确公式*
  - **终身与定期公式**：代入 **UDD假设** 下的 \\(A_x^{(h)} = \\frac{i}{i^{(h)}}A_x\\) 可严格推导出**精确公式**：
$$\\begin{aligned}
\\ddot{a}_x^{(h)} &= \\alpha(h)\\,\\ddot{a}_x - \\beta(h) \\\\
\\ddot{a}_{x:\\overline{n}|}^{(h)} &= \\alpha(h)\\,\\ddot{a}_{x:\\overline{n}|} - \\beta(h)\\left(1 - {}_n E_x\\right)
\\end{aligned}$$
  - **系数定义**（必背高频公式）：
$$\\alpha(h) = \\frac{id}{i^{(h)}d^{(h)}},\\qquad \\beta(h) = \\frac{i - i^{(h)}}{i^{(h)}d^{(h)}}$$

*（三）实务近似公式（Woolhouse 近似）*
  - **近似公式**：当利率不大时 \\(\\alpha(h) \\approx 1\\)、\\(\\beta(h) \\approx \\frac{h-1}{2h}\\)，得到常用的**近似公式**：
$$\\ddot{a}_x^{(h)} \\approx \\ddot{a}_x - \\frac{h-1}{2h},\\qquad \\ddot{a}_{x:\\overline{n}|}^{(h)} \\approx \\ddot{a}_{x:\\overline{n}|} - \\frac{h-1}{2h}\\left(1 - {}_n E_x\\right)$$
  - **期末付与连续情形**：\\(a_x^{(h)} = \\ddot{a}_x^{(h)} - \\frac{1}{h} \\approx \\ddot{a}_x - \\frac{h+1}{2h} = a_x + \\frac{h-1}{2h}\\)；令 \\(h \\to \\infty\\) 得 \\(\\bar{a}_x \\approx \\ddot{a}_x - \\frac{1}{2}\\)。

根据课件：第5章第4节年付 h 次的生存年金（p54–p65）。`,
  },

  // ==================== 第六章 期缴均衡保费与毛保费 (31–36) ====================
  {
    id: 31,
    chapterId: 6,
    chapterTitle: '第六章 期缴均衡保费与毛保费',
    sectionId: '6.1',
    sectionTitle: '完全连续型均衡纯保费',
    title: '等价原理、亏损随机变量与完全连续型均衡纯保费 (p6_3-22)',
    points: 6,
    isCore: true,
    keywords: ['等价原理', '亏损随机变量', '完全连续型', '均衡纯保费', '导出公式'],
    content: `*（一）保费构成与等价原理*
  - **保费组成**：毛保费（营业保费） \\(=\\) 纯保费（给付精算现值） \\(+\\) 附加费用（经营费用精算现值）。
  - **亏损随机变量**：定义保单签发时保险人的**亏损随机变量**为 \\(L = \\text{未来赔付现值} - \\text{未来纯保费现值}\\)。按**等价原理**（平衡原则）令 \\(E[L] = 0\\)，即得均衡纯保费的一般式 \\(P = \\frac{E[Z]}{E[Y]}\\)。

*（二）完全连续型全期与限期缴费公式*
  - **终身寿险及导出公式**：在**完全连续型**（死亡即刻赔付、连续缴费）下，\\(\\bar{P}(\\bar{A}_x) = \\frac{\\bar{A}_x}{\\bar{a}_x}\\)。将 \\(\\bar{a}_x = \\frac{1-\\bar{A}_x}{\\delta}\\) 或 \\(\\bar{A}_x = 1 - \\delta\\bar{a}_x\\) 代入得**导出公式**：
$$\\bar{P}(\\bar{A}_x) = \\frac{1}{\\bar{a}_x} - \\delta = \\frac{\\delta\\,\\bar{A}_x}{1 - \\bar{A}_x}$$
  - **其他险种**：定期寿险 \\(\\bar{P}(\\bar{A}_{x:\\overline{n}|}^{\\;1}) = \\frac{\\bar{A}_{x:\\overline{n}|}^{\\;1}}{\\bar{a}_{x:\\overline{n}|}}\\)；两全保险 \\(\\bar{P}(\\bar{A}_{x:\\overline{n}|}) = \\frac{1}{\\bar{a}_{x:\\overline{n}|}} - \\delta\\)；限期 \\(h\\) 年缴费则将分母换为 \\(\\bar{a}_{x:\\overline{h}|}\\)。

*（三）终身寿险亏损方差*
  - **方差推导**：由 \\(L = v^T - \\bar{P}(\\bar{A}_x)\\bar{a}_{\\overline{T}|} = \\left(1 + \\frac{\\bar{P}(\\bar{A}_x)}{\\delta}\\right)v^T - \\frac{\\bar{P}(\\bar{A}_x)}{\\delta}\\) 得：
$$\\mathrm{Var}(L) = \\left(1 + \\frac{\\bar{P}(\\bar{A}_x)}{\\delta}\\right)^2\\left({}^2\\bar{A}_x - \\bar{A}_x^2\\right) = \\frac{{}^2\\bar{A}_x - \\bar{A}_x^2}{\\left(1 - \\bar{A}_x\\right)^2}$$

根据课件：第6章第1节完全连续型均衡纯保费（p3–p22）。`,
  },
  {
    id: 32,
    chapterId: 6,
    chapterTitle: '第六章 期缴均衡保费与毛保费',
    sectionId: '6.2',
    sectionTitle: '完全离散型均衡纯保费',
    title: '完全离散型均衡纯保费、换算函数与亏损方差 (p6_23-32)',
    points: 6,
    isCore: true,
    keywords: ['完全离散型', '均衡纯保费', '换算函数', '限期缴费', '亏损随机变量'],
    content: `*（一）全期缴费的均衡纯保费与导出公式*
  - **终身寿险**：在**完全离散型**（死亡年末赔付、每年初缴费）下，**均衡纯保费**为：
$$P_x = \\frac{A_x}{\\ddot{a}_x} = \\frac{M_x}{N_x} = \\frac{1}{\\ddot{a}_x} - d = \\frac{d\\,A_x}{1 - A_x}$$
  - **定期与两全保险**（用**换算函数**表示）：
$$P_{x:\\overline{n}|}^{\\;1} = \\frac{M_x - M_{x+n}}{N_x - N_{x+n}},\\qquad P_{x:\\overline{n}|} = \\frac{M_x - M_{x+n} + D_{x+n}}{N_x - N_{x+n}} = \\frac{1}{\\ddot{a}_{x:\\overline{n}|}} - d$$

*（二）限期缴费公式*
  - **\\(h\\) 年限期缴费**（分母替换为 \\(\\ddot{a}_{x:\\overline{h}|} = \\frac{N_x - N_{x+h}}{D_x}\\)）：
$$ {}_h P_x = \\frac{M_x}{N_x - N_{x+h}},\\qquad {}_h P_{x:\\overline{n}|} = \\frac{M_x - M_{x+n} + D_{x+n}}{N_x - N_{x+h}}$$

*（三）亏损随机变量方差*
  - **标准公式**（对全期缴费终身寿险）：对于任意年保费 \\(P\\)，\\(L = \\left(1 + \\frac{P}{d}\\right)v^{K+1} - \\frac{P}{d}\\)，故：
$$\\mathrm{Var}(L) = \\left(1 + \\frac{P}{d}\\right)^2\\left({}^2 A_x - A_x^2\\right)$$
  - 当 \\(P = P_x\\)（净均衡）时，可进一步化简为 \\(\\mathrm{Var}(L) = \\dfrac{{}^2 A_x - A_x^2}{(1 - A_x)^2}\\)；完全离散型两全险同理将 \\(A_x\\) 换为 \\(A_{x:\\overline{n}|}\\)。

根据课件：第6章第2节完全离散型均衡纯保费（p23–p32）。`,
  },
  {
    id: 33,
    chapterId: 6,
    chapterTitle: '第六章 期缴均衡保费与毛保费',
    sectionId: '6.3',
    sectionTitle: '半连续型均衡纯保费',
    title: '半连续型均衡纯保费与经典分解恒等式 (p6_39-48)',
    points: 6,
    isCore: true,
    keywords: ['半连续型', '均衡纯保费', 'UDD假设', '两全保险', '纯生存部分'],
    content: `*（一）半连续型特征与 UDD 换算公式*
  - **定义**：**半连续型**指保费按离散年金方式于每年初缴纳，保险金于死亡即刻赔付，最贴近实务寿险保单形态。
  - **UDD假设下的转换**：借助 \\(\\bar{A}_x = \\frac{i}{\\delta}A_x\\)，三大险种的**均衡纯保费**为：
$$\\begin{aligned}
P(\\bar{A}_x) &= \\frac{\\bar{A}_x}{\\ddot{a}_x} = \\frac{i}{\\delta}\\,P_x \\\\
P(\\bar{A}_{x:\\overline{n}|}^{\\;1}) &= \\frac{i}{\\delta}\\,P_{x:\\overline{n}|}^{\\;1} \\\\
P(\\bar{A}_{x:\\overline{n}|}) &= \\frac{i}{\\delta}\\,P_{x:\\overline{n}|}^{\\;1} + P_{x:\\overline{n}|}^{\\;\\;\\;1}
\\end{aligned}$$
  - **易错提醒**：**两全保险**的纯生存部分 \\(P_{x:\\overline{n}|}^{\\;\\;\\;1} = \\frac{D_{x+n}}{N_x - N_{x+n}}\\) 不乘以 \\(i/\\delta\\)。

*（二）经典证明恒等式（必考题）*
  - **关系式**：\\(P_{x:\\overline{n}|} = {}_n P_x + P_{x:\\overline{n}|}^{\\;\\;\\;1}(1 - A_{x+n})\\)。
  - **证明思路**：分别写出 \\(P_{x:\\overline{n}|}\\ddot{a}_{x:\\overline{n}|} = A_{x:\\overline{n}|}^{\\;1} + A_{x:\\overline{n}|}^{\\;\\;\\;1}\\) 与 \\({}_n P_x\\ddot{a}_{x:\\overline{n}|} = A_x = A_{x:\\overline{n}|}^{\\;1} + A_{x:\\overline{n}|}^{\\;\\;\\;1} A_{x+n}\\)，两式相减后同除以 \\(\\ddot{a}_{x:\\overline{n}|}\\) 即得证。

根据课件：第6章第3节半连续型均衡纯保费（p39–p48）。`,
  },
  {
    id: 34,
    chapterId: 6,
    chapterTitle: '第六章 期缴均衡保费与毛保费',
    sectionId: '6.4',
    sectionTitle: '年缴 m 次均衡纯保费',
    title: '年缴 m 次的均衡纯保费与课件 p73 换算函数修正 (p6_49-73)',
    points: 5,
    isCore: false,
    keywords: ['均衡纯保费', '换算函数', '限期缴费', '全期缴费', '延期'],
    content: `*（一）定义与每次缴费金额*
  - **符号含义**：每年初分 \\(m\\) 次等额缴费（死亡年末给付），记年**均衡纯保费**总额为 \\(P^{(m)}\\)，则每期（如每月）实际缴费为 \\(\\frac{1}{m}P^{(m)}\\)。

*（二）全期缴费与限期缴费公式（UDD 近似）*
  - **基本换算关系**：利用 \\(\\ddot{a}_{x:\\overline{h}|}^{(m)} \\approx \\ddot{a}_{x:\\overline{h}|} - \\frac{m-1}{2m}(1 - {}_h E_x)\\)，对 \\(h\\) 年**限期缴费**的 \\(n\\) 年期两全保险有：
$$ {}_h P^{(m)}(A_{x:\\overline{n}|}) = \\frac{A_{x:\\overline{n}|}}{\\ddot{a}_{x:\\overline{h}|}^{(m)}} \\approx \\frac{{}_h P(A_{x:\\overline{n}|})}{1 - \\frac{m-1}{2m\\,\\ddot{a}_{x:\\overline{h}|}}(1 - {}_h E_x)}$$
  - **换算函数表达式勘误（修正课件 p73）**：对**限期缴费**非延期 \\(n\\) 年两全保险 \\({}_h P^{(m)}(A_{x:\\overline{n}|})\\)，分子必须从 \\(x\\) 岁开始而非 \\(x+h\\) 岁：
$$ {}_h P^{(m)}(A_{x:\\overline{n}|}) \\approx \\frac{M_x - M_{x+n} + D_{x+n}}{N_x - N_{x+h} - \\frac{m-1}{2m}(D_x - D_{x+h})}$$
  - 原课件 p73 分子写成了 \\(M_{x+h} - M_{x+h+n} + D_{x+h+n}\\)，那实际上对应的是延期 \\(h\\) 年的 \\(P^{(m)}({}_{h|}A_{x:\\overline{n}|})\\)。

根据课件：第6章第4节每年缴纳 m 次的均衡纯保费（p49–p73，勘误修正）。`,
  },
  {
    id: 35,
    chapterId: 6,
    chapterTitle: '第六章 期缴均衡保费与毛保费',
    sectionId: '6.5',
    sectionTitle: '均衡毛保费与费用分类',
    title: '费用分类、时间分布特征与均衡毛保费一般公式 (p6_79-92)',
    points: 6,
    isCore: true,
    keywords: ['均衡毛保费', '附加费用', '新契约费', '维持费', '理赔费用'],
    content: `*（一）费用分类的三大维度*
  - **按发生环节分类**：**新契约费**（宣传、核保体检、首年销售佣金）、**维持费**与营业费用（保单管理、保全、税金）、**理赔费用**（给付费用）。
  - **按相关性分类**：与保费成比例（佣金、税金）、与保额成比例（每千元保额费）、与保单份数相关（每份固定费用）。
  - **按计算与时间分布特征**：分为固定费用与比例费用；且呈显著“前高后低”特征，第 1 年费用远高于续年。

*（二）一般均衡毛保费公式*
  - **精算现值平衡**：**均衡毛保费** \\(G\\) 需同时覆盖保额给付与全部**附加费用**：
$$G\\cdot\\ddot{a}_{x:\\overline{h}|} = b\\cdot A + E_{\\text{费用的精算现值}}$$
  - **求解技巧与勘误**：将所有含 \\(G\\) 的比例费用项移至等式左侧并注意全部变号为减号（如 \\(G(\\ddot{a}_x - c_0 - c_1 a_x - \\cdots)\\)）。原课件 p91 曾误将 \\(M_x\\) 写成 \\(v^{x+k}d_{x+k}\\)（正确为 \\(v^{x+k+1}d_{x+k}\\)），且 p92 移项符号有误，解题时务必重新逐项核验。

根据课件：第6章第5节均衡毛保费（p79–p92，勘误修正）。`,
  },
  {
    id: 36,
    chapterId: 6,
    chapterTitle: '第六章 期缴均衡保费与毛保费',
    sectionId: '6.5',
    sectionTitle: '费率函数与偿付能力',
    title: '保单费用、费率函数、带状费率与总亏损正态近似 (p6_97-105)',
    points: 6,
    isCore: true,
    keywords: ['保单费用', '费率函数', '带状费率', '中心极限定理', '正态近似'],
    content: `*（一）保单费用、费率函数与带状费率*
  - **毛保费三分解**：只与保单份数有关、与保额无关的费用称为**保单费用** \\(f\\)。保额为 \\(b\\) 时的总毛保费为 \\(G(b) = b\\cdot R + f\\)（或含保额比例费用后写为 \\(G(b) = b\\cdot R_0 + f\\)）。
  - **费率函数**：单位保额的毛保费称为**费率函数** \\(R(b) = \\frac{G(b)}{b} = R_0 + \\frac{f}{b}\\)，随保额 \\(b\\) 增大而递减（大额保单享有费率折扣）。
  - **近似与带状费率**：若采用单一近似费率 \\(R(b_0)\\)，当 \\(b > b_0\\) 时近似总保费高于真实总保费；实务中常按保额划分若干区间带制定阶梯式的**带状费率**（Bands）。

*（二）多保单总亏损与偿付能力正态近似*
  - **中心极限定理应用**：设 \\(n\\) 份独立保单的总亏损 \\(S = \\sum_{j=1}^n b_j L_j\\)，则 \\(E[S] = \\sum b_j E[L_j]\\)，\\(\\mathrm{Var}(S) = \\sum b_j^2 \\mathrm{Var}(L_j)\\)。
  - **概率与最少份数**：由**中心极限定理**作**正态近似**：
$$\\Pr(S \\le c) \\approx \\Phi\\!\\left(\\frac{c - E[S]}{\\sqrt{\\mathrm{Var}(S)}}\\right)$$
  - 求“总亏损为正的概率不超过 5%”即令 \\(\\frac{0 - E[S]}{\\sqrt{\\mathrm{Var}(S)}} \\ge z_{0.95} = 1.645\\)，用于确定最低承保份数或安全附加水平。

根据课件：第6章保单费用、费率函数与带状费率（p97–p105）及题库第6章第7、11题。`,
  },
];

export const TOTAL_RECITATION_QUESTIONS = recitationQuestions.length;
export const TOTAL_RECITATION_POINTS = recitationQuestions.reduce(
  (sum, q) => sum + (q.points || 0),
  0
);
export default recitationQuestions;
