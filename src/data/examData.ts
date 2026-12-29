// 《保险精算学》（第1–6章）专项题库与 100 分期末模考组卷引擎
import {
  SingleChoiceQuestion,
  MultiChoiceQuestion,
  CalculationQuestion,
  FillInQuestion,
  ShortAnswerQuestion,
  EssayQuestion,
  ExamPaper,
  TrueFalseQuestion,
} from './types';
import { terminologyQuestions } from './terminology';

export { terminologyQuestions };
export const trueFalseQuestions: TrueFalseQuestion[] = [];
// 老师第1–6章题库与课件练习中无多选题型，按真实考卷结构留空（UI 自动隐藏多选标签）
export const multiChoiceQuestions: MultiChoiceQuestion[] = [];

// ==================== 1. 填空题（24题，每章4题，核心公式与恒等式） ====================
export const fillInQuestions: FillInQuestion[] = [
  // Ch1
  { id: 1, stem: '设年实际利率为 \\(i\\)、年实际贴现率为 \\(d\\)、贴现因子为 \\(v\\)，则三者满足 \\(d = i \\cdot v =\\)_____。', answers: ['i/(1+i)', '1-v', '\\frac{i}{1+i}'], points: 1, chapterId: 1, explanation: '基本关系：\\(v = \\frac{1}{1+i}\\)，故 \\(d = iv = \\frac{i}{1+i} = 1 - v\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第1章' },
  { id: 2, stem: '当计息频率 \\(m > 1\\) 且名义利率与实际利率相互等价时，将 \\(d, d^{(m)}, \\delta, i^{(m)}, i\\) 按从小到大排列为：_____。', answers: ['d < d^(m) < δ < i^(m) < i', 'd<d^{(m)}<\\delta<i^{(m)}<i', 'd<d^(m)<δ<i^(m)<i'], points: 1, chapterId: 1, explanation: '第1章题库第 6 题核心结论：当 \\(m>1\\) 时，实际贴现率最小，实际利率最大，利息力居正中。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章第6题' },
  { id: 3, stem: '若资本在任意时刻 \\(t\\) 的利息力函数为 \\(\\delta_t\\)，则 1 元本金从时刻 \\(0\\) 积累到时刻 \\(t\\) 的单位累积函数 \\(a(t) =\\)_____。', answers: ['exp(∫_0^t δ_s ds)', 'e^{\\int_0^t \\delta_s ds}', 'e^(∫_0^t δ_s ds)'], points: 1, chapterId: 1, explanation: '由微分方程 \\(\\delta_t = \\frac{a\'(t)}{a(t)}\\) 与初值 \\(a(0)=1\\) 积分即得。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第1章' },
  { id: 4, stem: '按年实际利率 \\(i\\) 计算，常数利息力 \\(\\delta\\) 与年实际利率 \\(i\\) 的精确换算公式为 \\(\\delta =\\)_____。', answers: ['ln(1+i)', '\\ln(1+i)', '-ln(v)'], points: 1, chapterId: 1, explanation: '\\(e^{\\delta} = 1+i \\implies \\delta = \\ln(1+i) = -\\ln(1-d)\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第1章' },

  // Ch2
  { id: 5, stem: '期限为 \\(n\\) 年、每期期末付 1 元的确定年金现值符号为 \\(a_{\\overline{n}|}\\)，其闭式公式为 _____。', answers: ['(1-v^n)/i', '\\frac{1-v^n}{i}'], points: 1, chapterId: 2, explanation: '等比数列求和：\\(v + v^2 + \\dots + v^n = \\frac{v(1-v^n)}{1-v} = \\frac{1-v^n}{i}\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第2章' },
  { id: 6, stem: '期初付确定年金与期末付确定年金的现值满足关系式 \\(\\ddot{a}_{\\overline{n}|} =\\)_____ \\(\\cdot a_{\\overline{n}|}\\)。', answers: ['1+i', '(1+i)'], points: 1, chapterId: 2, explanation: '期初付比期末付每期早 1 期给付，故现值恰好放大 \\((1+i)\\) 倍；同时 \\(\\ddot{a}_{\\overline{n}|} = 1 + a_{\\overline{n-1}|}\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第2章' },
  { id: 7, stem: '每期期末支付金额依次为 \\(1, 2, \\dots, n\\) 的递增确定年金现值 \\((Ia)_{\\overline{n}|} =\\)_____。', answers: ['(ä_n|-nv^n)/i', '\\frac{\\ddot{a}_{\\overline{n}|}-nv^n}{i}'], points: 1, chapterId: 2, explanation: '利用错位相减法：\\((1+i)(Ia)_{\\overline{n}|}-(Ia)_{\\overline{n}|} = \\ddot{a}_{\\overline{n}|}-nv^n\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第2章' },
  { id: 8, stem: '若某永久慈善基金每期期末永续支付 1 元，且利率为常数 \\(i\\)，其现值为 \\(a_{\\overline{\\infty}|} = \\frac{1}{i}\\)；若改为每期期初支付 1 元，则现值为 _____。', answers: ['1/d', '\\frac{1}{d}', '1+1/i'], points: 1, chapterId: 2, explanation: '\\(\\ddot{a}_{\\overline{\\infty}|} = (1+i)a_{\\overline{\\infty}|} = \\frac{1+i}{i} = \\frac{1}{d} = 1 + \\frac{1}{i}\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第2章' },

  // Ch3
  { id: 9, stem: '在生存分析中，个体 \\((x)\\) 在 \\(t\\) 岁内生存的概率 \\({}_t p_x\\) 可用死亡力函数表示为 \\(\\exp\\Bigl(-\\int_0^t \\mu_{x+s}\\,ds\\Bigr)\\)，而 \\(T(x)\\) 的概率密度函数 \\(f_T(t) =\\)_____。', answers: ['_t p_x · μ_{x+t}', '{}_t p_x \\mu_{x+t}', 'tp_x*μ_{x+t}'], points: 1, chapterId: 3, explanation: '因为 \\(f_T(t) = \\frac{d}{dt}(1-{}_t p_x) = -\\frac{s\'(x+t)}{s(x)} = \\frac{s(x+t)}{s(x)}\\left(-\\frac{s\'(x+t)}{s(x+t)}\\right) = {}_t p_x \\mu_{x+t}\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第3章' },
  { id: 10, stem: '在极限年龄为 \\(\\omega\\) 的连续剩余寿命模型中，完整期望剩余寿命 \\(\\mathring{e}_x = \\int_0^{\\omega-x}\\)_____ \\(\\,dt\\)。', answers: ['_t p_x', '{}_t p_x', 't p_x'], points: 1, chapterId: 3, explanation: '注意积分上限为 **\\(\\omega - x\\)**（非 \\(\\omega\\)），由分部积分 \\(\\int_0^{\\omega-x} t f_T(t)\\,dt = \\int_0^{\\omega-x} {}_t p_x\\,dt\\) 得到。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第3章' },
  { id: 11, stem: '在分数年龄死亡均匀分布假定（UDD）下，对于 \\(0 \\le t \\le 1\\)，瞬时死亡力 \\(\\mu_{x+t} =\\)_____。', answers: ['q_x/(1-tq_x)', '\\frac{q_x}{1-tq_x}'], points: 1, chapterId: 3, explanation: '在 UDD 下 \\({}_t p_x = 1 - t q_x\\)，求导得 \\(f_T(t) = q_x\\)，故 \\(\\mu_{x+t} = \\frac{f_T(t)}{{}_t p_x} = \\frac{q_x}{1-tq_x}\\)。', sourceCategory: 'past_exam', sourceLabel: '历年高频考点 · 第3章' },
  { id: 12, stem: '在 Balducci 假设（\\(0 \\le t \\le 1\\)）下，尾段死亡概率满足 \\({}_{1-t}q_{x+t} =\\)_____。', answers: ['(1-t)q_x'], points: 1, chapterId: 3, explanation: 'Balducci 假设等价于 \\(\\frac{1}{{}_{1-t}p_{x+t}}\\) 关于 \\(t\\) 线性，即 \\({}_{1-t}q_{x+t} = (1-t)q_x\\)，其死亡力随年龄 \\(x+t\\) 在区间内递减。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第3章' },

  // Ch4
  { id: 13, stem: '在 UDD 假设且利率为常数 \\(i\\)、利息力为 \\(\\delta\\) 的条件下，死亡即刻赔付终身寿险与死亡年末赔付终身寿险的趸缴纯保费关系为 \\(\\bar{A}_x =\\)_____ \\(\\cdot A_x\\)。', answers: ['i/δ', '\\frac{i}{\\delta}', 'i/\\delta'], points: 1, chapterId: 4, explanation: '由 \\(T=K+S\\) 且在 UDD 下 \\(K\\) 与 \\(S\\sim U(0,1)\\) 独立，得 \\(E(v^{S-1}) = \\int_0^1 v^{s-1}ds = \\frac{i}{\\delta}\\)。', sourceCategory: 'past_exam', sourceLabel: '历年高频考点 · 第4章' },
  { id: 14, stem: '设 \\(Z\\) 为死亡即刻赔付 1 元的终身寿险现值随机变量，\\({}^2\\bar{A}_x\\) 为利息力加倍至 \\(2\\delta\\) 时的趸缴纯保费，则 \\(\\operatorname{Var}(Z) =\\)_____。', answers: ['^2Ā_x - (Ā_x)^2', '{}^2\\bar{A}_x - (\\bar{A}_x)^2'], points: 1, chapterId: 4, explanation: '由于 \\(Z^2 = v^{2T} = e^{-2\\delta T}\\)，故 \\(E(Z^2) = {}^2\\bar{A}_x\\)，从而 \\(\\operatorname{Var}(Z) = {}^2\\bar{A}_x - (\\bar{A}_x)^2\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第4章' },
  { id: 15, stem: '用换算函数 \\(D_x, M_x\\) 表示 \\(x\\) 岁投保、延期 \\(m\\) 年的 \\(n\\) 年定期寿险趸缴纯保费为 \\({}_{m|}A_{x:\\overline{n}|}^1 =\\)_____。', answers: ['(M_{x+m}-M_{x+m+n})/D_x', '\\frac{M_{x+m}-M_{x+m+n}}{D_x}'], points: 1, chapterId: 4, explanation: '延期 \\(m\\) 年后自 \\(x+m\\) 岁保障至 \\(x+m+n\\) 岁，分子为 \\(M_{x+m}-M_{x+m+n}\\)，分母始终为投保年龄对应的 \\(D_x\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第4章' },
  { id: 16, stem: '对于保额为 1 元的 \\(n\\) 年定期两全保险，若将定期寿险记为 \\(Z_1\\)、生存保险记为 \\(Z_2\\)，因 \\(Z_1 Z_2 = 0\\)，其现值方差 \\(\\operatorname{Var}(Z_1+Z_2) = \\operatorname{Var}(Z_1) + \\operatorname{Var}(Z_2) -\\)_____。', answers: ['2 A^1_{x:n|} · nEx', '2A_{x:\\overline{n}|}^1 A_{x:\\overline{n}|}^{\\;1}', '2A^1_{x:n|} {}_n E_x'], points: 1, chapterId: 4, explanation: '\\(2\\operatorname{Cov}(Z_1,Z_2)=2[E(Z_1Z_2)-E(Z_1)E(Z_2)]=-2A_{x:\\overline{n}|}^1 \\cdot {}_n E_x\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第4章' },

  // Ch5
  { id: 17, stem: '在离散型模型中，终身寿险趸缴纯保费 \\(A_x\\) 与期初付终身生存年金 \\(\\ddot{a}_x\\) 满足核心恒等式 \\(A_x = 1 -\\)_____。', answers: ['d ä_x', 'd\\ddot{a}_x', 'd·ä_x'], points: 1, chapterId: 5, explanation: '由 \\(v^{K+1} = 1 - d\\ddot{a}_{\\overline{K+1}|}\\) 两端取期望即可得到。', sourceCategory: 'past_exam', sourceLabel: '历年高频考点 · 第5章' },
  { id: 18, stem: '连续型终身生存年金给付现值随机变量 \\(Y = \\bar{a}_{\\overline{T}|} = \\frac{1-v^T}{\\delta}\\) 的方差为 \\(\\operatorname{Var}(Y) =\\)_____。', answers: ['(^2Ā_x - (Ā_x)^2)/δ^2', '\\frac{{}^2\\bar{A}_x - (\\bar{A}_x)^2}{\\delta^2}'], points: 1, chapterId: 5, explanation: '\\(\\operatorname{Var}\\left(\\frac{1-Z}{\\delta}\\right) = \\frac{\\operatorname{Var}(Z)}{\\delta^2} = \\frac{{}^2\\bar{A}_x - (\\bar{A}_x)^2}{\\delta^2}\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第5章' },
  { id: 19, stem: '在死亡均匀分布假定（UDD）下，每年分 \\(m\\) 次给付的期初付终身生存年金精算现值公式为 \\(\\ddot{a}_x^{(m)} = \\alpha(m)\\ddot{a}_x -\\)_____。', answers: ['β(m)', '\\beta(m)'], points: 1, chapterId: 5, explanation: '其中 \\(\\alpha(m)=\\frac{id}{i^{(m)}d^{(m)}}\\)，\\(\\beta(m)=\\frac{i-i^{(m)}}{i^{(m)}d^{(m)}}\\)；常用 Woolhouse 近似为 \\(\\ddot{a}_x - \\frac{m-1}{2m}\\)。', sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章' },
  { id: 20, stem: '利用换算函数 \\(N_x, D_x\\) 表示 \\((x)\\) 购买的、延期 \\(n\\) 年后每年末给付 1 元的终身生存年金精算现值 \\({}_{n|}a_x =\\)_____。', answers: ['N_{x+n+1}/D_x', '\\frac{N_{x+n+1}}{D_x}'], points: 1, chapterId: 5, explanation: '延期 \\(n\\) 年且期末付，首次给付发生在 \\(x+n+1\\) 岁，故分子为 \\(N_{x+n+1}\\)（若是期初付则为 \\(N_{x+n}\\)）。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第5章' },

  // Ch6
  { id: 21, stem: '完全离散型终身寿险年缴均衡纯保费 \\(P_x\\) 仅用期初付生存年金与贴现率表示为 \\(P_x = \\frac{1}{\\ddot{a}_x} -\\)_____。', answers: ['d'], points: 1, chapterId: 6, explanation: '\\(P_x = \\frac{A_x}{\\ddot{a}_x} = \\frac{1 - d\\ddot{a}_x}{\\ddot{a}_x} = \\frac{1}{\\ddot{a}_x} - d\\)。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第6章' },
  { id: 22, stem: '在净均衡原则下，保额为 1 元的完全离散型终身寿险签单时未来亏损随机变量 \\(L\\) 的方差 \\(\\operatorname{Var}(L) = \\frac{{}^2 A_x - A_x^2}{(d\\ddot{a}_x)^2} = \\frac{{}^2 A_x - A_x^2}{(\\underline{\\quad})^2}\\)。', answers: ['1 - A_x', '1-A_x'], points: 1, chapterId: 6, explanation: '因为 \\(1 + \\frac{P_x}{d} = 1 + \\frac{A_x}{d\\ddot{a}_x} = \\frac{d\\ddot{a}_x + A_x}{d\\ddot{a}_x} = \\frac{1}{1-A_x}\\)，故 \\(\\operatorname{Var}(L) = \\frac{\\operatorname{Var}(Z)}{(1-A_x)^2}\\)。', sourceCategory: 'past_exam', sourceLabel: '历年高频考点 · 第6章' },
  { id: 23, stem: '\\(n\\) 年期两全险均衡纯保费 \\(P_{x:\\overline{n}|}\\) 与 \\(n\\) 年限期缴费终身寿险纯保费 \\({}_n P_x\\) 满足分解关系 \\(P_{x:\\overline{n}|} = {}_n P_x + P_{x:\\overline{n}|}^{\\;1} \\cdot (\\underline{\\quad})\\)。', answers: ['1 - A_{x+n}', '1-A_{x+n}'], points: 1, chapterId: 6, explanation: '两式同乘 \\(\\ddot{a}_{x:\\overline{n}|}\\) 相减得 \\((P_{x:\\overline{n}|}-{}_n P_x)\\ddot{a}_{x:\\overline{n}|} = {}_n E_x (1 - A_{x+n})\\)，再除以 \\(\\ddot{a}_{x:\\overline{n}|}\\) 即得。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第6章' },
  { id: 24, stem: '按费用与保单特征的相关性分类，保险费用可分为与保费相关的费用、与_____相关的费用和与保单份数相关的费用三类。', answers: ['保额', '保险金额'], points: 1, chapterId: 6, explanation: '第 6 章课件（p4-83）：佣金与税金与保费相关，理赔费常按保额比例计提，保单打印与固定维持费与保单份数相关。', sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第6章' },
];

// ==================== 2. 单项选择题（36题，全部来自题库第1–6章与课件真题/样题） ====================
export const singleChoiceQuestions: SingleChoiceQuestion[] = [
  // Ch1 (5)
  { id: 1, stem: '某人 1999 年初借款 3 万元，按每年计息 3 次的年名义利率 6% 投资，计息满 5 年时的积累值为（ ）万元。', options: { A: '7.19', B: '4.04', C: '3.31', D: '5.21' }, correctKey: 'B', rationale: '每次计息实际利率为 \\(i^{(3)}/3 = 6\\%/3 = 2\\%\\)，5 年共 \\(3\\times 5 = 15\\) 期，积累值为 \\(3\\times(1.02)^{15} \\approx 4.0376 \\approx 4.04\\) 万元。（原题库写“1999年初到2004年末”若按 6 年计为 4.28 万元，原题意图为 5 年期即选 B。）', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章第11题' },
  { id: 2, stem: '甲向银行借款 1 万元，每年计息两次的年名义利率为 6%，甲第 2 年末还款 4000 元，则此次还款后所余本金部分为（ ）元。', options: { A: '7255', B: '7213', C: '7136', D: '6987' }, correctKey: 'A', rationale: '半年实际利率为 \\(3\\%\\)，2 年共 4 期，还款前本利和为 \\(10000\\times 1.03^4 = 11255.09\\) 元，减去还款 4000 元得 **7255.09 元**（原题库选项 A 误印为 7225，已修正为 7255）。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章第12题' },
  { id: 3, stem: '设每年计息（或贴现）次数 \\(m > 1\\)，且各利率与贴现率相互等价，下列大小排列正确的是（ ）。', options: { A: '\\(d < d^{(m)} < \\delta < i^{(m)} < i\\)', B: '\\(d^{(m)} < d < \\delta < i < i^{(m)}\\)', C: '\\(i < i^{(m)} < \\delta < d^{(m)} < d\\)', D: '\\(d < \\delta < d^{(m)} < i^{(m)} < i\\)' }, correctKey: 'A', rationale: '当 \\(m>1\\) 且收益等价时，按严格单调关系有 \\(d < d^{(m)} < \\delta < i^{(m)} < i\\)；当 \\(m=1\\) 时两端分别重合。', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章第6题' },
  { id: 4, stem: '在相同单利利率与复利利率 \\(i>0\\) 下比较 1 元本金的积累值 \\(a_s(t)=1+it\\) 与 \\(a_c(t)=(1+i)^t\\)，下列说法正确的是（ ）。', options: { A: '\\(0 < t < 1\\) 时复利大于单利', B: '\\(0 < t < 1\\) 时单利大于复利，\\(t > 1\\) 时复利大于单利', C: '所有 \\(t > 0\\) 均有复利大于单利', D: '单利的每期实际利率保持恒定' }, correctKey: 'B', rationale: '由幂函数凸性，\\(0<t<1\\) 时线性弦 \\(1+it\\) 在指数曲线 \\((1+i)^t\\) 上方；\\(t>1\\) 时相反。且单利每期实际利率 \\(i_n = \\frac{i}{1+(n-1)i}\\) 逐期递减。', points: 1, chapterId: 1, sourceCategory: 'textbook_core', sourceLabel: '教材核心 · 第1章' },
  { id: 5, stem: '已知投资 500 元在 3 年后获得利息 120 元。若以相同的**单利利率**投资 800 元，5 年后的积累值为（ ）元。', options: { A: '1080.00', B: '1097.35', C: '1120.00', D: '1144.97' }, correctKey: 'C', rationale: '单利利率 \\(i_s = \\frac{120}{500\\times 3} = 8\\%\\)，则 5 年后积累值为 \\(800\\times(1 + 5\\times 0.08) = \\mathbf{1120.00}\\) 元。（原题库误答为 1097.35；1144.97 为相同复利利率的结果。）', points: 1, chapterId: 1, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第1章第3题' },

  // Ch2 (5)
  { id: 6, stem: '某人寿保险的死亡给付受益人为三个子女，给付形式为永续年金，前两个孩子第 1 到 \\(n\\) 年每年末平分所领取的年金，\\(n\\) 年后所有的年金只支付给第三个孩子。若三个孩子领取的年金现值相等，那么折现因子 \\(v =\\)（ ）。', options: { A: '\\(\\left(\\frac{1}{3}\\right)^{1/n}\\)', B: '\\(3^{1/n}\\)', C: '\\(\\left(\\frac{1}{3}\\right)^n\\)', D: '\\(3^n\\)' }, correctKey: 'A', rationale: '总永续年金现值为 \\(\\frac{1}{i}\\)，第三子现值为 \\(v^n a_{\\overline{\\infty}|} = \\frac{v^n}{i}\\)。三者相等意味着 \\(v^n = \\frac{1}{3}\\implies v = \\left(\\frac{1}{3}\\right)^{1/n}\\)。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章第9题' },
  { id: 7, stem: '延期 5 年的连续变化年金共付款 6 年，在时刻 \\(t\\) 的年付款率为 \\((t+1)^2\\)，\\(t\\) 时刻的利息强度为 \\(\\delta_t = \\frac{1}{1+t}\\)，则该年金在 \\(t=0\\) 时刻的现值为（ ）。', options: { A: '52', B: '54', C: '56', D: '58' }, correctKey: 'B', rationale: '贴现因子 \\(v(t)=\\exp\\left(-\\int_0^t \\frac{1}{1+s}ds\\right)=\\frac{1}{1+t}\\)，故现值为 \\(\\int_5^{11} \\frac{1}{t+1}(t+1)^2\\,dt = \\int_5^{11}(t+1)\\,dt = \\left.\\frac{(t+1)^2}{2}\\right|_5^{11} = \\frac{144-36}{2} = \\mathbf{54}\\)。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章第11题' },
  { id: 8, stem: '某人将一笔每年末领取的永续年金遗产捐赠给 A、B、C、D 四家慈善机构：前 \\(n\\) 年由 A、B、C 三家平分，\\(n\\) 年后全部归 D 领取。当 \\((1+i)^n =\\)（ ）时，四家享有的现值相等。', options: { A: '2', B: '3', C: '4', D: '6' }, correctKey: 'C', rationale: 'D 机构现值占总永续年金现值的 \\(1/4\\)，故 \\(v^n = \\frac{1}{4} \\implies (1+i)^n = \\mathbf{4}\\)。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第2章习题6' },
  { id: 9, stem: '已知年金 A 在 1–10 年每年末付 1000 元，11–20 年每年末付 2000 元，21–30 年每年末付 1000 元；年金 B 在 1–10 年和 21–30 年每年末付 \\(K\\) 元，11–20 年付 0 元。若两者现值相等且 \\(v^{10}=1/2\\)，则 \\(K =\\)（ ）元。', options: { A: '1500', B: '1600', C: '1800', D: '2000' }, correctKey: 'C', rationale: '提出公共因子 \\(a_{\\overline{10}|}\\) 后得 \\(1000(1+2v^{10}+v^{20}) = K(1+v^{20})\\)。代入 \\(v^{10}=0.5, v^{20}=0.25\\)：\\(K = 1000\\times\\frac{2.25}{1.25} = \\mathbf{1800}\\) 元。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章第5题' },
  { id: 10, stem: '如果 \\(v = \\frac{1}{1+i}\\) 为常数折现因子，则式子 \\(i\\bigl(a_{\\overline{m}|} - a_{\\overline{n}|}\\bigr)\\) 恒等于（ ）。', options: { A: '\\(v^m - v^n\\)', B: '\\(v^n - v^m\\)', C: '\\((1+i)^n - (1+i)^m\\)', D: '\\(a_{\\overline{m-n}|}\\)' }, correctKey: 'B', rationale: '直接展开：\\(i\\left(\\frac{1-v^m}{i} - \\frac{1-v^n}{i}\\right) = v^n - v^m\\)。', points: 1, chapterId: 2, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第2章第1题' },

  // Ch3 (7)
  { id: 11, stem: '若死亡力函数为 \\(\\mu_x = \\frac{2}{x+1} + \\frac{2}{100-x}\\)（\\(0\\le x < 100\\)），且生命表基数 \\(l_0 = 10000\\)，则 1 岁到 4 岁之间的死亡人数 \\(l_1 - l_4\\) 为（ ）。', options: { A: '2073.92', B: '2081.61', C: '2356.74', D: '2107.56' }, correctKey: 'B', rationale: '积分得 \\(s(x)=\\exp\\left(-\\int_0^x \\mu_u\\,du\\right)=\\left(\\frac{100-x}{100(x+1)}\\right)^2\\)。计算 \\(s(1)=\\left(\\frac{99}{200}\\right)^2=0.245025\\)，\\(s(4)=\\left(\\frac{96}{500}\\right)^2=0.036864\\)，故 \\(l_1-l_4 = 10000(0.245025-0.036864)=\\mathbf{2081.61}\\)。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章第5题' },
  { id: 12, stem: '已知 20 岁的生存人数 \\(l_{20}=1000\\)，21 岁 \\(l_{21}=998\\)，22 岁 \\(l_{22}=992\\)，则延期死亡概率 \\({}_{1|}q_{20} =\\)（ ）。', options: { A: '0.008', B: '0.007', C: '0.006', D: '0.005' }, correctKey: 'C', rationale: '\\({}_{1|}q_{20} = \\frac{d_{21}}{l_{20}} = \\frac{l_{21}-l_{22}}{l_{20}} = \\frac{998-992}{1000} = \\mathbf{0.006}\\)。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第3章第6题' },
  { id: 13, stem: '已知某生命表部分生存人数为 \\(l_{61}=990, l_{62}=970, l_{63}=940\\)，在分数年龄死亡均匀分布（UDD）假设下，\\(\\mu_{62.3} =\\)（ ）。', options: { A: '0.03122', B: '0.03129', C: '0.03155', D: '0.03158' }, correctKey: 'A', rationale: '\\(q_{62}=\\frac{970-940}{970}=\\frac{3}{97}\\)，在 UDD 下 \\(\\mu_{62.3}=\\frac{q_{62}}{1-0.3q_{62}}=\\frac{3/97}{1-0.9/97}=\\frac{3}{96.1}\\approx \\mathbf{0.03122}\\)。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第3章例题（p1-55）' },
  { id: 14, stem: '设 \\(q_{70}=0.04, q_{71}=0.05\\)，假定每一年龄内死亡均匀分布（UDD），则 \\((70)\\) 在年龄 \\(70.5\\) 与 \\(71.5\\) 之间死亡的概率为（ ）。', options: { A: '0.041', B: '0.042', C: '0.043', D: '0.044' }, correctKey: 'D', rationale: '所求概率为 \\({}_{0.5|}q_{70} = {}_{0.5}q_{70.5}\\cdot{}_{0.5}p_{70} + p_{70}\\cdot{}_{0.5}q_{71} = 0.5q_{70} + p_{70}\\cdot 0.5q_{71} = 0.02 + 0.96\\times 0.025 = \\mathbf{0.044}\\)。', points: 1, chapterId: 3, sourceCategory: 'past_exam', sourceLabel: '精算样题 · 第3章课件（p1-58）' },
  { id: 15, stem: '已知 \\(q_{20}=0.03\\)，记 \\(\\mu^{\\mathrm{I}}\\) 为 UDD 假设下的死亡力，\\(\\mu^{\\mathrm{II}}\\) 为 Balducci 假设下的死亡力，则 \\(\\mu_{20.2}^{\\mathrm{I}} - \\mu_{20.2}^{\\mathrm{II}} \\approx\\)（ ）。', options: { A: '-0.0005', B: '0.0005', C: '-0.005', D: '0.005' }, correctKey: 'A', rationale: '在 UDD 下 \\(\\mu_{20.2}^{\\mathrm{I}}=\\frac{0.03}{1-0.2\\times 0.03}\\approx 0.03018\\)；在 Balducci 下 \\(\\mu_{20.2}^{\\mathrm{II}}=\\frac{0.03}{1-0.8\\times 0.03}\\approx 0.03074\\)，二者之差约为 **-0.00056 ≈ -0.0005**。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第3章例题2（p1-77）' },
  { id: 16, stem: '给定生存人数满足 \\(l_{96}=180, l_{97}=130, l_{98}=73, l_{99}=31, l_{100}=0\\)，则整值剩余寿命 \\(K(96)\\) 的方差 \\(\\operatorname{Var}(K(96)) =\\)（ ）。', options: { A: '0.39', B: '0.53', C: '0.91', D: '1.11' }, correctKey: 'D', rationale: '\\(E(K)=\\frac{l_{97}+l_{98}+l_{99}}{l_{96}}=\\frac{234}{180}=1.3\\)；\\(E(K^2)=\\frac{1\\cdot 130+3\\cdot 73+5\\cdot 31}{180}=\\frac{504}{180}=2.8\\)；故 \\(\\operatorname{Var}(K)=2.8-1.3^2=\\mathbf{1.11}\\)。', points: 1, chapterId: 3, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第3章课堂练习（p1-78）' },
  { id: 17, stem: '设生存人数函数为 \\(l_x = 10(100-x)^2\\)（\\(0\\le x\\le 100\\)），则剩余寿命 \\(T(x)\\) 的方差 \\(\\operatorname{Var}(T(x)) =\\)（ ）。', options: { A: '\\(\\frac{(100-x)^2}{18}\\)', B: '\\(\\frac{100-x}{3}\\)', C: '\\(\\frac{(100-x)^3}{6}\\)', D: '\\(\\frac{(100-x)^2}{6}\\)' }, correctKey: 'A', rationale: '\\({}_t p_x = \\left(\\frac{100-x-t}{100-x}\\right)^2\\)，积分得 \\(E(T)=\\frac{100-x}{3}\\)，\\(E(T^2)=\\int_0^{100-x} 2t\\,{}_t p_x\\,dt = \\frac{(100-x)^2}{6}\\)，故 \\(\\operatorname{Var}(T)=\\left(\\frac{1}{6}-\\frac{1}{9}\\right)(100-x)^2=\\frac{(100-x)^2}{18}\\)。', points: 1, chapterId: 3, sourceCategory: 'past_exam', sourceLabel: '精算样题 · 第3章课件（p1-79）' },

  // Ch4 (6)
  { id: 18, stem: '某人在 40 岁投保死亡即刻赔付 1 元的终身寿险，给定 \\(l_x = 110-x\\)（\\(0\\le x\\le 110\\)），常数利息力 \\(\\delta=0.05\\)。记 \\(Z\\) 为给付现值随机变量，则其在 \\(z=0.8\\) 处的概率密度 \\(f_Z(0.8) =\\)（ ）。', options: { A: '0.24', B: '0.27', C: '0.33', D: '0.36' }, correctKey: 'D', rationale: '因为 \\(Z=e^{-0.05T}\\implies t=-\\frac{\\ln z}{\\delta}\\)，而 \\(f_T(t)=\\frac{1}{70}\\)，变量替换得 \\(f_Z(z)=f_T(t)\\left|\\frac{dt}{dz}\\right|=\\frac{1}{70\\delta z}=\\frac{1}{3.5z}\\)。代入 \\(z=0.8\\) 得 \\(f_Z(0.8)=\\frac{1}{2.8}\\approx \\mathbf{0.3571 \\approx 0.36}\\)。', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第4章第15题' },
  { id: 19, stem: '在每一年龄内死亡均匀分布（UDD）假设成立的条件下，表达式 \\(\\frac{(I\\bar{A})_x - (\\bar{I}\\bar{A})_x}{\\bar{A}_x}\\) 恒等于（ ）。', options: { A: '\\(\\frac{i-\\delta}{\\delta^2}\\)', B: '\\(\\frac{(1+i)^2}{\\delta}\\)', C: '\\(\\frac{1}{d} - \\frac{1}{\\delta}\\)', D: '\\(\\frac{i}{\\delta}\\left(\\frac{i}{\\delta}-1\\right)\\)' }, correctKey: 'C', rationale: '利用 \\(T=K+S\\) 且在 UDD 下 \\(K,S\\) 独立：分子 \\(= E[(K+1-T)v^T] = E[(1-S)v^{K+S}] = E(v^{K+1})\\cdot E[(1-S)v^{S-1}]\\)，而 \\(\\bar{A}_x = E(v^{K+1})E(v^{S-1})\\)。约去 \\(E(v^{K+1})\\) 并积分得 \\(\\frac{\\int_0^1 (1-s)v^s\\,ds}{\\int_0^1 v^s\\,ds} = \\frac{1}{d} - \\frac{1}{\\delta}\\)。', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第4章第16题' },
  { id: 20, stem: '\\((x)\\) 投保一年期两全保险，若在年度内死亡则于年末给付 \\(b\\) 元，若生存至年末则给付 \\(e\\) 元。给付现值随机变量记为 \\(Z\\)，则 \\(\\operatorname{Var}(Z) =\\)（ ）。', options: { A: '\\(p_x q_x v^2 (b+e)^2\\)', B: '\\(p_x q_x v^2 (b-e)^2\\)', C: '\\(p_x q_x v^2 (b^2-e^2)\\)', D: '\\(v^2 (b^2 q_x + e^2 p_x)\\)' }, correctKey: 'B', rationale: '\\(Z\\) 为两点分布：以概率 \\(q_x\\) 取 \\(bv\\)，以概率 \\(p_x\\) 取 \\(ev\\)。由两点分布方差公式立即得到 \\(\\operatorname{Var}(Z) = (bv - ev)^2 p_x q_x = \\mathbf{p_x q_x v^2 (b-e)^2}\\)。', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第4章第17题' },
  { id: 21, stem: '设剩余寿命 \\(T(x)\\) 在 \\((0, 100)\\) 上服从均匀分布，常数利息力 \\(\\delta = 0.06\\)，则给付现值 \\(v^T\\) 超过其期望 \\(\\bar{A}_x\\) 的概率为（ ）。', options: { A: '0.166', B: '0.285', C: '0.299', D: '0.322' }, correctKey: 'C', rationale: '\\(\\bar{A}_x = \\int_0^{100} \\frac{e^{-0.06t}}{100}\\,dt = \\frac{1-e^{-6}}{6} \\approx 0.166254\\)。因 \\(v^T > \\bar{A}_x \\iff T < -\\frac{\\ln \\bar{A}_x}{0.06} \\approx 29.904\\)，故所求概率为 \\(\\frac{29.904}{100} \\approx \\mathbf{0.299}\\)。', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第4章课堂练习（p2-28）' },
  { id: 22, stem: '\\((x)\\) 投保 15 年期保额为 1 的生存保险，在这 15 年内死亡力 \\(\\mu\\) 恒定，折现因子 \\(v=0.95\\)，且给付现值方差满足 \\(\\operatorname{Var}(Z) = 0.05 E(Z)\\)，则 \\(q_x =\\)（ ）。', options: { A: '0.0052', B: '0.0068', C: '0.0075', D: '0.0082' }, correctKey: 'C', rationale: '\\(E(Z)=v^{15}{}_{15}p_x\\)，\\(\\operatorname{Var}(Z)=v^{30}{}_{15}p_x(1-{}_{15}p_x)=0.05 v^{15}{}_{15}p_x\\)，故 \\(1-{}_{15}p_x = \\frac{0.05}{0.95^{15}} = 0.10792\\implies p_x^{15}=0.89208\\implies p_x=0.99242\\)，从而 \\(q_x = \\mathbf{0.00758 \\approx 0.0075}\\)。（原课件算术误将 \\(0.05/0.95^{15}\\) 记为 0.0974，已勘误为 0.0075。）', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第4章习题（p2-40，已勘误）' },
  { id: 23, stem: '50 岁的人投保保额为 1、死亡年末赔付的终身寿险，常数利息力 \\(\\delta=0.06\\)，死亡服从极限年龄 \\(\\omega=100\\) 的 De Moivre 假设，则其趸缴纯保费 \\(A_{50} =\\)（ ）。', options: { A: '0.1072', B: '0.3073', C: '0.5074', D: '0.6076' }, correctKey: 'B', rationale: '在 De Moivre 假设下 \\({}_{k|}q_{50}=\\frac{1}{50}\\)（\\(k=0,1,\\dots,49\\)），因此 \\(A_{50} = \\frac{1}{50}\\sum_{k=0}^{49} e^{-0.06(k+1)} = \\frac{1}{50} \\cdot \\frac{e^{-0.06}(1-e^{-3})}{1-e^{-0.06}} \\approx \\mathbf{0.3073}\\)。', points: 1, chapterId: 4, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第4章课堂练习（p2-74）' },

  // Ch5 (6)
  { id: 24, stem: '已知 \\(\\ddot{a}_{\\overline{\\infty}|}^{(4)} = 17.287\\)，\\(A_x = 0.1025\\)，且每一年龄内 UDD 假设成立，则 \\(\\ddot{a}_x^{(4)} =\\)（ ）。', options: { A: '15.48', B: '15.51', C: '15.75', D: '15.82' }, correctKey: 'A', rationale: '由 \\(\\ddot{a}_{\\overline{\\infty}|}^{(4)} = \\frac{1}{d^{(4)}} = 17.287\\) 得 \\(d^{(4)} = 0.057847\\)，反推出 \\(v=(1-d^{(4)}/4)^4=0.94340\\)，\\(i=0.06, d=0.056604, i^{(4)}=0.058695\\)。从而 \\(\\alpha(4)=1.00025, \\beta(4)=0.38424\\)，\\(\\ddot{a}_x=\\frac{1-0.1025}{d}=15.8558\\)，故 \\(\\ddot{a}_x^{(4)}=\\alpha(4)\\ddot{a}_x-\\beta(4)\\approx \\mathbf{15.48}\\)。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章第13题' },
  { id: 25, stem: '给定连续生存年金方差 \\(\\operatorname{Var}(\\bar{a}_{\\overline{T}|}) = \\frac{100}{9}\\)，且常数死亡力 \\(\\mu(x+t)=k\\)（\\(t>0\\)）、常数利息力 \\(\\delta=4k\\)，则 \\(k =\\)（ ）。', options: { A: '0.005', B: '0.010', C: '0.015', D: '0.020' }, correctKey: 'D', rationale: '在常死力与常利息力下，\\(\\bar{A}_x = \\frac{k}{k+4k}=\\frac{1}{5}\\)，\\({}^2\\bar{A}_x = \\frac{k}{k+8k}=\\frac{1}{9}\\)。代入方差公式 \\(\\frac{{}^2\\bar{A}_x - \\bar{A}_x^2}{\\delta^2} = \\frac{1/9-1/25}{16k^2} = \\frac{1}{225k^2} = \\frac{100}{9}\\)，解得 \\(k = \\mathbf{0.020}\\)。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第5章第14题' },
  { id: 26, stem: '设剩余寿命 \\(T(x)\\) 在 \\((0, 100)\\) 上服从均匀分布，常数利息力 \\(\\delta=0.06\\)，则连续终身生存年金精算现值 \\(\\bar{a}_x =\\)（ ）。', options: { A: '13.481', B: '13.586', C: '13.690', D: '13.896' }, correctKey: 'D', rationale: '先求 \\(\\bar{A}_x = \\frac{1-e^{-6}}{100\\times 0.06} = 0.166254\\)，再由桥接公式 \\(\\bar{a}_x = \\frac{1-\\bar{A}_x}{\\delta} = \\frac{1-0.166254}{0.06} = \\mathbf{13.896}\\)。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第5章课堂练习（p3-16）' },
  { id: 27, stem: '已知 \\(\\bar{a}_x = 10\\)，\\({}^2\\bar{a}_x = 7.375\\)，且 \\(\\operatorname{Var}(\\bar{a}_{\\overline{T}|}) = 50\\)，则 \\(\\bar{A}_x =\\)（ ）。', options: { A: '0.085', B: '0.125', C: '0.600', D: '0.650' }, correctKey: 'D', rationale: '利用 \\(\\bar{A}_x = 1-\\delta\\bar{a}_x\\) 和 \\({}^2\\bar{A}_x = 1-2\\delta\\,{}^2\\bar{a}_x\\)，代入方差式 \\(\\operatorname{Var}(\\bar{a}_{\\overline{T}|}) = \\frac{2}{\\delta}(\\bar{a}_x - {}^2\\bar{a}_x) - (\\bar{a}_x)^2 = 50\\)，解得 \\(\\delta = \\frac{2\\times 2.625}{150}=0.035\\)，故 \\(\\bar{A}_x = 1 - 0.035\\times 10 = \\mathbf{0.650}\\)。', points: 1, chapterId: 5, sourceCategory: 'past_exam', sourceLabel: '精算样题 · 第5章课件（p3-24）' },
  { id: 28, stem: '根据下表给出的 \\(\\ddot{a}_{\\overline{k}|}\\) 与延期死亡概率 \\({}_{k-1|}q_x\\)，计算 4 年定期期初付生存年金 \\(\\ddot{a}_{x:\\overline{4}|} =\\)（ ）。\n\n| \\(k\\) | 1 | 2 | 3 | 4 |\n|:---:|:---:|:---:|:---:|:---:|\n| \\(\\ddot{a}_{\\overline{k}|}\\) | 1.00 | 1.93 | 2.80 | 3.62 |\n| \\({}_{k-1\\|}q_x\\) | 0.33 | 0.24 | 0.16 | 0.11 |', options: { A: '1.6', B: '1.8', C: '2.0', D: '2.2' }, correctKey: 'D', rationale: '先求生存 4 年的概率 \\({}_4 p_x = 1 - (0.33+0.24+0.16+0.11) = 0.16\\)。按综合支付技巧：\\(\\ddot{a}_{x:\\overline{4}|} = \\sum_{k=1}^4 \\ddot{a}_{\\overline{k}|}\\,{}_{k-1|}q_x + {}_4 p_x\\ddot{a}_{\\overline{4}|} = 0.33 + 0.4632 + 0.448 + 0.3982 + 0.5792 = \\mathbf{2.2186 \\approx 2.2}\\)。', points: 1, chapterId: 5, sourceCategory: 'past_exam', sourceLabel: '2008 年精算真题 · 第5章课件（p3-67）' },
  { id: 29, stem: '已知 \\(1000 A_{x:\\overline{n}|}=563\\)，\\(1000 A_x=129\\)，\\(d=0.057\\)，\\(1000{}_n E_x=543\\)，则延期期末付生存年金 \\({}_{n|}a_x =\\)（ ）。', options: { A: '3.01', B: '4.05', C: '5.08', D: '7.07' }, correctKey: 'D', rationale: '由 \\(i = \\frac{d}{1-d} = \\frac{0.057}{0.943} = 0.060445\\)，且 \\({}_{n|}A_x = A_x - (A_{x:\\overline{n}|}-{}_n E_x) = 0.129 - 0.020 = 0.109\\)。利用公式 \\({}_{n|}a_x = \\frac{{}_n E_x}{i} - \\frac{{}_{n|}A_x}{d} = \\frac{0.543}{0.060445} - \\frac{0.109}{0.057} = 8.983 - 1.912 = \\mathbf{7.071 \\approx 7.07}\\)。', points: 1, chapterId: 5, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第5章习题（p3-67）' },

  // Ch6 (7)
  { id: 30, stem: '设完全连续型终身寿险的年缴纯保费 \\(\\bar{P}(\\bar{A}_{50}) = 0.014\\)，趸缴纯保费 \\(\\bar{A}_{50} = 0.17\\)，则与该利息力 \\(\\delta\\) 等价的年实际利率 \\(i = e^\\delta - 1\\) 约为（ ）。', options: { A: '0.068', B: '0.071', C: '0.073', D: '0.076' }, correctKey: 'B', rationale: '由 \\(\\bar{P}(\\bar{A}_{50}) = \\frac{\\delta\\bar{A}_{50}}{1-\\bar{A}_{50}}\\) 解得利息力 \\(\\delta = \\frac{0.014\\times(1-0.17)}{0.17} = 0.06835\\)；进一步换算为年实际利率 \\(i = e^{0.06835}-1 \\approx \\mathbf{0.07074 \\approx 0.071}\\)。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章第13题' },
  { id: 31, stem: '已知年实际利率 \\(i = 0.05\\)，\\(P_{x+1} = 0.022\\)，\\(p_x = 0.99\\)，则完全离散型终身寿险年缴纯保费 \\(P_x =\\)（ ）。', options: { A: '0.0189', B: '0.0203', C: '0.0211', D: '0.0245' }, correctKey: 'C', rationale: '\\(d=\\frac{0.05}{1.05}=0.047619\\)，由 \\(P_{x+1}=\\frac{d A_{x+1}}{1-A_{x+1}}\\) 反解得 \\(A_{x+1}=\\frac{0.022}{0.022+d}=0.31601\\)。再用递推式 \\(A_x = v(q_x + p_x A_{x+1}) = \\frac{0.01+0.99\\times 0.31601}{1.05}=0.30747\\)，最后 \\(P_x = \\frac{d A_x}{1-A_x} = \\mathbf{0.02114 \\approx 0.0211}\\)。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章第14题' },
  { id: 32, stem: '设 \\({}_{15}P_{45}=0.038\\)，\\(P_{45:\\overline{15}|}=0.056\\)，\\(A_{60}=0.625\\)，则 15 年期定期寿险的年缴纯保费 \\(P_{45:\\overline{15}|}^1 =\\)（ ）。', options: { A: '0.005', B: '0.006', C: '0.007', D: '0.008' }, correctKey: 'D', rationale: '由分解式 \\(P_{45:\\overline{15}|} = {}_{15}P_{45} + P_{45:\\overline{15}|}^{\\;1}(1-A_{60})\\)（其中 \\(P_{45:\\overline{15}|}^{\\;1}\\) 为纯生存险年缴纯保费），解得 \\(P_{45:\\overline{15}|}^{\\;1} = \\frac{0.056-0.038}{1-0.625} = \\frac{0.018}{0.375} = 0.048\\)。再由 \\(P_{45:\\overline{15}|} = P_{45:\\overline{15}|}^1 + P_{45:\\overline{15}|}^{\\;1}\\) 得 15 年期定期寿险年缴纯保费 \\(P_{45:\\overline{15}|}^1 = 0.056 - 0.048 = \\mathbf{0.008}\\)（原题库印制上标位置易混淆，已规范区分）。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师题库 · 第6章第15题（符号已规范）' },
  { id: 33, stem: '假设死亡力 \\(\\mu=0.04\\) 与利息力 \\(\\delta=0.06\\) 均为常数，考察完全离散型终身寿险的三个结论：（1）\\(P_x = 0.33\\)；（2）\\({}^2 A_x = 0.30\\)；（3）\\(\\operatorname{Var}(L) = 0.23\\)。其中正确的是（ ）。', options: { A: '仅（1）', B: '仅（3）', C: '（2）和（3）', D: '（1）和（3）' }, correctKey: 'B', rationale: '离散等比求和得 \\(A_x = \\frac{(1-e^{-0.04})e^{-0.06}}{1-e^{-0.10}} = 0.3880\\)，\\({}^2 A_x = \\frac{(1-e^{-0.04})e^{-0.12}}{1-e^{-0.16}} = 0.2352\\)（故（2）错）。\\(d = 1-e^{-0.06}=0.058235\\)，\\(P_x = \\frac{d A_x}{1-A_x}=0.03693\\)（故（1）错）。\\(\\operatorname{Var}(L) = \\frac{0.2352 - 0.3880^2}{(1-0.3880)^2} = \\mathbf{0.226 \\approx 0.23}\\)（（3）正确）。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第6章练习题（p4-108）' },
  { id: 34, stem: '由某寿险公司经验生命表可得 \\(A_{60}=0.4097, {}^2 A_{60}=0.2153, \\ddot{a}_{60}=10, i=0.025\\)。设完全离散型终身寿险年缴纯保费为 \\(P_{60}\\)，未来亏损为 \\(L\\)，则 \\(\\frac{P_{60}}{\\sqrt{\\operatorname{Var}(L)}} =\\)（ ）。', options: { A: '0.03295', B: '0.04587', C: '0.05137', D: '0.05335' }, correctKey: 'B', rationale: '\\(P_{60} = \\frac{0.4097}{10}=0.04097\\)；\\(d=\\frac{0.025}{1.025}=0.02439\\)；\\(\\operatorname{Var}(L)=\\frac{0.2153-0.4097^2}{(d\\cdot 10)^2}=0.7976\\)；故 \\(\\frac{0.04097}{\\sqrt{0.7976}} \\approx \\mathbf{0.04587}\\)。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第6章练习题（p4-109）' },
  { id: 35, stem: '\\((60)\\) 投保一个两次缴清的终身寿险，分别在第 1 年与第 3 年年初缴纳纯保费 \\(G\\)；若在第 1 年或第 3 年死亡，年末赔付 \\(1000+\\frac{G}{2}\\)，否则死亡年末赔付 1000 元。已知 \\(q_{60}=0.027, q_{61}=0.031, q_{62}=0.033, A_{60}=0.35, i=0.025\\)，则 \\(G =\\)（ ）元。', options: { A: '177.95', B: '187.19', C: '192.64', D: '202.13' }, correctKey: 'B', rationale: '精算等价方程为 \\(G(1+v^2 p_{60} p_{61}) = 1000 A_{60} + \\frac{G}{2}(vq_{60} + v^3 p_{60}p_{61}q_{62})\\)。代入得 \\(G(1.89742 - 0.02762) = 350\\)，解得 \\(G = \\mathbf{187.19}\\) 元。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第6章练习题（p4-109）' },
  { id: 36, stem: '对 \\((x)\\) 发行保额 1 元的完全离散型终身寿险，已知 \\(\\Pr\\{K(x)=k\\}=0.1\\)（\\(k=0,1,\\dots,9\\)），年利率 \\(i=0.06\\)。若 \\(P_1\\) 为使保险公司亏损概率不超过 20% 的最低年缴保费，\\(P_2\\) 为按净均衡原则确定的年缴均衡纯保费，则 \\(P_1 - P_2 =\\)（ ）。', options: { A: '-0.05', B: '0.10', C: '0.14', D: '0.21' }, correctKey: 'C', rationale: '\\(L(k)=v^{k+1}-P\\ddot{a}_{\\overline{k+1}|}\\) 关于 \\(k\\) 严格递减。要使 \\(\\Pr(L>0)\\le 0.2\\)，即最多 \\(k=0,1\\) 亏损（\\(k\\ge 2\\) 均不亏），临界值为 \\(P_1 = \\frac{v^3}{\\ddot{a}_{\\overline{3}|}} = 0.29633\\)。净均衡保费 \\(P_2 = \\frac{\\sum_{k=0}^9 v^{k+1}}{\\sum_{k=0}^9 \\ddot{a}_{\\overline{k+1}|}} = \\frac{d a_{\\overline{10}|}}{10-a_{\\overline{10}|}} = 0.15781\\)。故 \\(P_1 - P_2 = 0.29633 - 0.15781 \\approx \\mathbf{0.1385 \\approx 0.14}\\)。', points: 1, chapterId: 6, sourceCategory: 'prof_bank', sourceLabel: '老师课件 · 第6章练习题（p4-109）' },
];

// ==================== 3. 计算题（20题，覆盖第1–6章真实题库与课件例题） ====================
export const calculationQuestions: CalculationQuestion[] = [
  // Ch1 (3)
  {
    id: 1,
    title: '变利息力下基金积累等价与未知时点求解',
    question: '基金 A 以每月计息一次的年名义利率 \\(12\\%\\) 积累，基金 B 以利息力 \\(\\delta_t = \\frac{t}{6}\\) 积累。在时刻 \\(t=0\\) 两笔基金存入相同款项，求两基金金额再次相等的时刻 \\(t > 0\\)。',
    sampleAnswer: '1. **基金 A 的单位累积函数**（月实际利率 \\(1\\%\\)）：\n$$a_A(t) = (1.01)^{12t}$$\n2. **基金 B 的单位累积函数**：\n$$a_B(t) = \\exp\\left(\\int_0^t \\frac{s}{6}\\,ds\\right) = e^{t^2/12}$$\n3. **令两基金金额相等**（\\(t>0\\)）：\n$$\\begin{aligned}\n(1.01)^{12t} &= e^{t^2/12} \\\\\n12t\\ln(1.01) &= \\frac{t^2}{12} \\\\\nt &= 144\\ln(1.01) \\approx \\mathbf{1.4328}\n\\end{aligned}$$',
    rubricPoints: [
      { point: '正确写出基金 A 的累积函数 (1.01)^(12t)', score: 3 },
      { point: '正确积分得出基金 B 的累积函数 exp(t^2/12)', score: 4 },
      { point: '解方程得到 t = 144 ln(1.01) ≈ 1.4328', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 1,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第1章第9题',
  },
  {
    id: 2,
    title: '多阶段混合利率的等价年实际利率',
    question: '已知某投资第 1 年实际利率为 \\(10\\%\\)，第 2 年实际贴现率为 \\(8\\%\\)，第 3 年每季度计息一次的年名义利率为 \\(6\\%\\)，第 4 年每半年计息一次的年名义贴现率为 \\(5\\%\\)。求与这 4 年投资等价的常数实际利率 \\(i\\)。',
    sampleAnswer: '将 4 年内各年度的累积因子连乘：\n$$\\begin{aligned}\n(1+i)^4 &= (1+0.10)(1-0.08)^{-1}\\left(1+\\frac{0.06}{4}\\right)^4\\left(1-\\frac{0.05}{2}\\right)^{-2} \\\\\n&= 1.10 \\times 1.086957 \\times 1.061364 \\times 1.051948 \\\\\n&= 1.335012\n\\end{aligned}$$\n两边开 4 次方得：\n$$i = (1.335012)^{1/4} - 1 \\approx \\mathbf{0.07489}\\;(7.49\\%)$$\n注：原题库将 \\((1-0.025)^{-2}\\) 误算为 \\(1.050625\\) 得 \\(0.0746\\)，已按精确值勘误。',
    rubricPoints: [
      { point: '正确写出四年累积因子连乘方程', score: 4 },
      { point: '正确换算贴现率与名义贴现率因子', score: 4 },
      { point: '开四次方求得等价实际利率约 7.49%', score: 2 },
    ],
    totalPoints: 10,
    chapterId: 1,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第1章第8题（已勘误）',
  },
  {
    id: 3,
    title: '二次累积函数下非平移不变性的辨析计算',
    question: '已知单位累积函数为 \\(a(t) = at^2 + b\\)。如果在时刻 0 投资 100 元，能在时刻 5 积累到 180 元，试确定在时刻 5 投资 300 元于时刻 8 的积累值，并说明为何不能直接用 \\(300a(3)\\)。',
    sampleAnswer: '1. **由初值与已知条件定系数**：\n$$a(0) = b = 1, \\quad a(5) = 25a + 1 = 1.8 \\implies a = \\frac{0.8}{25} = 0.032$$\n2. **按时段 \\([5, 8]\\) 实际积累比率计算**：\n$$300 \\cdot \\frac{a(8)}{a(5)} = 300 \\times \\frac{0.032 \\times 64 + 1}{1.8} = 300 \\times \\frac{3.048}{1.8} = \\mathbf{508.00}\\text{ 元}$$\n3. **原因说明**：只有复利函数 \\(a(t)=(1+i)^t\\) 满足平移不变性 \\(\\frac{a(t_2)}{a(t_1)}=a(t_2-t_1)\\)；二次函数不满足，因此必须用 \\(\\frac{a(8)}{a(5)}\\) 而非 \\(a(3)\\)（\\(300a(3)=386.4\\) 是误假定从时刻 0 开始计息的结果）。',
    rubricPoints: [
      { point: '求得参数 b=1 与 a=0.032', score: 3 },
      { point: '正确使用比率 a(8)/a(5) 求得 508 元', score: 4 },
      { point: '阐明非复利函数不具备时间平移不变性', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 1,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第1章第1题 / 课件p18',
  },

  // Ch2 (3)
  {
    id: 4,
    title: '住宅分期购房首付款计算',
    question: '某人购买一处总价 16 万元的住宅，首期付款额为 \\(A\\)，余款自下月起**每月月初**付 1000 元，共付 10 年（120 期）。已知按月计息的年名义利率 \\(i^{(12)} = 8.7\\%\\)。计算首期付款额 \\(A\\)（并附对比每月月末付款的结果）。',
    sampleAnswer: '1. **计算月实际利率**：\\(j = \\frac{8.7\\%}{12} = 0.00725\\)，\\(v = \\frac{1}{1+j}\\)。\n2. **按每月月初（期初付）计算分期贷款现值**：\n$$\\begin{aligned}\n\\text{PV}_{\\text{due}} &= 1000\\ddot{a}_{\\overline{120}|j} = 1000(1+j)\\frac{1 - (1+j)^{-120}}{j} \\\\\n&= 1000 \\times 1.00725 \\times 79.96296 = 80542.69\\text{ 元} \\\\\nA &= 160000 - 80542.69 = \\mathbf{79457.31}\\text{ 元}\n\\end{aligned}$$\n3. **对照说明**：若题目口径为每月末付款（期末付 \\(1000a_{\\overline{120}|j}=79962.96\\) 元），则首付款为 **80037.04 元**（原题库所给答案采用的是期末付口径）。',
    rubricPoints: [
      { point: '求得月实际利率 j = 0.725%', score: 2 },
      { point: '正确列出期初付年金现值公式并计算 80542.69 元', score: 5 },
      { point: '求出首付款 79457.31 元（并能辨析期末付口径差异）', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 2,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第2章第2题（已辨析勘误）',
  },
  {
    id: 5,
    title: '变利率下期初付年金时刻 2 的积累/现值',
    question: '某期初付确定年金每次付款额为 1 元，共付 20 次（付款时刻为 \\(t=0,1,\\dots,19\\)）。第 \\(k\\) 年的实际利率为 \\(i_k = \\frac{1}{8+k}\\)（\\(k=1,2,\\dots,19\\)）。计算该年金在时刻 \\(t=2\\) 的价值 \\(V(2)\\)。',
    sampleAnswer: '因为 \\(1+i_k = \\frac{9+k}{8+k}\\)，连乘具备望远镜对消性质！\n1. **过去已付款（\\(t=0,1\\)）积累至 \\(t=2\\)**：\n$$(1+i_1)(1+i_2)+(1+i_2) = \\frac{10}{9}\\cdot\\frac{11}{10} + \\frac{11}{10} = \\frac{11}{9} + \\frac{11}{10}$$\n2. **未来付款（\\(t=2,3,\\dots,19\\)）折现至 \\(t=2\\)**：\n因 \\(\\prod_{k=3}^m (1+i_k) = \\frac{9+m}{11}\\)，故时刻 \\(t=m\\)（\\(m=2,\\dots,19\\)）付款折现至 \\(t=2\\) 为 \\(\\frac{11}{9+m}\\)：\n- \\(t=2\\) 付款现值为 \\(\\frac{11}{11}=1\\)；\n- \\(t=3\\) 付款折现为 \\(\\frac{11}{12}\\)；\n- ……\n- \\(t=19\\) 付款折现为 \\(\\frac{11}{28}\\)。\n3. **合并全部 20 项求和**：\n$$V(2) = \\frac{11}{9}+\\frac{11}{10}+\\sum_{j=11}^{28}\\frac{11}{j} = \\sum_{j=9}^{28} \\frac{11}{j} \\approx \\mathbf{13.3025}$$',
    rubricPoints: [
      { point: '识别 1+i_k = (9+k)/(8+k) 的连乘望远镜对消结构', score: 4 },
      { point: '正确写出 t=0,1 积累项与 t=2..19 折现项', score: 4 },
      { point: '汇总得到 V(2) = sum_{j=9}^{28} (11/j) ≈ 13.3025', score: 2 },
    ],
    totalPoints: 10,
    chapterId: 2,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第2章第8题',
  },
  {
    id: 6,
    title: '延期退休金两段利率等价规划',
    question: '某人 50 岁起每年年初存入 5000 元，共存 10 年（至 59 岁年初），自 60 岁起每年年初提取等额生活费 \\(X\\)，拟提取 10 年（至 69 岁年初）。若年实际利率为 \\(10\\%\\)，计算每年提取额 \\(X\\)。',
    sampleAnswer: '选择 **60 岁**作为比较日，建立等价方程：\n1. **10 年期初存款在 60 岁的积累值**：\\(5000\\,\\ddot{s}_{\\overline{10}|10\\%}\\)\n2. **10 年期初提款在 60 岁的现值**：\\(X\\,\\ddot{a}_{\\overline{10}|10\\%}\\)\n3. **利用关系 \\(\\ddot{s}_{\\overline{10}|} = (1+i)^{10}\\ddot{a}_{\\overline{10}|}\\) 直接约去年金因子**：\n$$5000(1.10)^{10}\\ddot{a}_{\\overline{10}|} = X\\,\\ddot{a}_{\\overline{10}|} \\implies X = 5000 \\times (1.10)^{10} \\approx \\mathbf{12968.71}\\text{ 元}$$',
    rubricPoints: [
      { point: '选取共同比较日（如 60 岁或 50 岁）建立等价方程', score: 4 },
      { point: '利用 s_due = (1+i)^10 a_due 正确化简', score: 3 },
      { point: '算出每年生活费 X = 12968.71 元', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 2,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第2章第4题',
  },

  // Ch3 (3)
  {
    id: 7,
    title: '高斯型生存函数下各区间生存与死亡概率',
    question: '给出生存函数 \\(s(x) = e^{-x^2/2500}\\)，求：（1）新生儿在 50 岁至 60 岁之间死亡的概率；（2）50 岁的人在 60 岁以前死亡的概率；（3）新生儿能活到 70 岁的概率；（4）50 岁的人能活到 70 岁的概率。',
    sampleAnswer: '先计算各年龄生存函数值：\\(s(50) = e^{-1} = 0.36788\\)，\\(s(60) = e^{-1.44} = 0.23693\\)，\\(s(70) = e^{-1.96} = 0.14086\\)。\n1. \\(\\Pr(50 < X \\le 60) = s(50) - s(60) = 0.36788 - 0.23693 = \\mathbf{0.13095}\\)\n2. \\({}_{10}q_{50} = \\frac{s(50)-s(60)}{s(50)} = 1 - e^{-0.44} = \\mathbf{0.35596}\\)\n3. \\(\\Pr(X > 70) = s(70) = e^{-1.96} = \\mathbf{0.14086}\\)\n4. \\({}_{20}p_{50} = \\frac{s(70)}{s(50)} = e^{-0.96} = \\mathbf{0.38289}\\)',
    rubricPoints: [
      { point: '算出 s(50), s(60), s(70) 数值', score: 2 },
      { point: '区分无条件概率 (1)(3) 与条件概率 (2)(4)', score: 4 },
      { point: '四个概率数值全部准确（0.13095, 0.35596, 0.14086, 0.38289）', score: 4 },
    ],
    totalPoints: 10,
    chapterId: 3,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第3章第1题',
  },
  {
    id: 8,
    title: '延期死亡概率反求当年死亡概率（勘误示范）',
    question: '已知 \\(\\Pr[5 < T(60) \\le 6] = 0.1895\\)，\\(\\Pr[T(60) > 5] = 0.92094\\)，求 \\(q_{65}\\)。',
    sampleAnswer: '1. 由定义知：\\({}_{5|}q_{60} = \\frac{s(65)-s(66)}{s(60)} = 0.1895\\)，\\({}_5 p_{60} = \\frac{s(65)}{s(60)} = 0.92094\\)。\n2. 由条件概率关系 \\({}_{5|}q_{60} = {}_5 p_{60} \\cdot q_{65}\\)：\n$$q_{65} = \\frac{{}_{5|}q_{60}}{{}_5 p_{60}} = \\frac{0.1895}{0.92094} \\approx \\mathbf{0.20577}$$\n注：原题库参考答案误印小数点一位为 0.02058，正确值为 **0.20577**。',
    rubricPoints: [
      { point: '准确将题设概率翻译为 5|q_60 与 5p_60', score: 4 },
      { point: '应用条件死亡概率公式 q_65 = (5|q_60) / (5p_60)', score: 4 },
      { point: '正确算出 0.20577（小数位准确）', score: 2 },
    ],
    totalPoints: 10,
    chapterId: 3,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第3章第2题（已勘误）',
  },
  {
    id: 9,
    title: '帕累托型生存人数下的条件剩余寿命方差',
    question: '设生存人数函数为 \\(l_x = 100(x+1)^{-3}\\)（\\(x \\ge 0\\)），求条件剩余寿命的方差 \\(\\operatorname{Var}(X \\mid X > x) = \\operatorname{Var}(T(x))\\)。',
    sampleAnswer: '1. **条件生存概率与死亡力**：\n$${}_t p_x = \\frac{l_{x+t}}{l_x} = \\left(\\frac{x+1}{x+t+1}\\right)^3, \\quad \\mu_{x+t} = -\\frac{l\'_{x+t}}{l_{x+t}} = \\frac{3}{x+t+1}$$\n2. **一阶矩（积分上限为 \\(+\\infty\\)）**：\n$$E[T(x)] = \\int_0^{+\\infty} \\left(\\frac{x+1}{x+t+1}\\right)^3 dt = (x+1)^3 \\left.\\frac{-(x+t+1)^{-2}}{2}\\right|_0^{+\\infty} = \\frac{x+1}{2}$$\n3. **二阶矩**：\n$$E[T^2(x)] = \\int_0^{+\\infty} 2t\\,{}_t p_x\\,dt = (x+1)^3 \\int_0^{+\\infty} 2t(x+t+1)^{-3}\\,dt = (x+1)^2$$\n4. **方差**：\n$$\\operatorname{Var}(T(x)) = (x+1)^2 - \\left(\\frac{x+1}{2}\\right)^2 = \\mathbf{\\frac{3}{4}(x+1)^2}$$',
    rubricPoints: [
      { point: '正确求得条件生存概率 t p_x', score: 2 },
      { point: '正确积分得到 E[T(x)] = (x+1)/2', score: 3 },
      { point: '正确积分得到 E[T^2(x)] = (x+1)^2', score: 3 },
      { point: '求得方差 (3/4)(x+1)^2', score: 2 },
    ],
    totalPoints: 10,
    chapterId: 3,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第3章课堂练习（p1-81）',
  },

  // Ch4 (4)
  {
    id: 10,
    title: 'De Moivre 假设下定期寿险趸缴纯保费与方差',
    question: '设生存函数为 \\(s(x) = 1 - \\frac{x}{100}\\)（\\(0\\le x\\le 100\\)），年实际利率 \\(i = 0.10\\)，保险金额为 1 元，死亡即刻赔付。计算：（1）\\(\\bar{A}_{30:\\overline{10}|}^1\\)；（2）该定期寿险现值随机变量 \\(Z\\) 的方差 \\(\\operatorname{Var}(Z)\\)。',
    sampleAnswer: '利息力 \\(\\delta = \\ln(1.10) = 0.095310\\)；对 \\((30)\\) 有 \\({}_t p_{30}\\mu_{30+t} = \\frac{1}{70}\\)（\\(0\\le t\\le 70\\)）。\n1. **趸缴纯保费**：\n$$\\bar{A}_{30:\\overline{10}|}^1 = \\int_0^{10} e^{-\\delta t}\\frac{1}{70}\\,dt = \\frac{1 - e^{-10\\delta}}{70\\delta} = \\frac{1 - 1.1^{-10}}{70\\ln(1.1)} \\approx \\mathbf{0.0921}$$\n2. **二阶矩与方差**：\n$$\\begin{aligned}\n{}^2\\bar{A}_{30:\\overline{10}|}^1 &= \\int_0^{10} e^{-2\\delta t}\\frac{1}{70}\\,dt = \\frac{1 - 1.1^{-20}}{140\\ln(1.1)} \\approx 0.06378 \\\\\n\\operatorname{Var}(Z) &= 0.06378 - 0.0921^2 \\approx \\mathbf{0.0553}\n\\end{aligned}$$',
    rubricPoints: [
      { point: '正确写出利息力 δ=ln(1.1) 与密度 f_T(t)=1/70', score: 2 },
      { point: '准确积分得到趸缴纯保费 0.0921', score: 4 },
      { point: '准确计算二阶矩与方差 0.0553', score: 4 },
    ],
    totalPoints: 10,
    chapterId: 4,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第4章第1题',
  },
  {
    id: 11,
    title: '两年定期寿险现值方差反求次年死亡率',
    question: '\\((x)\\) 购买保额 1 元的 2 年定期寿险（死亡年末赔付）。已知 \\(q_x = 0.5\\)，利率 \\(i = 0\\)，且给付现值随机变量方差 \\(\\operatorname{Var}(Z) = 0.1771\\)，求 \\(q_{x+1}\\)。',
    sampleAnswer: '因 \\(i = 0\\)，\\(v = 1\\)，故 \\(Z\\) 只取值 1（2 年内死亡）或 0（生存满 2 年），服从伯努利分布！\n1. 设 2 年内死亡概率为 \\(q = {}_{2}q_x = q_x + p_x q_{x+1} = 0.5 + 0.5q_{x+1}\\)。\n2. 由伯努利方差：\\(\\operatorname{Var}(Z) = q(1-q) = 0.1771\\)，整理为 \\(q^2 - q + 0.1771 = 0\\)。\n3. 解方程得 \\(q = 0.77\\) 或 \\(q = 0.23\\)。由于 \\(q \\ge q_x = 0.5\\)，必取 \\(q = 0.77\\)。\n4. 反解 \\(q_{x+1}\\)：\\(0.5 + 0.5q_{x+1} = 0.77 \\implies q_{x+1} = \\mathbf{0.54}\\)。',
    rubricPoints: [
      { point: '识别 Z 服从两点分布（0 或 1），Var(Z)=q(1-q)', score: 3 },
      { point: '求解二次方程并根据 q >= 0.5 舍去 0.23 取 0.77', score: 4 },
      { point: '反求得 q_{x+1} = 0.54', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 4,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第4章第5题',
  },
  {
    id: 12,
    title: '基于换算函数的终身寿险递推公式应用',
    question: '已知 \\(A_{76} = 0.8\\)，换算函数 \\(D_{76} = 400\\)，\\(D_{77} = 360\\)，年实际利率 \\(i = 0.03\\)，求 \\(A_{77}\\)。',
    sampleAnswer: '1. **由 \\(D_x = v^x l_x\\) 求生存与死亡概率**：\n$$p_{76} = \\frac{l_{77}}{l_{76}} = \\frac{D_{77}}{D_{76}}(1+i) = \\frac{360}{400}\\times 1.03 = 0.927, \\quad q_{76} = 1 - 0.927 = 0.073$$\n2. **应用终身寿险递推关系 \\(A_{76} = v(q_{76} + p_{76} A_{77})\\)**：\n$$0.8 = \\frac{0.073 + 0.927 A_{77}}{1.03} \\implies 0.927 A_{77} = 0.824 - 0.073 = 0.751 \\implies A_{77} \\approx \\mathbf{0.8101}$$',
    rubricPoints: [
      { point: '利用 D_77/D_76 = v·p_76 求出 p_76 = 0.927 与 q_76 = 0.073', score: 5 },
      { point: '准确列出递推公式并求得 A_77 ≈ 0.8101', score: 5 },
    ],
    totalPoints: 10,
    chapterId: 4,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第4章第6题',
  },
  {
    id: 13,
    title: '18岁四年期定期寿险（第4年末赔付）生命表查表计算',
    question: '小李 18 岁购买四年期定期寿险，规定若在四年内任一时点死亡，都将于**第 4 年末**得到 10 万元赔付。年实际利率 \\(i = 2.5\\%\\)，生存人数比例表如下，求其趸缴纯保费。\n\n| 年龄 \\(x\\) | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| \\(s(x)\\) | 0.000100 | 0.000955 | 0.000992 | 0.000990 | 0.000990 | 0.000989 | 0.000988 | 0.000988 |',
    sampleAnswer: '1. **计算 4 年生存概率与死亡概率**：\n$${}_4 p_{18} = \\frac{s(22)}{s(18)} = \\frac{0.000988}{0.000992} = 0.9959677, \\quad {}_4 q_{18} = 1 - {}_4 p_{18} = 0.0040323$$\n2. **计算第 4 年末固定赔付 10 万元的精算现值**：\n$$100000 \\cdot v^4 \\cdot {}_4 q_{18} = 100000 \\times (1.025)^{-4} \\times 0.0040323 \\approx \\mathbf{365.30}\\text{ 元}$$',
    rubricPoints: [
      { point: '从表中准确读取 x=18 与 x=22 对应值算出 4q_18', score: 4 },
      { point: '识别赔付固定发生在第 4 年末（统一折现 v^4）', score: 4 },
      { point: '求得趸缴纯保费约 365.30 元', score: 2 },
    ],
    totalPoints: 10,
    chapterId: 4,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第4章课堂练习（p2-82）',
  },

  // Ch5 (3)
  {
    id: 14,
    title: '分段死亡率下的期初付终身生存年金计算',
    question: '已知离散死亡率满足 \\(q_{x+k-1} = \\begin{cases} 0.1k, & k \\le 3 \\\\ 0.3, & k > 3 \\end{cases}\\)（即 \\(q_x = 0.1, q_{x+1} = 0.2, q_{x+2}=0.3, q_{x+3}=\\cdots=0.3\\)），且年实际贴现率 \\(d = 0.05\\)。计算 \\(\\ddot{a}_x\\) 的值。',
    sampleAnswer: '折现因子 \\(v = 1 - d = 0.95\\)，将其拆分为“前 2 年”与“第 3 年起常死亡率”两段：\n1. **前 2 年定期期初付**：\n$$\\ddot{a}_{x:\\overline{2}|} = 1 + v p_x = 1 + 0.95 \\times (1 - 0.1) = 1.855$$\n2. **2 年生存保险精算现值**：\n$${}_2 E_x = v^2 p_x p_{x+1} = 0.95^2 \\times 0.9 \\times 0.8 = 0.6498$$\n3. **从 \\(x+2\\) 岁起每年死亡率恒为 0.3（\\(p=0.7\\)）的终身期初付年金**：\n$$\\ddot{a}_{x+2} = \\sum_{k=0}^{\\infty} (0.95 \\times 0.7)^k = \\frac{1}{1 - 0.665} = 2.985075$$\n4. **合并求总精算现值**：\n$$\\ddot{a}_x = \\ddot{a}_{x:\\overline{2}|} + {}_2 E_x \\cdot \\ddot{a}_{x+2} = 1.855 + 0.6498 \\times 2.985075 \\approx \\mathbf{3.7947}$$',
    rubricPoints: [
      { point: '正确解读分段条件 q_x=0.1, q_{x+1}=0.2, q_{x+k}=0.3 (k>=2)', score: 3 },
      { point: '算出前 2 年年金 1.855 与 2E_x = 0.6498', score: 3 },
      { point: '利用等比级数求出 ä_{x+2} = 2.985075 并合并得 3.7947', score: 4 },
    ],
    totalPoints: 10,
    chapterId: 5,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第5章例3-6（p3-66）',
  },
  {
    id: 15,
    title: 'De Moivre 假设下连续生存年金现值与方差',
    question: '在极限年龄 \\(\\omega = 100\\) 的 De Moivre 假设下，已知常数利息力 \\(\\delta = 0.05\\)，年龄 \\(x = 30\\)。计算连续终身生存年金的精算现值 \\(\\bar{a}_{30}\\) 及现值随机变量 \\(Y = \\bar{a}_{\\overline{T}|}\\) 的方差 \\(\\operatorname{Var}(Y)\\)。',
    sampleAnswer: '此时剩余寿命 \\(T(30) \\sim U(0, 70)\\)，密度 \\(f_T(t) = \\frac{1}{70}\\)。\n1. **先求寿险一、二阶矩**（积分上限为 \\(\\omega-x = 70\\)）：\n$$\\begin{aligned}\n\\bar{A}_{30} &= \\frac{1 - e^{-0.05 \\times 70}}{70 \\times 0.05} = \\frac{1 - e^{-3.5}}{3.5} \\approx 0.277086 \\\\\n{}^2\\bar{A}_{30} &= \\frac{1 - e^{-0.10 \\times 70}}{70 \\times 0.10} = \\frac{1 - e^{-7}}{7} \\approx 0.142727\n\\end{aligned}$$\n2. **连续生存年金精算现值**：\n$$\\bar{a}_{30} = \\frac{1 - \\bar{A}_{30}}{\\delta} = \\frac{1 - 0.277086}{0.05} \\approx \\mathbf{14.4583}$$\n3. **方差计算**：\n$$\\operatorname{Var}(Y) = \\frac{{}^2\\bar{A}_{30} - (\\bar{A}_{30})^2}{\\delta^2} = \\frac{0.142727 - 0.277086^2}{0.05^2} \\approx \\mathbf{26.380}$$',
    rubricPoints: [
      { point: '正确确定积分上限 70 并算出 Ā_30 与 ²Ā_30', score: 4 },
      { point: '利用桥接公式求得 ā_30 ≈ 14.4583', score: 3 },
      { point: '准确算出方差 Var(Y) ≈ 26.38', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 5,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第5章例3.3（p3-21/22/23）',
  },
  {
    id: 16,
    title: '离散期末付生存年金方差计算',
    question: '\\(Y\\) 是 \\((x)\\) 签单的每期期末支付 1 元的终身生存年金现值随机变量。已知 \\(\\ddot{a}_x = 10\\)，\\({}^2\\ddot{a}_x = 6\\)，年实际利率 \\(i = \\frac{1}{24}\\)。求 \\(\\operatorname{Var}(Y)\\)。',
    sampleAnswer: '1. **注意期初付与期末付的方差关系**：\n因 \\(\\ddot{a}_{\\overline{K+1}|} = 1 + a_{\\overline{K}|}\\)（仅差常数 1），故二者方差完全相等：\\(\\operatorname{Var}(Y) = \\operatorname{Var}(\\ddot{a}_{\\overline{K+1}|})\\)。\n2. **换算贴现率及双倍利率对应贴现率**：\n$$d = \\frac{i}{1+i} = \\frac{1}{25} = 0.04, \\quad {}^2 d = 1 - v^2 = 2d - d^2 = 0.0784$$\n3. **求 \\(A_x\\) 与 \\({}^2 A_x\\)**：\n$$A_x = 1 - d\\ddot{a}_x = 1 - 0.04 \\times 10 = 0.6, \\quad {}^2 A_x = 1 - {}^2 d\\,{}^2\\ddot{a}_x = 1 - 0.0784 \\times 6 = 0.5296$$\n4. **计算方差**：\n$$\\operatorname{Var}(Y) = \\frac{{}^2 A_x - A_x^2}{d^2} = \\frac{0.5296 - 0.36}{0.04^2} = \\frac{0.1696}{0.0016} = \\mathbf{106}$$',
    rubricPoints: [
      { point: '指出期末付与期初付仅差常数 1、方差相等', score: 2 },
      { point: '正确算出 d = 0.04 与 ²d = 2d - d^2 = 0.0784', score: 3 },
      { point: '求出 A_x = 0.6, ²A_x = 0.5296', score: 3 },
      { point: '得出方差 Var(Y) = 106', score: 2 },
    ],
    totalPoints: 10,
    chapterId: 5,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第5章第10题 / 课件p3-68',
  },

  // Ch6 (4)
  {
    id: 17,
    title: '中位数亏损保费与亏损标准差计算',
    question: '保额为 10000 元的完全离散型终身寿险，投保人 35 岁，年实际利率 \\(i = 6\\%\\)。已知 \\(A_{35} = 0.1287194\\)，\\(\\ddot{a}_{35} = 16.39262\\)，\\(\\sum_{k=0}^{\\infty} v^{2(k+1)}{}_{k|}q_{35} = 0.0348843\\)，\\({}_{42}p_{35} = 0.51251\\)，\\({}_{43}p_{35} = 0.4808965\\)。求：（1）使亏损概率 \\(\\Pr(L > 0) < 0.5\\) 的最低年缴保费 \\(\\pi_1\\)；（2）此时 \\(L\\) 的标准差。',
    sampleAnswer: '1. **确定临界整值剩余寿命**：\n亏损随机变量 \\(L = \\left(10000 + \\frac{\\pi_1}{d}\\right)v^{K+1} - \\frac{\\pi_1}{d}\\) 关于 \\(K\\) 严格递减。因 \\({}_{42}p_{35} = 0.51251 > 0.5\\) 且 \\({}_{43}p_{35} = 0.4808965 < 0.5\\)，要使 \\(\\Pr(L>0) < 0.5\\)，必须保证 \\(K=42\\) 时不亏损（仅 \\(K\\le 41\\) 亏损，概率 \\(1-{}_{42}p_{35}=0.48749<0.5\\)）。\n2. **求最低保费 \\(\\pi_1\\)**（修正原课件笔误 `1000` 为 `10000`）：\n$$10000 v^{43} - \\pi_1 \\ddot{a}_{\\overline{43}|} = 0 \\implies \\pi_1 = \\frac{10000 v^{43}}{(1-v^{43})/d} \\approx \\mathbf{50.31}\\text{ 元}$$\n3. **求标准差**：\n$$\\begin{aligned}\n\\operatorname{Var}(L) &= \\bigl({}^2 A_{35} - A_{35}^2\\bigr)\\left(10000 + \\frac{\\pi_1}{d}\\right)^2 \\\\\n&= (0.0348843 - 0.1287194^2)\\left(10000 + \\frac{50.31 \\times 1.06}{0.06}\\right)^2 \\approx 2171630 \\\\\n\\sqrt{\\operatorname{Var}(L)} &\\approx \\mathbf{1473.65}\\text{ 元}\n\\end{aligned}$$',
    rubricPoints: [
      { point: '根据 42p_35 与 43p_35 判定临界值为 K = 42', score: 3 },
      { point: '正确列出 10000 v^43 = pi_1 ä_{43|} 解出 50.31 元', score: 3 },
      { point: '应用方差公式求得标准差 1473.65 元', score: 4 },
    ],
    totalPoints: 10,
    chapterId: 6,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第6章练习题（p4-111/112，已勘误）',
  },
  {
    id: 18,
    title: '基于亏损均值与方差的均衡纯保费反推',
    question: '已知两份针对 \\((40)\\) 的终身寿险保单：保单甲为保额 2000 元的趸缴纯保费终身寿险（死亡年末赔付）；保单乙为保额 1500 元、年缴保费 \\(P\\) 的完全离散型终身寿险。若甲的给付现值方差等于乙在签单时的亏损随机变量方差，且年利率 \\(i = 6\\%\\)，求 \\(P\\)。',
    sampleAnswer: '1. **保单甲现值方差**：\n$$\\operatorname{Var}(Z_{\\text{甲}}) = 2000^2 \\bigl({}^2 A_{40} - A_{40}^2\\bigr)$$\n2. **保单乙亏损方差**：\n$$\\operatorname{Var}(L_{\\text{乙}}) = \\left(1500 + \\frac{P}{d}\\right)^2 \\bigl({}^2 A_{40} - A_{40}^2\\bigr)$$\n3. **令两方差相等**（约去正因子 \\({}^2 A_{40} - A_{40}^2\\)）：\n$$1500 + \\frac{P}{d} = 2000 \\implies P = 500d = 500 \\times \\frac{0.06}{1.06} \\approx \\mathbf{28.30}\\text{ 元}$$',
    rubricPoints: [
      { point: '写出保单甲现值方差 2000^2(²A - A^2)', score: 3 },
      { point: '写出保单乙亏损方差 (1500 + P/d)^2(²A - A^2)', score: 4 },
      { point: '解出 P = 500d ≈ 28.30 元', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 6,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第6章第2题',
  },
  {
    id: 19,
    title: '两全保险均衡纯保费与毛保费定价（含费用）',
    question: '\\((25)\\) 购买保险金额 10 万元的 40 年两全保险（死亡年末赔付）。首年费用为 100 元加上毛保费的 \\(25\\%\\)，续年费用为 25 元加上毛保费的 \\(10\\%\\)；发生死亡给付时的理赔费用为 100 元，生存给付无理赔费用。已知 \\(A_{25:\\overline{40}|} = 0.114592\\)，\\(A_{25:\\overline{40}|}^{\\;1} = 0.0811675\\)，年实际利率 \\(i = 6\\%\\)。求：（1）年缴均衡纯保费；（2）年缴均衡毛保费 \\(G\\)。',
    sampleAnswer: '1. **基础参数**：\\(d = \\frac{0.06}{1.06} = 0.056604\\)，\\(\\ddot{a}_{25:\\overline{40}|} = \\frac{1 - 0.114592}{d} = 15.6422\\)，定期寿险 \\(A_{25:\\overline{40}|}^1 = 0.114592 - 0.0811675 = 0.0334245\\)。\n2. **年缴均衡纯保费**：\n$$P = 100000 \\times \\frac{A_{25:\\overline{40}|}}{\\ddot{a}_{25:\\overline{40}|}} = 100000 \\times \\frac{0.114592}{15.6422} \\approx \\mathbf{732.58}\\text{ 元}$$\n3. **年缴均衡毛保费**（把首年费用拆为“超额首年费用 + 每年常额费用”）：\n$$G\\ddot{a}_{25:\\overline{40}|} = 100000 A_{25:\\overline{40}|} + 100 A_{25:\\overline{40}|}^1 + (75 + 0.15G) + (25 + 0.10G)\\ddot{a}_{25:\\overline{40}|}$$\n整理求解：\n$$G = \\frac{11459.2 + 3.342 + 75 + 391.055}{0.9 \\times 15.6422 - 0.15} = \\frac{11928.60}{13.9280} \\approx \\mathbf{856.45}\\text{ 元}$$',
    rubricPoints: [
      { point: '求得 ä_{25:40|} = 15.6422 与定期险精算现值 0.0334245', score: 3 },
      { point: '算出年缴纯保费约 732.58 元', score: 2 },
      { point: '正确拆分首年超额费用与续年常额费用建立等价方程', score: 3 },
      { point: '正确求得毛保费 G ≈ 856.45 元', score: 2 },
    ],
    totalPoints: 10,
    chapterId: 6,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第6章例4.6（p4-93/94）',
  },
  {
    id: 20,
    title: '非均匀保额组合业务亏损分布与正态近似',
    question: '某保险公司向 100 位相互独立的 \\((x)\\) 岁客户销售完全离散型终身寿险，年缴毛保费费率为每 1000 元保额收取 50 元。已知 \\(d = 0.06, A_x = 0.4, {}^2 A_x = 0.2\\)。保单面额结构如下表，用正态近似计算该组合业务**盈利现值超过 18000 元**的概率（已知 \\(\\Phi(0.2727)=0.6075\\)）。\n\n| 单份保单面额（元） | 保单份数（份） |\n|:---:|:---:|\n| 1000 | 80 |\n| 4000 | 20 |',
    sampleAnswer: '1. **每 1000 元保额的亏损期望与方差**：\n$$\\ddot{a}_x = \\frac{1 - 0.4}{0.06} = 10$$\n$$E(L_1) = 1000 \\times 0.4 - 50 \\times 10 = \\mathbf{-100}\\text{ 元}$$\n$$\\operatorname{Var}(L_1) = (0.2 - 0.4^2)\\left(1000 + \\frac{50}{0.06}\\right)^2 = 0.04 \\times \\left(\\frac{11000}{6}\\right)^2 \\approx \\mathbf{134444.44}$$\n2. **组合总亏损 \\(S = \\sum_{j=1}^{100} L_j\\) 的均值与标准差**（4000 元面额相当于 4 个单位，均值乘 4、方差乘 16）：\n$$\\begin{aligned}\nE(S) &= (80 \\times 1 + 20 \\times 4)(-100) = 160 \\times (-100) = -16000 \\\\\n\\operatorname{Var}(S) &= (80 \\times 1^2 + 20 \\times 4^2)\\times 134444.44 = 400 \\times 134444.44 = 53777777.78 \\\\\n\\operatorname{SD}(S) &= \\sqrt{53777777.78} = 7333.33\n\\end{aligned}$$\n3. **盈利超过 18000 元的概率**（等价于总亏损 \\(S < -18000\\)）：\n$$\\Pr(S < -18000) \\approx \\Phi\\left(\\frac{-18000 - (-16000)}{7333.33}\\right) = \\Phi(-0.2727) = 1 - 0.6075 = \\mathbf{0.3925}$$\n注：原题库参考答案误将标准化值 \\(|z|=0.2727\\) 直接当作概率值，正确概率为 **0.3925**。',
    rubricPoints: [
      { point: '准确算出单单位亏损期望 -100 与方差 134444.44', score: 3 },
      { point: '正确按权重 1/4（均值）与 1/16（方差）合并组合均值 -16000 与标准差 7333.33', score: 4 },
      { point: '正确写出 Pr(盈利>18000)=Pr(S<-18000)=Φ(-0.2727)=0.3925', score: 3 },
    ],
    totalPoints: 10,
    chapterId: 6,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第6章第11题（已勘误）',
  },
];

// ==================== 4. 证明与简答题（10题，核心推导与概念辨析） ====================
export const shortAnswerQuestions: ShortAnswerQuestion[] = [
  {
    id: 1,
    title: '证明 UDD 假设下 \\(\\bar{A}_x = \\frac{i}{\\delta} A_x\\)',
    question: '假设在任意整数年龄区间 \\([x, x+1]\\) 内死亡服从均匀分布（UDD），且年实际利率 \\(i\\) 与利息力 \\(\\delta\\) 为常数。试证死亡即刻赔付终身寿险与死亡年末赔付终身寿险满足 \\(\\bar{A}_x = \\frac{i}{\\delta} A_x\\)（请写出分年积分法或随机变量分解法任一完整证明）。',
    sampleAnswer: '**方法一（随机变量分解法）**：\n记连续剩余寿命 \\(T(x) = K(x) + S(x)\\)，其中 \\(K(x)\\) 为整值剩余寿命，\\(S(x) \\in [0,1)\\) 为死亡当年存活的小数时间。\n在 UDD 假设下，对任意非负整数 \\(k\\) 与 \\(s\\in[0,1)\\)：\n$$\\Pr(K=k, S\\le s) = {}_k p_x \\cdot {}_s q_{x+k} = {}_k p_x q_{x+k} \\cdot s = \\Pr(K=k)\\cdot \\Pr(S\\le s)$$\n故 \\(K\\) 与 \\(S\\) 相互独立且 \\(S \\sim U(0,1)\\)。于是：\n$$\\begin{aligned}\n\\bar{A}_x &= E(v^T) = E\\bigl(v^{K+1} \\cdot v^{S-1}\\bigr) = E(v^{K+1}) \\cdot E(v^{S-1}) \\\\\n&= A_x \\int_0^1 (1+i) v^s\\,ds = A_x (1+i) \\left.\\frac{e^{-\\delta s}}{-\\delta}\\right|_0^1 \\\\\n&= A_x (1+i)\\frac{1 - (1+i)^{-1}}{\\delta} = \\frac{i}{\\delta} A_x\n\\end{aligned}$$\n（证毕）',
    rubricPoints: [
      { point: '证明在 UDD 下 K 与 S 独立且 S~U(0,1)（或写出分年积分分解）', score: 3 },
      { point: '准确计算积分 ∫_0^1 v^{s-1} ds = i/δ 并得出结论', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 4,
    sourceCategory: 'past_exam',
    sourceLabel: '历年高频证明 · 第4章课件（p2-76/77）',
  },
  {
    id: 2,
    title: '证明 UDD 假设下完整期望剩余寿命 \\(\\mathring{e}_x = e_x + \\frac{1}{2}\\)',
    question: '在每一年龄内死亡均匀分布（UDD）假设下，证明连续型完整期望剩余寿命 \\(\\mathring{e}_x\\) 与离散型简短期望剩余寿命 \\(e_x\\) 满足 \\(\\mathring{e}_x = e_x + \\frac{1}{2}\\)。',
    sampleAnswer: '将 \\(\\mathring{e}_x\\) 的积分按整年区间拆开，并令 \\(t = k + s\\)（\\(0\\le s\\le 1\\)）：\n$$\\begin{aligned}\n\\mathring{e}_x &= \\int_0^{\\omega-x} {}_t p_x\\,dt = \\sum_{k=0}^{\\omega-x-1} \\int_0^1 {}_k p_x \\cdot {}_s p_{x+k}\\,ds \\\\\n&\\stackrel{\\text{UDD}}{=} \\sum_{k=0}^{\\omega-x-1} {}_k p_x \\int_0^1 (1 - s q_{x+k})\\,ds = \\sum_{k=0}^{\\omega-x-1} {}_k p_x \\left(1 - \\frac{1}{2} q_{x+k}\\right) \\\\\n&= \\sum_{k=0}^{\\omega-x-1} {}_k p_x - \\frac{1}{2}\\sum_{k=0}^{\\omega-x-1} {}_{k|}q_x\n\\end{aligned}$$\n注意第一项为 \\(\\sum_{k=0}^{\\omega-x-1} {}_k p_x = 1 + \\sum_{k=1}^{\\omega-x-1} {}_k p_x = 1 + e_x\\)，第二项为所有死亡概率之和等于 1，故：\n$$\\mathring{e}_x = (1 + e_x) - \\frac{1}{2} \\cdot 1 = e_x + \\frac{1}{2}$$',
    rubricPoints: [
      { point: '正确拆分区间并代入 UDD 条件 _s p_{x+k} = 1 - s q_{x+k}', score: 3 },
      { point: '正确识别 ∑_k p_x = 1+e_x 与 ∑_{k|}q_x = 1 得到 e_x + 1/2', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 3,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第3章证明（p1-61）',
  },
  {
    id: 3,
    title: '证明连续生存年金两种计算技巧等价',
    question: '试用分部积分法严格证明连续型终身生存年金的**综合支付技巧**公式与**当期支付技巧**公式完全等价：\\(\\int_0^{\\infty} \\bar{a}_{\\overline{t}|} f_T(t)\\,dt = \\int_0^{\\infty} v^t {}_t p_x\\,dt\\)。',
    sampleAnswer: '因为 \\(f_T(t)\\,dt = dF_T(t) = d(1 - {}_t p_x) = -d({}_t p_x)\\)，对左式施以分部积分：\n$$\\begin{aligned}\n\\int_0^{\\infty} \\bar{a}_{\\overline{t}|} f_T(t)\\,dt &= -\\int_0^{\\infty} \\bar{a}_{\\overline{t}|}\\,d({}_t p_x) \\\\\n&= -\\Bigl[\\bar{a}_{\\overline{t}|} \\cdot {}_t p_x\\Bigr]_0^{\\infty} + \\int_0^{\\infty} {}_t p_x\\,d(\\bar{a}_{\\overline{t}|})\n\\end{aligned}$$\n**边界项**：\\(t=0\\) 时 \\(\\bar{a}_{\\overline{0}|}=0\\)；\\(t\\to\\infty\\) 时 \\(\\bar{a}_{\\overline{t}|}\\to \\frac{1}{\\delta}\\) 有界且 \\({}_t p_x \\to 0\\)，故边界项恒为 0。\n**导数项**：因 \\(\\bar{a}_{\\overline{t}|} = \\int_0^t v^s\\,ds\\)，有 \\(d(\\bar{a}_{\\overline{t}|}) = v^t\\,dt\\)。\n因此左式等于 \\(\\int_0^{\\infty} v^t {}_t p_x\\,dt\\)，两种技巧完全等价。',
    rubricPoints: [
      { point: '利用 f_T(t)dt = -d(_t p_x) 执行分部积分', score: 3 },
      { point: '验证上下限边界项均为 0 并求导 d(ā_t|)=v^t dt 得证', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 5,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第5章思考题（p3-18）',
  },
  {
    id: 4,
    title: '证明两全险与限期缴费终身寿险年缴纯保费关系',
    question: '试证：\\(P_{x:\\overline{n}|} = {}_n P_x + P_{x:\\overline{n}|}^{\\;1}(1 - A_{x+n})\\)，并说明该恒等式的精算含义。',
    sampleAnswer: '**证明**：\n由净均衡原则分别写出两个年缴纯保费对应的等价关系：\n$$\\begin{aligned}\nP_{x:\\overline{n}|} \\ddot{a}_{x:\\overline{n}|} &= A_{x:\\overline{n}|} = A_{x:\\overline{n}|}^1 + {}_n E_x \\\\\n{}_n P_x \\ddot{a}_{x:\\overline{n}|} &= A_x = A_{x:\\overline{n}|}^1 + {}_n E_x A_{x+n}\n\\end{aligned}$$\n两式相减得：\n$$\\bigl(P_{x:\\overline{n}|} - {}_n P_x\\bigr)\\ddot{a}_{x:\\overline{n}|} = {}_n E_x (1 - A_{x+n})$$\n两端同除以 \\(\\ddot{a}_{x:\\overline{n}|}\\)，并注意到 \\(\\frac{{}_n E_x}{\\ddot{a}_{x:\\overline{n}|}} = P_{x:\\overline{n}|}^{\\;1}\\)，即得：\n$$P_{x:\\overline{n}|} = {}_n P_x + P_{x:\\overline{n}|}^{\\;1}(1 - A_{x+n})$$\n**含义**：两者在 \\(n\\) 年内死亡保障完全相同，仅在 \\(n\\) 年后生存时，两全险立即给付 1 元，而限期缴费终身寿险只相当于给付了一份价值为 \\(A_{x+n}\\) 的已缴清终身寿险保单，故两者年缴纯保费恰好相差一份为补齐 \\((1 - A_{x+n})\\) 缺口而设的纯生存险年缴保费。',
    rubricPoints: [
      { point: '正确展开 A_{x:n|} 与 A_x 的定期+生存分解式', score: 2 },
      { point: '两式相减并除以 ä_{x:n|} 完成证明', score: 2 },
      { point: '清晰阐明 1 - A_{x+n} 差额的精算保障含义', score: 2 },
    ],
    totalPoints: 6,
    chapterId: 6,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第6章证明（p4-48）',
  },
  {
    id: 5,
    title: '证明年缴 \\(m\\) 次死亡赔付终身寿险 \\(A_x^{(m)} = \\frac{i}{i^{(m)}} A_x\\)',
    question: '考虑在被保险人死亡时的那个 \\(\\frac{1}{m}\\) 年时段末给付 1 单位的终身寿险，设每一年龄内死亡服从均匀分布（UDD）。试证：\\(A_x^{(m)} = \\frac{i}{i^{(m)}} A_x\\)。',
    sampleAnswer: '设死亡发生于第 \\(k\\) 个完整年之后的第 \\(j\\) 个 \\(\\frac{1}{m}\\) 年时段内（\\(k=0,1,\\dots\\); \\(j=0,1,\\dots,m-1\\)），赔付发生在时刻 \\(k + \\frac{j+1}{m}\\)。\n在 UDD 假设下，每个 \\(\\frac{1}{m}\\) 年时段内死亡概率相等，即 \\({}_{k+j/m \\mid 1/m}q_x = \\frac{1}{m}{}_{k|}q_x\\)。因此：\n$$\\begin{aligned}\nA_x^{(m)} &= \\sum_{k=0}^{\\infty} \\sum_{j=0}^{m-1} v^{k+\\frac{j+1}{m}} \\cdot \\frac{1}{m}{}_{k|}q_x \\\\\n&= \\left(\\sum_{k=0}^{\\infty} v^{k+1}{}_{k|}q_x\\right) \\cdot \\left(\\frac{1}{m}\\sum_{j=0}^{m-1} (1+i)^{1-\\frac{j+1}{m}}\\right)\n\\end{aligned}$$\n计算后一个等比级数之和（公比 \\(r = (1+i)^{1/m}\\)）：\n$$\\frac{1}{m}\\sum_{r=0}^{m-1} (1+i)^{r/m} = \\frac{1}{m}\\cdot\\frac{(1+i)-1}{(1+i)^{1/m}-1} = \\frac{i}{m[(1+i)^{1/m}-1]} = \\frac{i}{i^{(m)}}$$\n故 \\(A_x^{(m)} = \\frac{i}{i^{(m)}} A_x\\)。（当 \\(m\\to\\infty\\) 时极限即为 \\(\\frac{i}{\\delta}A_x = \\bar{A}_x\\)。）',
    rubricPoints: [
      { point: '列出双重求和并用 UDD 得到分时段死亡概率 (1/m)_{k|}q_x', score: 3 },
      { point: '对 j 求等比和并化简出 i / i^(m)', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 4,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第4章第8题',
  },
  {
    id: 6,
    title: '比较定期寿险的趸缴纯保费与自然保费总额',
    question: '某 35 岁投保人购买保额 1000 元、死亡年末给付的 5 年定期寿险（\\(i=6\\%\\)）。解释为什么该保单的**趸缴纯保费**（5.25 元）小于 35–39 岁各年龄的**自然保费之和**（5.96 元）？',
    sampleAnswer: '两者差异源于**两大精算因素的共同作用**（以 35 岁为例，各年自然保费 \\(1000v q_{35+k}\\)，而趸缴纯保费项为 \\(1000 v^{k+1} {}_k p_{35} q_{35+k}\\)）：\n1. **利息贴现因素（\\(v^k < 1\\)）**：自然保费之和是各年保费名义金额简单相加，没有考虑延期支付的时间价值；趸缴纯保费提前在签单日收取并计息积累，故需乘以贴现因子 \\(v^k\\)。\n2. **生存概率因素（\\({}_k p_{35} < 1\\)）**：第 \\(k\\) 年的自然保费只需当年仍存活的投保人缴纳；而趸缴纯保费在签单日由所有 35 岁投保人共同缴纳，前几年死亡者无需再退还对应后续年份的保费成本（即“生存者利益”分摊），故需乘以生存概率 \\({}_k p_{35}\\)。\n因此，除非利率为 0 且此前无死亡，否则趸缴纯保费必然严格小于各年自然保费之和。',
    rubricPoints: [
      { point: '清晰指出利息贴现因子 v^k < 1 的影响', score: 3 },
      { point: '清晰指出生存概率 _k p_x < 1（死亡退出分摊）的影响', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 4,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第4章第2题(3)',
  },
  {
    id: 7,
    title: '证明 \\(a_x\\) 的当期支付与综合支付（阿贝尔求和）等价性',
    question: '用阿贝尔求和（或交换求和次序）证明离散型期初付终身生存年金 \\(\\ddot{a}_x = \\sum_{k=0}^{\\infty} v^k {}_k p_x = \\sum_{k=0}^{\\infty} \\ddot{a}_{\\overline{k+1}|} {}_{k|}q_x\\)。',
    sampleAnswer: '从右侧综合支付技巧式出发，将确定年金展开为逐期之和：\n$$\\sum_{k=0}^{\\infty} \\ddot{a}_{\\overline{k+1}|} {}_{k|}q_x = \\sum_{k=0}^{\\infty} \\left(\\sum_{j=0}^{k} v^j\\right) {}_{k|}q_x$$\n交换双重求和次序（\\(0 \\le j \\le k < \\infty\\)）：\n$$= \\sum_{j=0}^{\\infty} v^j \\left(\\sum_{k=j}^{\\infty} {}_{k|}q_x\\right)$$\n注意到 \\(\\sum_{k=j}^{\\infty} {}_{k|}q_x = \\Pr(K(x) \\ge j) = \\Pr(T(x) > j) = {}_j p_x\\)（即活过 \\(j\\) 岁的概率）。代入即得：\n$$\\sum_{j=0}^{\\infty} v^j {}_j p_x = \\ddot{a}_x$$\n（证毕）',
    rubricPoints: [
      { point: '将 ä_{k+1|} 展开并准确交换二重求和上下限', score: 3 },
      { point: '指出 ∑_{k>=j} _{k|}q_x = _j p_x 完成等式证明', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 5,
    sourceCategory: 'textbook_core',
    sourceLabel: '教材核心 · 第5章核心证明',
  },
  {
    id: 8,
    title: 'UDD 假设下证明 \\(\\ddot{a}_{x:\\overline{n}|}^{(m)} = \\alpha(m)\\ddot{a}_{x:\\overline{n}|} - \\beta(m)(1 - {}_n E_x)\\)',
    question: '在每一年龄内死亡均匀分布（UDD）假设下，利用终身生存年金结论 \\(\\ddot{a}_x^{(m)} = \\alpha(m)\\ddot{a}_x - \\beta(m)\\)，证明 \\(n\\) 年定期期初付生存年金公式 \\(\\ddot{a}_{x:\\overline{n}|}^{(m)} = \\alpha(m)\\ddot{a}_{x:\\overline{n}|} - \\beta(m)(1 - {}_n E_x)\\)。',
    sampleAnswer: '由延期关系可知，\\(n\\) 年定期生存年金等于终身生存年金减去延期 \\(n\\) 年的终身生存年金：\n$$\\ddot{a}_{x:\\overline{n}|}^{(m)} = \\ddot{a}_x^{(m)} - {}_n E_x \\ddot{a}_{x+n}^{(m)}$$\n将已知终身公式分别代入 \\(x\\) 岁和 \\(x+n\\) 岁：\n$$\\begin{aligned}\n\\ddot{a}_{x:\\overline{n}|}^{(m)} &= \\bigl[\\alpha(m)\\ddot{a}_x - \\beta(m)\\bigr] - {}_n E_x \\bigl[\\alpha(m)\\ddot{a}_{x+n} - \\beta(m)\\bigr] \\\\\n&= \\alpha(m)\\bigl(\\ddot{a}_x - {}_n E_x \\ddot{a}_{x+n}\\bigr) - \\beta(m)(1 - {}_n E_x) \\\\\n&= \\alpha(m)\\ddot{a}_{x:\\overline{n}|} - \\beta(m)(1 - {}_n E_x)\n\\end{aligned}$$\n（当 \\(m\\to\\infty\\) 时可得连续形式 \\(\\bar{a}_{x:\\overline{n}|} = \\alpha(\\infty)\\ddot{a}_{x:\\overline{n}|} - \\beta(\\infty)(1 - {}_n E_x)\\)。）',
    rubricPoints: [
      { point: '写出定期年金 = 终身年金 - nE_x * 延期终身年金', score: 3 },
      { point: '合并同类项准确得出 α(m)ä_{x:n|} - β(m)(1 - nE_x)', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 5,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第5章第6题(2)',
  },
  {
    id: 9,
    title: '证明 \\(\\lim_{m\\to\\infty} \\ddot{a}_x^{(m)} = \\bar{a}_x\\) 并说明 \\(\\bar{a}_x \\approx \\ddot{a}_x - \\frac{1}{2}\\)',
    question: '已知 UDD 假设下 \\(\\ddot{a}_x^{(m)} = \\frac{\\delta}{i^{(m)}}\\bar{a}_x\\)（或 \\(\\ddot{a}_x^{(m)} = \\alpha(m)\\ddot{a}_x - \\beta(m)\\)），证明 \\(\\lim_{m\\to\\infty} \\ddot{a}_x^{(m)} = \\bar{a}_x\\)，并利用 Woolhouse 近似说明常用经验近似 \\(\\bar{a}_x \\approx \\ddot{a}_x - \\frac{1}{2}\\) 的来源。',
    sampleAnswer: '1. **极限证明**：因为 \\(\\lim_{m\\to\\infty} i^{(m)} = \\lim_{m\\to\\infty} d^{(m)} = \\delta\\)，所以：\n$$\\lim_{m\\to\\infty} \\ddot{a}_x^{(m)} = \\lim_{m\\to\\infty} \\frac{\\delta}{i^{(m)}}\\bar{a}_x = \\frac{\\delta}{\\delta}\\bar{a}_x = \\bar{a}_x$$\n2. **经验近似来源**：在 \\(\\ddot{a}_x^{(m)} \\approx \\ddot{a}_x - \\frac{m-1}{2m}\\) 中令 \\(m \\to \\infty\\)，得 \\(\\frac{m-1}{2m} \\to \\frac{1}{2}\\)，故有：\n$$\\bar{a}_x \\approx \\ddot{a}_x - \\frac{1}{2}$$\n也可从 \\(\\ddot{a}_x\\) 与 \\(a_x = \\ddot{a}_x - 1\\) 理解：连续给付恰好介于每期期初付和每期期末付的正中间，故取二者平均值 \\(\\frac{\\ddot{a}_x + a_x}{2} = \\ddot{a}_x - \\frac{1}{2}\\)。',
    rubricPoints: [
      { point: '利用 lim i^(m) = δ 完成极限证明', score: 3 },
      { point: '从 m->∞ 或期初/期末平均角度解释 ā_x ≈ ä_x - 1/2', score: 3 },
    ],
    totalPoints: 6,
    chapterId: 5,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第5章第8题(3)(4)',
  },
  {
    id: 10,
    title: '简述毛保费费用分类及投资费用的处理原则',
    question: '简述人寿保险公司在确定毛保费时，费用按**业务功能**与按**相关性**分别如何分类？并说明“投资费用”和“通货膨胀”在定价中如何处理。',
    sampleAnswer: '1. **按业务功能分类（4类）**：\n- **新契约费**：宣传广告、代理佣金、体检及核保出单等首年发生费用；\n- **维持费**：保费收取、保单会计、契约变更及客户联络等续期费用；\n- **营业费**：产品开发、精算、法律、税金及一般行政费用；\n- **理赔费**：理赔调查、辩护与给付办理费用。\n2. **按相关性分类（3类）**：\n- **与保费相关**：按毛保费一定比例计提（如佣金、税金）；\n- **与保额相关**：按保险金额比例计提（如部分体检与理赔费）；\n- **与保单份数相关**：每份保单固定金额（如制单、邮寄与常规维持费）。\n3. **投资费用与通胀处理**：确定附加费用时一般**只考虑保险费用**，投资费用通过**冲减投资收益（即适当降低预定利率）**来体现；同时附加费用测算必须考虑未来通胀对固定费用支出的侵蚀趋势。',
    rubricPoints: [
      { point: '完整列出按业务功能 4 类费用', score: 2 },
      { point: '完整列出按相关性 3 类费用', score: 2 },
      { point: '说明投资费用冲减预定利率以及考虑通胀趋势', score: 3 },
    ],
    totalPoints: 7,
    chapterId: 6,
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第6章（p4-81/83/85）',
  },
];

// ==================== 5. 综合应用与跨章压轴题（5题，整合第4+5+6章） ====================
export const essayQuestions: EssayQuestion[] = [
  {
    id: 1,
    chapterId: 6,
    topicCategory: 'gross-premium-pricing',
    title: '综合定价：分阶段费用表下的半连续终身寿险纯保费与毛保费',
    chapterRange: '第4–6章',
    question: '\\((30)\\) 购买保额为 20000 元的半连续型终身寿险保单（死亡即刻赔付，每年年初缴纳保费，\\(i = 6\\%\\)）。未来保险费用按如下费率表列支：\n\n| 费用阶段 | 每份保单（元） | 每千元保额（元） | 保费百分比（%） |\n|:---|:---:|:---:|:---:|\n| 第 1 年（合计） | 40.5 | 5.0 | 78.0 |\n| 第 2–9 年（续年） | 6.0 | 0.5 | 9.5 |\n| 第 10–15 年（续年） | 6.0 | 0.5 | 8.5 |\n| 第 16 年及以后（续年） | 6.0 | 0.5 | 6.0 |\n| 理赔给付费用（死亡时发生） | 18.0 | 0.1 | — |\n\n已知查表得 \\(\\ddot{a}_{30} = 15.856\\)，\\(\\bar{A}_{30} = \\frac{i}{\\delta}\\frac{M_{30}}{D_{30}} = 0.1055\\)，\\(a_{30:\\overline{14}|} = 9.1767\\)，\\(a_{30:\\overline{8}|} = 6.1648\\)。试求：（1）年缴均衡纯保费；（2）年缴均衡毛保费 \\(G\\)；（3）比较毛保费与纯保费差异并解释首年超额佣金对保单现金流的影响。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: '**（1）年缴均衡纯保费（4分）**\n由半连续型净均衡原则：\n$$20000 P(\\bar{A}_{30}) = 20000 \\frac{\\bar{A}_{30}}{\\ddot{a}_{30}} = 20000 \\times \\frac{0.1055}{15.856} \\approx \\mathbf{133.07}\\text{ 元}$$\n\n**（2）年缴均衡毛保费 \\(G\\)（12分）**\n注意 \\(a_{30} = \\ddot{a}_{30} - 1 = 14.856\\)。将续年按保费百分比提取的费用拆分叠加：\n- 续年全部时期均包含 \\(6\\%G\\)：\\(0.06 G a_{30}\\)\n- 第 2–15 年（共 14 年期末付）额外加收 \\(2.5\\%G\\)：\\(0.025 G a_{30:\\overline{14}|}\\)\n- 第 2–9 年（共 8 年期末付）再额外加收 \\(1.0\\%G\\)：\\(0.010 G a_{30:\\overline{8}|}\\)\n（校验：2–9 年为 \\(6\\%+2.5\\%+1\\%=9.5\\%\\)；10–15 年为 \\(6\\%+2.5\\%=8.5\\%\\)；16+ 年为 \\(6\\%\\)，完全吻合！）\n\n建立签单日毛保费精算等价方程：\n$$\\begin{aligned}\nG\\ddot{a}_{30} &= (20000 + 18 + 0.1\\times 20)\\bar{A}_{30} + (40.5 + 5\\times 20 + 0.78G) \\\\\n&\\quad + (6 + 0.5\\times 20)a_{30} + 0.06G a_{30} + 0.025G a_{30:\\overline{14}|} + 0.01G a_{30:\\overline{8}|}\n\\end{aligned}$$\n移项整理：\n$$\\begin{aligned}\n\\text{右端常数项} &= 20020 \\times 0.1055 + 140.5 + 16 \\times 14.856 \\\\\n&= 2112.11 + 140.5 + 237.696 = 2490.306 \\\\\n\\text{左端 } G \\text{ 系数} &= 15.856 - 0.78 - 0.06(14.856) - 0.025(9.1767) - 0.01(6.1648) \\\\\n&= 15.856 - 0.78 - 0.89136 - 0.22942 - 0.06165 = 13.89357\n\\end{aligned}$$\n故：\n$$G = \\frac{2490.306}{13.89357} \\approx \\mathbf{179.24}\\text{ 元}$$\n（注：原课件 p4-92 将系数括号内的减号错写为加号并算得分母 13.9536、结果 178.47 元，此处已按正确符号重算为分母 **13.89357**、结果 **179.24 元**。）\n\n**（3）结论与现金流分析（4分）**\n年缴毛保费比纯保费高出 **46.17 元**（附加费用占比约 25.8%）。第 1 年实际费用支出高达 \\(140.5 + 0.78 \\times 179.24 = 280.31\\) 元，远超首年收取的 179.24 元，形成典型的**首年新契约费用亏空**，保险公司须依赖续年费差盈余分期摊回。',
    rubric: {
      theory: { desc: '准确求出纯保费 133.07 元与 a_30 = 14.856', score: 4 },
      mechanism: { desc: '正确将分阶段费用比例拆解为 6%+2.5%+1% 的叠加年金并列等价方程', score: 8 },
      practice: { desc: '准确求解分子 2490.306 与分母 13.89357（修正课件符号错误）得到 179.24 元', score: 4 },
      conclusion: { desc: '清晰阐明附加费用水平与首年费用亏空特征', score: 4 },
    },
    sourceCategory: 'prof_bank',
    sourceLabel: '老师课件 · 第6章例4.5（p4-89/90/91/92，已勘误）',
  },
  {
    id: 2,
    chapterId: 6,
    topicCategory: 'solvency-clt',
    title: '综合偿付能力：保险基金与保单组合最小规模（中心极限定理）',
    chapterRange: '第4+6章',
    question: '（1）假设有 100 位相互独立的 \\((x)\\) 岁被保险人都投保保额 10 万元的死亡即刻赔付终身寿险，剩余寿命密度为 \\(f_T(t)=\\mu e^{-\\mu t}\\)（\\(\\mu=0.04\\)），常数利息力 \\(\\delta=0.06\\)。用中心极限定理求最初保险基金至少应有多少，才能以 \\(95\\%\\) 概率保证足额赔付？（\\(z_{0.95}=1.645\\)）\n（2）对于另类完全离散型终身寿险，已知 \\(A_x=0.19, {}^2 A_x=0.064, d=0.057\\)，年缴营业保费为 \\(\\pi_x = 0.019\\)。求保险人至少发行多少份相互独立的保单，才能使总亏损为正的概率不超过 \\(0.05\\)？',
    points: 20,
    totalPoints: 20,
    sampleAnswer: '**（1）100 份保单偿付基金下限（10分）**\n单份保单给付现值 \\(Z = 10 e^{-0.06 T}\\)（单位：万元），在常死力与常利息力下：\n$$\\begin{aligned}\nE(Z) &= 10\\cdot\\frac{\\mu}{\\mu+\\delta} = 10 \\times \\frac{0.04}{0.10} = 4\\text{ 万元} \\\\\nE(Z^2) &= 100\\cdot\\frac{\\mu}{\\mu+2\\delta} = 100 \\times \\frac{0.04}{0.16} = 25 \\\\\n\\operatorname{Var}(Z) &= 25 - 4^2 = 9, \\quad \\operatorname{SD}(Z) = 3\\text{ 万元}\n\\end{aligned}$$\n组合总现值 \\(S = \\sum_{i=1}^{100} Z_i\\) 近似服从 \\(N(400,\\; 100\\times 9)\\)，即标准差 \\(30\\) 万元。要求 \\(\\Pr(S \\le F) = 0.95\\)：\n$$F = E(S) + 1.645\\operatorname{SD}(S) = 400 + 1.645 \\times 30 = \\mathbf{449.35}\\text{ 万元}$$\n（相比 400 万元纯保费总额，需多准备 49.35 万元安全边际。）\n\n**（2）最小发行保单份数（10分）**\n单份保单亏损 \\(L\\) 的期望与方差为：\n$$\\begin{aligned}\n\\ddot{a}_x &= \\frac{1 - 0.19}{0.057} = 14.21053 \\\\\nE(L) &= A_x - \\pi_x \\ddot{a}_x = 0.19 - 0.019 \\times 14.21053 = -0.08 \\\\\n\\operatorname{Var}(L) &= \\bigl({}^2 A_x - A_x^2\\bigr)\\left(1 + \\frac{\\pi_x}{d}\\right)^2 = (0.064 - 0.0361)\\left(1 + \\frac{0.019}{0.057}\\right)^2 \\\\\n&= 0.0279 \\times \\left(\\frac{4}{3}\\right)^2 = 0.0496\n\\end{aligned}$$\n要求 \\(n\\) 份独立保单总亏损 \\(S_n = \\sum_{j=1}^n L_j\\) 满足 \\(\\Pr(S_n > 0) \\le 0.05\\)，即：\n$$\\frac{0 - n(-0.08)}{\\sqrt{n \\times 0.0496}} \\ge 1.645 \\implies \\sqrt{n} \\ge \\frac{1.645\\sqrt{0.0496}}{0.08} = 4.579 \\implies n \\ge 20.97$$\n向上取整得保险人至少应发行 **21 份**保单。',
    rubric: {
      theory: { desc: '准确求出常死力下 E(Z)=4 与 Var(Z)=9', score: 5 },
      mechanism: { desc: '应用中心极限定理算出基金规模 449.35 万元', score: 5 },
      practice: { desc: '准确算出单份离散亏损均值 -0.08 与方差 0.0496', score: 5 },
      conclusion: { desc: '解出 n >= 20.97 并向上取整得至少 21 份', score: 5 },
    },
    sourceCategory: 'prof_bank',
    sourceLabel: '第4章思考题（p2-29）与第6章题库第7题',
  },
  {
    id: 3,
    chapterId: 6,
    topicCategory: 'risk-and-premium',
    title: '亏损分布分位数与风险加载机制综合分析',
    chapterRange: '第3+5+6章',
    question: '某生存函数服从极限年龄 \\(\\omega = 105\\) 的线性模型 \\(s(x) = 1 - \\frac{x}{105}\\)（\\(0\\le x\\le 105\\)），年实际利率 \\(i = 6\\%\\)。现有 \\((50)\\) 购买保额 1000 元的完全离散型终身寿险，年缴保费为 \\(P\\)，签单时亏损随机变量为 \\(L\\)。\n（1）写出 \\(L\\) 关于整值剩余寿命 \\(K(50)\\) 的单调表达式；\n（2）求使 \\(\\Pr(L \\ge 0) = 0.4\\) 的年缴保费 \\(P\\) 的取值范围；\n（3）说明为何当保单盈利概率要求提高时，保费必须高于净均衡纯保费，以及这对保险经营的启示。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: '**（1）亏损随机变量表达（5分）**\n$$L = 1000 v^{K+1} - P\\ddot{a}_{\\overline{K+1}|} = \\left(1000 + \\frac{P}{d}\\right)v^{K+1} - \\frac{P}{d}$$\n其中 \\(K = K(50)\\) 取值为 \\(0, 1, \\dots, 54\\)，因 \\(v < 1\\)，故 \\(L\\) 关于 \\(K\\) **严格单调递减**。\n\n**（2）求 \\(P\\) 的取值范围（11分）**\n在 De Moivre 假设下，\\((50)\\) 的剩余整数年龄共 \\(105 - 50 = 55\\) 个等可能取值，每个概率为 \\(\\Pr(K=k) = \\frac{1}{55}\\)。\n要使 \\(\\Pr(L \\ge 0) = 0.4 = \\frac{22}{55}\\)，由于 \\(L\\) 递减，必须满足：\n- 当 \\(K = 21\\)（第 22 个取值）时，\\(L(21) \\ge 0\\)；\n- 当 \\(K = 22\\)（第 23 个取值）时，\\(L(22) < 0\\)。\n\n代入 \\(d = \\frac{0.06}{1.06} = 0.056604\\)，\\(v = \\frac{1}{1.06}\\)：\n- 上界：\\(1000 v^{22} - P\\ddot{a}_{\\overline{22}|} \\ge 0 \\implies P \\le \\frac{1000 v^{22}}{(1-v^{22})/d} = \\frac{1000 \\times 0.277505}{12.7641} = \\mathbf{21.74}\\) 元\n- 下界：\\(1000 v^{23} - P\\ddot{a}_{\\overline{23}|} < 0 \\implies P > \\frac{1000 v^{23}}{(1-v^{23})/d} = \\frac{1000 \\times 0.261797}{13.0416} = \\mathbf{20.07}\\) 元\n\n因此，所求年缴均衡纯保费的取值范围为：**\\(20.07 < P \\le 21.74\\) 元**。\n\n**（3）精算启示（4分）**\n离散型 \\(K\\) 的不连续性导致 \\(P\\) 落在区间而非单点；对于单份保单，净均衡保费 \\(E(L)=0\\) 时常因左偏长尾风险使 \\(\\Pr(L>0)\\) 偏离 0.5；只有依靠大数定律汇集足够多独立保单并收取合理风险附加，才能兼顾定价竞争力与偿付安全性。',
    rubric: {
      theory: { desc: '正确写出 L 的单调递减表达式', score: 5 },
      mechanism: { desc: '确定 55 个等可能值中临界点为 K=21 与 K=22', score: 6 },
      practice: { desc: '准确算出区间 20.07 < P <= 21.74 元', score: 5 },
      conclusion: { desc: '合理阐释风险加载与大数定律对经营的意义', score: 4 },
    },
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第6章第6题',
  },
  {
    id: 4,
    chapterId: 6,
    topicCategory: 'rate-function-band',
    title: '保单费率函数 \\(R(b)\\) 推导与带状费率设计',
    chapterRange: '第5+6章',
    question: '\\((x)\\) 购买 \\(n\\) 年限期缴费完全离散型终身寿险保单。费用规定：销售佣金为毛保费的 \\(6\\%\\)；税金为毛保费的 \\(4\\%\\)；每份保单第 1 年费用为 30 元，第 2 至第 \\(n\\) 年每年为 5 元；理赔费用每份 15 元。已知 \\(A_x = 0.3\\)，\\(A_{x:\\overline{n}|}^1 = 0.1\\)，\\(A_{x+n} = 0.4\\)，年实际利率 \\(i = 0.06\\)（修正原题库笔误 0.6）。\n（1）推导 \\(\\ddot{a}_{x:\\overline{n}|}\\)；（2）以保额 \\(b\\)（万元）为单位，求保险费率函数 \\(R(b)\\)；（3）解释 \\(R(b)\\) 为何随保额增加而递减及带状费率的实务意义。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: '**（1）求缴费年金精算现值 \\(\\ddot{a}_{x:\\overline{n}|}\\)（6分）**\n利用终身寿险分段关系：\n$$A_x = A_{x:\\overline{n}|}^1 + {}_n E_x A_{x+n} \\implies 0.3 = 0.1 + 0.4\\,{}_n E_x \\implies {}_n E_x = 0.5$$\n因此两全险现值为 \\(A_{x:\\overline{n}|} = 0.1 + 0.5 = 0.6\\)。又 \\(d = \\frac{0.06}{1.06} = 0.056604\\)，故：\n$$\\ddot{a}_{x:\\overline{n}|} = \\frac{1 - A_{x:\\overline{n}|}}{d} = \\frac{1 - 0.6}{0.056604} \\approx \\mathbf{7.0667}$$\n\n**（2）求费率函数 \\(R(b)\\)（10分）**\n设保额为 \\(10000b\\) 元的年缴毛保费为 \\(G(b)\\)，将首年 30 元拆为“超额 25 元 + 每年 5 元”。由等价方程：\n$$G(b)\\ddot{a}_{x:\\overline{n}|} = (10000b + 15)A_x + 25 + 5\\ddot{a}_{x:\\overline{n}|} + 0.10 G(b)\\ddot{a}_{x:\\overline{n}|}$$\n移项得：\n$$G(b) = \\frac{10000b \\times 0.3 + 15 \\times 0.3 + 25 + 5 \\times 7.0667}{0.9 \\times 7.0667} = \\frac{3000b + 64.833}{6.3600}$$\n两端除以 \\(b\\)（每万元保额费率 \\(R(b)=G(b)/b\\)）：\n$$R(b) = \\mathbf{471.70 + \\frac{10.194}{b}}\\text{ 元/万元}$$\n\n**（3）规模效应与带状费率（4分）**\n由于每份保单的固定费用（出单、维持、固定理赔费）不随保额扩大而等比例增长，均摊至每万元保额的费用项 \\(\\frac{10.194}{b}\\) 随 \\(b\\) 增大而严格递减。实务中采用保额分档的带状费率，既能反映大保单的真实成本优势、防止高保额客户补贴小保单，也便于代理人报价与监管备案。',
    rubric: {
      theory: { desc: '利用 A_x = A^1_{x:n|} + nE_x A_{x+n} 准确求得 nE_x = 0.5', score: 3 },
      mechanism: { desc: '由 A_{x:n|}=0.6 准确求得 ä_{x:n|} = 7.0667', score: 3 },
      practice: { desc: '建立毛保费方程并化简出 R(b) = 471.70 + 10.194/b', score: 10 },
      conclusion: { desc: '合理解释固定费用摊薄效应与带状费率意义', score: 4 },
    },
    sourceCategory: 'prof_bank',
    sourceLabel: '老师题库 · 第6章第12题（已勘误 i=0.06）',
  },
  {
    id: 5,
    chapterId: 4,
    topicCategory: 'endowment-variance',
    title: '两年期/\\(n\\) 年期两全险分解、方差及保费返还联立求解',
    chapterRange: '第4+5章',
    question: '（1）设生存函数 \\(s(x)=1-\\frac{x}{100}\\)（\\(0\\le x\\le 100\\)），年实际利率 \\(i=0.10\\)，利用两全险分解公式计算 30 岁 10 年期即刻赔付两全保险 \\(\\bar{A}_{30:\\overline{10}|}\\) 及其给付现值方差 \\(\\operatorname{Var}(Z_3)\\)（已知 \\(\\bar{A}_{30:\\overline{10}|}^1=0.0921, \\operatorname{Var}(Z_1)=0.0553\\)）。\n（2）某 \\(n\\) 年期储蓄（两全）寿险在两个合同下定价如下：合同甲保额 1000 元且死亡时返还趸缴纯保费，其趸缴纯保费为 750 元；合同乙保额 1000 元、生存满 \\(n\\) 年给付 2 倍保额、死亡时返还趸缴纯保费，其趸缴纯保费为 800 元。求单纯 1700 元两全保险（无保费返还、无双倍生存保障）的趸缴纯保费。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: '**（1）两全保险精算现值与方差（10分）**\n10 年期生存保险部分：\n$${}_{10}E_{30} = v^{10} \\cdot {}_{10}p_{30} = 1.1^{-10} \\times \\frac{60}{70} \\approx 0.33047$$\n$$\n\\begin{aligned}\n\\bar{A}_{30:\\overline{10}|} &= \\bar{A}_{30:\\overline{10}|}^1 + {}_{10}E_{30} = 0.0921 + 0.3305 = \\mathbf{0.4226} \\\\\n\\operatorname{Var}(Z_2) &= v^{20}{}_{10}p_{30} - ({}_{10}E_{30})^2 = 1.1^{-20}\\times\\frac{60}{70} - 0.33047^2 \\approx 0.01820\n\\end{aligned}\n$$\n因定期给付与生存给付互斥（\\(Z_1 Z_2 = 0\\)），故：\n$$\\operatorname{Var}(Z_3) = \\operatorname{Var}(Z_1) + \\operatorname{Var}(Z_2) - 2\\bar{A}_{30:\\overline{10}|}^1 \\cdot {}_{10}E_{30} = 0.0553 + 0.01820 - 2(0.0921)(0.33047) \\approx \\mathbf{0.0127}$$\n（明显低于定期险方差，体现了两全保障的对冲稳定性。）\n\n**（2）联立精算方程求解（10分）**\n设 \\(x = A_{x:\\overline{n}|}^1\\)（定期寿险），\\(y = A_{x:\\overline{n}|}^{\\;1}\\)（生存保险）。由两合同精算等价关系：\n$$\\begin{cases}\n1000(x+y) + 750x = 750 \\implies 1750x + 1000y = 750 \\\\\n1000x + 2000y + 800x = 800 \\implies 1800x + 2000y = 800\n\\end{cases}$$\n化简得：\\(x = \\frac{7}{17}\\)，\\(y = \\frac{1}{34}\\)。\n故 1700 元标准两全保险的趸缴纯保费为：\n$$1700(x + y) = 1700\\left(\\frac{14}{34} + \\frac{1}{34}\\right) = 1700 \\times \\frac{15}{34} = \\mathbf{750.00}\\text{ 元}$$',
    rubric: {
      theory: { desc: '准确算出 10E_30 ≈ 0.3305 与两全险精算现值 0.4226', score: 4 },
      mechanism: { desc: '利用 Z_1 Z_2 = 0 正确算出 Var(Z_3) ≈ 0.0127', score: 6 },
      practice: { desc: '正确建立保费返还双方程并解出 x=7/17, y=1/34', score: 7 },
      conclusion: { desc: '求得 1700 元标准两全险保费 750.00 元', score: 3 },
    },
    sourceCategory: 'prof_bank',
    sourceLabel: '第4章例4.4（p2-44/45）与第4章题库第13题',
  },
];

// ==================== 6. 100分期末模考组卷引擎 ====================
function sampleN<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

/**
 * 生成 100 分制《保险精算学》（第1–6章）期末模拟试卷：
 * 名词解释 5×3 (15) + 填空 10×1 (10) + 单选 10×1 (10) + 计算 2×10 (20) + 证明与简答 4题 (6+6+6+7=25) + 综合定价 1×20 (20) = 100 分
 */
export function generateMockExamPaper(): ExamPaper {
  const terms = sampleN(terminologyQuestions, 5);
  const fillIns = sampleN(fillInQuestions, 10);
  const singleChoices = sampleN(singleChoiceQuestions, 10);
  const calculations = sampleN(calculationQuestions, 2);
  const shortsRaw = sampleN(shortAnswerQuestions, 4);
  const shortAnswers = shortsRaw.map((q, idx) => {
    const pts = idx === 3 ? 7 : 6;
    const half = Math.floor(pts / 2);
    return {
      ...q,
      points: pts,
      totalPoints: pts,
      rubricPoints: [
        { point: '核心公式、假定条件或定理陈述准确', score: half },
        { point: '推导步骤严密完整、结论或辨析无遗漏', score: pts - half },
      ],
    };
  });
  const essay = sampleN(essayQuestions, 1)[0];

  return {
    id: `actuarial-exam-${Date.now()}`,
    createdAt: Date.now(),
    durationMinutes: 120,
    terms,
    fillIns,
    singleChoices,
    calculations,
    shortAnswers,
    essay,
    totalPoints: 100,
  };
}
