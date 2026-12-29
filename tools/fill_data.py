# -*- coding: utf-8 -*-
"""概率论与数理统计(B) 作业册 —— 填空题题库（源文件）

来源：~/Downloads/概率B作业册.pdf
题干里的 [[1]] [[2]] … 是空位占位符，按顺序对应 blanks 数组。
每个空：accept = 可接受的写法（会做归一化后比较），display = 标准写法。
"""

CH1 = "第一章 随机事件的概率"
CH2 = "第二章 随机变量及其分布"
CH3 = "第三章 随机变量的数字特征"
CH4 = "第四章 极限定理"
CH5 = "第五章 样本与抽样分布"
CH6 = "第六章 参数估计与假设检验"

FILLS = [
    dict(
        chapter=CH1, section="第三节 条件概率与事件独立性", no=6, page=3,
        stem="设 P(A) = 0.6，P(B) = 0.4，P(B|<u>A</u>) = 0.5，则 P(A|B) = [[1]]，P(A∪B) = [[2]]。",
        blanks=[
            dict(accept=["0.5", "1/2", ".5"], display="0.5"),
            dict(accept=["0.8", "4/5", "8/10", ".8"], display="0.8"),
        ],
        explain="公式：P(B|<u>A</u>) = P(<u>A</u>B)/P(<u>A</u>)，P(A|B) = P(AB)/P(B)，P(A∪B) = P(A)+P(B)−P(AB)。"
                "P(<u>A</u>) = 1−0.6 = 0.4 ⇒ P(<u>A</u>B) = 0.5×0.4 = 0.2；"
                "由 P(B) = P(AB)+P(<u>A</u>B) 得 P(AB) = 0.4−0.2 = 0.2；"
                "于是 P(A|B) = 0.2/0.4 = 0.5，P(A∪B) = 0.6+0.4−0.2 = 0.8。",
    ),
    dict(
        chapter=CH1, section="第二节 随机事件的概率", no=7, page=4,
        stem="设 10 件产品中有 4 件不合格品，现从中任取两件，已知两件产品中有一件是不合格品，则另一件也是不合格品的概率为 [[1]]。",
        blanks=[dict(accept=["1/5", "0.2", "2/10"], display="1/5")],
        explain="公式：条件概率 P(B|A) = P(AB)/P(A)。设 A =「至少一件不合格」，B =「两件都不合格」。"
                "P(A) = 1 − C(6,2)/C(10,2) = 1 − 15/45 = 2/3；P(AB) = P(B) = C(4,2)/C(10,2) = 6/45；"
                "P(B|A) = (6/45)/(30/45) = 6/30 = 1/5。",
    ),
    dict(
        chapter=CH1, section="第二节 随机事件的概率", no=8, page=4,
        stem="已知 P(<u>A</u>) = 0.3，P(B) = 0.4，P(A<u>B</u>) = 0.5，则 P(B|A∪<u>B</u>) = [[1]]。",
        blanks=[dict(accept=["0.25", "1/4", ".25"], display="0.25")],
        explain="公式：P(B|A∪<u>B</u>) = P[B∩(A∪<u>B</u>)]/P(A∪<u>B</u>)；"
                "而 B∩(A∪<u>B</u>) = AB ∪ B<u>B</u> = AB。"
                "P(A) = 1−0.3 = 0.7，P(AB) = P(A) − P(A<u>B</u>) = 0.7 − 0.5 = 0.2；"
                "P(A∪<u>B</u>) = P(A)+P(<u>B</u>)−P(A<u>B</u>) = 0.7+0.6−0.5 = 0.8；"
                "故 P(B|A∪<u>B</u>) = 0.2/0.8 = 0.25。",
    ),
    dict(
        chapter=CH1, section="第五节 伯努利概型", no=1, page=6,
        stem="将一枚均匀的硬币独立地抛掷三次，恰有两次正面朝上的概率为 [[1]]。",
        blanks=[dict(accept=["3/8", "0.375", ".375"], display="3/8")],
        explain="公式：P{X = k} = C(n,k)·p<sup>k</sup>(1−p)<sup>n−k</sup>（伯努利概型）。"
                "X ~ B(3, 1/2)，P{X = 2} = C(3,2)×(1/2)²×(1/2) = 3/8。",
    ),
    dict(
        chapter=CH1, section="第五节 伯努利概型", no=2, page=6,
        stem="一射手对同一目标进行四次独立的射击，若至少射中一次的概率为 80/81，此射手每次射击的命中率为 [[1]]。",
        blanks=[dict(accept=["2/3", "0.6667", "0.667"], display="2/3")],
        explain="公式：至少一次 = 1 − 一次都没有 = 1 − (1−p)<sup>n</sup>。"
                "1 − (1−p)⁴ = 80/81 ⇒ (1−p)⁴ = 1/81 ⇒ 1−p = 1/3 ⇒ p = 2/3。",
    ),
    dict(
        chapter=CH2, section="第五节 多维随机变量的条件分布", no=3, page=19,
        stem="设 (X, Y) 的分布律为：P(X=0, Y=0) = 0.4，P(X=1, Y=0) = B，P(X=0, Y=1) = A，P(X=1, Y=1) = 0.1；"
             "且 {X = 0} 与 {X + Y = 1} 相互独立，则 A = [[1]]，B = [[2]]。",
        blanks=[
            dict(accept=["0.4", "2/5", ".4"], display="0.4"),
            dict(accept=["0.1", "1/10", ".1"], display="0.1"),
        ],
        explain="公式：分布律归一（四个概率相加 = 1）；独立 ⇒ P(交集) = P(A)·P(B)。"
                "归一：0.4 + A + B + 0.1 = 1 ⇒ A + B = 0.5。"
                "{X=0} 与 {X+Y=1} 的交集是 {X=0, Y=1}，概率就是 A；"
                "而 P{X=0} = 0.4 + A，P{X+Y=1} = P(0,1)+P(1,0) = A + B = 0.5。"
                "独立 ⇒ A = (0.4 + A)×0.5 ⇒ 0.5A = 0.2 ⇒ A = 0.4，B = 0.1。"
                "（自检：P{X=0}=0.8，P{X+Y=1}=0.5，乘积 0.4 = A ✓）"
                "注意别把 A、B 的位置看反：本题 X=0,Y=1 那一格才是 A。",
    ),
    dict(
        chapter=CH2, section="总习题二", no=3, page=24,
        stem="设随机变量 X ~ B(2, p)，并且 P{X ≥ 1} = 5/9，则 p = [[1]]。",
        blanks=[dict(accept=["1/3", "0.3333", "0.333", "0.33"], display="1/3")],
        explain="公式：P{X ≥ 1} = 1 − P{X = 0} = 1 − (1−p)²。"
                "1 − (1−p)² = 5/9 ⇒ (1−p)² = 4/9 ⇒ 1−p = 2/3（p∈(0,1)）⇒ p = 1/3。",
    ),
    dict(
        chapter=CH2, section="总习题二", no=4, page=24,
        stem="若随机变量 X 的分布函数为 F(x)，则 X³ 的分布函数为 [[1]]。",
        blanks=[dict(accept=["F(∛y)", "F(y^(1/3))", "F(y^1/3)", "F(3√y)", "F(cbrt(y))", "F(y\\^{1/3})"],
                     display="F(∛y)")],
        explain="公式：F<sub>Y</sub>(y) = P{Y ≤ y} = P{X³ ≤ y} = P{X ≤ ∛y} = F(∛y)。"
                "y = x³ 在 ℝ 上单调递增，直接把 y 换成 ∛y 即可。",
    ),
    dict(
        chapter=CH3, section="第一节 数学期望", no=3, page=27,
        stem="设随机变量 X 满足 E(X) = a，则 E{E[E(X)]} = [[1]]。",
        blanks=[dict(accept=["a"], display="a")],
        explain="公式：E(X) 是常数 ⇒ 常数的期望还是它本身。"
                "E[E(X)] = E(a) = a，再取一次期望 E(a) = a。",
    ),
    dict(
        chapter=CH4, section="第二节 大数定律", no=2, page=35,
        stem="设随机变量 X 的数学期望 E(X) = μ，方差 D(X) = σ²，根据切比雪夫不等式 P{|X − μ| > 3σ} ≤ [[1]]。",
        blanks=[dict(accept=["1/9", "0.1111", "0.111"], display="1/9")],
        explain="公式：P{|X − μ| ≥ ε} ≤ D(X)/ε²。取 ε = 3σ：P{|X−μ| ≥ 3σ} ≤ σ²/(9σ²) = 1/9；"
                "而 {|X−μ| > 3σ} ⊂ {|X−μ| ≥ 3σ}，所以同样 ≤ 1/9。",
    ),
    dict(
        chapter=CH4, section="第二节 大数定律", no=3, page=35,
        stem="设随机变量 X ~ U(−1, b)，由切比雪夫不等式有 P{|X − 1| < ε} ≥ 2/3，则 b = [[1]]，ε = [[2]]。",
        blanks=[
            dict(accept=["3"], display="3"),
            dict(accept=["2"], display="2"),
        ],
        explain="公式：切比雪夫不等式是关于 E(X) 对称的 P{|X − E(X)| < ε} ≥ 1 − D(X)/ε²，"
                "题中中心是 1 ⇒ E(X) = (b+(−1))/2 = 1 ⇒ b = 3；"
                "D(X) = (b−(−1))²/12 = 16/12 = 4/3；"
                "由 1 − (4/3)/ε² = 2/3 得 (4/3)/ε² = 1/3 ⇒ ε² = 4 ⇒ ε = 2。",
    ),
    dict(
        chapter=CH4, section="第二节 大数定律", no=4, page=35,
        stem="随机变量序列 {X<sub>i</sub>} 相互独立，且均服从期望为 2 的泊松分布，则当 n → ∞ 时，"
             "Y<sub>n</sub> = (1/n)Σ<sub>i=1</sub><sup>n</sup> X<sub>i</sub> 依概率收敛于 [[1]]。",
        blanks=[dict(accept=["2"], display="2")],
        explain="公式：辛钦大数定律 —— 独立同分布且期望存在 ⇒ (1/n)ΣX<sub>i</sub> 依概率收敛于 E(X)。"
                "泊松分布 E(X) = λ = 2，故收敛于 2。",
    ),
    dict(
        chapter=CH4, section="第三节 中心极限定理", no=1, page=36,
        stem="设随机变量序列 {X<sub>i</sub>} 相互独立，且均服从参数为 1 的指数分布，"
             "则 lim<sub>n→∞</sub> P{(Σ<sub>i=1</sub><sup>n</sup> X<sub>i</sub> − n)/√n ≤ x} = [[1]]。",
        blanks=[dict(accept=["Φ(x)", "phi(x)", "φ(x)", "Φ（x）", "标准正态分布函数Φ(x)"], display="Φ(x)")],
        explain="公式：中心极限定理 (ΣX<sub>i</sub> − nμ)/(σ√n) → N(0,1)（依分布收敛）。"
                "参数为 1 的指数分布 μ = 1、σ = 1，(ΣX<sub>i</sub> − n)/√n 正是标准化的形式，"
                "故极限为 P{Z ≤ x} = Φ(x)。",
    ),
    dict(
        chapter=CH4, section="第三节 中心极限定理", no=2, page=36,
        stem="设随机变量序列 {X<sub>n</sub>} 相互独立，且均服从 [−1, 1] 上的均匀分布，"
             "则 lim<sub>n→∞</sub> P{(1/√n)Σ<sub>i=1</sub><sup>n</sup> X<sub>i</sub> ≤ 1} = [[1]]。",
        blanks=[dict(accept=["Φ(√3)", "Φ(1.732)", "Φ(1.73)", "Φ(根号3)", "phi(√3)", "φ(√3)"],
                     display="Φ(√3)")],
        explain="公式：U(−1,1) 有 μ = 0、σ² = (1−(−1))²/12 = 1/3；"
                "CLT ⇒ (1/√n)ΣX<sub>i</sub> 近似 N(0, 1/3)，标准化除以 1/√3："
                "P{(1/√n)ΣX<sub>i</sub> ≤ 1} ≈ Φ(1/(1/√3)) = Φ(√3) ≈ 0.9584。",
    ),
    dict(
        chapter=CH5, section="第三节 正态总体的抽样分布", no=1, page=39,
        stem="设总体 X ~ N(2, 25)，X₁, X₂, …, X₁₀₀ 是从该总体中抽取的容量为 100 的样本，"
             "则 E(X̄) = [[1]]，D(X̄) = [[2]]，统计量 X̄ ~ [[3]]。",
        blanks=[
            dict(accept=["2"], display="2"),
            dict(accept=["0.25", "1/4", ".25"], display="0.25"),
            dict(accept=["N(2,0.25)", "N(2,1/4)", "N(2,5^2/100)", "N(2，0.25)"], display="N(2, 0.25)"),
        ],
        explain="公式：E(X̄) = μ，D(X̄) = σ²/n；正态总体下 X̄ ~ N(μ, σ²/n)。"
                "μ = 2，σ² = 25，n = 100 ⇒ E(X̄) = 2，D(X̄) = 25/100 = 0.25，X̄ ~ N(2, 0.25)。",
    ),
    dict(
        chapter=CH5, section="第三节 正态总体的抽样分布", no=2, page=39,
        stem="设 X₁, …, X<sub>n</sub>, X<sub>n+1</sub>, …, X<sub>n+m</sub> 是来自正态总体 N(0, σ²) 的容量为 n+m 的样本，"
             "则统计量 [Σ<sub>i=1</sub><sup>n</sup> X<sub>i</sub>²/n] ÷ [Σ<sub>i=n+1</sub><sup>n+m</sup> X<sub>i</sub>²/m] ~ [[1]]。",
        blanks=[dict(accept=["F(n,m)", "F(n，m)", "F(n, m)", "F(m,n)"], display="F(n, m)")],
        explain="公式：Σ<sub>i=1</sub><sup>n</sup>(X<sub>i</sub>/σ)² ~ χ²(n)，Σ<sub>i=n+1</sub><sup>n+m</sup>(X<sub>i</sub>/σ)² ~ χ²(m)，两者独立；"
                "两个独立 χ² 除以各自自由度之比 ~ F。上下两段各除以自己的自由度、σ² 自动约掉 ⇒ "
                "[χ²(n)/n]/[χ²(m)/m] ~ F(n, m)。",
    ),
    dict(
        chapter=CH6, section="第一节 参数的点估计", no=5, page=41,
        stem="X₁, X₂, …, X<sub>n</sub> 是来自总体 X 的一个样本，若统计量 μ̂ = Σ<sub>i=1</sub><sup>n</sup> a<sub>i</sub>X<sub>i</sub> "
             "是总体均值 E(X) 的无偏估计量，则 Σ<sub>i=1</sub><sup>n</sup> a<sub>i</sub> = [[1]]。",
        blanks=[dict(accept=["1"], display="1")],
        explain="公式：无偏 ⇔ E(μ̂) = μ。E(Σa<sub>i</sub>X<sub>i</sub>) = Σa<sub>i</sub>E(X<sub>i</sub>) = μ·Σa<sub>i</sub>，"
                "令其等于 μ（μ ≠ 0）⇒ Σa<sub>i</sub> = 1。",
    ),
    dict(
        chapter=CH6, section="第三节 假设检验", no=1, page=44,
        stem="假设检验容易犯的两类错误分别是 [[1]] 和 [[2]]。",
        blanks=[
            dict(accept=["第一类错误", "第一类错误（弃真）", "弃真", "弃真错误", "拒真", "弃真错误（第一类）", "第一类"],
                 display="第一类错误（弃真）"),
            dict(accept=["第二类错误", "第二类错误（取伪）", "取伪", "取伪错误", "受伪", "第二类"],
                 display="第二类错误（取伪）"),
        ],
        explain="公式：第一类错误（弃真）α = P{拒绝 H₀ | H₀ 为真}；"
                "第二类错误（取伪）β = P{接受 H₀ | H₀ 为假}。",
    ),
    dict(
        chapter=CH6, section="第三节 假设检验", no=2, page=44,
        stem="犯第一类错误的概率越大，则右侧检验的临界值 [[1]]，同时犯第二类错误的概率 [[2]]。",
        blanks=[
            dict(accept=["越小", "变小", "减小", "更小"], display="越小"),
            dict(accept=["越小", "变小", "减小", "更小"], display="越小"),
        ],
        explain="公式：右侧检验 P{T > t<sub>α</sub>} = α。α 越大 ⇒ 临界值 t<sub>α</sub> 越小、拒绝域越宽；"
                "同一 n 下拒绝域变宽 ⇒ 漏掉的（H₀ 为假却没拒绝）更少 ⇒ β 越小。",
    ),
]
