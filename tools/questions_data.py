# -*- coding: utf-8 -*-
"""概率论与数理统计(B) 作业册 —— 选择题题库（源文件）

来源：~/Downloads/概率B作业册.pdf（46 页，扫描版文字层数学符号不可用，全部改由视觉逐题转录）
标记约定：<u>…</u> 表示上划线（对立事件），<sup>/<sub> 为上下标。
"""

CH1 = "第一章 随机事件的概率"
CH2 = "第二章 随机变量及其分布"
CH3 = "第三章 随机变量的数字特征"
CH4 = "第四章 极限定理"
CH5 = "第五章 样本与抽样分布"
CH6 = "第六章 参数估计与假设检验"

QUESTIONS = [
    # ================= 第一章 =================
    dict(
        chapter=CH1, section="第一节 随机事件及其运算", no=1, page=1, type="single",
        stem="设随机事件 A, B 满足关系 A ⊃ B，则下列表述正确的是（ ）。",
        options={
            "A": "若 A 发生，则 B 必发生",
            "B": "A, B 同时发生",
            "C": "若 A 发生，则 B 必不发生",
            "D": "若 A 不发生，则 B 一定不发生",
        },
        answer="D",
        explain="公式：A ⊃ B ⇔ B ⊂ A ⇔ A 不发生 ⇒ B 不发生（<u>A</u> ⊂ <u>B</u>）。"
                "A⊃B 只说明 B 发生必然导致 A 发生，反过来不成立，所以 A 项方向反了。",
    ),
    dict(
        chapter=CH1, section="第一节 随机事件及其运算", no=2, page=1, type="single",
        stem="设 A, B 为任意两个事件，则下列关系式成立的是（ ）。",
        options={
            "A": "(A∪B) − B = A",
            "B": "(A∪B) − B ⊃ A",
            "C": "(A∪B) − B ⊂ A",
            "D": "(A − B) ∪ B = A",
        },
        answer="C",
        explain="公式：(A∪B) − B = (A∪B)∩<u>B</u> = A∩<u>B</u> = A − B ⊂ A，对任意 A、B 恒成立。"
                "A 项要 P 上成立必须 A∩B=∅；D 项 (A−B)∪B = A∪B ≠ A。",
    ),
    dict(
        chapter=CH1, section="第二节 随机事件的概率", no=1, page=2, type="single",
        stem="随机事件 A 与 B 互不相容，且 P(A) > P(B) > 0，则以下结论正确的是（ ）。",
        options={
            "A": "P(A) = 1 − P(B)",
            "B": "P(AB) = P(A)P(B)",
            "C": "P(A∪B) = 1",
            "D": "P(<u>AB</u>) = 1 − P(AB)",
        },
        answer="D",
        explain="公式：<u>AB</u> 是 AB 的对立事件（对偶律 <u>AB</u> = <u>A</u>∪<u>B</u>），"
                "由归一性 P(<u>AB</u>) = 1 − P(AB) 恒成立。"
                "互不相容只给出 P(AB)=0，得不出 P(A)+P(B)=1（A、C 错），也推不出独立（B 错）。",
    ),
    dict(
        chapter=CH1, section="第二节 随机事件的概率", no=2, page=2, type="single",
        stem="若两个事件 A, B 相容，则有（ ）。",
        options={
            "A": "P(A∪B) = P(A) + P(B)",
            "B": "P(A∪B) = P(A) + P(B) − P(AB)",
            "C": "P(A∪B) = 1 − P(<u>A</u>) + P(<u>B</u>)",
            "D": "P(A∪B) = 1 − P(<u>A</u>)P(<u>B</u>)",
        },
        answer="B",
        explain="公式：加法公式 P(A∪B) = P(A) + P(B) − P(AB)，对任意事件恒成立。"
                "A 项只在互不相容（P(AB)=0）时成立，而本题已说相容；"
                "D 项要 A、B 相互独立才成立。",
    ),
    dict(
        chapter=CH1, section="第二节 随机事件的概率", no=3, page=2, type="single",
        stem="若两个事件 A, B 同时出现的概率为 P(AB) = 0，则下列结论正确的是（ ）。",
        options={
            "A": "A, B 互不相容",
            "B": "AB 是不可能事件",
            "C": "AB 不一定是不可能事件",
            "D": "P(A) = 0 或 P(B) = 0",
        },
        answer="C",
        explain="公式：P(AB) = 0 推不出 AB = ∅（概率为 0 的事件未必是不可能事件，"
                "如几何概型中取到某一点）。“互不相容/不可能事件”是事件层面的说法，不能由概率层面反推。",
    ),
    dict(
        chapter=CH1, section="第二节 随机事件的概率", no=4, page=2, type="single",
        stem="设 A, B 为随机事件，则 P(A) = P(B) 的充分必要条件是（ ）。",
        options={
            "A": "P(A∪B) = P(A) + P(B)",
            "B": "P(AB) = P(A)P(B)",
            "C": "P(<u>A</u>B) = P(A<u>B</u>)",
            "D": "P(AB) = P(<u>A</u><u>B</u>)",
        },
        answer="C",
        explain="公式：P(A) = P(AB) + P(A<u>B</u>)，P(B) = P(AB) + P(<u>A</u>B)，"
                "两式相减即得 P(A) = P(B) ⇔ P(A<u>B</u>) = P(<u>A</u>B)。",
    ),
    dict(
        chapter=CH1, section="第三节 条件概率与事件独立性", no=1, page=3, type="single",
        stem="设随机事件 A, B 满足 P(A|B) = 1，则下列结论正确的是（ ）。",
        options={
            "A": "A 是必然事件",
            "B": "B 是必然事件",
            "C": "AB = B",
            "D": "P(AB) = P(B)",
        },
        answer="D",
        explain="公式：P(A|B) = P(AB)/P(B) = 1 ⇒ P(AB) = P(B)。"
                "这是概率层面的等式；事件层面 AB = B（C 项）成立还需 B⊂A，未必成立。",
    ),
    dict(
        chapter=CH1, section="第三节 条件概率与事件独立性", no=2, page=3, type="single",
        stem="设 A, B 为两个随机事件，且 0 < P(A) < 1，则下列命题正确的是（ ）。",
        options={
            "A": "若 P(A<u>B</u>) = P(A)，则 A, B 互斥",
            "B": "若 P(<u>B</u>|A) = 1，则 P(AB) = 0",
            "C": "若 P(AB) + P(<u>A</u><u>B</u>) = 1，则 A, B 为对立事件",
            "D": "若 P(B|A) = 1，则 B 为必然事件",
        },
        answer="B",
        explain="公式：P(<u>B</u>|A) = P(A<u>B</u>)/P(A) = 1 ⇒ P(A<u>B</u>) = P(A) "
                "⇒ P(AB) = P(A) − P(A<u>B</u>) = 0。"
                "A 项同样能推出 P(AB)=0，但“互斥”是事件层面 AB=∅，推不出；"
                "C 项若对立则 P(AB)+P(<u>A</u><u>B</u>)=0≠1；D 项只说明 A 发生时 B 几乎必发生。",
    ),
    dict(
        chapter=CH1, section="第三节 条件概率与事件独立性", no=3, page=3, type="single",
        stem="设随机事件 A, B 互不相容，且有 P(A) > 0, P(B) > 0，则下列关系成立的是（ ）。",
        options={
            "A": "A, B 相互独立",
            "B": "A, B 不相互独立",
            "C": "A, B 互为对立事件",
            "D": "A, B 不互为对立事件",
        },
        answer="B",
        explain="公式：独立 ⇔ P(AB) = P(A)P(B)。互不相容给出 P(AB) = 0，而 P(A)P(B) > 0，"
                "故 P(AB) ≠ P(A)P(B)，一定不独立。"
                "C、D 都不恒真：互不相容未必对立（P(A)+P(B) 未必为 1）。",
    ),
    dict(
        chapter=CH1, section="第三节 条件概率与事件独立性", no=4, page=3, type="single",
        stem="设事件 A, B 相互独立，则下面说法中错误的是（ ）。",
        options={
            "A": "A 与 <u>B</u> 相互独立",
            "B": "<u>A</u> 与 <u>B</u> 相互独立",
            "C": "P(<u>A</u>B) = P(<u>A</u>)P(B)",
            "D": "A 与 B 一定互斥",
        },
        answer="D",
        explain="公式：独立 ⇒ A 与 <u>B</u>、<u>A</u> 与 <u>B</u>、<u>A</u> 与 B 都独立（对偶律可证）。"
                "又若 P(A)>0、P(B)>0 且独立，则 P(AB)=P(A)P(B)>0，说明能同时发生，不互斥。",
    ),
    dict(
        chapter=CH1, section="第三节 条件概率与事件独立性", no=5, page=3, type="single",
        stem="设 0 < P(B) < 1，且 P(A|B) + P(A|<u>B</u>) = 1，则下列选项中正确的是（ ）。",
        options={
            "A": "A 与 B 互不相容",
            "B": "A 与 B 对立",
            "C": "A 与 B 独立",
            "D": "A 与 B 不独立",
        },
        answer="C",
        explain="公式：P(A|B) = 1 − P(A|<u>B</u>) = P(<u>A</u>|<u>B</u>)，"
                "即 P(AB)/P(B) = P(<u>A</u><u>B</u>)/P(<u>B</u>)，交叉相乘整理得 P(AB) = P(A)P(B) ⇒ 独立。",
    ),
    dict(
        chapter=CH1, section="总习题一", no=1, page=7, type="single",
        stem="在三局两胜制的比赛中，若以 A<sub>i</sub> (i = 1,2,3) 表示甲赢得第 i 局，则甲取胜这一事件可以表示为（ ）。",
        options={
            "A": "A<sub>1</sub> ∪ A<sub>2</sub> ∪ A<sub>3</sub>",
            "B": "A<sub>1</sub>A<sub>2</sub> ∪ <u>A</u><sub>1</sub>A<sub>2</sub>A<sub>3</sub> ∪ A<sub>1</sub><u>A</u><sub>2</sub>A<sub>3</sub>",
            "C": "A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>",
            "D": "A<sub>1</sub> ∪ A<sub>2</sub>",
        },
        answer="B",
        explain="公式：甲取胜 = {2:0 直落} ∪ {先负后两胜} ∪ {胜负胜} "
                "= A₁A₂ ∪ <u>A</u>₁A₂A₃ ∪ A₁<u>A</u>₂A₃。三种情况互不相容，直接相加。",
    ),
    dict(
        chapter=CH1, section="总习题一", no=2, page=7, type="single",
        stem="设 A, B, C 是三个相互独立的随机事件，且 0 < P(C) < 1，则在下列给定的四对事件中不相互独立的是（ ）。",
        options={
            "A": "<u>A∪B</u> 与 C",
            "B": "<u>AC</u> 与 <u>C</u>",
            "C": "<u>A−B</u> 与 C",
            "D": "<u>AB</u> 与 <u>C</u>",
        },
        answer="B",
        explain="公式：只由 A、B 生成的事件与 C（或 <u>C</u>）必独立 —— A、C、D 三项都属于这种情形。"
                "B 项 P(<u>AC</u> ∩ <u>C</u>) = P(<u>C</u>)，而 P(<u>AC</u>)P(<u>C</u>) = [1 − P(A)P(C)](1 − P(C))，"
                "两者相等等价于 P(A)P(C) = 0，一般不成立 ⇒ 不独立。",
    ),

    # ================= 第二章 =================
    dict(
        chapter=CH2, section="第一节 随机变量及其分布", no=1, page=8, type="single",
        stem="下列函数中，可以作为某个随机变量的分布函数的是（ ）。",
        options={
            "A": "F(x) = 0 (x≤0)；0.3 (0&lt;x≤1)；0.5 (1&lt;x&lt;2)；1 (x≥2)",
            "B": "F(x) = 0 (x≤0)；0.3 (0&lt;x&lt;3)；0.2 (3≤x≤4)；1 (x≥4)",
            "C": "F(x) = 0 (x≤0)；0.5 (0&lt;x≤2)；0.25 (2&lt;x≤3)；1 (x&gt;3)",
            "D": "F(x) = 0 (x&lt;0)；0.3 (0≤x&lt;1)；0.4 (1≤x&lt;2)；1 (x≥2)",
        },
        answer="D",
        explain="公式：分布函数三条判据 —— 单调不减、右连续、F(−∞)=0 且 F(+∞)=1。"
                "B、C 出现下降（0.3→0.2、0.5→0.25）不满足单调不减；"
                "A 在 x=1 处 F(1)=0.3 而 F(1⁺)=0.5，不右连续；只有 D 三条全满足。",
    ),
    dict(
        chapter=CH2, section="第二节 离散型随机变量及其分布", no=1, page=10, type="single",
        stem="设随机变量 X 服从参数为 λ 的泊松分布，则 P(X &gt; 1) 等于（ ）。",
        options={
            "A": "λe<sup>−λ</sup>",
            "B": "e<sup>−λ</sup>",
            "C": "1 − (1 + λ)e<sup>−λ</sup>",
            "D": "1 − e<sup>−λ</sup>",
        },
        answer="C",
        explain="公式：P(X=k) = λ<sup>k</sup>e<sup>−λ</sup>/k!，"
                "P(X&gt;1) = 1 − P(X=0) − P(X=1) = 1 − e<sup>−λ</sup> − λe<sup>−λ</sup> = 1 − (1+λ)e<sup>−λ</sup>。",
    ),
    dict(
        chapter=CH2, section="第二节 离散型随机变量及其分布", no=2, page=10, type="single",
        stem="一射手对目标进行射击，直到击中目标为止，假设每次射击的命中率为 p，则射击次数 X 服从（ ）分布。",
        options={
            "A": "几何分布",
            "B": "二项分布",
            "C": "泊松分布",
            "D": "均匀分布",
        },
        answer="A",
        explain="公式：P(X=k) = (1−p)<sup>k−1</sup>p（k = 1,2,…）—— 首次成功所需试验次数，即几何分布。",
    ),
    dict(
        chapter=CH2, section="第三节 连续型随机变量及其分布", no=1, page=12, type="single",
        stem="设 f(x) = 2x (x∈[0,c])，f(x) = 0（其它）。如果 c =（ ），则 f(x) 是某一随机变量的概率密度函数。",
        options={
            "A": "1/3",
            "B": "1/2",
            "C": "1",
            "D": "2/3",
        },
        answer="C",
        explain="公式：∫<sub>0</sub><sup>c</sup> 2x dx = c² = 1，且 c &gt; 0 ⇒ c = 1。",
    ),
    dict(
        chapter=CH2, section="第三节 连续型随机变量及其分布", no=2, page=12, type="single",
        stem="设随机变量 X 的密度函数为 f(x) = 4x³ (0&lt;x&lt;1)，f(x) = 0（其它），则使 P{X &gt; a} = P{X &lt; a} 成立的常数 a =（ ）。",
        options={
            "A": "1 / <sup>4</sup>√2",
            "B": "<sup>4</sup>√2",
            "C": "1 − 1/√2",
            "D": "1/2",
        },
        answer="A",
        explain="公式：F(a) = ∫<sub>0</sub><sup>a</sup> 4x³dx = a⁴，令 a⁴ = 1/2 ⇒ a = 2<sup>−1/4</sup> = 1/<sup>4</sup>√2。",
    ),
    dict(
        chapter=CH2, section="第三节 连续型随机变量及其分布", no=3, page=12, type="single",
        stem="下列函数中可以作为某一随机变量的概率密度函数的是（ ）。",
        options={
            "A": "f(x) = cos x (0 ≤ x ≤ π)，其它为 0",
            "B": "f(x) = 1/2 (−2 &lt; x &lt; 2)，其它为 0",
            "C": "f(x) = [1/(√(2π)·σ)]·e<sup>−(x−μ)²/(2σ²)</sup> (x ≥ 0)，其它为 0",
            "D": "f(x) = e<sup>−x</sup> (x ≥ 0)，其它为 0",
        },
        answer="D",
        explain="公式：密度需 f(x) ≥ 0 且 ∫<sub>−∞</sub><sup>+∞</sup>f(x)dx = 1。"
                "A 在 (π/2, π] 上 cos x &lt; 0；B 的积分为 1/2×4 = 2 ≠ 1；"
                "C 是正态密度只取 x ≥ 0 的半支，积分只有 1/2；D 为指数分布，积分为 1。",
    ),
    dict(
        chapter=CH2, section="第三节 连续型随机变量及其分布", no=4, page=12, type="single",
        stem="设随机变量 X ~ N(μ, 4²)，Y ~ N(μ, 5²)，P<sub>1</sub> = P{X ≤ μ−4}，P<sub>2</sub> = P{Y ≥ μ+5}，则（ ）。",
        options={
            "A": "对任意的实数 μ，P<sub>1</sub> = P<sub>2</sub>",
            "B": "对任意的实数 μ，P<sub>1</sub> &lt; P<sub>2</sub>",
            "C": "只对实数 μ 的个别值，有 P<sub>1</sub> = P<sub>2</sub>",
            "D": "对任意的实数 μ，P<sub>1</sub> &gt; P<sub>2</sub>",
        },
        answer="A",
        explain="公式：标准化 P<sub>1</sub> = Φ((μ−4−μ)/4) = Φ(−1)；"
                "P<sub>2</sub> = 1 − Φ((μ+5−μ)/5) = 1 − Φ(1) = Φ(−1)。μ 被消掉，恒相等。",
    ),
    dict(
        chapter=CH2, section="第三节 连续型随机变量及其分布", no=5, page=13, type="single",
        stem="设随机变量 X 的概率密度为 f(x)，且 f(x) = f(−x)，又 F(x) 为分布函数，则对任意实数 a，有（ ）。",
        options={
            "A": "F(−a) = 1 − ∫<sub>0</sub><sup>a</sup> f(x)dx",
            "B": "F(−a) = 1/2 − ∫<sub>0</sub><sup>a</sup> f(x)dx",
            "C": "F(−a) = F(a)",
            "D": "F(−a) = 2F(a) − 1",
        },
        answer="B",
        explain="公式：f 为偶函数 ⇒ F(0) = 1/2 且 F(−a) = 1 − F(a)；"
                "再把 F(a) = 1/2 + ∫<sub>0</sub><sup>a</sup>f(x)dx 代回，得 F(−a) = 1/2 − ∫<sub>0</sub><sup>a</sup>f(x)dx。",
    ),
    dict(
        chapter=CH2, section="第三节 连续型随机变量及其分布", no=6, page=13, type="single",
        stem="设随机变量 X 服从正态分布 N(μ₁, σ₁²)，Y 服从正态分布 N(μ₂, σ₂²)，且 P{|X − μ₁| &lt; 1} &gt; P{|Y − μ₂| &lt; 1}，则下式中成立的是（ ）。",
        options={
            "A": "σ₁ &lt; σ₂",
            "B": "σ₁ &gt; σ₂",
            "C": "μ₁ &lt; μ₂",
            "D": "μ₁ &gt; μ₂",
        },
        answer="A",
        explain="公式：P{|X−μ| &lt; 1} = 2Φ(1/σ) − 1，随 σ 增大而减小。"
                "概率更大 ⇒ σ 更小 ⇒ σ₁ &lt; σ₂。（与 μ₁、μ₂ 无关）",
    ),
    dict(
        chapter=CH2, section="第三节 连续型随机变量及其分布", no=7, page=13, type="single",
        stem="设随机变量 X 服从正态分布 N(0,1)，对给定的正数 α (0 &lt; α &lt; 1)，数 μ<sub>α</sub> 满足 P{X &gt; μ<sub>α</sub>} = α。若 P{|X| &lt; x} = α，则 x 等于（ ）。",
        options={
            "A": "μ<sub>α/2</sub>",
            "B": "μ<sub>1−α/2</sub>",
            "C": "μ<sub>(1−α)/2</sub>",
            "D": "μ<sub>1−α</sub>",
        },
        answer="C",
        explain="公式：P{|X| &lt; x} = α ⇒ 两侧各留 (1−α)/2，即 P{X ≥ x} = (1−α)/2，"
                "按上 α 分位点定义（P{X &gt; μ<sub>α</sub>} = α）得 x = μ<sub>(1−α)/2</sub>。",
    ),
    dict(
        chapter=CH2, section="第五节 多维随机变量的条件分布", no=1, page=19, type="single",
        stem="设两个相互独立的随机变量 X 与 Y 分别服从正态分布 N(0,1) 和 N(1,1)，则下列结论正确的是（ ）。",
        options={
            "A": "P{X + Y ≤ 0} = 1/2",
            "B": "P{X + Y ≤ 1} = 1/2",
            "C": "P{X − Y ≤ 0} = 1/2",
            "D": "P{X − Y ≤ 1} = 1/2",
        },
        answer="B",
        explain="公式：独立正态的可加性 ⇒ X+Y ~ N(0+1, 1+1) = N(1, 2)，"
                "正态分布关于均值对称 ⇒ P{X+Y ≤ 1} = 1/2。"
                "（X−Y ~ N(−1,2)，故 C、D 都不等于 1/2）",
    ),
    dict(
        chapter=CH2, section="第五节 多维随机变量的条件分布", no=2, page=19, type="single",
        stem="设随机变量 X 与 Y 独立同分布，已知 P{X=1} = P{Y=1} = 1/3，P{X=2} = P{Y=2} = 2/3，则有（ ）。",
        options={
            "A": "P{X = Y} = 1/3",
            "B": "P{X = Y} = 2/3",
            "C": "P{X = Y} = 1",
            "D": "P{X = Y} = 5/9",
        },
        answer="D",
        explain="公式：独立 ⇒ P(X=x, Y=y) = P(X=x)P(Y=y)，"
                "P{X=Y} = Σ<sub>k</sub> P(X=k)P(Y=k) = (1/3)² + (2/3)² = 1/9 + 4/9 = 5/9。",
    ),
    dict(
        chapter=CH2, section="第六节 随机变量函数的分布", no=1, page=21, type="single",
        stem="设 X 的分布函数为 F(x)，则 Y = 3X + 1 的分布函数 G(y) 为（ ）。",
        options={
            "A": "F(y/3 − 1/3)",
            "B": "F(3y + 1)",
            "C": "3F(y) + 1",
            "D": "(1/3)F(y) − 1/3",
        },
        answer="A",
        explain="公式：G(y) = P{3X+1 ≤ y} = P{X ≤ (y−1)/3} = F((y−1)/3) = F(y/3 − 1/3)。",
    ),
    dict(
        chapter=CH2, section="第六节 随机变量函数的分布", no=2, page=21, type="single",
        stem="设 X ~ N(0,1)，令 Y = −X − 2，则 Y ~（ ）。",
        options={
            "A": "N(−2, −1)",
            "B": "N(0, 1)",
            "C": "N(−2, 1)",
            "D": "N(2, 1)",
        },
        answer="C",
        explain="公式：正态的线性变换仍为正态，"
                "E(Y) = −E(X) − 2 = −2，D(Y) = (−1)²D(X) = 1 ⇒ Y ~ N(−2, 1)。",
    ),
    dict(
        chapter=CH2, section="第六节 随机变量函数的分布", no=3, page=21, type="single",
        stem="设随机变量 X 服从正态分布 N(μ₁, σ₁²)，Y 服从正态分布 N(μ₂, σ₂²)，且 X, Y 相互独立，设 Z = (X+Y)/2，则 Z 服从（ ）。",
        options={
            "A": "N(μ₁+μ₂, σ₁²+σ₂²)",
            "B": "N(μ₁+μ₂, (σ₁²+σ₂²)/2)",
            "C": "N((μ₁+μ₂)/2, (σ₁²+σ₂²)/2)",
            "D": "N((μ₁+μ₂)/2, (σ₁²+σ₂²)/4)",
        },
        answer="D",
        explain="公式：E((X+Y)/2) = (μ₁+μ₂)/2；独立 ⇒ D((X+Y)/2) = (σ₁²+σ₂²)/4。",
    ),
    dict(
        chapter=CH2, section="第六节 随机变量函数的分布", no=4, page=21, type="single",
        stem="设 X, Y 为相互独立的两个随机变量，它们的分布函数分别为 F<sub>X</sub>(x)、F<sub>Y</sub>(y)，则 Z = max(X, Y) 的分布函数为（ ）。",
        options={
            "A": "F<sub>Z</sub>(z) = max{F<sub>X</sub>(z), F<sub>Y</sub>(z)}",
            "B": "F<sub>Z</sub>(z) = max{|F<sub>X</sub>(z)|, |F<sub>Y</sub>(z)|}",
            "C": "F<sub>Z</sub>(z) = F<sub>X</sub>(z)·F<sub>Y</sub>(z)",
            "D": "以上结论都不对",
        },
        answer="C",
        explain="公式：F<sub>Z</sub>(z) = P{max(X,Y) ≤ z} = P{X ≤ z, Y ≤ z} = F<sub>X</sub>(z)F<sub>Y</sub>(z)（独立时拆开）。",
    ),
    dict(
        chapter=CH2, section="总习题二", no=1, page=24, type="single",
        stem="设 f(x) 为随机变量的概率密度，则其必满足的性质是（ ）。",
        options={
            "A": "单调不减函数",
            "B": "连续函数",
            "C": "非负函数",
            "D": "lim<sub>x→+∞</sub> f(x) = 1",
        },
        answer="C",
        explain="公式：密度的两条充要条件 —— f(x) ≥ 0，且 ∫<sub>−∞</sub><sup>+∞</sup> f(x)dx = 1。"
                "密度可以不连续、可以不单调，也不要求 f(+∞) = 1（那是分布函数的性质）。",
    ),
    dict(
        chapter=CH2, section="总习题二", no=2, page=24, type="single",
        stem="可以使 f(x) = −sin x 成为概率密度函数的 x 的取值范围是（ ）。",
        options={
            "A": "[−π/2, 0]",
            "B": "[0, π/2]",
            "C": "[−π/2, π/2]",
            "D": "[−π/2, 3π/2]",
        },
        answer="A",
        explain="公式：需 f(x) = −sin x ≥ 0 且 ∫f(x)dx = 1。"
                "在 [−π/2, 0] 上 −sin x ≥ 0，且 ∫<sub>−π/2</sub><sup>0</sup>(−sin x)dx = [cos x]<sub>−π/2</sub><sup>0</sup> = 1 − 0 = 1。"
                "其余区间都出现 −sin x &lt; 0。",
    ),

    # ================= 第三章 =================
    dict(
        chapter=CH3, section="第二节 方差", no=1, page=29, type="single",
        stem="已知随机变量 X 服从二项分布 X ~ B(n, p)，且 E(X) = 2.4，D(X) = 1.44，则参数 n, p 的值为（ ）。",
        options={
            "A": "n = 4, p = 0.6",
            "B": "n = 6, p = 0.4",
            "C": "n = 8, p = 0.3",
            "D": "n = 24, p = 0.1",
        },
        answer="B",
        explain="公式：E(X) = np = 2.4，D(X) = np(1−p) = 1.44，两式相除得 1−p = 0.6 ⇒ p = 0.4，n = 6。",
    ),
    dict(
        chapter=CH3, section="第二节 方差", no=2, page=29, type="single",
        stem="设 X, Y 相互独立，且都服从正态分布 N(μ, σ²)，则有（ ）。",
        options={
            "A": "E(X − Y) = E(X) + E(Y)",
            "B": "E(X − Y) = 2μ",
            "C": "D(X − Y) = D(X) − D(Y)",
            "D": "D(X − Y) = 2σ²",
        },
        answer="D",
        explain="公式：独立 ⇒ D(X−Y) = D(X) + D(Y) = σ² + σ² = 2σ²；"
                "另有 E(X−Y) = μ − μ = 0（A、B 错）。",
    ),
    dict(
        chapter=CH3, section="第二节 方差", no=3, page=29, type="single",
        stem="下列结论中错误的是（ ）。",
        options={
            "A": "若 X ~ B(n,p)，则 E(X) = np",
            "B": "若 X ~ U(−1,1)，则 D(X) = 0",
            "C": "若 X ~ P(λ)，则 E(X) = D(X)",
            "D": "若 X ~ N(μ,σ²)，则 (X−μ)/σ ~ N(0,1)",
        },
        answer="B",
        explain="公式：D(U(a,b)) = (b−a)²/12，故 D(U(−1,1)) = 2²/12 = 1/3 ≠ 0。",
    ),
    dict(
        chapter=CH3, section="第二节 方差", no=4, page=29, type="single",
        stem="设随机变量 X 满足 E(X) = a，E(X²) = b，c 为常数，则 D(cX) =（ ）。",
        options={
            "A": "c(a − b²)",
            "B": "c(b − a²)",
            "C": "c²(b − a²)",
            "D": "c²(a − b²)",
        },
        answer="C",
        explain="公式：D(X) = E(X²) − [E(X)]² = b − a²，再由 D(cX) = c²D(X) 得 c²(b − a²)。",
    ),
    dict(
        chapter=CH3, section="第三节 协方差与相关系数", no=1, page=31, type="single",
        stem="设随机变量 X, Y 的期望和方差存在，且 D(X−Y) = D(X) + D(Y)，则下列说法不正确的是（ ）。",
        options={
            "A": "D(X + Y) = D(X) + D(Y)",
            "B": "E(XY) = E(X)E(Y)",
            "C": "X, Y 不相关",
            "D": "X, Y 相互独立",
        },
        answer="D",
        explain="公式：D(X−Y) = D(X) + D(Y) − 2Cov(X,Y) ⇒ Cov(X,Y) = 0 ⇒ 不相关 "
                "⇔ E(XY) = E(X)E(Y) ⇔ D(X+Y) = D(X)+D(Y)。"
                "但不相关 ⇏ 独立（只有二维正态时二者才等价），所以推不出 D。",
    ),
    dict(
        chapter=CH3, section="第三节 协方差与相关系数", no=2, page=31, type="single",
        stem="设 (X, Y) 服从二元正态分布，则下列结论中错误的是（ ）。",
        options={
            "A": "(X, Y) 的边缘分布仍然是正态分布",
            "B": "X, Y 相互独立等价于 X, Y 不相关",
            "C": "(X, Y) 的分布函数唯一确定边缘分布函数",
            "D": "由 (X, Y) 的边缘概率密度可以完全确定 (X, Y) 的概率密度",
        },
        answer="D",
        explain="公式：二元正态密度 f(x,y) 由 μ₁, μ₂, σ₁, σ₂ 和相关系数 ρ 五个参数决定，"
                "而边缘密度只含 μ₁,σ₁,μ₂,σ₂，丢掉了 ρ ⇒ 不能由边缘还原联合密度。",
    ),
    dict(
        chapter=CH3, section="第三节 协方差与相关系数", no=3, page=31, type="single",
        stem="设 X, Y 为随机变量，则与 Cov(X, Y) = 0 不等价的是（ ）。",
        options={
            "A": "X 与 Y 一定相互独立",
            "B": "X 与 Y 一定不相关",
            "C": "D(X + Y) = D(X) + D(Y)",
            "D": "D(X − Y) = D(X) + D(Y)",
        },
        answer="A",
        explain="公式：Cov(X,Y) = 0 ⇔ 不相关 ⇔ D(X±Y) = D(X)+D(Y)。"
                "独立 ⇒ Cov = 0，但反之不成立，故“一定相互独立”不等价。",
    ),
    dict(
        chapter=CH3, section="第三节 协方差与相关系数", no=4, page=31, type="single",
        stem="设随机变量 X, Y 不相关，且 E(X) = 2，E(Y) = 1，D(X) = 3，则 E[X(X + Y − 2)] =（ ）。",
        options={
            "A": "−3",
            "B": "3",
            "C": "−5",
            "D": "5",
        },
        answer="D",
        explain="公式：不相关 ⇒ E(XY) = E(X)E(Y) = 2×1；"
                "E[X(X+Y−2)] = E(X²) + E(XY) − 2E(X)，其中 E(X²) = D(X) + [E(X)]² = 3 + 4 = 7，"
                "故 = 7 + 2 − 4 = 5。",
    ),
    dict(
        chapter=CH3, section="总习题三", no=1, page=33, type="single",
        stem="设随机变量 X₁, X₂ 的数学期望都存在，则下列结论一定正确的是（ ）。",
        options={
            "A": "E(X²) ≥ E(X)",
            "B": "E(X²) ≥ [E(X)]²",
            "C": "E(X²) ≤ E(X)",
            "D": "E(X²) ≤ [E(X)]²",
        },
        answer="B",
        explain="公式：D(X) = E(X²) − [E(X)]² ≥ 0 ⇒ E(X²) ≥ [E(X)]²，对任意随机变量恒成立。",
    ),
    dict(
        chapter=CH3, section="总习题三", no=2, page=33, type="single",
        stem="若随机变量 X 服从（ ），则有 E(X) = 3，D(X) = 4/3。",
        options={
            "A": "U(0, 6)",
            "B": "U(1, 5)",
            "C": "U(2, 4)",
            "D": "U(−3, 3)",
        },
        answer="B",
        explain="公式：X ~ U(a,b) 时 E(X) = (a+b)/2，D(X) = (b−a)²/12。"
                "U(1,5)：E = 3，D = 4²/12 = 16/12 = 4/3。",
    ),
    dict(
        chapter=CH3, section="总习题三", no=3, page=33, type="single",
        stem="一个二项分布的随机变量，其方差与数学期望之比为 3:4，则该分布的参数 p =（ ）。",
        options={
            "A": "0.25",
            "B": "0.5",
            "C": "0.75",
            "D": "不确定",
        },
        answer="A",
        explain="公式：D(X)/E(X) = np(1−p)/(np) = 1 − p = 3/4 ⇒ p = 1/4 = 0.25。",
    ),

    # ================= 第四章 =================
    dict(
        chapter=CH4, section="第二节 大数定律", no=1, page=35, type="single",
        stem="设有非负随机变量 X，若 E(X²) = 1.1，D(X) = 0.1，则下列结论一定成立的是（ ）。",
        options={
            "A": "P{−1 &lt; X &lt; 1} ≥ 0.9",
            "B": "P{0 &lt; X &lt; 2} ≥ 0.9",
            "C": "P{X + 1 ≥ 2} ≥ 0.9",
            "D": "P{|X| ≥ 1} ≤ 0.1",
        },
        answer="B",
        explain="公式：E(X)² = E(X²) − D(X) = 1.1 − 0.1 = 1，X ≥ 0 ⇒ E(X) = 1；"
                "切比雪夫不等式 P{|X − E(X)| ≥ ε} ≤ D(X)/ε²，取 ε = 1 得 P{|X−1| ≥ 1} ≤ 0.1，"
                "即 P{0 &lt; X &lt; 2} ≥ 0.9。",
    ),

    # ================= 第五章 =================
    dict(
        chapter=CH5, section="第二节 统计量与三大抽样分布", no=1, page=38, type="single",
        stem="下面关于统计量的说法不正确的是（ ）。",
        options={
            "A": "统计量与总体同分布",
            "B": "统计量是随机变量",
            "C": "统计量是样本的函数",
            "D": "统计量不含未知参数",
        },
        answer="A",
        explain="公式：统计量的定义 —— 样本的函数且不含未知参数，因此是随机变量；"
                "但它未必与总体同分布（如 X̄ ~ N(μ, σ²/n) 与总体 N(μ, σ²) 不同）。",
    ),
    dict(
        chapter=CH5, section="第二节 统计量与三大抽样分布", no=2, page=38, type="single",
        stem="已知 X₁, X₂, …, X<sub>n</sub> 是来自总体 X ~ N(μ, σ²) 的样本，则下列关系中正确的是（ ）。",
        options={
            "A": "E(X̄) = nμ",
            "B": "D(X̄) = σ²",
            "C": "E(S²) = σ²",
            "D": "E(B<sub>2</sub>) = σ²",
        },
        answer="C",
        explain="公式：E(X̄) = μ，D(X̄) = σ²/n，E(S²) = σ²（S² 无偏），"
                "而 E(B₂) = E[(1/n)Σ(X<sub>i</sub>−X̄)²] = (n−1)σ²/n。",
    ),
    dict(
        chapter=CH5, section="第二节 统计量与三大抽样分布", no=3, page=38, type="single",
        stem="样本 X₁, X₂, X₃, X₄ 取自正态总体 X，E(X) = a 已知，而 D(X) = σ² 未知，则下列随机变量中哪些不能作为统计量？（ ）",
        options={
            "A": "X̄ = (1/4)Σ<sub>i=1</sub><sup>4</sup> X<sub>i</sub>",
            "B": "h = X₁ + X₂ − 2a",
            "C": "k = (1/σ²)Σ<sub>i=1</sub><sup>4</sup> (X<sub>i</sub> − X̄)²",
            "D": "S² = (1/3)Σ<sub>i=1</sub><sup>4</sup> (X<sub>i</sub> − X̄)²",
        },
        answer="C",
        explain="公式：统计量不得含任何未知参数。σ² 未知 ⇒ C 项含 σ²，不是统计量；"
                "B 项里的 a 是已知参数，可以用。",
    ),
    dict(
        chapter=CH5, section="第三节 正态总体的抽样分布", no=3, page=39, type="single",
        stem="设随机变量 X ~ t(n) (n &gt; 1)，Y = 1/X²，则下列关系中正确的是（ ）。",
        options={
            "A": "Y ~ χ²(n)",
            "B": "Y ~ χ²(n−1)",
            "C": "Y ~ F(n, 1)",
            "D": "Y ~ F(1, n)",
        },
        answer="C",
        explain="公式：X = Z/√(U/n)（Z ~ N(0,1)，U ~ χ²(n) 独立）⇒ X² = (Z²/1)/(U/n) ~ F(1, n)，"
                "取倒数 Y = 1/X² ~ F(n, 1)。",
    ),
    dict(
        chapter=CH5, section="第三节 正态总体的抽样分布", no=4, page=39, type="single",
        stem="设 z<sub>α</sub>、χ²<sub>α</sub>(n)、t<sub>α</sub>(n)、F<sub>α</sub>(n₁,n₂) 分别是标准正态分布 N(0,1)、χ² 分布、t 分布、F 分布的上 α 分位点，则下列结论中错误的是（ ）。",
        options={
            "A": "z<sub>α</sub> = −z<sub>1−α</sub>",
            "B": "χ²<sub>α</sub>(n) = 1 − χ²<sub>1−α</sub>(n)",
            "C": "t<sub>α</sub>(n) = −t<sub>1−α</sub>(n)",
            "D": "F<sub>α</sub>(n₁, n₂) = 1/F<sub>1−α</sub>(n₂, n₁)",
        },
        answer="B",
        explain="公式：χ² 分布不对称，上 α 分位点与 1−α 分位点之间不存在“1 − …”型关系 ⇒ B 错。"
                "其余三项成立：z 分布在对称性下 z<sub>α</sub> = −z<sub>1−α</sub>；"
                "t 分布对称，t<sub>α</sub>(n) = −t<sub>1−α</sub>(n)；F 分布有倒数关系 F<sub>α</sub>(n₁,n₂) = 1/F<sub>1−α</sub>(n₂,n₁)。"
                "（注：作业册原印 C 为“t<sub>α</sub>(n) = 1 − t<sub>1−α</sub>(n)”，按 − 号理解才成立，属印刷笔误）",
    ),
    dict(
        chapter=CH5, section="第三节 正态总体的抽样分布", no=5, page=39, type="single",
        stem="设 X₁, X₂, …, X<sub>n</sub> (n ≥ 2) 是来自总体 N(μ, σ²) (σ &gt; 0) 的简单随机样本。令 X̄ = (1/n)ΣX<sub>i</sub>，S² = (1/(n−1))Σ(X<sub>i</sub>−X̄)²，S*² = (1/n)Σ(X<sub>i</sub>−μ)²，则（ ）。",
        options={
            "A": "√n(X̄ − μ)/S ~ t(n)",
            "B": "√n(X̄ − μ)/S ~ t(n−1)",
            "C": "√n(X̄ − μ)/S* ~ t(n)",
            "D": "√n(X̄ − μ)/S* ~ t(n−1)",
        },
        answer="B",
        explain="公式：σ² 未知时用无偏样本方差 S² 代替，"
                "t = (X̄ − μ)/(S/√n) = √n(X̄ − μ)/S ~ t(n−1)（自由度 n−1）。"
                "S* 里含未知的 μ，本身不是统计量，故 C、D 不成立。",
    ),

    # ================= 第六章 =================
    dict(
        chapter=CH6, section="第一节 参数的点估计", no=1, page=40, type="single",
        stem="设总体 X 的均值 μ 与方差 σ² 都存在但未知，而 X₁, X₂, …, X<sub>n</sub> 为来自 X 的样本，则均值 μ 与方差 σ² 的矩估计量分别是（ ）。",
        options={
            "A": "X̄ 和 S²",
            "B": "X̄ 和 (1/n)Σ<sub>i=1</sub><sup>n</sup>(X<sub>i</sub> − μ)²",
            "C": "μ 和 σ²",
            "D": "X̄ 和 (1/n)Σ<sub>i=1</sub><sup>n</sup>(X<sub>i</sub> − X̄)²",
        },
        answer="D",
        explain="公式：矩估计令总体矩 = 样本矩。E(X) = μ ⇒ μ̂ = X̄；"
                "E(X²) = σ² + μ² ⇒ σ̂² = (1/n)ΣX<sub>i</sub>² − X̄² = (1/n)Σ(X<sub>i</sub>−X̄)² = B₂。"
                "A 项的 S² 是无偏估计量（分母 n−1），不是矩估计。",
    ),
    dict(
        chapter=CH6, section="第一节 参数的点估计", no=2, page=40, type="single",
        stem="设 X ~ U(0, θ)，其中 θ &gt; 0 为未知参数，又 X₁, X₂, …, X<sub>n</sub> 为来自总体 X 的样本，则 θ 的矩估计量是（ ）。",
        options={
            "A": "X̄",
            "B": "2X̄",
            "C": "max{X<sub>i</sub>}",
            "D": "min{X<sub>i</sub>}",
        },
        answer="B",
        explain="公式：E(X) = (0+θ)/2 = θ/2，令 θ/2 = X̄ ⇒ θ̂ = 2X̄。",
    ),
    dict(
        chapter=CH6, section="第一节 参数的点估计", no=3, page=40, type="single",
        stem="设总体 X 的均值 μ 与方差 σ² 都存在但未知，而 X₁, X₂, …, X<sub>n</sub> 为来自 X 的样本，无论总体 X 服从什么分布，（ ）是 μ 和 σ² 的无偏估计量。",
        options={
            "A": "(1/n)ΣX<sub>i</sub> 和 (1/n)Σ(X<sub>i</sub> − X̄)²",
            "B": "(1/n)ΣX<sub>i</sub> 和 (1/(n−1))Σ(X<sub>i</sub> − X̄)²",
            "C": "(1/(n−1))ΣX<sub>i</sub> 和 (1/(n−1))Σ(X<sub>i</sub> − μ)²",
            "D": "(1/n)ΣX<sub>i</sub> 和 (1/n)Σ(X<sub>i</sub> − μ)²",
        },
        answer="B",
        explain="公式：E(X̄) = μ（任意总体）；E(S²) = E[(1/(n−1))Σ(X<sub>i</sub>−X̄)²] = σ²（任意总体）。"
                "而 E[(1/n)Σ(X<sub>i</sub>−X̄)²] = (n−1)σ²/n ≠ σ²，有偏；"
                "C 项的 ΣX<sub>i</sub>/(n−1) 期望是 nμ/(n−1) ≠ μ。",
    ),
    dict(
        chapter=CH6, section="第一节 参数的点估计", no=4, page=41, type="multi",
        stem="设 X₁, X₂, X₃ 是来自总体 X 的一个样本，且 E(X) = μ，D(X) = σ²，则下列估计量中是 μ 的无偏估计量的是 ____，其中估计量 ____ 最有效。（选出全部无偏的估计量）",
        options={
            "A": "μ̂₁ = (1/5)X₁ + (3/10)X₂ + (1/2)X₃",
            "B": "μ̂₂ = (1/3)X₁ + (1/4)X₂ + (5/12)X₃",
            "C": "μ̂₃ = (1/3)X₁ + (1/4)X₂ + (1/12)X₃",
            "D": "μ̂₄ = (1/3)X₁ + (3/4)X₂ − (1/12)X₃",
        },
        answer="ABD",
        explain="公式：线性估计 Σc<sub>i</sub>X<sub>i</sub> 无偏 ⇔ Σc<sub>i</sub> = 1；"
                "有效性比 D(μ̂) = σ²Σc<sub>i</sub>² 的大小，越小越有效。"
                "系数和：A 1/5+3/10+1/2 = 1 ✓；B 1/3+1/4+5/12 = 1 ✓；C 1/3+1/4+1/12 = 2/3 ✗；"
                "D 1/3+3/4−1/12 = 1 ✓。Σc<sub>i</sub>²：A = 0.38，B = 50/144 ≈ 0.347，D = 98/144 ≈ 0.681 ⇒ "
                "**最有效的是 B**（原题第二空答案）。",
    ),
    dict(
        chapter=CH6, section="第二节 参数的区间估计", no=1, page=43, type="single",
        stem="总体未知参数 θ 的置信水平为 0.95 的置信区间的意义是（ ）。",
        options={
            "A": "区间平均含总体 95% 的值",
            "B": "区间平均含样本 95% 的值",
            "C": "未知参数 θ 有 95% 的可靠程度都落入此区间",
            "D": "区间有 95% 的可靠程度包含参数 θ 的真值",
        },
        answer="D",
        explain="公式：置信水平 1−α 指随机区间 (θ̂<sub>L</sub>, θ̂<sub>U</sub>) 满足 "
                "P{θ̂<sub>L</sub> &lt; θ &lt; θ̂<sub>U</sub>} = 1−α —— 说“区间”包含真值的概率，"
                "不能说“θ 落入区间的概率”（θ 是常数，不是随机变量）。",
    ),
    dict(
        chapter=CH6, section="第二节 参数的区间估计", no=2, page=43, type="single",
        stem="设区间估计的置信水平为 1−α (0 &lt; α &lt; 1)，关于置信区间的可靠程度与精确程度，下列说法不正确的是（ ）。",
        options={
            "A": "若可靠程度越高，则置信区间包含未知参数的可能性越大",
            "B": "如果 α 越小，则可靠程度越高，精确程度越低",
            "C": "如果 1−α 越小，则可靠程度越高，精确程度越低",
            "D": "若精确程度越高，则可靠程度越低，而 1−α 越小",
        },
        answer="C",
        explain="公式：1−α 是可靠程度，越大越可靠但区间越宽、精度越低。"
                "所以 1−α 越小 ⇒ 可靠程度越低（而非越高），C 项说法相反。",
    ),
    dict(
        chapter=CH6, section="第三节 假设检验", no=3, page=44, type="single",
        stem="在以 H₀ 为原假设的假设检验中，犯第一类错误的是（ ）。",
        options={
            "A": "当 H₀ 为假时，接受了 H₀",
            "B": "当 H₀ 为假时，拒绝了 H₀",
            "C": "当 H₀ 为真时，接受了 H₀",
            "D": "当 H₀ 为真时，拒绝了 H₀",
        },
        answer="D",
        explain="公式：第一类错误 = 弃真，P{拒绝 H₀ | H₀ 为真} = α；"
                "第二类错误 = 取伪，P{接受 H₀ | H₀ 为假} = β。",
    ),
    dict(
        chapter=CH6, section="第三节 假设检验", no=4, page=44, type="single",
        stem="在假设检验中，显著性水平 α 表示（ ）。",
        options={
            "A": "原假设为真时，被拒绝的概率",
            "B": "原假设为假时，被接受的概率",
            "C": "原假设为真时，被接受的概率",
            "D": "原假设为假时，被拒绝的概率",
        },
        answer="A",
        explain="公式：α = P{拒绝 H₀ | H₀ 为真}，即犯第一类错误（弃真）的概率上限。",
    ),
    dict(
        chapter=CH6, section="第三节 假设检验", no=5, page=44, type="single",
        stem="假设检验中，若增大样本容量，则犯两类错误的概率（ ）。",
        options={
            "A": "都增大",
            "B": "都减小",
            "C": "都不变",
            "D": "一个增大，一个减小",
        },
        answer="B",
        explain="公式：检验统计量的标准误 ∝ 1/√n，n 增大 ⇒ 抽样分布更集中 ⇒ "
                "α 与 β 可以同时减小（固定 α 时 β 下降）。",
    ),
]
