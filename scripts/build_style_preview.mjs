import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const katex = require('katex');

const ROOT = path.resolve('E:/workspace/actuarial-study-console');
const OUT_DIR = path.join(ROOT, 'style-previews');
const OUT_FILE = path.join(OUT_DIR, 'actuarial-ch4-5styles.html');
const FONTS_DIR = path.join(ROOT, 'public/handbook/fonts');

// 1. Build offline woff2-only KaTeX 0.16.47 CSS pointing to ../public/handbook/fonts/
function buildOfflineKatexCss() {
  const raw = fs.readFileSync(path.join(ROOT, 'node_modules/katex/dist/katex.min.css'), 'utf8');
  const existingFonts = new Set(fs.readdirSync(FONTS_DIR).filter((f) => f.endsWith('.woff2')));
  return raw.replace(/src:[^;}]+/g, (srcDecl) => {
    const match = srcDecl.match(/url\(fonts\/([^)]+\.woff2)\)\s*format\(["']?woff2["']?\)/);
    if (!match) return srcDecl;
    const file = match[1];
    if (!existingFonts.has(file)) {
      throw new Error(`Missing local KaTeX woff2 font: ${file}`);
    }
    return `src:url("../public/handbook/fonts/${file}") format("woff2")`;
  });
}

// 2. Render KaTeX formulas: \[...\] -> display, \(...\) -> inline
function renderMath(html) {
  let displayCount = 0;
  let inlineCount = 0;

  let out = html.replace(/\\\[([\s\S]*?)\\\]/g, (_, tex) => {
    displayCount++;
    return katex.renderToString(tex.trim(), {
      displayMode: true,
      throwOnError: true,
      strict: 'ignore',
    });
  });

  out = out.replace(/\\\(([\s\S]*?)\\\)/g, (_, tex) => {
    inlineCount++;
    return katex.renderToString(tex.trim(), {
      displayMode: false,
      throwOnError: true,
      strict: 'ignore',
    });
  });

  return { html: out, displayCount, inlineCount };
}

// 3. Chapter 4 sample body (ZERO commutation functions; prose & examples strictly separated;
//    all 10 semantic highlight classes from Econometrics handbook applied meaningfully)
const rawBody = String.raw`
<header class="chapter-header">
  <div class="chapter-kicker">第四章 · Chapter 4</div>
  <h1 class="chapter-title">趸缴纯保费</h1>
  <p class="chapter-lead">把“资金时间价值”和“剩余寿命的不确定性”合二为一：用<span class="hl-bg-blue">现值随机变量</span>的期望确定一份保单在签单时刻应一次性收取的纯风险保费。</p>
  <nav class="chapter-outline" aria-label="本章结构">
    <a href="#sec4_1">§4.1 厘定原理</a>
    <a href="#sec4_2">§4.2 死亡即刻赔付</a>
    <a href="#sec4_3">§4.3 死亡年末赔付</a>
    <a href="#sec4_4">§4.4 UDD 换算关系</a>
    <a href="#examples">本章例题精讲</a>
  </nav>
</header>

<details class="hl-legend" open>
  <summary>十色语义高亮图例（沿用计量经济学高亮法则 · 点击可收起）</summary>
  <div class="hl-legend-grid">
    <div class="hl-legend-item"><span class="hl-bg-yellow">明黄底</span> 必背结论 / 核心得分词</div>
    <div class="hl-legend-item"><span class="hl-bg-blue">天蓝底</span> 核心概念 / 险种名称</div>
    <div class="hl-legend-item"><span class="hl-bg-red">浅红底</span> 否定词 / 易错红线 / 勘误</div>
    <div class="hl-legend-item"><span class="hl-bg-green">柔绿底</span> 核心公式结论</div>
    <div class="hl-legend-item"><span class="hl-bg-purple">淡紫底</span> 例题答案与最终数值</div>
    <div class="hl-legend-item"><span class="hl-fg-blue">蓝色字</span> 假设 / 定理 / 模型名</div>
    <div class="hl-legend-item"><span class="hl-fg-teal">青绿字</span> 精算变量 / 基本要素</div>
    <div class="hl-legend-item"><span class="hl-fg-green">翠绿字</span> 成立条件 / 关键边界值</div>
    <div class="hl-legend-item"><span class="hl-fg-orange">橙色字</span> 逻辑机制 / 单调性关系</div>
    <div class="hl-legend-item"><span class="hl-fg-magenta">玫红字</span> 易混概念对比辨析</div>
  </div>
</details>

<div class="part-marker"><span>第一部分 · 正文精讲</span></div>

<!-- ==================== §4.1 ==================== -->
<section class="chapter-sec" id="sec4_1">
  <div class="sec-head">
    <span class="sec-num">04.1</span>
    <h2>趸缴纯保费的厘定原理</h2>
  </div>

  <p>所谓<span class="hl-bg-blue">趸缴纯保费</span>（Net Single Premium，NSP），是指投保人在保单生效时一次性缴清、且<span class="hl-bg-red">不含公司经营费用与利润</span>的纯风险保费。</p>

  <aside class="intuition-note" data-label="字义">
    “趸”读 dǔn，意为整批、一次性的。与后文“期缴保费（按年分期交）”相对，趸缴就是买保险时一次结清。
  </aside>

  <p>在精算定价中，通常设立三条基本假定：</p>
  <ol class="clean-list">
    <li>同性别、同年龄、同时投保的被保险人，其<span class="hl-fg-teal">剩余寿命</span>满足<span class="hl-bg-yellow">独立同分布（i.i.d.）</span>；</li>
    <li>被保险人的剩余寿命分布可由经验生命表或解析生存函数刻画；</li>
    <li>保险公司未来的投资收益率（预定利率 <span class="hl-fg-teal">\(i\)</span> 或利息力 <span class="hl-fg-teal">\(\delta\)</span>）已知且确定。</li>
  </ol>

  <h3>现值随机变量与净均衡原则</h3>
  <p>对现龄 \(x\) 岁的被保险人 \((x)\)，记保险金<span class="hl-fg-teal">给付函数 \(b_t\)</span>（时刻 \(t\) 发生责任事故时的赔付额），<span class="hl-fg-teal">折现函数 \(v_t = v^t = e^{-\delta t}\)</span>。那么保险金折算到保单签单时刻的<span class="hl-bg-blue">现值随机变量</span>定义为：</p>

  <div class="formula-card">
    <div class="eq-row">
      <div class="eq-main">\[ z_t = b_t \cdot v_t \]</div>
      <span class="eq-num">(4.1)</span>
    </div>
  </div>

  <p>根据<span class="hl-bg-yellow">保费净均衡原则</span>，在<span class="hl-fg-blue">大数法则</span>下保险公司收入的保费期望现值应恰好等于未来赔付金的期望现值。因此，趸缴纯保费就是 \(z_t\) 的数学期望（亦称<span class="hl-bg-blue">精算现值</span>）：</p>

  <div class="formula-card">
    <div class="eq-row">
      <div class="eq-main">\[ \mathrm{NSP} = E[z_t] \]</div>
      <span class="eq-num">(4.2)</span>
    </div>
  </div>

  <aside class="intuition-note" data-label="直觉">
    平均来看不赚不赔，只是把“每个人什么时候出险不确定”的个体风险，放到足够大的人群里取平均值。
  </aside>

  <h3>二倍利息力方差法则</h3>
  <p>仅按期望收费无法刻画赔付波动，还需计算方差 \(\mathrm{Var}(z_t) = E[z_t^2] - (E[z_t])^2\)。当保单为定额赔付（<span class="hl-fg-green">\(b_t \in \{0, 1\}\)</span>）时，因 \(0^2 = 0\) 且 \(1^2 = 1\)，分段范围保持不变，只需将折现因子平方：</p>

  <details class="derivation" open>
    <summary><span>推导 · <span class="hl-bg-yellow">二倍利息力方差法则</span></span></summary>
    <div class="derivation-body">
      <p>设现值随机变量在保障期内取 \(v^t = e^{-\delta t}\)，其余时刻取 \(0\)。将其逐段平方：</p>
      \[
      z_t^2 = \begin{cases}
      \bigl(1 \cdot e^{-\delta t}\bigr)^2 = e^{-2\delta t}, & \text{保障期内} \\[4pt]
      0^2 = 0, & \text{保障期外}
      \end{cases}
      \]
      <p>可见 \(E[z_t^2]\) 与 \(E[z_t]\) 的积分区间与<span class="hl-fg-teal">概率密度函数</span>完全相同，唯一区别是将利息力 \(\delta\) 替换为 \(2\delta\)。在符号左上角标上 \(2\) 记作 \({}^2 A\)，即得<span class="hl-bg-green">核心方差公式</span>：</p>
      <div class="formula-card">
        <div class="eq-row">
          <div class="eq-main">\[ \mathrm{Var}(z_t) = {}^2 A - A^2 \]</div>
          <span class="eq-num">(4.3)</span>
        </div>
      </div>
    </div>
  </details>
</section>

<!-- ==================== §4.2 ==================== -->
<section class="chapter-sec" id="sec4_2">
  <div class="sec-head">
    <span class="sec-num">04.2</span>
    <h2>死亡即刻赔付寿险（连续型）</h2>
  </div>

  <p><span class="hl-bg-blue">死亡即刻赔付</span>是指被保险人在保障期内一旦身故，保险公司立即赔付保险金。由于死亡时刻是连续随机变量，赔付等待时间即投保时的<span class="hl-fg-teal">剩余寿命 \(T\)</span>，其<span class="hl-fg-teal">概率密度函数</span>为 \(f_x(t) = {}_t p_x \mu_{x+t}\)（简记 \(f_T(t)\)）。</p>

  <aside class="intuition-note" data-label="符号">
    记号上方加一横杠（如 \(\bar{A}\)）代表<span class="hl-fg-magenta">连续型（即刻赔付）</span>；不加横杠（如 \(A\)）代表<span class="hl-fg-magenta">离散型（年末赔付）</span>。终身险积分上限严格为<span class="hl-fg-teal">剩余寿命上限 \(\omega - x\)</span>，而非绝对极限年龄 \(\omega\)。
  </aside>

  <div class="table-wrap">
    <table class="spec-table">
      <thead>
        <tr>
          <th>险种（保额 1 元）</th>
          <th>精算符号</th>
          <th>现值随机变量 \(z_t\)</th>
          <th>精算现值公式 \(E[z_t]\)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><span class="hl-bg-blue">\(n\) 年定期寿险</span></td>
          <td>\(\bar{A}_{x:\overline{n}|}^{\;1}\)</td>
          <td>\(v^t\;(t \le n);\; 0\;(t > n)\)</td>
          <td>\(\displaystyle\int_0^n e^{-\delta t}\,{}_t p_x \mu_{x+t}\,dt\)</td>
        </tr>
        <tr>
          <td><span class="hl-bg-blue">终身寿险</span></td>
          <td>\(\bar{A}_x\)</td>
          <td>\(v^t\;(t > 0)\)</td>
          <td>\(\displaystyle\int_0^{\omega - x} e^{-\delta t}\,{}_t p_x \mu_{x+t}\,dt\)</td>
        </tr>
        <tr>
          <td><span class="hl-bg-blue">延期 \(m\) 年终身寿险</span></td>
          <td>\({}_{m|}\bar{A}_x\)</td>
          <td>\(0\;(t \le m);\; v^t\;(t > m)\)</td>
          <td>\(\displaystyle\int_m^{\omega - x} e^{-\delta t}\,{}_t p_x \mu_{x+t}\,dt = \bar{A}_x - \bar{A}_{x:\overline{m}|}^{\;1}\)</td>
        </tr>
        <tr>
          <td><span class="hl-bg-blue">\(n\) 年定期生存保险</span></td>
          <td>\(A_{x:\overline{n}|}^{\;\;1}\)</td>
          <td>\(0\;(t < n);\; v^n\;(t \ge n)\)</td>
          <td>\(v^n \cdot {}_n p_x = e^{-\delta n}\,{}_n p_x\)</td>
        </tr>
        <tr>
          <td><span class="hl-bg-blue">\(n\) 年定期两全保险</span></td>
          <td>\(\bar{A}_{x:\overline{n}|}\)</td>
          <td>\(v^t\;(t \le n);\; v^n\;(t > n)\)</td>
          <td>\(\bar{A}_{x:\overline{n}|}^{\;1} + A_{x:\overline{n}|}^{\;\;1}\)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>两全保险的方差：为什么减去协方差项</h3>
  <p>把<span class="hl-bg-blue">\(n\) 年定期两全保险</span>拆解为“\(n\) 年定期寿险（\(z_1\)）”与“\(n\) 年定期生存保险（\(z_2\)）”之和，即 \(z_3 = z_1 + z_2\)。期望直接相加，但方差必须计入两者之间的<span class="hl-fg-orange">负协方差</span>：</p>

  <details class="derivation" open>
    <summary><span>推导 · 互斥风险的方差公式</span></summary>
    <div class="derivation-body">
      <p>被保险人<span class="hl-bg-red">不能同时发生</span>“\(n\) 年内身故”与“活过 \(n\) 年”，因此 \(z_1\) 与 \(z_2\) <span class="hl-fg-orange">互斥（乘积恒为 0）</span>，恒有 \(z_1 \cdot z_2 \equiv 0\)，从而 \(E[z_1 z_2] = 0\)：</p>
      \[
      \begin{aligned}
      \mathrm{Var}(z_3) &= \mathrm{Var}(z_1) + \mathrm{Var}(z_2) + 2\operatorname{Cov}(z_1, z_2) \\
      &= \mathrm{Var}(z_1) + \mathrm{Var}(z_2) + 2\bigl(E[z_1 z_2] - E[z_1]E[z_2]\bigr)
      \end{aligned}
      \]
      <div class="formula-card">
        <div class="eq-row">
          <div class="eq-main">\[ \mathrm{Var}(z_3) = \mathrm{Var}(z_1) + \mathrm{Var}(z_2) - 2\,\bar{A}_{x:\overline{n}|}^{\;1} A_{x:\overline{n}|}^{\;\;1} \]</div>
          <span class="eq-num">(4.4)</span>
        </div>
      </div>
    </div>
  </details>

  <aside class="intuition-note" data-label="直觉">
    <span class="hl-fg-magenta">死与生互相兜底</span>：两种事件不会同时触发，所以合在一起买两全险，总赔付的波动反而比各自单独算小得多。
  </aside>

  <h3>递减 \(n\) 年定期寿险</h3>
  <p>若保额随时间递减（<span class="hl-fg-green">\(t > n\) 时给付 \(0\)</span>），只需将递减给付函数 \(b_t\) 代入期望积分：</p>
  <ul class="clean-list">
    <li><strong>一年递减一次</strong>（第 \(k\) 年给付 \(n-k+1\)）：
      <div class="eq-main">\[ (D\bar{A})_{x:\overline{n}|}^{\;1} = \sum_{k=1}^{n} (n - k + 1)\int_{k-1}^{k} v^t\,{}_t p_x \mu_{x+t}\,dt \]</div>
    </li>
    <li><strong>连续递减</strong>（时刻 \(t\) 给付 \(n-t\)）：
      <div class="eq-main">\[ (\overline{D}\bar{A})_{x:\overline{n}|}^{\;1} = \int_0^n (n - t) v^t\,{}_t p_x \mu_{x+t}\,dt \]</div>
    </li>
  </ul>

  <h3>纯生存保险的方差与“分位数反号”</h3>
  <p>对于 \(n\) 年定期生存保险，\(z_t\) 仅取 \(v^n\)（概率 \({}_n p_x\)）和 \(0\)（概率 \({}_n q_x\)），故：</p>
  <div class="formula-card">
    <div class="eq-row">
      <div class="eq-main">\[ \mathrm{Var}(z_t) = v^{2n}\,{}_n p_x - \bigl(v^n\,{}_n p_x\bigr)^2 = v^{2n}\,{}_n p_x (1 - {}_n p_x) \]</div>
      <span class="eq-num">(4.5)</span>
    </div>
  </div>
  <p>用<span class="hl-fg-blue">分位数法</span>求满足 \(\Pr(z_t \le \xi_\alpha) = \alpha\) 的 \(\xi_\alpha\) 时，两边取自然对数得 \(T \ln v \le \ln \xi_\alpha\)。因折现因子满足 <span class="hl-fg-green">\(0 < v < 1\)</span>，故 \(\ln v = -\delta < 0\)，两侧同除以负数时<span class="hl-bg-red">不等号必须反转</span>：</p>
  <div class="formula-card">
    <div class="eq-row">
      <div class="eq-main">\[ \Pr(v^T \le \xi_\alpha) = \Pr\!\left(T \ge \frac{\ln \xi_\alpha}{\ln v}\right) = \int_{\frac{\ln \xi_\alpha}{\ln v}}^{\omega - x} f_x(t)\,dt = \alpha \]</div>
      <span class="eq-num">(4.6)</span>
    </div>
  </div>

  <aside class="intuition-note" data-label="直觉">
    \(v^T\) 是 \(T\) 的<span class="hl-fg-orange">严格单调递减</span>函数：活得越久（\(T\) 越大），那 1 元折算到现在越不值钱。所以“赔付现值不超过门槛”，等价于“活得足够久”。
  </aside>
</section>

<!-- ==================== §4.3 ==================== -->
<section class="chapter-sec" id="sec4_3">
  <div class="sec-head">
    <span class="sec-num">04.3</span>
    <h2>死亡年末赔付寿险（离散型）</h2>
  </div>

  <p><span class="hl-bg-blue">死亡年末赔付</span>假定保险金统一在死亡所在保单年度的年末支付。此时等待时间变为离散随机变量“<span class="hl-fg-teal">整值剩余寿命 \(K(x)\)</span> 加 1”，即 \(K(x) + 1\)（\(K(x) = k \in \{0, 1, 2, \dots\}\) 表示在 \(x+k\) 至 \(x+k+1\) 岁之间身故）。</p>

  <p>离散化正好与生命表的整数年龄概率对齐：\(P(K(x) = k) = {}_{k|}q_x = {}_k p_x q_{x+k} = d_{x+k}/l_x\)。于是<span class="hl-fg-magenta">连续（积分）转化为离散（求和）</span>：</p>

  <div class="formula-card">
    <div class="eq-row">
      <div class="eq-main">\[ A_{x:\overline{n}|}^{\;1} = E[z_k] = \sum_{k=0}^{n-1} v^{k+1}\,{}_k p_x q_{x+k} = \frac{1}{l_x}\sum_{k=0}^{n-1} v^{k+1} d_{x+k} \]</div>
      <span class="eq-num">(4.7)</span>
    </div>
  </div>

  <aside class="intuition-note" data-label="均衡">
    把式 (4.7) 两边同乘 \(l_x\)，左边 \(l_x A_{x:\overline{n}|}^{\;1}\) 是总保费收入，右边 \(\sum v^{k+1} d_{x+k}\) 是未来 \(n\) 年死亡赔付总现值——直接体现<span class="hl-bg-yellow">保费净均衡原则</span>。
  </aside>

  <div class="table-wrap">
    <table class="spec-table">
      <thead>
        <tr>
          <th>险种（死亡年末付，保额 1 元）</th>
          <th>符号</th>
          <th>趸缴纯保费公式</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>\(n\) 年定期寿险</td>
          <td>\(A_{x:\overline{n}|}^{\;1}\)</td>
          <td>\(\displaystyle\sum_{k=0}^{n-1} v^{k+1}\,{}_k p_x q_{x+k}\)</td>
        </tr>
        <tr>
          <td>终身寿险</td>
          <td>\(A_x\)</td>
          <td>\(\displaystyle\sum_{k=0}^{\omega - x - 1} v^{k+1}\,{}_k p_x q_{x+k}\)</td>
        </tr>
        <tr>
          <td>延期 \(m\) 年终身寿险</td>
          <td>\({}_{m|}A_x\)</td>
          <td>\(A_x - A_{x:\overline{m}|}^{\;1} = \displaystyle\sum_{k=m}^{\omega - x - 1} v^{k+1}\,{}_k p_x q_{x+k}\)</td>
        </tr>
        <tr>
          <td>\(n\) 年期两全保险</td>
          <td>\(A_{x:\overline{n}|}\)</td>
          <td>\(A_{x:\overline{n}|}^{\;1} + A_{x:\overline{n}|}^{\;\;1}\)</td>
        </tr>
        <tr>
          <td>递增终身寿险（第 \(k\) 年赔 \(k\) 元）</td>
          <td>\((IA)_x\)</td>
          <td>\(\displaystyle\sum_{k=1}^{\omega - x} k\,v^k\,{}_{k-1}p_x q_{x+k-1}\)</td>
        </tr>
        <tr>
          <td>递减 \(n\) 年定期寿险</td>
          <td>\((DA)_{x:\overline{n}|}^{\;1}\)</td>
          <td>\(\displaystyle\sum_{k=1}^{n} (n - k + 1)\,v^k\,{}_{k-1}p_x q_{x+k-1}\)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <aside class="errata-note" data-label="勘误">
    <span class="hl-bg-red">原课件误印</span>：部分汇总表中递增与递减公式将死亡概率下标写作 \(q_{x+k}\)。按第 \(k\) 保单年度对应区间 \([x+k-1,\, x+k)\) 核对，严格下标应为 \(q_{x+k-1}\)。
  </aside>

  <h3>生存者利益（生者利）</h3>
  <p>做一组<span class="hl-fg-magenta">银行储蓄 vs 纯生存保险</span>的对照：若同样希望在 \(n\) 年后拿到 1 万元，银行储蓄需期初存入 \(10000\,v^n\)，而纯生存保险仅需缴纳 \(10000\,v^n\,{}_n p_x\)（因 <span class="hl-fg-green">\({}_n p_x < 1\)</span>，保费更少）。因为保险期内身故者不领生存金、也不退还保费，其资金留存下来由到期幸存者共同分享——这部分收益称为<span class="hl-bg-yellow">生存者利益</span>（简称“生者利”）。</p>
</section>

<!-- ==================== §4.4 ==================== -->
<section class="chapter-sec" id="sec4_4">
  <div class="sec-head">
    <span class="sec-num">04.4</span>
    <h2>死亡即付与年末赔付的关系（UDD 假设）</h2>
  </div>

  <p>生命表只给出整数年龄数据，故先算离散 \(A_x\) 最方便；但实务中多为死亡即刻赔付（\(\bar{A}_x\)）。在<span class="hl-fg-blue">UDD 假设</span>（分数年龄内死亡均匀分布）下，二者满足简洁的比例换算关系。</p>

  <details class="derivation" open>
    <summary><span>推导 · 证明 \(\bar{A}_x = \frac{i}{\delta} A_x\)（两种视角）</span></summary>
    <div class="derivation-body">
      <p><strong>前置条件</strong>：① <span class="hl-fg-green">\(v_t = v^t\)</span>（常数利率，\(\delta = -\ln v\)）；② 给付额仅依赖死亡所在整年 \(K+1\)，与年内具体时刻无关。</p>
      <p><strong>证法一（逐年拆分积分）</strong>：令 \(t = k + s\)（\(k\) 为整年数，\(s \in [0, 1)\) 为年内小数部分）。在 <span class="hl-fg-blue">UDD 假设</span>下，\({}_s p_{x+k} = 1 - s q_{x+k}\)、\(\mu_{x+k+s} = \frac{q_{x+k}}{1 - s q_{x+k}}\)，相乘消去分母得 \({}_s p_{x+k}\mu_{x+k+s} = q_{x+k}\)：</p>
      \[
      \begin{aligned}
      \bar{A}_x &= \sum_{k=0}^{\omega - x - 1} \int_0^1 v^{k+s}\,{}_k p_x\,{}_s p_{x+k}\mu_{x+k+s}\,ds \\
      &= \sum_{k=0}^{\omega - x - 1} v^{k+1}\,{}_k p_x q_{x+k} \cdot \int_0^1 v^{s-1}\,ds
      \end{aligned}
      \]
      <p>计算尾部常数积分（利用 \(v = e^{-\delta}\)、\(\frac{1}{v} = 1 + i\)）：</p>
      \[
      \int_0^1 v^{s-1}\,ds = \frac{1}{v}\left[\frac{e^{-\delta s}}{-\delta}\right]_0^1 = (1 + i)\cdot\frac{1 - v}{\delta} = \frac{i}{\delta}
      \]
      <div class="formula-card">
        <div class="eq-row">
          <div class="eq-main">\[ \bar{A}_x = \frac{i}{\delta} A_x, \qquad \bar{A}_{x:\overline{n}|}^{\;1} = \frac{i}{\delta} A_{x:\overline{n}|}^{\;1} \]</div>
          <span class="eq-num">(4.8)</span>
        </div>
      </div>
      <p><strong>证法二（随机变量分解）</strong>：记 \(T = K + S\)。UDD 下 \(K\) 与 \(S \sim U(0,1)\) 相互独立，故 \(E[v^T] = E[v^{K+1}]\cdot E[v^{S-1}] = A_x \cdot \frac{i}{\delta}\)。</p>
    </div>
  </details>

  <aside class="intuition-note" data-label="直觉">
    死亡即刻赔付平均比年末赔付<span class="hl-fg-orange">提前约半年</span>，少赚半年利息，所以保费略高；因子 \(\frac{i}{\delta} \approx 1 + \frac{i}{2}\) 正好补齐这半年利息（<span class="hl-fg-green">\(i = 6\%\)</span> 时为 <span class="hl-fg-green">\(1.029709\)</span>）。
  </aside>

  <aside class="errata-note" data-label="提醒">
    计算<span class="hl-bg-blue">两全保险</span>时，<span class="hl-bg-yellow">仅对死亡给付部分乘</span> \(\frac{i}{\delta}\)，满期生存给付本来就在第 \(n\) 年末发放，<span class="hl-bg-red">不要乘 i/δ</span>：\(\bar{A}_{x:\overline{n}|} = \frac{i}{\delta} A_{x:\overline{n}|}^{\;1} + A_{x:\overline{n}|}^{\;\;1}\)。
  </aside>
</section>

<!-- ==================== PART II: 章末例题 ==================== -->
<section class="examples-section" id="examples">
  <div class="part-marker examples-marker"><span>第二部分 · 本章例题精讲</span></div>
  <p class="examples-intro">以下例题均选自本章随堂课件，统一收拢在章末，便于通读正文概念与公式后集中演练。</p>

  <!-- 例 4.1 & 4.4 -->
  <article class="example-item" id="ex4_1">
    <div class="ex-header">
      <span class="ex-badge">例 4.1 &amp; 4.4</span>
      <h3><span class="hl-fg-blue">De Moivre 模型</span>下的定期寿险与两全保险（期望与方差）</h3>
    </div>
    <p class="ex-stem">设生存函数 \(S(x) = 1 - \dfrac{x}{100}\)（<span class="hl-fg-green">\(0 \le x \le 100\)</span>），年利率 \(i = 0.1\)，投保年龄 \(x = 30\)，期限 \(n = 10\) 年，保额 1 元，死亡即刻赔付。求：（1）\(\bar{A}_{30:\overline{10}|}^{\;1}\) 及定期寿险方差；（2）\(\bar{A}_{30:\overline{10}|}\) 及两全保险方差。</p>

    <div class="ex-solution">
      <div class="ex-step">
        <span class="step-tag">第 1 步</span>
        <div>
          <p>确定 \((30)\) 岁的<span class="hl-fg-teal">概率密度函数</span>：\(\omega - x = 100 - 30 = 70\)，\(f_{30}(t) = -\dfrac{S'(30+t)}{S(30)} = \dfrac{1}{70}\)（\(0 \le t \le 70\)）。</p>
        </div>
      </div>
      <div class="ex-step">
        <span class="step-tag">第 2 步</span>
        <div>
          <p>按式 (4.3) 计算 10 年定期寿险期望与方差（\(v = 1.1^{-1}\)，\((1.1^{-t})^2 = 1.21^{-t}\)）：</p>
          \[
          \begin{aligned}
          \bar{A}_{30:\overline{10}|}^{\;1} &= \int_0^{10} 1.1^{-t} \cdot \frac{1}{70}\,dt = \frac{1 - 1.1^{-10}}{70 \ln 1.1} \approx 0.0921 \\[4pt]
          {}^2\bar{A}_{30:\overline{10}|}^{\;1} &= \int_0^{10} 1.21^{-t} \cdot \frac{1}{70}\,dt = \frac{1 - 1.21^{-10}}{70 \ln 1.21} \approx 0.0638 \\[4pt]
          \mathrm{Var}(z_1) &= 0.0638 - 0.0921^2 \approx 0.0553
          \end{aligned}
          \]
        </div>
      </div>
      <div class="ex-step">
        <span class="step-tag">第 3 步</span>
        <div>
          <p>计算 10 年纯生存险（式 4.5）及两全险组合（式 4.4，注意<span class="hl-fg-orange">减去负协方差项</span>）：</p>
          \[
          \begin{aligned}
          A_{30:\overline{10}|}^{\;\;1} &= 1.1^{-10} \cdot \frac{60}{70} \approx 0.3305, \qquad \mathrm{Var}(z_2) = 1.1^{-20} \cdot \frac{60}{70} - 0.3305^2 \approx 0.0182 \\[4pt]
          \bar{A}_{30:\overline{10}|} &= 0.0921 + 0.3305 = 0.4226 \\[4pt]
          \mathrm{Var}(z_3) &= 0.0553 + 0.0182 - 2 \times 0.0921 \times 0.3305 \approx 0.0126
          \end{aligned}
          \]
        </div>
      </div>
      <div class="ans-block">
        <strong>答案：</strong>定期寿险 <span class="hl-bg-purple">\(0.0921\)</span>（方差 <span class="hl-bg-purple">\(0.0553\)</span>）；两全保险 <span class="hl-bg-purple">\(0.4226\)</span>（方差 <span class="hl-bg-purple">\(0.0126\)</span>）。
      </div>
    </div>
  </article>

  <!-- 例 4.2 -->
  <article class="example-item" id="ex4_2">
    <div class="ex-header">
      <span class="ex-badge">例 4.2</span>
      <h3>均匀分布终身寿险：期望、方差与 90% 分位数 \(\xi_{0.9}\)</h3>
    </div>
    <p class="ex-stem">\((x)\) 投保保额 1 元的死亡即刻赔付终身寿险，剩余寿命密度 \(f_T(t) = \dfrac{1}{60}\)（<span class="hl-fg-green">\(0 < t \le 60\)</span>）。求：（1）\(\bar{A}_x\)；（2）\(\mathrm{Var}(z_t)\)；（3）满足 \(\Pr(z_t \le \xi_{0.9}) = 0.9\) 的 \(\xi_{0.9}\)。</p>

    <div class="ex-solution">
      <div class="ex-step">
        <span class="step-tag">（1）（2）</span>
        <div>
          \[
          \bar{A}_x = \int_0^{60} e^{-\delta t}\cdot\frac{1}{60}\,dt = \frac{1 - e^{-60\delta}}{60\delta}, \qquad
          \mathrm{Var}(z_t) = \frac{1 - e^{-120\delta}}{120\delta} - \left(\frac{1 - e^{-60\delta}}{60\delta}\right)^2
          \]
          <p class="ex-note"><span class="hl-bg-red">原课件误印</span>：分子误印为 \(1 - e^{60\delta}\) 与 \(1 - e^{120\delta}\)（漏了负号，会导致结果变为负数）。</p>
        </div>
      </div>
      <div class="ex-step">
        <span class="step-tag">（3）</span>
        <div>
          <p>按式 (4.6) 取对数并除以负数 \(\ln v = -\delta < 0\)（<span class="hl-bg-red">不等号必须反转</span>）；因 \(t > 60\) 时密度为 \(0\)，积分上限截断到 \(60\)：</p>
          \[
          \Pr\!\left(T \ge \frac{\ln \xi_{0.9}}{\ln v}\right) = \int_{\frac{\ln \xi_{0.9}}{\ln v}}^{60} \frac{1}{60}\,dt = \frac{60 - \frac{\ln \xi_{0.9}}{\ln v}}{60} = 0.9
          \]
          <p>解得 \(\dfrac{\ln \xi_{0.9}}{\ln v} = 6 \implies \ln \xi_{0.9} = 6 \ln v = \ln(v^6)\)。</p>
        </div>
      </div>
      <div class="ans-block">
        <strong>答案：</strong>\(\xi_{0.9} =\) <span class="hl-bg-purple">\(v^6 = e^{-6\delta}\)</span>。
      </div>
    </div>
  </article>

  <!-- 例 4.3 -->
  <article class="example-item" id="ex4_3">
    <div class="ex-header">
      <span class="ex-badge">例 4.3</span>
      <h3><span class="hl-fg-blue">常死亡力模型</span>：延期 10 年终身寿险与中位数 \(\xi_{0.5}\)</h3>
    </div>
    <p class="ex-stem">\((x)\) 投保延期 10 年、保额 1 元的死亡即刻赔付终身寿险。已知 \(\delta = 0.06\)，\(S(x) = e^{-0.04x}\)（<span class="hl-fg-green">\(x \ge 0\)</span>）。求：（1）\({}_{10|}\bar{A}_x\)；（2）\(\mathrm{Var}(z_t)\)；（3）中位数 \(\xi_{0.5}\)。</p>

    <div class="ex-solution">
      <div class="ex-step">
        <span class="step-tag">（1）（2）</span>
        <div>
          <p>由 \(S(x) = e^{-0.04x}\) 得常死亡力 \(\mu = 0.04\)，密度函数 \(f_T(t) = 0.04 e^{-0.04t}\)（\(t \ge 0\)）：</p>
          \[
          \begin{aligned}
          {}_{10|}\bar{A}_x &= \int_{10}^{\infty} e^{-0.06t}\cdot 0.04 e^{-0.04t}\,dt = 0.4 e^{-1} \approx 0.1472 \\[4pt]
          {}_{10|}^2\bar{A}_x &= \int_{10}^{\infty} e^{-0.12t}\cdot 0.04 e^{-0.04t}\,dt = 0.25 e^{-1.6} \approx 0.0505 \\[4pt]
          \mathrm{Var}(z_t) &= 0.0505 - 0.1472^2 \approx 0.0288
          \end{aligned}
          \]
        </div>
      </div>
      <div class="ex-step">
        <span class="step-tag">（3）</span>
        <div>
          <p>先检验零点概率质量：<span class="hl-fg-green">\(P(Z = 0) = P(T \le 10) = 1 - e^{-0.4} = 0.32968 < 0.5\)</span>（<span class="hl-bg-red">原课件误印</span>为 \(1 - e^4\)），故 \(\xi_{0.5} > 0\)，且：</p>
          \[
          P(0 < Z \le \xi_{0.5}) = 0.5 - 0.32968 = 0.17032
          \]
          <p>记 \(h = \dfrac{\ln \xi_{0.5}}{-0.06}\)，则 \(P(T \ge h) = e^{-0.04 h} = e^{\frac{2}{3}\ln \xi_{0.5}} = \xi_{0.5}^{2/3} = 0.17032\)。</p>
        </div>
      </div>
      <div class="ans-block">
        <strong>答案：</strong>\({}_{10|}\bar{A}_x \approx\) <span class="hl-bg-purple">\(0.1472\)</span>，\(\mathrm{Var}(z_t) \approx\) <span class="hl-bg-purple">\(0.0288\)</span>，\(\xi_{0.5} = 0.17032^{3/2} \approx\) <span class="hl-bg-purple">\(0.0703\)</span>。
      </div>
    </div>
  </article>

  <!-- 例 4.8 -->
  <article class="example-item" id="ex4_8">
    <div class="ex-header">
      <span class="ex-badge">例 4.8</span>
      <h3><span class="hl-fg-blue">UDD 假设</span>下计算死亡即付两全保险</h3>
    </div>
    <p class="ex-stem">\((35)\) 岁投保 5 年期两全保险，保额 1 万元，死亡即刻给付，年利率 <span class="hl-fg-green">\(i = 6\%\)</span>。已知年末付定期寿险部分 \(10000 A_{35:\overline{5}|}^{\;1} = 55.25\) 元，纯生存险部分 \(10000 A_{35:\overline{5}|}^{\;\;1} = 7425.51\) 元。求该死亡即付两全保险的趸缴纯保费。</p>

    <div class="ex-solution">
      <div class="ex-step">
        <span class="step-tag">第 1 步</span>
        <div>
          <p>计算 UDD 调整系数：\(\dfrac{i}{\delta} = \dfrac{0.06}{\ln 1.06} =\) <span class="hl-fg-green">\(1.029709\)</span>。</p>
        </div>
      </div>
      <div class="ex-step">
        <span class="step-tag">第 2 步</span>
        <div>
          <p><span class="hl-bg-yellow">仅对死亡给付部分乘</span> \(\dfrac{i}{\delta}\)，满期生存给付部分<span class="hl-bg-red">不要乘 i/δ</span>：</p>
          \[
          10000\bar{A}_{35:\overline{5}|} = 1.029709 \times 55.25 + 7425.51 = 56.89 + 7425.51 = 7482.40\text{ 元}
          \]
        </div>
      </div>
      <div class="ans-block">
        <strong>答案：</strong>死亡即付两全保险趸缴纯保费为 <span class="hl-bg-purple">\(7482.40\) 元</span>。
      </div>
    </div>
  </article>
</section>
`;

const { html: renderedBody, displayCount, inlineCount } = renderMath(rawBody);
const katexCss = buildOfflineKatexCss();

const stylesCss = `
/* ==================== 通用基础与顶部单行切换栏 ==================== */
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
html, body { margin: 0; padding: 0; max-width: 100%; overflow-x: clip; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }

.style-switcher {
  position: sticky; top: 0; z-index: 100;
  background: rgba(250, 250, 249, 0.94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e5e7eb;
  padding: 9px 16px;
}
.switcher-inner {
  max-width: 1180px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: nowrap;
}
.switcher-meta {
  display: flex; align-items: baseline; gap: 10px; min-width: 0; overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
}
.switcher-title { font-size: 13px; font-weight: 700; color: #18181b; white-space: nowrap; }
.switcher-desc { font-size: 12px; color: #71717a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.switcher-btns { display: flex; align-items: center; gap: 6px; overflow-x: auto; max-width: 100%; flex-shrink: 0; }
.sw-btn {
  appearance: none; border: 1px solid #d4d4d8; background: #ffffff; color: #3f3f46;
  border-radius: 7px; padding: 5px 10px; font-size: 12.5px; cursor: pointer; white-space: nowrap;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.sw-btn:hover { border-color: #71717a; color: #18181b; }
.sw-btn.active { background: #18181b; border-color: #18181b; color: #ffffff; font-weight: 600; }

/* 通用 KaTeX / 布局防溢出 */
.rail-toc { display: none; }
.katex { font-size: 1.04em; }
.katex-display { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding: 2px 0; }
.eq-main { min-width: 0; max-width: 100%; overflow-x: auto; overflow-y: hidden; flex: 1; }
.eq-main .katex-display { margin: 0.25em 0; }
.eq-row { display: flex; align-items: center; gap: 16px; max-width: 100%; }
.eq-num { font-variant-numeric: tabular-nums; white-space: nowrap; flex-shrink: 0; }
.table-wrap { width: 100%; max-width: 100%; overflow-x: auto; margin: 22px 0; -webkit-overflow-scrolling: touch; }
.spec-table { width: 100%; border-collapse: collapse; min-width: 520px; }
.spec-table .katex { font-size: 0.97em; }
.derivation { max-width: 100%; min-width: 0; }
.derivation > summary { list-style: none; cursor: pointer; }
.derivation > summary::-webkit-details-marker { display: none; }
.derivation-body { min-width: 0; max-width: 100%; overflow-x: auto; }
.ex-step, .ex-step > div, .clean-list, .clean-list li,
.chapter-sec, .examples-section, .example-item, .ex-solution, .doc-shell, .page-layout {
  min-width: 0; max-width: 100%;
}
.clean-list { padding-left: 1.4em; }
.clean-list li { margin-bottom: 10px; overflow-wrap: break-word; }
.hl-legend > summary { cursor: pointer; list-style: none; }
.hl-legend > summary::-webkit-details-marker { display: none; }
[id] { scroll-margin-top: 72px; }
.doc-shell { position: relative; }

/* 默认计量经济学 10 色语义高亮（Style 1/3/5 原色基准） */
.hl-bg-yellow { background-color: #fef08a; color: #111827; padding: 1px 4px; border-radius: 3px; font-weight: 600; }
.hl-bg-blue   { background-color: #dbeafe; color: #1e3a8a; padding: 1px 4px; border-radius: 3px; font-weight: 600; }
.hl-bg-red    { background-color: #fee2e2; color: #991b1b; padding: 1px 4px; border-radius: 3px; font-weight: 700; }
.hl-bg-green  { background-color: #dcfce7; color: #14532d; padding: 1px 4px; border-radius: 3px; font-weight: 600; }
.hl-bg-purple { background-color: #f3e8ff; color: #581c87; padding: 1px 4px; border-radius: 3px; font-weight: 700; }

.hl-fg-blue    { color: #1d4ed8; font-weight: 600; }
.hl-fg-green   { color: #047857; font-weight: 600; }
.hl-fg-orange  { color: #c2410c; font-weight: 500; }
.hl-fg-magenta { color: #be185d; font-weight: 600; }
.hl-fg-teal    { color: #0f766e; font-weight: 500; }

.hl-legend {
  margin: 0 0 32px;
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fafafa;
  font-size: 12.5px;
  line-height: 1.7;
  color: #4b5563;
}
.hl-legend > summary { font-weight: 600; color: #374151; }
.hl-legend-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 6px 14px;
  margin-top: 10px;
}

.formula-card {
  background: #f2fbf5;
  border-left: 3px solid #15803d;
  padding: 10px 18px;
  margin: 20px 0;
  border-radius: 0 6px 6px 0;
}
.ans-block {
  background: #f7f1ff;
  border-left: 3px solid #7c3aed;
  color: #4c1d95;
  padding: 10px 16px;
  margin-top: 16px;
  border-radius: 0 6px 6px 0;
  font-size: 14.5px;
}

/* ==================== STYLE 1：计量精粹 · 舒展纸感版 ==================== */
html[data-style="1"] body {
  background: #f3f4f6; color: #1f2937;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 15.5px; line-height: 2.0;
}
html[data-style="1"] .doc-shell {
  max-width: 820px; margin: 32px auto 80px; background: #ffffff;
  padding: 58px 64px 72px; border: 1px solid #e5e7eb; border-radius: 10px;
}
html[data-style="1"] .chapter-header { border-bottom: 2px solid #1e3a8a; padding-bottom: 22px; margin-bottom: 30px; }
html[data-style="1"] .chapter-kicker { font-size: 12px; font-weight: 700; letter-spacing: 0.12em; color: #1d4ed8; margin-bottom: 8px; }
html[data-style="1"] .chapter-title { font-size: 32px; font-weight: 700; margin: 0 0 12px; color: #0f172a; }
html[data-style="1"] .chapter-lead { margin: 0 0 18px; color: #475569; font-size: 15px; }
html[data-style="1"] .chapter-outline { display: flex; flex-wrap: wrap; gap: 14px; font-size: 13px; }
html[data-style="1"] .chapter-outline a { color: #1e40af; text-decoration: none; border-bottom: 1px dotted #93c5fd; }
html[data-style="1"] .part-marker { text-align: center; font-size: 12px; letter-spacing: 0.18em; color: #64748b; margin: 14px 0 24px; }
html[data-style="1"] .chapter-sec { margin-top: 52px; }
html[data-style="1"] .sec-head { display: flex; align-items: baseline; gap: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 20px; }
html[data-style="1"] .sec-num { font-family: Consolas, monospace; font-size: 14px; font-weight: 700; color: #1d4ed8; }
html[data-style="1"] .sec-head h2 { margin: 0; font-size: 21px; font-weight: 700; color: #0f172a; }
html[data-style="1"] h3 { font-size: 16px; font-weight: 700; color: #1e3a8a; margin: 32px 0 12px; }
html[data-style="1"] p { margin: 0 0 18px; }
html[data-style="1"] .eq-num { font-size: 13px; color: #64748b; }
html[data-style="1"] .intuition-note {
  margin: 18px 0 22px 14px; padding: 2px 0 2px 14px;
  border-left: 2px solid #cbd5e1; color: #475569; font-size: 14.2px; line-height: 1.88;
}
html[data-style="1"] .intuition-note::before { content: attr(data-label) "："; font-weight: 700; color: #334155; }
html[data-style="1"] .errata-note {
  margin: 18px 0 22px 14px; padding: 2px 0 2px 14px;
  border-left: 2px solid #ef4444; color: #7f1d1d; font-size: 14px; line-height: 1.82;
}
html[data-style="1"] .errata-note::before { content: attr(data-label) "："; font-weight: 700; color: #991b1b; }
html[data-style="1"] .derivation { margin: 22px 0; padding: 12px 18px; background: #f8fafc; border-radius: 6px; border: 1px solid #e2e8f0; }
html[data-style="1"] .derivation > summary { font-weight: 700; color: #0f172a; font-size: 14.5px; margin-bottom: 10px; }
html[data-style="1"] .spec-table th { border-top: 1.5px solid #1e3a8a; border-bottom: 1px solid #94a3b8; padding: 10px; font-size: 13.5px; text-align: left; }
html[data-style="1"] .spec-table td { padding: 11px 10px; font-size: 13.8px; border-bottom: 1px solid #e2e8f0; }
html[data-style="1"] .spec-table tbody tr:last-child td { border-bottom: 1.5px solid #1e3a8a; }
html[data-style="1"] .examples-section { margin-top: 64px; padding-top: 28px; border-top: 3px double #1e3a8a; }
html[data-style="1"] .examples-intro { text-align: center; color: #64748b; font-size: 14px; margin-bottom: 32px; }
html[data-style="1"] .example-item { padding-bottom: 30px; margin-bottom: 38px; border-bottom: 1px solid #e2e8f0; }
html[data-style="1"] .example-item:last-child { border-bottom: none; }
html[data-style="1"] .ex-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
html[data-style="1"] .ex-badge { font-size: 12px; font-weight: 700; color: #1e3a8a; background: #dbeafe; padding: 2px 8px; border-radius: 4px; white-space: nowrap; }
html[data-style="1"] .ex-header h3 { margin: 0; font-size: 16px; color: #0f172a; }
html[data-style="1"] .ex-step { display: flex; gap: 12px; margin-bottom: 14px; align-items: flex-start; }
html[data-style="1"] .step-tag { font-size: 12px; font-weight: 700; color: #475569; background: #f1f5f9; padding: 2px 8px; border-radius: 4px; white-space: nowrap; margin-top: 3px; }
html[data-style="1"] .ex-note { font-size: 13.5px; color: #7f1d1d; }

/* ==================== STYLE 2：莫兰迪柔色十色 · 温润宣纸版 ==================== */
html[data-style="2"] body {
  background: #ece4d5; color: #2b241d;
  font-family: "Songti SC", "SimSun", "Noto Serif SC", serif;
  font-size: 15.5px; line-height: 2.04;
}
html[data-style="2"] .doc-shell {
  max-width: 820px; margin: 32px auto 80px; background: #faf6ee;
  padding: 60px 68px 72px; border: 1px solid #dfd3be; border-radius: 6px;
}
/* 莫兰迪降饱和十色 */
html[data-style="2"] .hl-bg-yellow { background-color: #f6ebc0; color: #2b241d; }
html[data-style="2"] .hl-bg-blue   { background-color: #dfe9f2; color: #243e59; }
html[data-style="2"] .hl-bg-red    { background-color: #f3dddd; color: #7c2d2d; }
html[data-style="2"] .hl-bg-green  { background-color: #dfece3; color: #214a34; }
html[data-style="2"] .hl-bg-purple { background-color: #ebe2f3; color: #4d3268; }
html[data-style="2"] .hl-fg-blue    { color: #2d5580; }
html[data-style="2"] .hl-fg-teal    { color: #24635d; }
html[data-style="2"] .hl-fg-green   { color: #2e6645; }
html[data-style="2"] .hl-fg-orange  { color: #9c4a1e; }
html[data-style="2"] .hl-fg-magenta { color: #8c2d57; }
html[data-style="2"] .hl-legend { background: #f3ecdc; border-color: #d8cbb3; color: #5c4f41; }
html[data-style="2"] .hl-legend > summary { color: #3a3025; font-family: "KaiTi", "STKaiti", serif; }
html[data-style="2"] .formula-card { background: #edf3ee; border-left-color: #3a6b4e; }
html[data-style="2"] .ans-block { background: #f0ebf4; border-left-color: #6b4e8c; color: #443159; }

html[data-style="2"] .chapter-header { text-align: center; padding: 14px 0 26px; margin-bottom: 32px; border-bottom: 3px double #c8b89b; }
html[data-style="2"] .chapter-kicker { font-family: "KaiTi", "STKaiti", serif; font-size: 14px; color: #a33b2e; letter-spacing: 0.16em; margin-bottom: 6px; }
html[data-style="2"] .chapter-title { font-family: "KaiTi", "STKaiti", "Songti SC", serif; font-size: 38px; font-weight: 700; margin: 0 0 12px; color: #1f1912; letter-spacing: 0.08em; }
html[data-style="2"] .chapter-lead { margin: 0 auto 18px; max-width: 560px; color: #5c4f41; font-size: 14.8px; }
html[data-style="2"] .chapter-outline { display: flex; justify-content: center; flex-wrap: wrap; gap: 18px; font-family: "KaiTi", "STKaiti", serif; font-size: 13.5px; }
html[data-style="2"] .chapter-outline a { color: #5c4f41; text-decoration: none; border-bottom: 1px dashed #b9a788; }
html[data-style="2"] .part-marker { text-align: center; font-family: "KaiTi", "STKaiti", serif; font-size: 14px; color: #856d52; letter-spacing: 0.22em; margin: 14px 0 26px; }
html[data-style="2"] .chapter-sec { margin-top: 52px; }
html[data-style="2"] .sec-head { display: flex; align-items: baseline; gap: 12px; border-bottom: 1px dashed #cfc0a5; padding-bottom: 8px; margin-bottom: 18px; }
html[data-style="2"] .sec-num { font-family: "Times New Roman", serif; font-size: 15px; color: #a33b2e; font-weight: 700; }
html[data-style="2"] .sec-head h2 { margin: 0; font-family: "KaiTi", "STKaiti", "Songti SC", serif; font-size: 22px; color: #1f1912; }
html[data-style="2"] h3 { font-family: "KaiTi", "STKaiti", serif; font-size: 17px; color: #6e4e2e; margin: 30px 0 12px; }
html[data-style="2"] p { margin: 0 0 18px; }
html[data-style="2"] .eq-num { font-family: "Times New Roman", serif; font-size: 13.5px; color: #78654e; }
html[data-style="2"] .intuition-note {
  margin: 18px 0 22px; padding: 6px 12px;
  font-family: "KaiTi", "STKaiti", serif; font-size: 15px; color: #5c4b3a; line-height: 1.9;
}
html[data-style="2"] .intuition-note::before {
  content: "注"; display: inline-block; font-size: 11px; line-height: 1.25; color: #a33b2e;
  border: 1px solid #a33b2e; border-radius: 3px; padding: 1px 4px; margin-right: 10px; vertical-align: 1px;
}
html[data-style="2"] .errata-note { margin: 18px 0 22px; padding: 6px 12px; font-family: "KaiTi", "STKaiti", serif; font-size: 14.5px; color: #7c2d2d; }
html[data-style="2"] .errata-note::before {
  content: "勘误"; display: inline-block; font-size: 11px; line-height: 1.25; color: #991b1b;
  border: 1px solid #991b1b; border-radius: 3px; padding: 1px 4px; margin-right: 10px; vertical-align: 1px;
}
html[data-style="2"] .derivation { margin: 22px 0; padding: 12px 18px; border-left: 2px solid #c8b89b; background: rgba(243, 236, 220, 0.45); }
html[data-style="2"] .derivation > summary { font-family: "KaiTi", "STKaiti", serif; font-weight: 700; color: #6e4e2e; margin-bottom: 8px; }
html[data-style="2"] .spec-table th { border-top: 1.5px solid #5c4b3a; border-bottom: 1px solid #9c8669; padding: 9px 10px; font-family: "KaiTi", "STKaiti", serif; font-size: 14.5px; text-align: left; }
html[data-style="2"] .spec-table td { padding: 11px 10px; font-size: 13.8px; border-bottom: 0.5px dashed #cfc0a5; }
html[data-style="2"] .spec-table tbody tr:last-child td { border-bottom: 1.5px solid #5c4b3a; }
html[data-style="2"] .examples-section { margin-top: 64px; padding-top: 30px; border-top: 1.5px dashed #b9a788; }
html[data-style="2"] .examples-intro { text-align: center; font-family: "KaiTi", "STKaiti", serif; color: #6e5840; margin-bottom: 32px; }
html[data-style="2"] .example-item { margin-bottom: 40px; padding-bottom: 26px; border-bottom: 1px dashed #d8cbb3; }
html[data-style="2"] .example-item:last-child { border-bottom: none; }
html[data-style="2"] .ex-header { display: flex; align-items: baseline; gap: 10px; margin-bottom: 10px; }
html[data-style="2"] .ex-badge { font-family: "KaiTi", "STKaiti", serif; color: #a33b2e; border: 1px solid #a33b2e; border-radius: 3px; font-size: 12.5px; padding: 0 6px; white-space: nowrap; }
html[data-style="2"] .ex-header h3 { margin: 0; font-size: 17px; color: #1f1912; }
html[data-style="2"] .ex-solution { padding: 14px 18px; background: #f3ecdc; border-radius: 6px; margin-top: 12px; }
html[data-style="2"] .ex-step { margin-bottom: 14px; }
html[data-style="2"] .step-tag { font-family: "KaiTi", "STKaiti", serif; font-weight: 700; color: #a33b2e; margin-right: 8px; }
html[data-style="2"] .ex-note { font-family: "KaiTi", "STKaiti", serif; font-size: 13.8px; color: #991b1b; }

/* ==================== STYLE 3：Tufte 宽边注 + 十色精读版 ==================== */
html[data-style="3"] body {
  background: #fffff8; color: #111111;
  font-family: "Songti SC", "SimSun", "Noto Serif SC", Georgia, serif;
  font-size: 15.5px; line-height: 1.94;
}
html[data-style="3"] .doc-shell { max-width: 1120px; margin: 28px auto 80px; padding: 40px 44px 64px; background: #fffff8; }
html[data-style="3"] .chapter-header,
html[data-style="3"] .hl-legend,
html[data-style="3"] .chapter-sec,
html[data-style="3"] .part-marker { max-width: 60%; }
html[data-style="3"] .hl-legend { background: #fafaf2; border-color: #e2dfd1; }
html[data-style="3"] .chapter-header { margin-bottom: 28px; border-bottom: 1px solid #d6d3c4; padding-bottom: 22px; }
html[data-style="3"] .chapter-kicker { font-style: italic; font-size: 14px; color: #666; margin-bottom: 6px; }
html[data-style="3"] .chapter-title { font-size: 38px; font-weight: 400; margin: 0 0 12px; letter-spacing: 0.03em; }
html[data-style="3"] .chapter-lead { font-style: italic; color: #44403c; font-size: 15.2px; margin: 0 0 16px; }
html[data-style="3"] .chapter-outline { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; }
html[data-style="3"] .chapter-outline a { color: #333; text-decoration: none; border-bottom: 1px solid #a8a29e; }
html[data-style="3"] .part-marker { font-size: 12px; letter-spacing: 0.2em; color: #78716c; margin: 8px 0 24px; }
html[data-style="3"] .chapter-sec { margin-top: 56px; clear: both; }
html[data-style="3"] .sec-head { margin-bottom: 16px; }
html[data-style="3"] .sec-num { display: block; font-size: 12px; color: #a00000; letter-spacing: 0.1em; font-family: Georgia, serif; }
html[data-style="3"] .sec-head h2 { margin: 0; font-size: 23px; font-weight: 400; color: #111111; }
html[data-style="3"] h3 { font-size: 16.5px; font-weight: 400; font-style: italic; color: #111111; margin: 32px 0 12px; }
html[data-style="3"] p { margin: 0 0 17px; }
html[data-style="3"] .eq-num { font-size: 13px; color: #78716c; font-family: Georgia, serif; }
html[data-style="3"] .intuition-note,
html[data-style="3"] .errata-note {
  float: right; clear: right; width: 54%; margin-right: -62%; margin-top: 2px; margin-bottom: 20px;
  font-size: 13px; line-height: 1.74; color: #57534e; padding-left: 14px; border-left: 1px solid #d6d3c4;
}
html[data-style="3"] .intuition-note::before,
html[data-style="3"] .errata-note::before {
  display: block; content: attr(data-label); font-size: 11px; letter-spacing: 0.12em; color: #a00000; margin-bottom: 3px; font-weight: 700;
}
html[data-style="3"] .derivation { margin: 18px 0 24px; padding: 12px 0 12px 16px; border-left: 1px solid #d6d3c4; }
html[data-style="3"] .derivation > summary { font-style: italic; color: #44403c; font-size: 14px; margin-bottom: 8px; }
html[data-style="3"] .spec-table th { border-bottom: 1.2px solid #292524; padding: 8px; font-weight: 600; font-size: 13px; text-align: left; }
html[data-style="3"] .spec-table td { padding: 10px 8px; font-size: 13px; border-bottom: 1px solid #e7e5e4; }
html[data-style="3"] .examples-section { clear: both; max-width: 100%; margin-top: 72px; padding-top: 34px; border-top: 1px solid #d6d3c4; }
html[data-style="3"] .examples-section .part-marker { max-width: 100%; color: #a00000; }
html[data-style="3"] .examples-intro { color: #57534e; font-style: italic; font-size: 14.5px; margin-bottom: 32px; }
html[data-style="3"] .example-item { display: grid; grid-template-columns: 36% 1fr; gap: 18px 36px; padding: 26px 0; border-top: 1px solid #e7e5e4; }
html[data-style="3"] .ex-header { grid-column: 1; }
html[data-style="3"] .ex-badge { display: block; font-size: 12px; color: #a00000; letter-spacing: 0.08em; margin-bottom: 4px; font-family: Georgia, serif; }
html[data-style="3"] .ex-header h3 { margin: 0 0 10px; font-style: normal; font-weight: 600; font-size: 15.5px; }
html[data-style="3"] .ex-stem { grid-column: 1; font-size: 14px; color: #44403c; line-height: 1.82; margin: 0; }
html[data-style="3"] .ex-solution { grid-column: 2; grid-row: 1 / span 2; }
html[data-style="3"] .ex-step { margin-bottom: 16px; }
html[data-style="3"] .step-tag { display: inline-block; font-size: 11.5px; color: #a00000; font-weight: 700; margin-bottom: 4px; }
html[data-style="3"] .ex-note { font-size: 12.5px; color: #991b1b; }

/* ==================== STYLE 4：斑马荧光笔半高划线 · 手账留白版 ==================== */
html[data-style="4"] body {
  background: #f7f7f5; color: #1c1917;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 15.5px; line-height: 2.0;
}
html[data-style="4"] .doc-shell {
  max-width: 820px; margin: 32px auto 80px; background: #ffffff;
  padding: 58px 66px 74px; border: 1px solid #e7e5e4; border-radius: 10px;
}
/* Mildliner 实体荧光笔半高底涂（去数码标签感） */
html[data-style="4"] .hl-bg-yellow { background: linear-gradient(to top, rgba(254, 240, 138, 0.9) 46%, transparent 46%); color: #1c1917; padding: 0 2px; border-radius: 0; }
html[data-style="4"] .hl-bg-blue   { background: linear-gradient(to top, rgba(191, 219, 254, 0.85) 46%, transparent 46%); color: #1e3a8a; padding: 0 2px; border-radius: 0; }
html[data-style="4"] .hl-bg-red    { background: linear-gradient(to top, rgba(254, 202, 202, 0.88) 46%, transparent 46%); color: #991b1b; padding: 0 2px; border-radius: 0; }
html[data-style="4"] .hl-bg-green  { background: linear-gradient(to top, rgba(187, 247, 208, 0.9) 46%, transparent 46%); color: #14532d; padding: 0 2px; border-radius: 0; }
html[data-style="4"] .hl-bg-purple { background: linear-gradient(to top, rgba(233, 213, 255, 0.92) 46%, transparent 46%); color: #581c87; padding: 0 2px; border-radius: 0; }
html[data-style="4"] .formula-card { background: transparent; border: none; border-top: 1px dashed #86efac; border-bottom: 1px dashed #86efac; border-radius: 0; padding: 12px 10px; }
html[data-style="4"] .ans-block { background: transparent; border: 1px solid #d8b4fe; border-left: 3px solid #7c3aed; border-radius: 4px; color: #581c87; }

html[data-style="4"] .chapter-header { margin-bottom: 30px; padding-bottom: 22px; border-bottom: 1px solid #e7e5e4; }
html[data-style="4"] .chapter-kicker { font-size: 12px; letter-spacing: 0.14em; color: #78716c; margin-bottom: 8px; }
html[data-style="4"] .chapter-title { font-size: 34px; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 12px; color: #0c0a09; }
html[data-style="4"] .chapter-lead { margin: 0 0 18px; color: #57534e; font-size: 15px; }
html[data-style="4"] .chapter-outline { display: flex; flex-wrap: wrap; gap: 10px; font-size: 13px; }
html[data-style="4"] .chapter-outline a { color: #44403c; text-decoration: none; background: #f5f5f4; padding: 3px 10px; border-radius: 5px; }
html[data-style="4"] .hl-legend { background: #fafaf9; border-color: #e7e5e4; }
html[data-style="4"] .part-marker { font-size: 11.5px; letter-spacing: 0.18em; color: #78716c; margin: 20px 0 12px; text-align: center; }
html[data-style="4"] .chapter-sec { margin-top: 56px; padding-top: 26px; border-top: 1px solid #e7e5e4; }
html[data-style="4"] .sec-head { display: flex; align-items: baseline; gap: 12px; margin-bottom: 20px; }
html[data-style="4"] .sec-num { font-family: Consolas, monospace; font-size: 13px; color: #0f766e; font-weight: 700; }
html[data-style="4"] .sec-head h2 { margin: 0; font-size: 21px; font-weight: 700; color: #0c0a09; }
html[data-style="4"] h3 { font-size: 16px; font-weight: 650; color: #292524; margin: 32px 0 12px; }
html[data-style="4"] p { margin: 0 0 18px; }
html[data-style="4"] .eq-num { font-family: Consolas, monospace; font-size: 12.5px; color: #78716c; }
html[data-style="4"] .intuition-note {
  margin: 18px 0 22px; padding: 8px 14px; border-left: 2px solid #d6d3d1;
  color: #57534e; font-size: 14.2px; line-height: 1.88;
}
html[data-style="4"] .intuition-note::before { content: attr(data-label) " · "; font-weight: 700; color: #44403c; }
html[data-style="4"] .errata-note { margin: 18px 0 22px; padding: 8px 14px; border-left: 2px solid #fca5a5; color: #7f1d1d; font-size: 14px; }
html[data-style="4"] .errata-note::before { content: attr(data-label) " · "; font-weight: 700; color: #991b1b; }
html[data-style="4"] .derivation { margin: 22px 0; padding: 12px 16px; border: 1px solid #e7e5e4; border-radius: 6px; background: #fafaf9; }
html[data-style="4"] .derivation > summary { font-weight: 650; color: #292524; font-size: 14.5px; margin-bottom: 10px; }
html[data-style="4"] .spec-table th { border-bottom: 1.5px solid #292524; padding: 10px; font-size: 13px; text-align: left; }
html[data-style="4"] .spec-table td { padding: 11px 10px; font-size: 13.8px; border-bottom: 1px solid #f5f5f4; }
html[data-style="4"] .examples-section { margin-top: 64px; padding-top: 32px; border-top: 1.5px solid #292524; }
html[data-style="4"] .examples-intro { color: #57534e; font-size: 14.5px; text-align: center; margin-bottom: 30px; }
html[data-style="4"] .example-item { padding: 24px 0; border-top: 1px solid #e7e5e4; }
html[data-style="4"] .ex-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
html[data-style="4"] .ex-badge { font-family: Consolas, monospace; font-size: 12px; font-weight: 700; color: #1c1917; background: linear-gradient(to top, rgba(254, 240, 138, 0.9) 52%, transparent 52%); padding: 0 4px; white-space: nowrap; }
html[data-style="4"] .ex-header h3 { margin: 0; font-size: 16px; }
html[data-style="4"] .ex-step { display: flex; gap: 12px; margin-bottom: 14px; align-items: flex-start; }
html[data-style="4"] .step-tag { font-family: Consolas, monospace; font-size: 11.5px; font-weight: 700; color: #57534e; border: 1px solid #d6d3d1; padding: 1px 7px; border-radius: 4px; white-space: nowrap; margin-top: 3px; }
html[data-style="4"] .ex-note { font-size: 13.5px; color: #991b1b; }

/* ==================== STYLE 5：极简杂志左导览 + 十色聚焦版 ==================== */
html[data-style="5"] body {
  background: #f5f6f4; color: #1f2421;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 16px; line-height: 1.98;
}
html[data-style="5"] .page-layout {
  max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: 200px minmax(0, 1fr);
  gap: 36px; padding: 34px 24px 84px; align-items: start;
}
html[data-style="5"] .rail-toc {
  display: block; position: sticky; top: 72px; border-left: 1px solid #d4d8d5;
  padding-left: 14px; font-size: 13px; line-height: 1.8;
}
html[data-style="5"] .rail-title { font-size: 11px; letter-spacing: 0.14em; color: #64748b; text-transform: uppercase; margin-bottom: 10px; font-weight: 600; }
html[data-style="5"] .rail-toc a { display: block; color: #525c56; text-decoration: none; margin-bottom: 6px; }
html[data-style="5"] .rail-toc a:hover { color: #0f172a; }
html[data-style="5"] .doc-shell { background: #ffffff; border: 1px solid #e2e5e2; padding: 56px 64px 72px; max-width: 820px; }
html[data-style="5"] .chapter-header { border-bottom: 1px solid #1f2421; padding-bottom: 26px; margin-bottom: 28px; }
html[data-style="5"] .chapter-kicker { font-size: 12px; letter-spacing: 0.12em; color: #525c56; margin-bottom: 10px; text-transform: uppercase; }
html[data-style="5"] .chapter-title { font-size: 40px; font-weight: 700; letter-spacing: -0.03em; margin: 0 0 14px; color: #0f1411; line-height: 1.2; }
html[data-style="5"] .chapter-lead { margin: 0; color: #4a544e; font-size: 16.5px; line-height: 1.75; }
html[data-style="5"] .chapter-outline { display: none; }
html[data-style="5"] .part-marker { font-size: 11.5px; letter-spacing: 0.16em; color: #647068; margin: 14px 0 18px; font-weight: 600; }
html[data-style="5"] .chapter-sec { margin-top: 56px; padding-top: 24px; border-top: 1px solid #e5e7e5; }
html[data-style="5"] .sec-head { margin-bottom: 18px; }
html[data-style="5"] .sec-num { font-size: 12px; color: #647068; letter-spacing: 0.1em; display: block; margin-bottom: 4px; }
html[data-style="5"] .sec-head h2 { margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.02em; color: #0f1411; }
html[data-style="5"] h3 { font-size: 17px; font-weight: 650; color: #1f2421; margin: 34px 0 12px; }
html[data-style="5"] p { margin: 0 0 20px; }
html[data-style="5"] .eq-num { font-size: 12.5px; color: #647068; }
html[data-style="5"] .intuition-note { margin: 22px 0; padding: 0 0 0 16px; border-left: 1px solid #9ca3af; font-size: 14.5px; color: #4b5563; }
html[data-style="5"] .intuition-note::before { content: attr(data-label) " · "; font-weight: 600; color: #1f2421; }
html[data-style="5"] .errata-note { margin: 22px 0; padding: 0 0 0 16px; border-left: 1px solid #b91c1c; font-size: 14.2px; color: #5c2a2a; }
html[data-style="5"] .errata-note::before { content: attr(data-label) " · "; font-weight: 600; color: #b91c1c; }
html[data-style="5"] .derivation { margin: 24px 0; border-top: 1px solid #d4d8d5; border-bottom: 1px solid #d4d8d5; padding: 12px 0; }
html[data-style="5"] .derivation > summary { font-size: 14.5px; font-weight: 600; color: #1f2421; display: flex; justify-content: space-between; align-items: center; }
html[data-style="5"] .derivation > summary::after { content: "展开 / 收起"; font-size: 11.5px; font-weight: 400; color: #647068; }
html[data-style="5"] .derivation-body { padding-top: 12px; }
html[data-style="5"] .spec-table th { border-bottom: 1.5px solid #1f2421; padding: 10px 8px; font-size: 13px; text-align: left; }
html[data-style="5"] .spec-table td { padding: 12px 8px; font-size: 14px; border-bottom: 1px solid #e5e7e5; }
html[data-style="5"] .examples-section { margin-top: 72px; padding-top: 32px; border-top: 1.5px solid #1f2421; }
html[data-style="5"] .examples-intro { color: #525c56; font-size: 15px; margin-bottom: 30px; }
html[data-style="5"] .example-item { padding: 28px 0; border-top: 1px solid #e5e7e5; }
html[data-style="5"] .ex-header { display: flex; align-items: baseline; gap: 12px; margin-bottom: 10px; }
html[data-style="5"] .ex-badge { font-size: 12px; font-weight: 700; color: #1e3a8a; background: #dbeafe; padding: 1px 7px; border-radius: 3px; white-space: nowrap; }
html[data-style="5"] .ex-header h3 { margin: 0; font-size: 18px; }
html[data-style="5"] .ex-solution { border-left: 1px solid #cbd5e1; padding-left: 20px; margin-top: 14px; }
html[data-style="5"] .ex-step { margin-bottom: 16px; }
html[data-style="5"] .step-tag { font-size: 12px; font-weight: 700; color: #475569; margin-right: 8px; }
html[data-style="5"] .ex-note { font-size: 13.5px; color: #b91c1c; }

/* ==================== 响应式：平板 / 手机 ==================== */
@media (max-width: 1120px) {
  html[data-style="3"] .chapter-header,
  html[data-style="3"] .hl-legend,
  html[data-style="3"] .chapter-sec,
  html[data-style="3"] .part-marker { max-width: 100%; }
  html[data-style="3"] .intuition-note,
  html[data-style="3"] .errata-note { float: none; width: 100%; margin: 16px 0; }
  html[data-style="3"] .example-item { grid-template-columns: 1fr; gap: 10px; }
  html[data-style="3"] .ex-solution { grid-column: 1; grid-row: auto; }
  html[data-style="5"] .page-layout { grid-template-columns: 1fr; gap: 0; padding: 16px 12px 56px; }
  html[data-style="5"] .rail-toc { display: none; }
  html[data-style="5"] .chapter-outline { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 16px; font-size: 13px; }
  html[data-style="5"] .chapter-outline a { color: #374151; text-decoration: none; border-bottom: 1px solid #cbd5e1; }
}

@media (max-width: 720px) {
  .style-switcher { padding: 8px 12px; }
  .switcher-inner { flex-wrap: wrap; gap: 6px; }
  .switcher-desc { display: none; }
  html[data-style] .doc-shell {
    margin: 0 auto 48px !important; padding: 24px 16px 40px !important;
    border-radius: 0 !important; border-left: none !important; border-right: none !important;
    width: 100% !important; max-width: 100% !important;
  }
  html[data-style] .chapter-title { font-size: 26px !important; }
  html[data-style] .eq-row { flex-direction: column; align-items: stretch; gap: 4px; }
  html[data-style] .eq-num { text-align: right; }
  html[data-style] .ex-step { flex-direction: column; gap: 4px; }
  html[data-style] .ex-header { flex-direction: column; gap: 4px; }
  .spec-table { min-width: 460px; }
  .hl-legend-grid { grid-template-columns: 1fr 1fr; }
}
`;

const html = `<!DOCTYPE html>
<html lang="zh-CN" data-style="1">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" href="data:," />
  <title>第四章 趸缴纯保费 · 十色高亮五风格对比</title>
  <style>
${katexCss}
${stylesCss}
  </style>
  <script>
    (function () {
      var m = (location.hash || '').match(/style=([1-5])/);
      if (m) document.documentElement.setAttribute('data-style', m[1]);
    })();
  </script>
</head>
<body>
  <nav class="style-switcher" aria-label="切换讲义风格">
    <div class="switcher-inner">
      <div class="switcher-meta">
        <span class="switcher-title">第四章 · 十色高亮五风格</span>
        <span class="switcher-desc" id="style-desc">按数字键 1–5 快速切换</span>
      </div>
      <div class="switcher-btns" role="tablist">
        <button class="sw-btn active" data-style-btn="1" type="button">1 计量精粹</button>
        <button class="sw-btn" data-style-btn="2" type="button">2 莫兰迪宣纸</button>
        <button class="sw-btn" data-style-btn="3" type="button">3 Tufte 边注</button>
        <button class="sw-btn" data-style-btn="4" type="button">4 斑马荧光笔</button>
        <button class="sw-btn" data-style-btn="5" type="button">5 极简杂志</button>
      </div>
    </div>
  </nav>

  <div class="page-layout">
    <aside class="rail-toc" aria-label="章节目录">
      <div class="rail-title">Contents</div>
      <a href="#sec4_1">4.1 厘定原理</a>
      <a href="#sec4_2">4.2 死亡即刻赔付</a>
      <a href="#sec4_3">4.3 死亡年末赔付</a>
      <a href="#sec4_4">4.4 UDD 换算关系</a>
      <a href="#examples">本章例题精讲</a>
    </aside>

    <main class="doc-shell">
${renderedBody}
    </main>
  </div>

  <script>
    (function () {
      var descriptions = {
        '1': '1 计量精粹舒展版：沿用计量原色十色高亮，加大行高与留白，去掉杂乱彩框',
        '2': '2 莫兰迪柔色宣纸：降饱和水彩十色 + 暖宣纸 + 楷体朱砂「注」，久看不刺眼',
        '3': '3 Tufte 宽边注十色：左栏十色主线推导，右栏独立边注放直觉与勘误',
        '4': '4 斑马荧光笔半高划线：实体荧光笔底涂替代数码色块，保留十色秒扫',
        '5': '5 极简杂志左导览：左侧细目录栏 + 可折叠推导 + 十色聚焦公式与答案条'
      };
      var btns = document.querySelectorAll('[data-style-btn]');
      var descEl = document.getElementById('style-desc');

      function applyStyle(s) {
        if (!descriptions[s]) s = '1';
        document.documentElement.setAttribute('data-style', s);
        btns.forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-style-btn') === s);
        });
        if (descEl) descEl.textContent = descriptions[s];
        try {
          history.replaceState(null, '', '#style=' + s);
        } catch (e) {}
      }

      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          applyStyle(b.getAttribute('data-style-btn'));
        });
      });

      window.addEventListener('keydown', function (ev) {
        if (ev.target && /input|textarea/i.test(ev.target.tagName)) return;
        if (descriptions[ev.key]) applyStyle(ev.key);
      });

      var init = document.documentElement.getAttribute('data-style') || '1';
      applyStyle(init);
    })();
  </script>
</body>
</html>
`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, html, 'utf8');

// Static audit including all 10 semantic highlight classes
const hlClasses = [
  'hl-bg-yellow', 'hl-bg-blue', 'hl-bg-red', 'hl-bg-green', 'hl-bg-purple',
  'hl-fg-blue', 'hl-fg-teal', 'hl-fg-green', 'hl-fg-orange', 'hl-fg-magenta',
];
const hlCounts = Object.fromEntries(
  hlClasses.map((c) => [c, (rawBody.match(new RegExp(`class="${c}"`, 'g')) || []).length])
);
const noMathml = html.replace(/<math\b[\s\S]*?<\/math>/g, '');
const noMathmlBody = renderedBody.replace(/<math\b[\s\S]*?<\/math>/g, '');
const extUrls = [...new Set((noMathml.match(/https?:\/\/[^\s"'<>)]+/gi) || []))];
const leftoverDelims = noMathmlBody.match(/\\\(|\\\[/g) || [];
const checks = [
  ['0 katex-error', !html.includes('katex-error')],
  ['0 external http(s) links', extUrls.length === 0],
  ['0 <canvas>', !/<canvas\b/i.test(html)],
  ['0 commutation terms (换算函数/D_x/M_x/R_x)', !/(换算函数|D_x|M_x|R_x|N_x|S_x|C_x)/.test(rawBody)],
  ['0 unrendered \\( or \\[ outside <math>', leftoverDelims.length === 0],
  ['all 5 style switch buttons present', ['1', '2', '3', '4', '5'].every((s) => html.includes(`data-style-btn="${s}"`))],
  ['all 10 hl-* semantic classes actively used (>1 each)', hlClasses.every((c) => hlCounts[c] >= 2)],
];

console.log(`Built: ${OUT_FILE}`);
console.log(`Size: ${fs.statSync(OUT_FILE).size.toLocaleString()} bytes | KaTeX: ${displayCount} display + ${inlineCount} inline`);
console.log('10-color hl-* counts:', JSON.stringify(hlCounts));
let failed = 0;
for (const [label, ok] of checks) {
  console.log(`  [${ok ? 'PASS' : 'FAIL'}] ${label}`);
  if (!ok) failed++;
}
if (failed > 0) process.exit(1);
