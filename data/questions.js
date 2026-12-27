/* 由 tools/build_questions.py 自动生成，勿手改；改题库请改 tools/questions_data.py */
window.QUIZ_META = {
  "title": "概率论与数理统计 · 随身刷题",
  "shortTitle": "概率刷题",
  "count": 58,
  "sources": "概率B作业册.pdf",
  "chapters": [
    "第一章 随机事件的概率",
    "第二章 随机变量及其分布",
    "第三章 随机变量的数字特征",
    "第四章 极限定理",
    "第五章 样本与抽样分布",
    "第六章 参数估计与假设检验"
  ],
  "sections": [
    {
      "chapter": "第一章 随机事件的概率",
      "section": "第一节 随机事件及其运算"
    },
    {
      "chapter": "第一章 随机事件的概率",
      "section": "第二节 随机事件的概率"
    },
    {
      "chapter": "第一章 随机事件的概率",
      "section": "第三节 条件概率与事件独立性"
    },
    {
      "chapter": "第一章 随机事件的概率",
      "section": "总习题一"
    },
    {
      "chapter": "第二章 随机变量及其分布",
      "section": "第一节 随机变量及其分布"
    },
    {
      "chapter": "第二章 随机变量及其分布",
      "section": "第二节 离散型随机变量及其分布"
    },
    {
      "chapter": "第二章 随机变量及其分布",
      "section": "第三节 连续型随机变量及其分布"
    },
    {
      "chapter": "第二章 随机变量及其分布",
      "section": "第五节 多维随机变量的条件分布"
    },
    {
      "chapter": "第二章 随机变量及其分布",
      "section": "第六节 随机变量函数的分布"
    },
    {
      "chapter": "第二章 随机变量及其分布",
      "section": "总习题二"
    },
    {
      "chapter": "第三章 随机变量的数字特征",
      "section": "第二节 方差"
    },
    {
      "chapter": "第三章 随机变量的数字特征",
      "section": "第三节 协方差与相关系数"
    },
    {
      "chapter": "第三章 随机变量的数字特征",
      "section": "总习题三"
    },
    {
      "chapter": "第四章 极限定理",
      "section": "第二节 大数定律"
    },
    {
      "chapter": "第五章 样本与抽样分布",
      "section": "第二节 统计量与三大抽样分布"
    },
    {
      "chapter": "第五章 样本与抽样分布",
      "section": "第三节 正态总体的抽样分布"
    },
    {
      "chapter": "第六章 参数估计与假设检验",
      "section": "第一节 参数的点估计"
    },
    {
      "chapter": "第六章 参数估计与假设检验",
      "section": "第二节 参数的区间估计"
    },
    {
      "chapter": "第六章 参数估计与假设检验",
      "section": "第三节 假设检验"
    }
  ]
};
window.QUESTIONS = [
  {
    "id": 1,
    "chapter": "第一章 随机事件的概率",
    "section": "第一节 随机事件及其运算",
    "no": 1,
    "page": 1,
    "type": "single",
    "stem": "设随机事件 A, B 满足关系 A ⊃ B，则下列表述正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "若 A 发生，则 B 必发生"
      },
      {
        "key": "B",
        "text": "A, B 同时发生"
      },
      {
        "key": "C",
        "text": "若 A 发生，则 B 必不发生"
      },
      {
        "key": "D",
        "text": "若 A 不发生，则 B 一定不发生"
      }
    ],
    "answer": "D",
    "explain": "公式：A ⊃ B ⇔ B ⊂ A ⇔ A 不发生 ⇒ B 不发生（<u>A</u> ⊂ <u>B</u>）。A⊃B 只说明 B 发生必然导致 A 发生，反过来不成立，所以 A 项方向反了。"
  },
  {
    "id": 2,
    "chapter": "第一章 随机事件的概率",
    "section": "第一节 随机事件及其运算",
    "no": 2,
    "page": 1,
    "type": "single",
    "stem": "设 A, B 为任意两个事件，则下列关系式成立的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "(A∪B) − B = A"
      },
      {
        "key": "B",
        "text": "(A∪B) − B ⊃ A"
      },
      {
        "key": "C",
        "text": "(A∪B) − B ⊂ A"
      },
      {
        "key": "D",
        "text": "(A − B) ∪ B = A"
      }
    ],
    "answer": "C",
    "explain": "公式：(A∪B) − B = (A∪B)∩<u>B</u> = A∩<u>B</u> = A − B ⊂ A，对任意 A、B 恒成立。A 项要 P 上成立必须 A∩B=∅；D 项 (A−B)∪B = A∪B ≠ A。"
  },
  {
    "id": 3,
    "chapter": "第一章 随机事件的概率",
    "section": "第二节 随机事件的概率",
    "no": 1,
    "page": 2,
    "type": "single",
    "stem": "随机事件 A 与 B 互不相容，且 P(A) > P(B) > 0，则以下结论正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "P(A) = 1 − P(B)"
      },
      {
        "key": "B",
        "text": "P(AB) = P(A)P(B)"
      },
      {
        "key": "C",
        "text": "P(A∪B) = 1"
      },
      {
        "key": "D",
        "text": "P(<u>AB</u>) = 1 − P(AB)"
      }
    ],
    "answer": "D",
    "explain": "公式：<u>AB</u> 是 AB 的对立事件（对偶律 <u>AB</u> = <u>A</u>∪<u>B</u>），由归一性 P(<u>AB</u>) = 1 − P(AB) 恒成立。互不相容只给出 P(AB)=0，得不出 P(A)+P(B)=1（A、C 错），也推不出独立（B 错）。"
  },
  {
    "id": 4,
    "chapter": "第一章 随机事件的概率",
    "section": "第二节 随机事件的概率",
    "no": 2,
    "page": 2,
    "type": "single",
    "stem": "若两个事件 A, B 相容，则有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "P(A∪B) = P(A) + P(B)"
      },
      {
        "key": "B",
        "text": "P(A∪B) = P(A) + P(B) − P(AB)"
      },
      {
        "key": "C",
        "text": "P(A∪B) = 1 − P(<u>A</u>) + P(<u>B</u>)"
      },
      {
        "key": "D",
        "text": "P(A∪B) = 1 − P(<u>A</u>)P(<u>B</u>)"
      }
    ],
    "answer": "B",
    "explain": "公式：加法公式 P(A∪B) = P(A) + P(B) − P(AB)，对任意事件恒成立。A 项只在互不相容（P(AB)=0）时成立，而本题已说相容；D 项要 A、B 相互独立才成立。"
  },
  {
    "id": 5,
    "chapter": "第一章 随机事件的概率",
    "section": "第二节 随机事件的概率",
    "no": 3,
    "page": 2,
    "type": "single",
    "stem": "若两个事件 A, B 同时出现的概率为 P(AB) = 0，则下列结论正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "A, B 互不相容"
      },
      {
        "key": "B",
        "text": "AB 是不可能事件"
      },
      {
        "key": "C",
        "text": "AB 不一定是不可能事件"
      },
      {
        "key": "D",
        "text": "P(A) = 0 或 P(B) = 0"
      }
    ],
    "answer": "C",
    "explain": "公式：P(AB) = 0 推不出 AB = ∅（概率为 0 的事件未必是不可能事件，如几何概型中取到某一点）。“互不相容/不可能事件”是事件层面的说法，不能由概率层面反推。"
  },
  {
    "id": 6,
    "chapter": "第一章 随机事件的概率",
    "section": "第二节 随机事件的概率",
    "no": 4,
    "page": 2,
    "type": "single",
    "stem": "设 A, B 为随机事件，则 P(A) = P(B) 的充分必要条件是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "P(A∪B) = P(A) + P(B)"
      },
      {
        "key": "B",
        "text": "P(AB) = P(A)P(B)"
      },
      {
        "key": "C",
        "text": "P(<u>A</u>B) = P(A<u>B</u>)"
      },
      {
        "key": "D",
        "text": "P(AB) = P(<u>A</u><u>B</u>)"
      }
    ],
    "answer": "C",
    "explain": "公式：P(A) = P(AB) + P(A<u>B</u>)，P(B) = P(AB) + P(<u>A</u>B)，两式相减即得 P(A) = P(B) ⇔ P(A<u>B</u>) = P(<u>A</u>B)。"
  },
  {
    "id": 7,
    "chapter": "第一章 随机事件的概率",
    "section": "第三节 条件概率与事件独立性",
    "no": 1,
    "page": 3,
    "type": "single",
    "stem": "设随机事件 A, B 满足 P(A|B) = 1，则下列结论正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "A 是必然事件"
      },
      {
        "key": "B",
        "text": "B 是必然事件"
      },
      {
        "key": "C",
        "text": "AB = B"
      },
      {
        "key": "D",
        "text": "P(AB) = P(B)"
      }
    ],
    "answer": "D",
    "explain": "公式：P(A|B) = P(AB)/P(B) = 1 ⇒ P(AB) = P(B)。这是概率层面的等式；事件层面 AB = B（C 项）成立还需 B⊂A，未必成立。"
  },
  {
    "id": 8,
    "chapter": "第一章 随机事件的概率",
    "section": "第三节 条件概率与事件独立性",
    "no": 2,
    "page": 3,
    "type": "single",
    "stem": "设 A, B 为两个随机事件，且 0 < P(A) < 1，则下列命题正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "若 P(A<u>B</u>) = P(A)，则 A, B 互斥"
      },
      {
        "key": "B",
        "text": "若 P(<u>B</u>|A) = 1，则 P(AB) = 0"
      },
      {
        "key": "C",
        "text": "若 P(AB) + P(<u>A</u><u>B</u>) = 1，则 A, B 为对立事件"
      },
      {
        "key": "D",
        "text": "若 P(B|A) = 1，则 B 为必然事件"
      }
    ],
    "answer": "B",
    "explain": "公式：P(<u>B</u>|A) = P(A<u>B</u>)/P(A) = 1 ⇒ P(A<u>B</u>) = P(A) ⇒ P(AB) = P(A) − P(A<u>B</u>) = 0。A 项同样能推出 P(AB)=0，但“互斥”是事件层面 AB=∅，推不出；C 项若对立则 P(AB)+P(<u>A</u><u>B</u>)=0≠1；D 项只说明 A 发生时 B 几乎必发生。"
  },
  {
    "id": 9,
    "chapter": "第一章 随机事件的概率",
    "section": "第三节 条件概率与事件独立性",
    "no": 3,
    "page": 3,
    "type": "single",
    "stem": "设随机事件 A, B 互不相容，且有 P(A) > 0, P(B) > 0，则下列关系成立的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "A, B 相互独立"
      },
      {
        "key": "B",
        "text": "A, B 不相互独立"
      },
      {
        "key": "C",
        "text": "A, B 互为对立事件"
      },
      {
        "key": "D",
        "text": "A, B 不互为对立事件"
      }
    ],
    "answer": "B",
    "explain": "公式：独立 ⇔ P(AB) = P(A)P(B)。互不相容给出 P(AB) = 0，而 P(A)P(B) > 0，故 P(AB) ≠ P(A)P(B)，一定不独立。C、D 都不恒真：互不相容未必对立（P(A)+P(B) 未必为 1）。"
  },
  {
    "id": 10,
    "chapter": "第一章 随机事件的概率",
    "section": "第三节 条件概率与事件独立性",
    "no": 4,
    "page": 3,
    "type": "single",
    "stem": "设事件 A, B 相互独立，则下面说法中错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "A 与 <u>B</u> 相互独立"
      },
      {
        "key": "B",
        "text": "<u>A</u> 与 <u>B</u> 相互独立"
      },
      {
        "key": "C",
        "text": "P(<u>A</u>B) = P(<u>A</u>)P(B)"
      },
      {
        "key": "D",
        "text": "A 与 B 一定互斥"
      }
    ],
    "answer": "D",
    "explain": "公式：独立 ⇒ A 与 <u>B</u>、<u>A</u> 与 <u>B</u>、<u>A</u> 与 B 都独立（对偶律可证）。又若 P(A)>0、P(B)>0 且独立，则 P(AB)=P(A)P(B)>0，说明能同时发生，不互斥。"
  },
  {
    "id": 11,
    "chapter": "第一章 随机事件的概率",
    "section": "第三节 条件概率与事件独立性",
    "no": 5,
    "page": 3,
    "type": "single",
    "stem": "设 0 < P(B) < 1，且 P(A|B) + P(A|<u>B</u>) = 1，则下列选项中正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "A 与 B 互不相容"
      },
      {
        "key": "B",
        "text": "A 与 B 对立"
      },
      {
        "key": "C",
        "text": "A 与 B 独立"
      },
      {
        "key": "D",
        "text": "A 与 B 不独立"
      }
    ],
    "answer": "C",
    "explain": "公式：P(A|B) = 1 − P(A|<u>B</u>) = P(<u>A</u>|<u>B</u>)，即 P(AB)/P(B) = P(<u>A</u><u>B</u>)/P(<u>B</u>)，交叉相乘整理得 P(AB) = P(A)P(B) ⇒ 独立。"
  },
  {
    "id": 12,
    "chapter": "第一章 随机事件的概率",
    "section": "总习题一",
    "no": 1,
    "page": 7,
    "type": "single",
    "stem": "在三局两胜制的比赛中，若以 A<sub>i</sub> (i = 1,2,3) 表示甲赢得第 i 局，则甲取胜这一事件可以表示为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "A<sub>1</sub> ∪ A<sub>2</sub> ∪ A<sub>3</sub>"
      },
      {
        "key": "B",
        "text": "A<sub>1</sub>A<sub>2</sub> ∪ <u>A</u><sub>1</sub>A<sub>2</sub>A<sub>3</sub> ∪ A<sub>1</sub><u>A</u><sub>2</sub>A<sub>3</sub>"
      },
      {
        "key": "C",
        "text": "A<sub>1</sub>A<sub>2</sub>A<sub>3</sub>"
      },
      {
        "key": "D",
        "text": "A<sub>1</sub> ∪ A<sub>2</sub>"
      }
    ],
    "answer": "B",
    "explain": "公式：甲取胜 = {2:0 直落} ∪ {先负后两胜} ∪ {胜负胜} = A₁A₂ ∪ <u>A</u>₁A₂A₃ ∪ A₁<u>A</u>₂A₃。三种情况互不相容，直接相加。"
  },
  {
    "id": 13,
    "chapter": "第一章 随机事件的概率",
    "section": "总习题一",
    "no": 2,
    "page": 7,
    "type": "single",
    "stem": "设 A, B, C 是三个相互独立的随机事件，且 0 < P(C) < 1，则在下列给定的四对事件中不相互独立的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "<u>A∪B</u> 与 C"
      },
      {
        "key": "B",
        "text": "<u>AC</u> 与 <u>C</u>"
      },
      {
        "key": "C",
        "text": "<u>A−B</u> 与 C"
      },
      {
        "key": "D",
        "text": "<u>AB</u> 与 <u>C</u>"
      }
    ],
    "answer": "B",
    "explain": "公式：只由 A、B 生成的事件与 C（或 <u>C</u>）必独立 —— A、C、D 三项都属于这种情形。B 项 P(<u>AC</u> ∩ <u>C</u>) = P(<u>C</u>)，而 P(<u>AC</u>)P(<u>C</u>) = [1 − P(A)P(C)](1 − P(C))，两者相等等价于 P(A)P(C) = 0，一般不成立 ⇒ 不独立。"
  },
  {
    "id": 14,
    "chapter": "第二章 随机变量及其分布",
    "section": "第一节 随机变量及其分布",
    "no": 1,
    "page": 8,
    "type": "single",
    "stem": "下列函数中，可以作为某个随机变量的分布函数的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "F(x) = 0 (x≤0)；0.3 (0&lt;x≤1)；0.5 (1&lt;x&lt;2)；1 (x≥2)"
      },
      {
        "key": "B",
        "text": "F(x) = 0 (x≤0)；0.3 (0&lt;x&lt;3)；0.2 (3≤x≤4)；1 (x≥4)"
      },
      {
        "key": "C",
        "text": "F(x) = 0 (x≤0)；0.5 (0&lt;x≤2)；0.25 (2&lt;x≤3)；1 (x&gt;3)"
      },
      {
        "key": "D",
        "text": "F(x) = 0 (x&lt;0)；0.3 (0≤x&lt;1)；0.4 (1≤x&lt;2)；1 (x≥2)"
      }
    ],
    "answer": "D",
    "explain": "公式：分布函数三条判据 —— 单调不减、右连续、F(−∞)=0 且 F(+∞)=1。B、C 出现下降（0.3→0.2、0.5→0.25）不满足单调不减；A 在 x=1 处 F(1)=0.3 而 F(1⁺)=0.5，不右连续；只有 D 三条全满足。"
  },
  {
    "id": 15,
    "chapter": "第二章 随机变量及其分布",
    "section": "第二节 离散型随机变量及其分布",
    "no": 1,
    "page": 10,
    "type": "single",
    "stem": "设随机变量 X 服从参数为 λ 的泊松分布，则 P(X &gt; 1) 等于（ ）。",
    "options": [
      {
        "key": "A",
        "text": "λe<sup>−λ</sup>"
      },
      {
        "key": "B",
        "text": "e<sup>−λ</sup>"
      },
      {
        "key": "C",
        "text": "1 − (1 + λ)e<sup>−λ</sup>"
      },
      {
        "key": "D",
        "text": "1 − e<sup>−λ</sup>"
      }
    ],
    "answer": "C",
    "explain": "公式：P(X=k) = λ<sup>k</sup>e<sup>−λ</sup>/k!，P(X&gt;1) = 1 − P(X=0) − P(X=1) = 1 − e<sup>−λ</sup> − λe<sup>−λ</sup> = 1 − (1+λ)e<sup>−λ</sup>。"
  },
  {
    "id": 16,
    "chapter": "第二章 随机变量及其分布",
    "section": "第二节 离散型随机变量及其分布",
    "no": 2,
    "page": 10,
    "type": "single",
    "stem": "一射手对目标进行射击，直到击中目标为止，假设每次射击的命中率为 p，则射击次数 X 服从（ ）分布。",
    "options": [
      {
        "key": "A",
        "text": "几何分布"
      },
      {
        "key": "B",
        "text": "二项分布"
      },
      {
        "key": "C",
        "text": "泊松分布"
      },
      {
        "key": "D",
        "text": "均匀分布"
      }
    ],
    "answer": "A",
    "explain": "公式：P(X=k) = (1−p)<sup>k−1</sup>p（k = 1,2,…）—— 首次成功所需试验次数，即几何分布。"
  },
  {
    "id": 17,
    "chapter": "第二章 随机变量及其分布",
    "section": "第三节 连续型随机变量及其分布",
    "no": 1,
    "page": 12,
    "type": "single",
    "stem": "设 f(x) = 2x (x∈[0,c])，f(x) = 0（其它）。如果 c =（ ），则 f(x) 是某一随机变量的概率密度函数。",
    "options": [
      {
        "key": "A",
        "text": "1/3"
      },
      {
        "key": "B",
        "text": "1/2"
      },
      {
        "key": "C",
        "text": "1"
      },
      {
        "key": "D",
        "text": "2/3"
      }
    ],
    "answer": "C",
    "explain": "公式：∫<sub>0</sub><sup>c</sup> 2x dx = c² = 1，且 c &gt; 0 ⇒ c = 1。"
  },
  {
    "id": 18,
    "chapter": "第二章 随机变量及其分布",
    "section": "第三节 连续型随机变量及其分布",
    "no": 2,
    "page": 12,
    "type": "single",
    "stem": "设随机变量 X 的密度函数为 f(x) = 4x³ (0&lt;x&lt;1)，f(x) = 0（其它），则使 P{X &gt; a} = P{X &lt; a} 成立的常数 a =（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1 / <sup>4</sup>√2"
      },
      {
        "key": "B",
        "text": "<sup>4</sup>√2"
      },
      {
        "key": "C",
        "text": "1 − 1/√2"
      },
      {
        "key": "D",
        "text": "1/2"
      }
    ],
    "answer": "A",
    "explain": "公式：F(a) = ∫<sub>0</sub><sup>a</sup> 4x³dx = a⁴，令 a⁴ = 1/2 ⇒ a = 2<sup>−1/4</sup> = 1/<sup>4</sup>√2。"
  },
  {
    "id": 19,
    "chapter": "第二章 随机变量及其分布",
    "section": "第三节 连续型随机变量及其分布",
    "no": 3,
    "page": 12,
    "type": "single",
    "stem": "下列函数中可以作为某一随机变量的概率密度函数的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "f(x) = cos x (0 ≤ x ≤ π)，其它为 0"
      },
      {
        "key": "B",
        "text": "f(x) = 1/2 (−2 &lt; x &lt; 2)，其它为 0"
      },
      {
        "key": "C",
        "text": "f(x) = [1/(√(2π)·σ)]·e<sup>−(x−μ)²/(2σ²)</sup> (x ≥ 0)，其它为 0"
      },
      {
        "key": "D",
        "text": "f(x) = e<sup>−x</sup> (x ≥ 0)，其它为 0"
      }
    ],
    "answer": "D",
    "explain": "公式：密度需 f(x) ≥ 0 且 ∫<sub>−∞</sub><sup>+∞</sup>f(x)dx = 1。A 在 (π/2, π] 上 cos x &lt; 0；B 的积分为 1/2×4 = 2 ≠ 1；C 是正态密度只取 x ≥ 0 的半支，积分只有 1/2；D 为指数分布，积分为 1。"
  },
  {
    "id": 20,
    "chapter": "第二章 随机变量及其分布",
    "section": "第三节 连续型随机变量及其分布",
    "no": 4,
    "page": 12,
    "type": "single",
    "stem": "设随机变量 X ~ N(μ, 4²)，Y ~ N(μ, 5²)，P<sub>1</sub> = P{X ≤ μ−4}，P<sub>2</sub> = P{Y ≥ μ+5}，则（ ）。",
    "options": [
      {
        "key": "A",
        "text": "对任意的实数 μ，P<sub>1</sub> = P<sub>2</sub>"
      },
      {
        "key": "B",
        "text": "对任意的实数 μ，P<sub>1</sub> &lt; P<sub>2</sub>"
      },
      {
        "key": "C",
        "text": "只对实数 μ 的个别值，有 P<sub>1</sub> = P<sub>2</sub>"
      },
      {
        "key": "D",
        "text": "对任意的实数 μ，P<sub>1</sub> &gt; P<sub>2</sub>"
      }
    ],
    "answer": "A",
    "explain": "公式：标准化 P<sub>1</sub> = Φ((μ−4−μ)/4) = Φ(−1)；P<sub>2</sub> = 1 − Φ((μ+5−μ)/5) = 1 − Φ(1) = Φ(−1)。μ 被消掉，恒相等。"
  },
  {
    "id": 21,
    "chapter": "第二章 随机变量及其分布",
    "section": "第三节 连续型随机变量及其分布",
    "no": 5,
    "page": 13,
    "type": "single",
    "stem": "设随机变量 X 的概率密度为 f(x)，且 f(x) = f(−x)，又 F(x) 为分布函数，则对任意实数 a，有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "F(−a) = 1 − ∫<sub>0</sub><sup>a</sup> f(x)dx"
      },
      {
        "key": "B",
        "text": "F(−a) = 1/2 − ∫<sub>0</sub><sup>a</sup> f(x)dx"
      },
      {
        "key": "C",
        "text": "F(−a) = F(a)"
      },
      {
        "key": "D",
        "text": "F(−a) = 2F(a) − 1"
      }
    ],
    "answer": "B",
    "explain": "公式：f 为偶函数 ⇒ F(0) = 1/2 且 F(−a) = 1 − F(a)；再把 F(a) = 1/2 + ∫<sub>0</sub><sup>a</sup>f(x)dx 代回，得 F(−a) = 1/2 − ∫<sub>0</sub><sup>a</sup>f(x)dx。"
  },
  {
    "id": 22,
    "chapter": "第二章 随机变量及其分布",
    "section": "第三节 连续型随机变量及其分布",
    "no": 6,
    "page": 13,
    "type": "single",
    "stem": "设随机变量 X 服从正态分布 N(μ₁, σ₁²)，Y 服从正态分布 N(μ₂, σ₂²)，且 P{|X − μ₁| &lt; 1} &gt; P{|Y − μ₂| &lt; 1}，则下式中成立的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "σ₁ &lt; σ₂"
      },
      {
        "key": "B",
        "text": "σ₁ &gt; σ₂"
      },
      {
        "key": "C",
        "text": "μ₁ &lt; μ₂"
      },
      {
        "key": "D",
        "text": "μ₁ &gt; μ₂"
      }
    ],
    "answer": "A",
    "explain": "公式：P{|X−μ| &lt; 1} = 2Φ(1/σ) − 1，随 σ 增大而减小。概率更大 ⇒ σ 更小 ⇒ σ₁ &lt; σ₂。（与 μ₁、μ₂ 无关）"
  },
  {
    "id": 23,
    "chapter": "第二章 随机变量及其分布",
    "section": "第三节 连续型随机变量及其分布",
    "no": 7,
    "page": 13,
    "type": "single",
    "stem": "设随机变量 X 服从正态分布 N(0,1)，对给定的正数 α (0 &lt; α &lt; 1)，数 μ<sub>α</sub> 满足 P{X &gt; μ<sub>α</sub>} = α。若 P{|X| &lt; x} = α，则 x 等于（ ）。",
    "options": [
      {
        "key": "A",
        "text": "μ<sub>α/2</sub>"
      },
      {
        "key": "B",
        "text": "μ<sub>1−α/2</sub>"
      },
      {
        "key": "C",
        "text": "μ<sub>(1−α)/2</sub>"
      },
      {
        "key": "D",
        "text": "μ<sub>1−α</sub>"
      }
    ],
    "answer": "C",
    "explain": "公式：P{|X| &lt; x} = α ⇒ 两侧各留 (1−α)/2，即 P{X ≥ x} = (1−α)/2，按上 α 分位点定义（P{X &gt; μ<sub>α</sub>} = α）得 x = μ<sub>(1−α)/2</sub>。"
  },
  {
    "id": 24,
    "chapter": "第二章 随机变量及其分布",
    "section": "第五节 多维随机变量的条件分布",
    "no": 1,
    "page": 19,
    "type": "single",
    "stem": "设两个相互独立的随机变量 X 与 Y 分别服从正态分布 N(0,1) 和 N(1,1)，则下列结论正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "P{X + Y ≤ 0} = 1/2"
      },
      {
        "key": "B",
        "text": "P{X + Y ≤ 1} = 1/2"
      },
      {
        "key": "C",
        "text": "P{X − Y ≤ 0} = 1/2"
      },
      {
        "key": "D",
        "text": "P{X − Y ≤ 1} = 1/2"
      }
    ],
    "answer": "B",
    "explain": "公式：独立正态的可加性 ⇒ X+Y ~ N(0+1, 1+1) = N(1, 2)，正态分布关于均值对称 ⇒ P{X+Y ≤ 1} = 1/2。（X−Y ~ N(−1,2)，故 C、D 都不等于 1/2）"
  },
  {
    "id": 25,
    "chapter": "第二章 随机变量及其分布",
    "section": "第五节 多维随机变量的条件分布",
    "no": 2,
    "page": 19,
    "type": "single",
    "stem": "设随机变量 X 与 Y 独立同分布，已知 P{X=1} = P{Y=1} = 1/3，P{X=2} = P{Y=2} = 2/3，则有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "P{X = Y} = 1/3"
      },
      {
        "key": "B",
        "text": "P{X = Y} = 2/3"
      },
      {
        "key": "C",
        "text": "P{X = Y} = 1"
      },
      {
        "key": "D",
        "text": "P{X = Y} = 5/9"
      }
    ],
    "answer": "D",
    "explain": "公式：独立 ⇒ P(X=x, Y=y) = P(X=x)P(Y=y)，P{X=Y} = Σ<sub>k</sub> P(X=k)P(Y=k) = (1/3)² + (2/3)² = 1/9 + 4/9 = 5/9。"
  },
  {
    "id": 26,
    "chapter": "第二章 随机变量及其分布",
    "section": "第六节 随机变量函数的分布",
    "no": 1,
    "page": 21,
    "type": "single",
    "stem": "设 X 的分布函数为 F(x)，则 Y = 3X + 1 的分布函数 G(y) 为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "F(y/3 − 1/3)"
      },
      {
        "key": "B",
        "text": "F(3y + 1)"
      },
      {
        "key": "C",
        "text": "3F(y) + 1"
      },
      {
        "key": "D",
        "text": "(1/3)F(y) − 1/3"
      }
    ],
    "answer": "A",
    "explain": "公式：G(y) = P{3X+1 ≤ y} = P{X ≤ (y−1)/3} = F((y−1)/3) = F(y/3 − 1/3)。"
  },
  {
    "id": 27,
    "chapter": "第二章 随机变量及其分布",
    "section": "第六节 随机变量函数的分布",
    "no": 2,
    "page": 21,
    "type": "single",
    "stem": "设 X ~ N(0,1)，令 Y = −X − 2，则 Y ~（ ）。",
    "options": [
      {
        "key": "A",
        "text": "N(−2, −1)"
      },
      {
        "key": "B",
        "text": "N(0, 1)"
      },
      {
        "key": "C",
        "text": "N(−2, 1)"
      },
      {
        "key": "D",
        "text": "N(2, 1)"
      }
    ],
    "answer": "C",
    "explain": "公式：正态的线性变换仍为正态，E(Y) = −E(X) − 2 = −2，D(Y) = (−1)²D(X) = 1 ⇒ Y ~ N(−2, 1)。"
  },
  {
    "id": 28,
    "chapter": "第二章 随机变量及其分布",
    "section": "第六节 随机变量函数的分布",
    "no": 3,
    "page": 21,
    "type": "single",
    "stem": "设随机变量 X 服从正态分布 N(μ₁, σ₁²)，Y 服从正态分布 N(μ₂, σ₂²)，且 X, Y 相互独立，设 Z = (X+Y)/2，则 Z 服从（ ）。",
    "options": [
      {
        "key": "A",
        "text": "N(μ₁+μ₂, σ₁²+σ₂²)"
      },
      {
        "key": "B",
        "text": "N(μ₁+μ₂, (σ₁²+σ₂²)/2)"
      },
      {
        "key": "C",
        "text": "N((μ₁+μ₂)/2, (σ₁²+σ₂²)/2)"
      },
      {
        "key": "D",
        "text": "N((μ₁+μ₂)/2, (σ₁²+σ₂²)/4)"
      }
    ],
    "answer": "D",
    "explain": "公式：E((X+Y)/2) = (μ₁+μ₂)/2；独立 ⇒ D((X+Y)/2) = (σ₁²+σ₂²)/4。"
  },
  {
    "id": 29,
    "chapter": "第二章 随机变量及其分布",
    "section": "第六节 随机变量函数的分布",
    "no": 4,
    "page": 21,
    "type": "single",
    "stem": "设 X, Y 为相互独立的两个随机变量，它们的分布函数分别为 F<sub>X</sub>(x)、F<sub>Y</sub>(y)，则 Z = max(X, Y) 的分布函数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "F<sub>Z</sub>(z) = max{F<sub>X</sub>(z), F<sub>Y</sub>(z)}"
      },
      {
        "key": "B",
        "text": "F<sub>Z</sub>(z) = max{|F<sub>X</sub>(z)|, |F<sub>Y</sub>(z)|}"
      },
      {
        "key": "C",
        "text": "F<sub>Z</sub>(z) = F<sub>X</sub>(z)·F<sub>Y</sub>(z)"
      },
      {
        "key": "D",
        "text": "以上结论都不对"
      }
    ],
    "answer": "C",
    "explain": "公式：F<sub>Z</sub>(z) = P{max(X,Y) ≤ z} = P{X ≤ z, Y ≤ z} = F<sub>X</sub>(z)F<sub>Y</sub>(z)（独立时拆开）。"
  },
  {
    "id": 30,
    "chapter": "第二章 随机变量及其分布",
    "section": "总习题二",
    "no": 1,
    "page": 24,
    "type": "single",
    "stem": "设 f(x) 为随机变量的概率密度，则其必满足的性质是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "单调不减函数"
      },
      {
        "key": "B",
        "text": "连续函数"
      },
      {
        "key": "C",
        "text": "非负函数"
      },
      {
        "key": "D",
        "text": "lim<sub>x→+∞</sub> f(x) = 1"
      }
    ],
    "answer": "C",
    "explain": "公式：密度的两条充要条件 —— f(x) ≥ 0，且 ∫<sub>−∞</sub><sup>+∞</sup> f(x)dx = 1。密度可以不连续、可以不单调，也不要求 f(+∞) = 1（那是分布函数的性质）。"
  },
  {
    "id": 31,
    "chapter": "第二章 随机变量及其分布",
    "section": "总习题二",
    "no": 2,
    "page": 24,
    "type": "single",
    "stem": "可以使 f(x) = −sin x 成为概率密度函数的 x 的取值范围是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "[−π/2, 0]"
      },
      {
        "key": "B",
        "text": "[0, π/2]"
      },
      {
        "key": "C",
        "text": "[−π/2, π/2]"
      },
      {
        "key": "D",
        "text": "[−π/2, 3π/2]"
      }
    ],
    "answer": "A",
    "explain": "公式：需 f(x) = −sin x ≥ 0 且 ∫f(x)dx = 1。在 [−π/2, 0] 上 −sin x ≥ 0，且 ∫<sub>−π/2</sub><sup>0</sup>(−sin x)dx = [cos x]<sub>−π/2</sub><sup>0</sup> = 1 − 0 = 1。其余区间都出现 −sin x &lt; 0。"
  },
  {
    "id": 32,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第二节 方差",
    "no": 1,
    "page": 29,
    "type": "single",
    "stem": "已知随机变量 X 服从二项分布 X ~ B(n, p)，且 E(X) = 2.4，D(X) = 1.44，则参数 n, p 的值为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "n = 4, p = 0.6"
      },
      {
        "key": "B",
        "text": "n = 6, p = 0.4"
      },
      {
        "key": "C",
        "text": "n = 8, p = 0.3"
      },
      {
        "key": "D",
        "text": "n = 24, p = 0.1"
      }
    ],
    "answer": "B",
    "explain": "公式：E(X) = np = 2.4，D(X) = np(1−p) = 1.44，两式相除得 1−p = 0.6 ⇒ p = 0.4，n = 6。"
  },
  {
    "id": 33,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第二节 方差",
    "no": 2,
    "page": 29,
    "type": "single",
    "stem": "设 X, Y 相互独立，且都服从正态分布 N(μ, σ²)，则有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(X − Y) = E(X) + E(Y)"
      },
      {
        "key": "B",
        "text": "E(X − Y) = 2μ"
      },
      {
        "key": "C",
        "text": "D(X − Y) = D(X) − D(Y)"
      },
      {
        "key": "D",
        "text": "D(X − Y) = 2σ²"
      }
    ],
    "answer": "D",
    "explain": "公式：独立 ⇒ D(X−Y) = D(X) + D(Y) = σ² + σ² = 2σ²；另有 E(X−Y) = μ − μ = 0（A、B 错）。"
  },
  {
    "id": 34,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第二节 方差",
    "no": 3,
    "page": 29,
    "type": "single",
    "stem": "下列结论中错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "若 X ~ B(n,p)，则 E(X) = np"
      },
      {
        "key": "B",
        "text": "若 X ~ U(−1,1)，则 D(X) = 0"
      },
      {
        "key": "C",
        "text": "若 X ~ P(λ)，则 E(X) = D(X)"
      },
      {
        "key": "D",
        "text": "若 X ~ N(μ,σ²)，则 (X−μ)/σ ~ N(0,1)"
      }
    ],
    "answer": "B",
    "explain": "公式：D(U(a,b)) = (b−a)²/12，故 D(U(−1,1)) = 2²/12 = 1/3 ≠ 0。"
  },
  {
    "id": 35,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第二节 方差",
    "no": 4,
    "page": 29,
    "type": "single",
    "stem": "设随机变量 X 满足 E(X) = a，E(X²) = b，c 为常数，则 D(cX) =（ ）。",
    "options": [
      {
        "key": "A",
        "text": "c(a − b²)"
      },
      {
        "key": "B",
        "text": "c(b − a²)"
      },
      {
        "key": "C",
        "text": "c²(b − a²)"
      },
      {
        "key": "D",
        "text": "c²(a − b²)"
      }
    ],
    "answer": "C",
    "explain": "公式：D(X) = E(X²) − [E(X)]² = b − a²，再由 D(cX) = c²D(X) 得 c²(b − a²)。"
  },
  {
    "id": 36,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第三节 协方差与相关系数",
    "no": 1,
    "page": 31,
    "type": "single",
    "stem": "设随机变量 X, Y 的期望和方差存在，且 D(X−Y) = D(X) + D(Y)，则下列说法不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "D(X + Y) = D(X) + D(Y)"
      },
      {
        "key": "B",
        "text": "E(XY) = E(X)E(Y)"
      },
      {
        "key": "C",
        "text": "X, Y 不相关"
      },
      {
        "key": "D",
        "text": "X, Y 相互独立"
      }
    ],
    "answer": "D",
    "explain": "公式：D(X−Y) = D(X) + D(Y) − 2Cov(X,Y) ⇒ Cov(X,Y) = 0 ⇒ 不相关 ⇔ E(XY) = E(X)E(Y) ⇔ D(X+Y) = D(X)+D(Y)。但不相关 ⇏ 独立（只有二维正态时二者才等价），所以推不出 D。"
  },
  {
    "id": 37,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第三节 协方差与相关系数",
    "no": 2,
    "page": 31,
    "type": "single",
    "stem": "设 (X, Y) 服从二元正态分布，则下列结论中错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "(X, Y) 的边缘分布仍然是正态分布"
      },
      {
        "key": "B",
        "text": "X, Y 相互独立等价于 X, Y 不相关"
      },
      {
        "key": "C",
        "text": "(X, Y) 的分布函数唯一确定边缘分布函数"
      },
      {
        "key": "D",
        "text": "由 (X, Y) 的边缘概率密度可以完全确定 (X, Y) 的概率密度"
      }
    ],
    "answer": "D",
    "explain": "公式：二元正态密度 f(x,y) 由 μ₁, μ₂, σ₁, σ₂ 和相关系数 ρ 五个参数决定，而边缘密度只含 μ₁,σ₁,μ₂,σ₂，丢掉了 ρ ⇒ 不能由边缘还原联合密度。"
  },
  {
    "id": 38,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第三节 协方差与相关系数",
    "no": 3,
    "page": 31,
    "type": "single",
    "stem": "设 X, Y 为随机变量，则与 Cov(X, Y) = 0 不等价的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "X 与 Y 一定相互独立"
      },
      {
        "key": "B",
        "text": "X 与 Y 一定不相关"
      },
      {
        "key": "C",
        "text": "D(X + Y) = D(X) + D(Y)"
      },
      {
        "key": "D",
        "text": "D(X − Y) = D(X) + D(Y)"
      }
    ],
    "answer": "A",
    "explain": "公式：Cov(X,Y) = 0 ⇔ 不相关 ⇔ D(X±Y) = D(X)+D(Y)。独立 ⇒ Cov = 0，但反之不成立，故“一定相互独立”不等价。"
  },
  {
    "id": 39,
    "chapter": "第三章 随机变量的数字特征",
    "section": "第三节 协方差与相关系数",
    "no": 4,
    "page": 31,
    "type": "single",
    "stem": "设随机变量 X, Y 不相关，且 E(X) = 2，E(Y) = 1，D(X) = 3，则 E[X(X + Y − 2)] =（ ）。",
    "options": [
      {
        "key": "A",
        "text": "−3"
      },
      {
        "key": "B",
        "text": "3"
      },
      {
        "key": "C",
        "text": "−5"
      },
      {
        "key": "D",
        "text": "5"
      }
    ],
    "answer": "D",
    "explain": "公式：不相关 ⇒ E(XY) = E(X)E(Y) = 2×1；E[X(X+Y−2)] = E(X²) + E(XY) − 2E(X)，其中 E(X²) = D(X) + [E(X)]² = 3 + 4 = 7，故 = 7 + 2 − 4 = 5。"
  },
  {
    "id": 40,
    "chapter": "第三章 随机变量的数字特征",
    "section": "总习题三",
    "no": 1,
    "page": 33,
    "type": "single",
    "stem": "设随机变量 X₁, X₂ 的数学期望都存在，则下列结论一定正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(X²) ≥ E(X)"
      },
      {
        "key": "B",
        "text": "E(X²) ≥ [E(X)]²"
      },
      {
        "key": "C",
        "text": "E(X²) ≤ E(X)"
      },
      {
        "key": "D",
        "text": "E(X²) ≤ [E(X)]²"
      }
    ],
    "answer": "B",
    "explain": "公式：D(X) = E(X²) − [E(X)]² ≥ 0 ⇒ E(X²) ≥ [E(X)]²，对任意随机变量恒成立。"
  },
  {
    "id": 41,
    "chapter": "第三章 随机变量的数字特征",
    "section": "总习题三",
    "no": 2,
    "page": 33,
    "type": "single",
    "stem": "若随机变量 X 服从（ ），则有 E(X) = 3，D(X) = 4/3。",
    "options": [
      {
        "key": "A",
        "text": "U(0, 6)"
      },
      {
        "key": "B",
        "text": "U(1, 5)"
      },
      {
        "key": "C",
        "text": "U(2, 4)"
      },
      {
        "key": "D",
        "text": "U(−3, 3)"
      }
    ],
    "answer": "B",
    "explain": "公式：X ~ U(a,b) 时 E(X) = (a+b)/2，D(X) = (b−a)²/12。U(1,5)：E = 3，D = 4²/12 = 16/12 = 4/3。"
  },
  {
    "id": 42,
    "chapter": "第三章 随机变量的数字特征",
    "section": "总习题三",
    "no": 3,
    "page": 33,
    "type": "single",
    "stem": "一个二项分布的随机变量，其方差与数学期望之比为 3:4，则该分布的参数 p =（ ）。",
    "options": [
      {
        "key": "A",
        "text": "0.25"
      },
      {
        "key": "B",
        "text": "0.5"
      },
      {
        "key": "C",
        "text": "0.75"
      },
      {
        "key": "D",
        "text": "不确定"
      }
    ],
    "answer": "A",
    "explain": "公式：D(X)/E(X) = np(1−p)/(np) = 1 − p = 3/4 ⇒ p = 1/4 = 0.25。"
  },
  {
    "id": 43,
    "chapter": "第四章 极限定理",
    "section": "第二节 大数定律",
    "no": 1,
    "page": 35,
    "type": "single",
    "stem": "设有非负随机变量 X，若 E(X²) = 1.1，D(X) = 0.1，则下列结论一定成立的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "P{−1 &lt; X &lt; 1} ≥ 0.9"
      },
      {
        "key": "B",
        "text": "P{0 &lt; X &lt; 2} ≥ 0.9"
      },
      {
        "key": "C",
        "text": "P{X + 1 ≥ 2} ≥ 0.9"
      },
      {
        "key": "D",
        "text": "P{|X| ≥ 1} ≤ 0.1"
      }
    ],
    "answer": "B",
    "explain": "公式：E(X)² = E(X²) − D(X) = 1.1 − 0.1 = 1，X ≥ 0 ⇒ E(X) = 1；切比雪夫不等式 P{|X − E(X)| ≥ ε} ≤ D(X)/ε²，取 ε = 1 得 P{|X−1| ≥ 1} ≤ 0.1，即 P{0 &lt; X &lt; 2} ≥ 0.9。"
  },
  {
    "id": 44,
    "chapter": "第五章 样本与抽样分布",
    "section": "第二节 统计量与三大抽样分布",
    "no": 1,
    "page": 38,
    "type": "single",
    "stem": "下面关于统计量的说法不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "统计量与总体同分布"
      },
      {
        "key": "B",
        "text": "统计量是随机变量"
      },
      {
        "key": "C",
        "text": "统计量是样本的函数"
      },
      {
        "key": "D",
        "text": "统计量不含未知参数"
      }
    ],
    "answer": "A",
    "explain": "公式：统计量的定义 —— 样本的函数且不含未知参数，因此是随机变量；但它未必与总体同分布（如 X̄ ~ N(μ, σ²/n) 与总体 N(μ, σ²) 不同）。"
  },
  {
    "id": 45,
    "chapter": "第五章 样本与抽样分布",
    "section": "第二节 统计量与三大抽样分布",
    "no": 2,
    "page": 38,
    "type": "single",
    "stem": "已知 X₁, X₂, …, X<sub>n</sub> 是来自总体 X ~ N(μ, σ²) 的样本，则下列关系中正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "E(X̄) = nμ"
      },
      {
        "key": "B",
        "text": "D(X̄) = σ²"
      },
      {
        "key": "C",
        "text": "E(S²) = σ²"
      },
      {
        "key": "D",
        "text": "E(B<sub>2</sub>) = σ²"
      }
    ],
    "answer": "C",
    "explain": "公式：E(X̄) = μ，D(X̄) = σ²/n，E(S²) = σ²（S² 无偏），而 E(B₂) = E[(1/n)Σ(X<sub>i</sub>−X̄)²] = (n−1)σ²/n。"
  },
  {
    "id": 46,
    "chapter": "第五章 样本与抽样分布",
    "section": "第二节 统计量与三大抽样分布",
    "no": 3,
    "page": 38,
    "type": "single",
    "stem": "样本 X₁, X₂, X₃, X₄ 取自正态总体 X，E(X) = a 已知，而 D(X) = σ² 未知，则下列随机变量中哪些不能作为统计量？（ ）",
    "options": [
      {
        "key": "A",
        "text": "X̄ = (1/4)Σ<sub>i=1</sub><sup>4</sup> X<sub>i</sub>"
      },
      {
        "key": "B",
        "text": "h = X₁ + X₂ − 2a"
      },
      {
        "key": "C",
        "text": "k = (1/σ²)Σ<sub>i=1</sub><sup>4</sup> (X<sub>i</sub> − X̄)²"
      },
      {
        "key": "D",
        "text": "S² = (1/3)Σ<sub>i=1</sub><sup>4</sup> (X<sub>i</sub> − X̄)²"
      }
    ],
    "answer": "C",
    "explain": "公式：统计量不得含任何未知参数。σ² 未知 ⇒ C 项含 σ²，不是统计量；B 项里的 a 是已知参数，可以用。"
  },
  {
    "id": 47,
    "chapter": "第五章 样本与抽样分布",
    "section": "第三节 正态总体的抽样分布",
    "no": 3,
    "page": 39,
    "type": "single",
    "stem": "设随机变量 X ~ t(n) (n &gt; 1)，Y = 1/X²，则下列关系中正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "Y ~ χ²(n)"
      },
      {
        "key": "B",
        "text": "Y ~ χ²(n−1)"
      },
      {
        "key": "C",
        "text": "Y ~ F(n, 1)"
      },
      {
        "key": "D",
        "text": "Y ~ F(1, n)"
      }
    ],
    "answer": "C",
    "explain": "公式：X = Z/√(U/n)（Z ~ N(0,1)，U ~ χ²(n) 独立）⇒ X² = (Z²/1)/(U/n) ~ F(1, n)，取倒数 Y = 1/X² ~ F(n, 1)。"
  },
  {
    "id": 48,
    "chapter": "第五章 样本与抽样分布",
    "section": "第三节 正态总体的抽样分布",
    "no": 4,
    "page": 39,
    "type": "single",
    "stem": "设 z<sub>α</sub>、χ²<sub>α</sub>(n)、t<sub>α</sub>(n)、F<sub>α</sub>(n₁,n₂) 分别是标准正态分布 N(0,1)、χ² 分布、t 分布、F 分布的上 α 分位点，则下列结论中错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "z<sub>α</sub> = −z<sub>1−α</sub>"
      },
      {
        "key": "B",
        "text": "χ²<sub>α</sub>(n) = 1 − χ²<sub>1−α</sub>(n)"
      },
      {
        "key": "C",
        "text": "t<sub>α</sub>(n) = −t<sub>1−α</sub>(n)"
      },
      {
        "key": "D",
        "text": "F<sub>α</sub>(n₁, n₂) = 1/F<sub>1−α</sub>(n₂, n₁)"
      }
    ],
    "answer": "B",
    "explain": "公式：χ² 分布不对称，上 α 分位点与 1−α 分位点之间不存在“1 − …”型关系 ⇒ B 错。其余三项成立：z 分布在对称性下 z<sub>α</sub> = −z<sub>1−α</sub>；t 分布对称，t<sub>α</sub>(n) = −t<sub>1−α</sub>(n)；F 分布有倒数关系 F<sub>α</sub>(n₁,n₂) = 1/F<sub>1−α</sub>(n₂,n₁)。（注：作业册原印 C 为“t<sub>α</sub>(n) = 1 − t<sub>1−α</sub>(n)”，按 − 号理解才成立，属印刷笔误）"
  },
  {
    "id": 49,
    "chapter": "第五章 样本与抽样分布",
    "section": "第三节 正态总体的抽样分布",
    "no": 5,
    "page": 39,
    "type": "single",
    "stem": "设 X₁, X₂, …, X<sub>n</sub> (n ≥ 2) 是来自总体 N(μ, σ²) (σ &gt; 0) 的简单随机样本。令 X̄ = (1/n)ΣX<sub>i</sub>，S² = (1/(n−1))Σ(X<sub>i</sub>−X̄)²，S*² = (1/n)Σ(X<sub>i</sub>−μ)²，则（ ）。",
    "options": [
      {
        "key": "A",
        "text": "√n(X̄ − μ)/S ~ t(n)"
      },
      {
        "key": "B",
        "text": "√n(X̄ − μ)/S ~ t(n−1)"
      },
      {
        "key": "C",
        "text": "√n(X̄ − μ)/S* ~ t(n)"
      },
      {
        "key": "D",
        "text": "√n(X̄ − μ)/S* ~ t(n−1)"
      }
    ],
    "answer": "B",
    "explain": "公式：σ² 未知时用无偏样本方差 S² 代替，t = (X̄ − μ)/(S/√n) = √n(X̄ − μ)/S ~ t(n−1)（自由度 n−1）。S* 里含未知的 μ，本身不是统计量，故 C、D 不成立。"
  },
  {
    "id": 50,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第一节 参数的点估计",
    "no": 1,
    "page": 40,
    "type": "single",
    "stem": "设总体 X 的均值 μ 与方差 σ² 都存在但未知，而 X₁, X₂, …, X<sub>n</sub> 为来自 X 的样本，则均值 μ 与方差 σ² 的矩估计量分别是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "X̄ 和 S²"
      },
      {
        "key": "B",
        "text": "X̄ 和 (1/n)Σ<sub>i=1</sub><sup>n</sup>(X<sub>i</sub> − μ)²"
      },
      {
        "key": "C",
        "text": "μ 和 σ²"
      },
      {
        "key": "D",
        "text": "X̄ 和 (1/n)Σ<sub>i=1</sub><sup>n</sup>(X<sub>i</sub> − X̄)²"
      }
    ],
    "answer": "D",
    "explain": "公式：矩估计令总体矩 = 样本矩。E(X) = μ ⇒ μ̂ = X̄；E(X²) = σ² + μ² ⇒ σ̂² = (1/n)ΣX<sub>i</sub>² − X̄² = (1/n)Σ(X<sub>i</sub>−X̄)² = B₂。A 项的 S² 是无偏估计量（分母 n−1），不是矩估计。"
  },
  {
    "id": 51,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第一节 参数的点估计",
    "no": 2,
    "page": 40,
    "type": "single",
    "stem": "设 X ~ U(0, θ)，其中 θ &gt; 0 为未知参数，又 X₁, X₂, …, X<sub>n</sub> 为来自总体 X 的样本，则 θ 的矩估计量是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "X̄"
      },
      {
        "key": "B",
        "text": "2X̄"
      },
      {
        "key": "C",
        "text": "max{X<sub>i</sub>}"
      },
      {
        "key": "D",
        "text": "min{X<sub>i</sub>}"
      }
    ],
    "answer": "B",
    "explain": "公式：E(X) = (0+θ)/2 = θ/2，令 θ/2 = X̄ ⇒ θ̂ = 2X̄。"
  },
  {
    "id": 52,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第一节 参数的点估计",
    "no": 3,
    "page": 40,
    "type": "single",
    "stem": "设总体 X 的均值 μ 与方差 σ² 都存在但未知，而 X₁, X₂, …, X<sub>n</sub> 为来自 X 的样本，无论总体 X 服从什么分布，（ ）是 μ 和 σ² 的无偏估计量。",
    "options": [
      {
        "key": "A",
        "text": "(1/n)ΣX<sub>i</sub> 和 (1/n)Σ(X<sub>i</sub> − X̄)²"
      },
      {
        "key": "B",
        "text": "(1/n)ΣX<sub>i</sub> 和 (1/(n−1))Σ(X<sub>i</sub> − X̄)²"
      },
      {
        "key": "C",
        "text": "(1/(n−1))ΣX<sub>i</sub> 和 (1/(n−1))Σ(X<sub>i</sub> − μ)²"
      },
      {
        "key": "D",
        "text": "(1/n)ΣX<sub>i</sub> 和 (1/n)Σ(X<sub>i</sub> − μ)²"
      }
    ],
    "answer": "B",
    "explain": "公式：E(X̄) = μ（任意总体）；E(S²) = E[(1/(n−1))Σ(X<sub>i</sub>−X̄)²] = σ²（任意总体）。而 E[(1/n)Σ(X<sub>i</sub>−X̄)²] = (n−1)σ²/n ≠ σ²，有偏；C 项的 ΣX<sub>i</sub>/(n−1) 期望是 nμ/(n−1) ≠ μ。"
  },
  {
    "id": 53,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第一节 参数的点估计",
    "no": 4,
    "page": 41,
    "type": "multi",
    "stem": "设 X₁, X₂, X₃ 是来自总体 X 的一个样本，且 E(X) = μ，D(X) = σ²，则下列估计量中是 μ 的无偏估计量的是 ____，其中估计量 ____ 最有效。（选出全部无偏的估计量）",
    "options": [
      {
        "key": "A",
        "text": "μ̂₁ = (1/5)X₁ + (3/10)X₂ + (1/2)X₃"
      },
      {
        "key": "B",
        "text": "μ̂₂ = (1/3)X₁ + (1/4)X₂ + (5/12)X₃"
      },
      {
        "key": "C",
        "text": "μ̂₃ = (1/3)X₁ + (1/4)X₂ + (1/12)X₃"
      },
      {
        "key": "D",
        "text": "μ̂₄ = (1/3)X₁ + (3/4)X₂ − (1/12)X₃"
      }
    ],
    "answer": "ABD",
    "explain": "公式：线性估计 Σc<sub>i</sub>X<sub>i</sub> 无偏 ⇔ Σc<sub>i</sub> = 1；有效性比 D(μ̂) = σ²Σc<sub>i</sub>² 的大小，越小越有效。系数和：A 1/5+3/10+1/2 = 1 ✓；B 1/3+1/4+5/12 = 1 ✓；C 1/3+1/4+1/12 = 2/3 ✗；D 1/3+3/4−1/12 = 1 ✓。Σc<sub>i</sub>²：A = 0.38，B = 50/144 ≈ 0.347，D = 98/144 ≈ 0.681 ⇒ **最有效的是 B**（原题第二空答案）。"
  },
  {
    "id": 54,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第二节 参数的区间估计",
    "no": 1,
    "page": 43,
    "type": "single",
    "stem": "总体未知参数 θ 的置信水平为 0.95 的置信区间的意义是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "区间平均含总体 95% 的值"
      },
      {
        "key": "B",
        "text": "区间平均含样本 95% 的值"
      },
      {
        "key": "C",
        "text": "未知参数 θ 有 95% 的可靠程度都落入此区间"
      },
      {
        "key": "D",
        "text": "区间有 95% 的可靠程度包含参数 θ 的真值"
      }
    ],
    "answer": "D",
    "explain": "公式：置信水平 1−α 指随机区间 (θ̂<sub>L</sub>, θ̂<sub>U</sub>) 满足 P{θ̂<sub>L</sub> &lt; θ &lt; θ̂<sub>U</sub>} = 1−α —— 说“区间”包含真值的概率，不能说“θ 落入区间的概率”（θ 是常数，不是随机变量）。"
  },
  {
    "id": 55,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第二节 参数的区间估计",
    "no": 2,
    "page": 43,
    "type": "single",
    "stem": "设区间估计的置信水平为 1−α (0 &lt; α &lt; 1)，关于置信区间的可靠程度与精确程度，下列说法不正确的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "若可靠程度越高，则置信区间包含未知参数的可能性越大"
      },
      {
        "key": "B",
        "text": "如果 α 越小，则可靠程度越高，精确程度越低"
      },
      {
        "key": "C",
        "text": "如果 1−α 越小，则可靠程度越高，精确程度越低"
      },
      {
        "key": "D",
        "text": "若精确程度越高，则可靠程度越低，而 1−α 越小"
      }
    ],
    "answer": "C",
    "explain": "公式：1−α 是可靠程度，越大越可靠但区间越宽、精度越低。所以 1−α 越小 ⇒ 可靠程度越低（而非越高），C 项说法相反。"
  },
  {
    "id": 56,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第三节 假设检验",
    "no": 3,
    "page": 44,
    "type": "single",
    "stem": "在以 H₀ 为原假设的假设检验中，犯第一类错误的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "当 H₀ 为假时，接受了 H₀"
      },
      {
        "key": "B",
        "text": "当 H₀ 为假时，拒绝了 H₀"
      },
      {
        "key": "C",
        "text": "当 H₀ 为真时，接受了 H₀"
      },
      {
        "key": "D",
        "text": "当 H₀ 为真时，拒绝了 H₀"
      }
    ],
    "answer": "D",
    "explain": "公式：第一类错误 = 弃真，P{拒绝 H₀ | H₀ 为真} = α；第二类错误 = 取伪，P{接受 H₀ | H₀ 为假} = β。"
  },
  {
    "id": 57,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第三节 假设检验",
    "no": 4,
    "page": 44,
    "type": "single",
    "stem": "在假设检验中，显著性水平 α 表示（ ）。",
    "options": [
      {
        "key": "A",
        "text": "原假设为真时，被拒绝的概率"
      },
      {
        "key": "B",
        "text": "原假设为假时，被接受的概率"
      },
      {
        "key": "C",
        "text": "原假设为真时，被接受的概率"
      },
      {
        "key": "D",
        "text": "原假设为假时，被拒绝的概率"
      }
    ],
    "answer": "A",
    "explain": "公式：α = P{拒绝 H₀ | H₀ 为真}，即犯第一类错误（弃真）的概率上限。"
  },
  {
    "id": 58,
    "chapter": "第六章 参数估计与假设检验",
    "section": "第三节 假设检验",
    "no": 5,
    "page": 44,
    "type": "single",
    "stem": "假设检验中，若增大样本容量，则犯两类错误的概率（ ）。",
    "options": [
      {
        "key": "A",
        "text": "都增大"
      },
      {
        "key": "B",
        "text": "都减小"
      },
      {
        "key": "C",
        "text": "都不变"
      },
      {
        "key": "D",
        "text": "一个增大，一个减小"
      }
    ],
    "answer": "B",
    "explain": "公式：检验统计量的标准误 ∝ 1/√n，n 增大 ⇒ 抽样分布更集中 ⇒ α 与 β 可以同时减小（固定 α 时 β 下降）。"
  }
];
