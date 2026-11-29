import { FormulaItem } from '../types';

export const IDENTITY_FORMULAS: FormulaItem[] = [
  {
    id: 'hdt-1',
    category: 'identity',
    order: 1,
    name: 'Bình phương của một tổng',
    latex: '(a + b)^2 = a^2 + 2ab + b^2',
    explanation:
      'Bình phương của một tổng hai biểu thức $a$ và $b$ bằng bình phương biểu thức thứ nhất, cộng hai lần tích biểu thức thứ nhất với biểu thức thứ hai, cộng bình phương biểu thức thứ hai.',
    recognition:
      'Dùng khi khai triển $(X + Y)^2$ hoặc khi thấy tam thức bậc hai $X^2 + 2XY + Y^2$ (hai số hạng đầu/cuối viết được thành bình phương dương, số hạng giữa bằng $+2$ lần tích hai căn cơ sở). Rất hay gặp khi biến đổi $\\sqrt{M + 2\\sqrt{N}}$.',
    examples: [
      {
        title: 'Ví dụ 1: Khai triển đa thức',
        problem: 'Khai triển biểu thức $(2x + 3)^2$.',
        steps: [
          'Xác định $a = 2x$ và $b = 3$.',
          'Áp dụng công thức: $(2x + 3)^2 = (2x)^2 + 2 \\cdot (2x) \\cdot 3 + 3^2$.',
          'Tính từng hạng tử: $(2x)^2 = 4x^2$, $2 \\cdot 2x \\cdot 3 = 12x$, $3^2 = 9$.',
        ],
        result: '$4x^2 + 12x + 9$',
      },
      {
        title: 'Ví dụ 2: Ứng dụng rút gọn căn thức lớp 9',
        problem: 'Rút gọn biểu thức $\\sqrt{6 + 2\\sqrt{5}}$.',
        steps: [
          'Tách $6 = 5 + 1 = (\\sqrt{5})^2 + 1^2$.',
          'Khi đó $6 + 2\\sqrt{5} = (\\sqrt{5})^2 + 2 \\cdot \\sqrt{5} \\cdot 1 + 1^2 = (\\sqrt{5} + 1)^2$.',
          'Suy ra $\\sqrt{6 + 2\\sqrt{5}} = \\sqrt{(\\sqrt{5} + 1)^2} = |\\sqrt{5} + 1| = \\sqrt{5} + 1$.',
        ],
        result: '$\\sqrt{5} + 1$',
      },
    ],
    practice: {
      question: 'Khai triển và rút gọn biểu thức $(\\sqrt{3} + \\sqrt{2})^2$.',
      hint: 'Đặt $a = \\sqrt{3}, b = \\sqrt{2}$ rồi áp dụng $(a+b)^2 = a^2 + 2ab + b^2$.',
      options: [
        '$5 + 2\\sqrt{6}$',
        '$5 + \\sqrt{6}$',
        '$5$',
        '$6 + 2\\sqrt{5}$',
      ],
      correctOptionIndex: 0,
      answer: '$5 + 2\\sqrt{6}$',
      solution:
        '$(\\sqrt{3} + \\sqrt{2})^2 = (\\sqrt{3})^2 + 2\\sqrt{3}\\cdot\\sqrt{2} + (\\sqrt{2})^2 = 3 + 2\\sqrt{6} + 2 = 5 + 2\\sqrt{6}$.',
    },
    commonMistakes: [
      'Quên hạng tử $2ab$: viết nhầm $(a + b)^2 = a^2 + b^2$.',
      'Quên bình phương hệ số: viết $(2x + 3)^2 = 2x^2 + 12x + 9$ thay vì $4x^2 + 12x + 9$.',
    ],
  },
  {
    id: 'hdt-2',
    category: 'identity',
    order: 2,
    name: 'Bình phương của một hiệu',
    latex: '(a - b)^2 = a^2 - 2ab + b^2',
    explanation:
      'Bình phương của một hiệu hai biểu thức bằng bình phương biểu thức thứ nhất, trừ hai lần tích biểu thức thứ nhất với biểu thức thứ hai, cộng bình phương biểu thức thứ hai.',
    recognition:
      'Dùng khi khai triển $(X - Y)^2$ hoặc thu gọn biểu thức có dạng $X^2 - 2XY + Y^2$ (hạng tử giữa mang dấu trừ, hai bình phương ở hai đầu đều mang dấu cộng). Trong lớp 9 dùng nhiều để khử căn kép $\\sqrt{M - 2\\sqrt{N}}$.',
    examples: [
      {
        title: 'Ví dụ 1: Khai triển đa thức',
        problem: 'Khai triển biểu thức $(3x - 2)^2$.',
        steps: [
          'Xác định $a = 3x$ và $b = 2$.',
          'Áp dụng công thức: $(3x - 2)^2 = (3x)^2 - 2 \\cdot (3x) \\cdot 2 + 2^2$.',
          'Tính kết quả: $9x^2 - 12x + 4$.',
        ],
        result: '$9x^2 - 12x + 4$',
      },
      {
        title: 'Ví dụ 2: Khử căn lồng nhau',
        problem: 'Rút gọn $\\sqrt{7 - 4\\sqrt{3}}$.',
        steps: [
          'Đưa $4\\sqrt{3}$ về dạng $2ab$: $4\\sqrt{3} = 2 \\cdot 2 \\cdot \\sqrt{3}$.',
          'Nhận thấy $7 = 4 + 3 = 2^2 + (\\sqrt{3})^2$.',
          'Do đó $7 - 4\\sqrt{3} = (2 - \\sqrt{3})^2$.',
          'Vậy $\\sqrt{7 - 4\\sqrt{3}} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$ (vì $2 = \\sqrt{4} > \\sqrt{3}$).',
        ],
        result: '$2 - \\sqrt{3}$',
      },
    ],
    practice: {
      question: 'Với $x \\ge 0$, viết biểu thức $x - 4\\sqrt{x} + 4$ dưới dạng bình phương của một hiệu.',
      hint: 'Viết $x = (\\sqrt{x})^2$ và $4 = 2^2$.',
      options: [
        '$(\\sqrt{x} - 2)^2$',
        '$(\\sqrt{x} - 4)^2$',
        '$(x - 2)^2$',
        '$(\\sqrt{x} + 2)^2$',
      ],
      correctOptionIndex: 0,
      answer: '$(\\sqrt{x} - 2)^2$',
      solution:
        'Với $x \\ge 0$, ta có $x - 4\\sqrt{x} + 4 = (\\sqrt{x})^2 - 2 \\cdot \\sqrt{x} \\cdot 2 + 2^2 = (\\sqrt{x} - 2)^2$.',
    },
    commonMistakes: [
      'Viết sai dấu $+b^2$ thành $-b^2$: $(a - b)^2 = a^2 - 2ab - b^2$ (sai vì $(-b)^2 = +b^2$).',
      'Khi lấy căn $\\sqrt{(a-b)^2}$ lại bỏ qua dấu giá trị tuyệt đối $|a-b|$ dẫn đến kết quả âm khi $a < b$.',
    ],
  },
  {
    id: 'hdt-3',
    category: 'identity',
    order: 3,
    name: 'Hiệu hai bình phương',
    latex: 'a^2 - b^2 = (a - b)(a + b)',
    explanation:
      'Hiệu của hai bình phương bằng tích của hiệu hai biểu thức đó với tổng của chúng.',
    recognition:
      'Dạng hiệu của hai biểu thức đều có bình phương: $A^2 - B^2$. Trong Toán 9 thường ẩn dưới dạng $x - k^2 = (\\sqrt{x})^2 - k^2$ ($x \\ge 0$) để phân tích mẫu thức khi rút gọn phân thức chứa căn, hoặc dùng theo chiều ngược lại để trục căn thức ở mẫu.',
    examples: [
      {
        title: 'Ví dụ 1: Phân tích biểu thức chứa căn',
        problem: 'Phân tích $x - 9$ thành nhân tử với $x \\ge 0$.',
        steps: [
          'Vì $x \\ge 0$ nên $x = (\\sqrt{x})^2$ và $9 = 3^2$.',
          'Áp dụng $a^2 - b^2 = (a - b)(a + b)$ với $a = \\sqrt{x}, b = 3$.',
        ],
        result: '$(\\sqrt{x} - 3)(\\sqrt{x} + 3)$',
      },
      {
        title: 'Ví dụ 2: Nhân biểu thức liên hợp',
        problem: 'Tính nhanh $(\\sqrt{7} - \\sqrt{3})(\\sqrt{7} + \\sqrt{3})$.',
        steps: [
          'Áp dụng $(a - b)(a + b) = a^2 - b^2$ với $a = \\sqrt{7}, b = \\sqrt{3}$.',
          'Ta được $(\\sqrt{7})^2 - (\\sqrt{3})^2 = 7 - 3 = 4$.',
        ],
        result: '$4$',
      },
    ],
    practice: {
      question: 'Tính giá trị của biểu thức $(2\\sqrt{3} - \\sqrt{5})(2\\sqrt{3} + \\sqrt{5})$.',
      hint: 'Áp dụng $(a - b)(a + b) = a^2 - b^2$ với $a = 2\\sqrt{3}$ và $b = \\sqrt{5}$.',
      options: ['$7$', '$1$', '$17$', '$2\\sqrt{3} - 5$'],
      correctOptionIndex: 0,
      answer: '$7$',
      solution:
        '$(2\\sqrt{3} - \\sqrt{5})(2\\sqrt{3} + \\sqrt{5}) = (2\\sqrt{3})^2 - (\\sqrt{5})^2 = 4 \\cdot 3 - 5 = 12 - 5 = 7$.',
    },
    commonMistakes: [
      'Nhầm $a^2 - b^2$ với $(a - b)^2$.',
      'Tự ý áp dụng công thức cho tổng hai bình phương $a^2 + b^2$ (không phân tích được thành nhân tử bậc nhất trên $\\mathbb{R}$).',
    ],
  },
  {
    id: 'hdt-4',
    category: 'identity',
    order: 4,
    name: 'Lập phương của một tổng',
    latex: '(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3',
    explanation:
      'Lập phương của một tổng gồm bốn hạng tử mang dấu cộng với bộ hệ số đối xứng $1 - 3 - 3 - 1$, số mũ của $a$ giảm dần từ $3$ về $0$ và số mũ của $b$ tăng dần từ $0$ lên $3$.',
    recognition:
      'Dạng khai triển $(X + Y)^3$ hoặc đa thức 4 hạng tử cùng dương có hai lập phương đúng ở hai đầu ($X^3$ và $Y^3$) cùng các hệ số $3X^2Y$ và $3XY^2$.',
    examples: [
      {
        title: 'Ví dụ 1: Khai triển lập phương',
        problem: 'Khai triển $(x + 2)^3$.',
        steps: [
          'Xác định $a = x$ và $b = 2$.',
          '$(x + 2)^3 = x^3 + 3 \\cdot x^2 \\cdot 2 + 3 \\cdot x \\cdot 2^2 + 2^3$.',
          'Thu gọn từng hạng tử: $x^3 + 6x^2 + 12x + 8$.',
        ],
        result: '$x^3 + 6x^2 + 12x + 8$',
      },
      {
        title: 'Ví dụ 2: Thu gọn biểu thức',
        problem: 'Viết biểu thức $x^3 + 3x^2 + 3x + 1$ thành lập phương của một tổng.',
        steps: [
          'Nhận thấy $x^3 + 3 \\cdot x^2 \\cdot 1 + 3 \\cdot x \\cdot 1^2 + 1^3$.',
          'Áp dụng công thức với $a = x, b = 1$.',
        ],
        result: '$(x + 1)^3$',
      },
    ],
    practice: {
      question: 'Khai triển biểu thức $(2x + 1)^3$.',
      hint: 'Chú ý đặt $a = 2x$ trong ngoặc trước khi lũy thừa: $(2x)^3 = 8x^3$, $(2x)^2 = 4x^2$.',
      options: [
        '$8x^3 + 12x^2 + 6x + 1$',
        '$8x^3 + 6x^2 + 6x + 1$',
        '$2x^3 + 12x^2 + 6x + 1$',
        '$8x^3 + 4x^2 + 2x + 1$',
      ],
      correctOptionIndex: 0,
      answer: '$8x^3 + 12x^2 + 6x + 1$',
      solution:
        '$(2x + 1)^3 = (2x)^3 + 3(2x)^2 \\cdot 1 + 3(2x) \\cdot 1^2 + 1^3 = 8x^3 + 12x^2 + 6x + 1$.',
    },
    commonMistakes: [
      'Quên hệ số $3$ ở hai hạng tử giữa hoặc viết sai thành hệ số $2$.',
      'Khi $a = 2x$, tính nhầm $3a^2b = 3 \\cdot 2x^2 \\cdot b$ (quên bình phương số $2$).',
    ],
  },
  {
    id: 'hdt-5',
    category: 'identity',
    order: 5,
    name: 'Lập phương của một hiệu',
    latex: '(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3',
    explanation:
      'Lập phương của một hiệu có cấu trúc tương tự lập phương của một tổng nhưng các dấu đan xen theo thứ tự: $+, -, +, -$.',
    recognition:
      'Khi khai triển $(X - Y)^3$ hoặc thu gọn đa thức 4 hạng tử có dấu đan xen $+, -, +, -$ với $X^3$ ở đầu và $-Y^3$ ở cuối.',
    examples: [
      {
        title: 'Ví dụ 1: Khai triển đa thức',
        problem: 'Khai triển $(x - 3)^3$.',
        steps: [
          'Xác định $a = x, b = 3$.',
          '$(x - 3)^3 = x^3 - 3 \\cdot x^2 \\cdot 3 + 3 \\cdot x \\cdot 3^2 - 3^3$.',
          'Tính toán: $x^3 - 9x^2 + 27x - 27$.',
        ],
        result: '$x^3 - 9x^2 + 27x - 27$',
      },
      {
        title: 'Ví dụ 2: Ứng dụng căn bậc ba',
        problem: 'Rút gọn $\\sqrt[3]{27 - 27x + 9x^2 - x^3}$.',
        steps: [
          'Viết lại biểu thức trong căn: $3^3 - 3 \\cdot 3^2 \\cdot x + 3 \\cdot 3 \\cdot x^2 - x^3 = (3 - x)^3$.',
          'Áp dụng $\\sqrt[3]{A^3} = A$, ta được $3 - x$.',
        ],
        result: '$3 - x$',
      },
    ],
    practice: {
      question: 'Tính nhanh giá trị của $P = x^3 - 6x^2 + 12x - 8$ tại $x = 12$.',
      hint: 'Thu gọn $P$ về dạng $(x - 2)^3$ trước khi thay $x = 12$.',
      options: ['$1000$', '$100$', '$1728$', '$800$'],
      correctOptionIndex: 0,
      answer: '$1000$',
      solution:
        '$P = x^3 - 3 \\cdot x^2 \\cdot 2 + 3 \\cdot x \\cdot 2^2 - 2^3 = (x - 2)^3$. Thay $x = 12$, ta được $P = (12 - 2)^3 = 10^3 = 1000$.',
    },
    commonMistakes: [
      'Nhầm dấu hạng tử $+3ab^2$ thành $-3ab^2$ hoặc nhầm $-b^3$ thành $+b^3$.',
      'Viết nhầm $(a - b)^3 = a^3 - b^3$.',
    ],
  },
  {
    id: 'hdt-6',
    category: 'identity',
    order: 6,
    name: 'Tổng hai lập phương',
    latex: 'a^3 + b^3 = (a + b)(a^2 - ab + b^2)',
    explanation:
      'Tổng hai lập phương bằng tích của tổng hai biểu thức $(a+b)$ nhân với bình phương thiếu của hiệu $(a^2 - ab + b^2)$ (chú ý chỉ có $-ab$, không có hệ số $2$).',
    recognition:
      'Xuất hiện dạng $A^3 + B^3$. Trong đề thi vào lớp 10, hay gặp nhất là $x\\sqrt{x} + m^3 = (\\sqrt{x})^3 + m^3$ (với $x \\ge 0$) để rút gọn phân thức có mẫu $x - m\\sqrt{x} + m^2$.',
    examples: [
      {
        title: 'Ví dụ 1: Phân tích đa thức',
        problem: 'Phân tích $x^3 + 27$ thành nhân tử.',
        steps: [
          'Viết $27 = 3^3$, nên $x^3 + 27 = x^3 + 3^3$.',
          'Áp dụng công thức với $a = x, b = 3$: $(x + 3)(x^2 - 3x + 3^2)$.',
        ],
        result: '$(x + 3)(x^2 - 3x + 9)$',
      },
      {
        title: 'Ví dụ 2: Dạng đề thi vào lớp 10',
        problem: 'Phân tích $x\\sqrt{x} + 1$ thành nhân tử với $x \\ge 0$.',
        steps: [
          'Với $x \\ge 0$, ta viết $x\\sqrt{x} = (\\sqrt{x})^3$ và $1 = 1^3$.',
          'Áp dụng $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ với $a = \\sqrt{x}, b = 1$.',
          'Ta được $(\\sqrt{x} + 1)((\\sqrt{x})^2 - \\sqrt{x} \\cdot 1 + 1^2) = (\\sqrt{x} + 1)(x - \\sqrt{x} + 1)$.',
        ],
        result: '$(\\sqrt{x} + 1)(x - \\sqrt{x} + 1)$',
      },
    ],
    practice: {
      question: 'Phân tích đa thức $8x^3 + 1$ thành nhân tử.',
      hint: 'Viết $8x^3 = (2x)^3$ và $1 = 1^3$.',
      options: [
        '$(2x + 1)(4x^2 - 2x + 1)$',
        '$(2x + 1)(4x^2 - 4x + 1)$',
        '$(2x + 1)(4x^2 + 2x + 1)$',
        '$(2x - 1)(4x^2 + 2x + 1)$',
      ],
      correctOptionIndex: 0,
      answer: '$(2x + 1)(4x^2 - 2x + 1)$',
      solution:
        '$8x^3 + 1 = (2x)^3 + 1^3 = (2x + 1)((2x)^2 - 2x \\cdot 1 + 1^2) = (2x + 1)(4x^2 - 2x + 1)$.',
    },
    commonMistakes: [
      'Thêm hệ số $2$ vào hạng tử giữa của bình phương thiếu: viết sai thành $(a + b)(a^2 - 2ab + b^2)$.',
      'Nhầm dấu $+ab$ trong nhân tử thứ hai.',
    ],
  },
  {
    id: 'hdt-7',
    category: 'identity',
    order: 7,
    name: 'Hiệu hai lập phương',
    latex: 'a^3 - b^3 = (a - b)(a^2 + ab + b^2)',
    explanation:
      'Hiệu hai lập phương bằng tích của hiệu hai biểu thức $(a - b)$ nhân với bình phương thiếu của tổng $(a^2 + ab + b^2)$.',
    recognition:
      'Xuất hiện dạng $A^3 - B^3$, đặc biệt là $x\\sqrt{x} - k^3 = (\\sqrt{x})^3 - k^3$ (với $x \\ge 0$) trong các bài rút gọn biểu thức thi vào 10.',
    examples: [
      {
        title: 'Ví dụ 1: Phân tích đa thức',
        problem: 'Phân tích $8x^3 - 27$ thành nhân tử.',
        steps: [
          'Viết $8x^3 - 27 = (2x)^3 - 3^3$.',
          'Áp dụng công thức với $a = 2x, b = 3$: $(2x - 3)((2x)^2 + 2x \\cdot 3 + 3^2)$.',
        ],
        result: '$(2x - 3)(4x^2 + 6x + 9)$',
      },
      {
        title: 'Ví dụ 2: Rút gọn phân thức chứa căn',
        problem: 'Rút gọn $M = \\frac{x\\sqrt{x} - 8}{\\sqrt{x} - 2}$ với $x \\ge 0, x \\ne 4$.',
        steps: [
          'Nhận thấy $x\\sqrt{x} - 8 = (\\sqrt{x})^3 - 2^3$.',
          'Phân tích tử thức: $(\\sqrt{x} - 2)(x + 2\\sqrt{x} + 4)$.',
          'Do $x \\ne 4 \\Rightarrow \\sqrt{x} - 2 \\ne 0$, chia cả tử và mẫu cho $(\\sqrt{x} - 2)$.',
        ],
        result: '$x + 2\\sqrt{x} + 4$',
      },
    ],
    practice: {
      question: 'Rút gọn biểu thức $A = \\frac{x\\sqrt{x} - 1}{\\sqrt{x} - 1}$ với $x \\ge 0, x \\ne 1$.',
      hint: 'Phân tích $x\\sqrt{x} - 1 = (\\sqrt{x})^3 - 1^3$.',
      options: [
        '$x + \\sqrt{x} + 1$',
        '$x - \\sqrt{x} + 1$',
        '$x + 2\\sqrt{x} + 1$',
        '$\\sqrt{x} + 1$',
      ],
      correctOptionIndex: 0,
      answer: '$x + \\sqrt{x} + 1$',
      solution:
        'Với $x \\ge 0, x \\ne 1$: $\\frac{(\\sqrt{x})^3 - 1^3}{\\sqrt{x} - 1} = \\frac{(\\sqrt{x} - 1)(x + \\sqrt{x} + 1)}{\\sqrt{x} - 1} = x + \\sqrt{x} + 1$.',
    },
    commonMistakes: [
      'Viết dấu trừ ở cả hai thừa số: $(a - b)(a^2 - ab + b^2)$ (sai, thừa số thứ hai phải là $+ab$).',
      'Nhầm bình phương thiếu thành bình phương đủ $(a + b)^2$.',
    ],
  },
];

export const RADICAL_FORMULAS: FormulaItem[] = [
  {
    id: 'rad-1',
    category: 'radical',
    order: 1,
    name: 'Điều kiện xác định của căn thức bậc hai',
    latex: '\\sqrt{A}\\text{ xác định} \\iff A \\ge 0',
    conditions:
      'Biểu thức dưới dấu căn $A$ phải không âm ($A \\ge 0$). Nếu căn nằm dưới mẫu dạng $\\frac{1}{\\sqrt{A}}$ thì điều kiện chặt hơn là $A > 0$.',
    symbols: [
      { symbol: '$A$', meaning: 'Biểu thức đại số nằm dưới dấu căn bậc hai' },
      { symbol: '$\\sqrt{A}$', meaning: 'Căn thức bậc hai của biểu thức $A$' },
    ],
    explanation:
      'Trong tập số thực $\\mathbb{R}$, không tồn tại căn bậc hai của số âm. Do đó bước đầu tiên trong mọi bài rút gọn hoặc giải phương trình chứa căn luôn là tìm điều kiện để biểu thức lấy căn lớn hơn hoặc bằng $0$ (và mẫu thức khác $0$).',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Tìm điều kiện xác định của biểu thức $P = \\sqrt{2x - 6} + \\frac{1}{\\sqrt{5 - x}}$.',
        steps: [
          '$\\sqrt{2x - 6}$ xác định khi $2x - 6 \\ge 0 \\iff 2x \\ge 6 \\iff x \\ge 3$.',
          '$\\frac{1}{\\sqrt{5 - x}}$ xác định khi $5 - x > 0 \\iff x < 5$ (mẫu phải khác $0$).',
          'Kết hợp hai điều kiện: $3 \\le x < 5$.',
        ],
        result: '$3 \\le x < 5$',
      },
    ],
    practice: {
      question: 'Tìm điều kiện xác định của biểu thức $\\sqrt{4 - 2x}$.',
      hint: 'Cho biểu thức trong căn $4 - 2x \\ge 0$, chú ý đổi chiều khi chia cho số âm.',
      options: ['$x \\le 2$', '$x \\ge 2$', '$x < 2$', '$x \\le -2$'],
      correctOptionIndex: 0,
      answer: '$x \\le 2$',
      solution:
        'Biểu thức $\\sqrt{4 - 2x}$ xác định khi $4 - 2x \\ge 0 \\iff -2x \\ge -4 \\iff x \\le 2$.',
    },
    commonMistakes: [
      'Quên đổi chiều bất đẳng thức khi nhân hoặc chia hai vế cho số âm.',
      'Cho biểu thức $\\frac{1}{\\sqrt{A}}$ điều kiện $A \\ge 0$ thay vì $A > 0$.',
    ],
  },
  {
    id: 'rad-2',
    category: 'radical',
    order: 2,
    name: 'Hằng đẳng thức căn bậc hai',
    latex: '\\sqrt{A^2} = |A| = \\begin{cases} A & \\text{nếu } A \\ge 0 \\\\ -A & \\text{nếu } A < 0 \\end{cases}',
    conditions: 'Đúng với mọi biểu thức $A$ xác định trên $\\mathbb{R}$.',
    symbols: [
      { symbol: '$A$', meaning: 'Biểu thức tùy ý có giá trị thực' },
      { symbol: '$|A|$', meaning: 'Giá trị tuyệt đối của $A$, luôn không âm' },
    ],
    explanation:
      'Vì ký hiệu $\\sqrt{\\cdot}$ chỉ căn bậc hai số học (luôn $\\ge 0$), nên kết quả của $\\sqrt{A^2}$ không phải lúc nào cũng bằng $A$ mà phải bằng $|A|$. Sau đó cần xét dấu của $A$ để phá dấu giá trị tuyệt đối.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Rút gọn biểu thức $B = \\sqrt{(3 - \\sqrt{11})^2}$.',
        steps: [
          'Áp dụng hằng đẳng thức $\\sqrt{A^2} = |A|$: $B = |3 - \\sqrt{11}|$.',
          'So sánh $3 = \\sqrt{9} < \\sqrt{11}$ nên $3 - \\sqrt{11} < 0$.',
          'Phá trị tuyệt đối: $|3 - \\sqrt{11}| = -(3 - \\sqrt{11}) = \\sqrt{11} - 3$.',
        ],
        result: '$\\sqrt{11} - 3$',
      },
    ],
    practice: {
      question: 'Rút gọn biểu thức $\\sqrt{(x - 5)^2}$ biết $x < 5$.',
      hint: 'Khi $x < 5$ thì $x - 5 < 0$, nên $|x - 5| = -(x - 5)$.',
      options: ['$5 - x$', '$x - 5$', '$x + 5$', '$-5 - x$'],
      correctOptionIndex: 0,
      answer: '$5 - x$',
      solution:
        '$\\sqrt{(x - 5)^2} = |x - 5|$. Vì $x < 5 \\Rightarrow x - 5 < 0$, nên $|x - 5| = -(x - 5) = 5 - x$.',
    },
    commonMistakes: [
      'Viết thẳng $\\sqrt{A^2} = A$ mà quên dấu trị tuyệt đối $|A|$.',
    ],
  },
  {
    id: 'rad-3',
    category: 'radical',
    order: 3,
    name: 'Bình phương của căn thức bậc hai',
    latex: '(\\sqrt{A})^2 = A',
    conditions: '$A \\ge 0$.',
    symbols: [
      { symbol: '$A$', meaning: 'Biểu thức không âm ($A \\ge 0$)' },
      { symbol: '$(\\sqrt{A})^2$', meaning: 'Bình phương của căn bậc hai số học của $A$' },
    ],
    explanation:
      'Theo định nghĩa căn bậc hai số học, với $A \\ge 0$ thì $\\sqrt{A}$ là số không âm có bình phương bằng $A$. Cần phân biệt rõ: $(\\sqrt{A})^2 = A$ đòi hỏi điều kiện $A \\ge 0$, còn $\\sqrt{A^2} = |A|$ đúng với mọi $A \\in \\mathbb{R}$.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Tính giá trị $C = (\\sqrt{7} - 2)^2 + 4\\sqrt{7}$.',
        steps: [
          'Khai triển bình phương của một hiệu: $(\\sqrt{7})^2 - 2 \\cdot \\sqrt{7} \\cdot 2 + 2^2 + 4\\sqrt{7}$.',
          'Áp dụng $(\\sqrt{7})^2 = 7$: $7 - 4\\sqrt{7} + 4 + 4\\sqrt{7}$.',
          'Thu gọn: $7 + 4 = 11$.',
        ],
        result: '$11$',
      },
    ],
    practice: {
      question: 'Với $x \\ge 1$, biểu thức $(\\sqrt{x - 1})^2 + 3$ bằng:',
      hint: 'Áp dụng $(\\sqrt{A})^2 = A$ với $A = x - 1 \\ge 0$.',
      options: ['$x + 2$', '$x + 4$', '$|x - 1| + 3$', '$x^2 + 2$'],
      correctOptionIndex: 0,
      answer: '$x + 2$',
      solution: 'Vì $x \\ge 1 \\Rightarrow x - 1 \\ge 0$, nên $(\\sqrt{x - 1})^2 + 3 = (x - 1) + 3 = x + 2$.',
    },
    commonMistakes: [
      'Nhầm lẫn điều kiện của $(\\sqrt{A})^2 = A$ (bắt buộc $A \\ge 0$) với $\\sqrt{A^2} = |A|$ (mọi $A \\in \\mathbb{R}$).',
    ],
  },
  {
    id: 'rad-4',
    category: 'radical',
    order: 4,
    name: 'Liên hệ giữa phép nhân và phép khai phương',
    latex: '\\sqrt{A \\cdot B} = \\sqrt{A} \\cdot \\sqrt{B}',
    conditions: '$A \\ge 0$ và $B \\ge 0$.',
    symbols: [
      { symbol: '$A, B$', meaning: 'Hai biểu thức không âm ($A \\ge 0, B \\ge 0$)' },
    ],
    explanation:
      'Muốn khai phương một tích các biểu thức không âm, ta có thể khai phương từng thừa số rồi nhân các kết quả lại với nhau. Ngược lại, muốn nhân các căn bậc hai của các số không âm, ta có thể nhân các biểu thức dưới dấu căn với nhau rồi khai phương.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Tính $\\sqrt{16 \\cdot 25}$ và $\\sqrt{3} \\cdot \\sqrt{27}$.',
        steps: [
          '$\\sqrt{16 \\cdot 25} = \\sqrt{16} \\cdot \\sqrt{25} = 4 \\cdot 5 = 20$.',
          '$\\sqrt{3} \\cdot \\sqrt{27} = \\sqrt{3 \\cdot 27} = \\sqrt{81} = 9$.',
        ],
        result: '$20$ và $9$',
      },
    ],
    practice: {
      question: 'Tính giá trị của $\\sqrt{2} \\cdot \\sqrt{50}$.',
      hint: 'Gộp hai căn lại thành $\\sqrt{2 \\cdot 50}$.',
      options: ['$10$', '$100$', '$5\\sqrt{2}$', '$25$'],
      correctOptionIndex: 0,
      answer: '$10$',
      solution: '$\\sqrt{2} \\cdot \\sqrt{50} = \\sqrt{2 \\cdot 50} = \\sqrt{100} = 10$.',
    },
    commonMistakes: [
      'Tách sai khi $A < 0, B < 0$: ví dụ $\\sqrt{(-4)(-9)} \\ne \\sqrt{-4}\\cdot\\sqrt{-9}$ vì $\\sqrt{-4}$ không xác định trên $\\mathbb{R}$. Phải viết $\\sqrt{(-4)(-9)} = \\sqrt{4 \\cdot 9} = 6$.',
      'Nhầm lẫn tách dấu cộng: $\\sqrt{A + B} \\ne \\sqrt{A} + \\sqrt{B}$.',
    ],
  },
  {
    id: 'rad-5',
    category: 'radical',
    order: 5,
    name: 'Liên hệ giữa phép chia và phép khai phương',
    latex: '\\sqrt{\\frac{A}{B}} = \\frac{\\sqrt{A}}{\\sqrt{B}}',
    conditions: '$A \\ge 0$ và $B > 0$.',
    symbols: [
      { symbol: '$A$', meaning: 'Biểu thức ở tử số ($A \\ge 0$)' },
      { symbol: '$B$', meaning: 'Biểu thức ở mẫu số ($B > 0$, chặt hơn vì nằm dưới mẫu)' },
    ],
    explanation:
      'Muốn khai phương một thương $\\frac{A}{B}$ (với $A \\ge 0, B > 0$), ta có thể lần lượt khai phương tử $A$ và mẫu $B$, rồi lấy kết quả thứ nhất chia cho kết quả thứ hai. Chiều ngược lại cho phép gộp thương hai căn về một căn.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Tính $\\sqrt{\\frac{49}{64}}$ và $\\frac{\\sqrt{75}}{\\sqrt{3}}$.',
        steps: [
          '$\\sqrt{\\frac{49}{64}} = \\frac{\\sqrt{49}}{\\sqrt{64}} = \\frac{7}{8}$.',
          '$\\frac{\\sqrt{75}}{\\sqrt{3}} = \\sqrt{\\frac{75}{3}} = \\sqrt{25} = 5$.',
        ],
        result: '$\\frac{7}{8}$ và $5$',
      },
    ],
    practice: {
      question: 'Tính giá trị của biểu thức $\\frac{\\sqrt{128}}{\\sqrt{2}}$.',
      hint: 'Áp dụng chiều ngược: $\\frac{\\sqrt{A}}{\\sqrt{B}} = \\sqrt{\\frac{A}{B}}$.',
      options: ['$8$', '$64$', '$4\\sqrt{2}$', '$16$'],
      correctOptionIndex: 0,
      answer: '$8$',
      solution: '$\\frac{\\sqrt{128}}{\\sqrt{2}} = \\sqrt{\\frac{128}{2}} = \\sqrt{64} = 8$.',
    },
    commonMistakes: [
      'Viết $\\frac{\\sqrt{A}}{\\sqrt{B}} = \\sqrt{\\frac{A}{B}}$ khi $A < 0, B < 0$ (khi đó $\\sqrt{A}, \\sqrt{B}$ không tồn tại).',
    ],
  },
  {
    id: 'rad-6',
    category: 'radical',
    order: 6,
    name: 'Đưa thừa số ra ngoài dấu căn',
    latex: '\\sqrt{A^2 B} = |A|\\sqrt{B} = \\begin{cases} A\\sqrt{B} & \\text{nếu } A \\ge 0, B \\ge 0 \\\\ -A\\sqrt{B} & \\text{nếu } A < 0, B \\ge 0 \\end{cases}',
    conditions: '$B \\ge 0$ (và $A$ là biểu thức xác định).',
    symbols: [
      { symbol: '$A^2$', meaning: 'Thừa số chính phương có thể đưa ra ngoài dấu căn' },
      { symbol: '$B$', meaning: 'Phần còn lại dưới dấu căn ($B \\ge 0$)' },
    ],
    explanation:
      'Phép biến đổi này giúp rút gọn các căn thức về cùng căn đồng dạng để cộng trừ với nhau. Nếu $A$ chứa biến, luôn giữ dấu giá trị tuyệt đối $|A|$ trước khi xét dấu của $A$.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Đưa thừa số ra ngoài dấu căn của $\\sqrt{72}$ và $\\sqrt{25x^2y}$ với $x < 0, y \\ge 0$.',
        steps: [
          '$\\sqrt{72} = \\sqrt{36 \\cdot 2} = \\sqrt{6^2 \\cdot 2} = 6\\sqrt{2}$.',
          '$\\sqrt{25x^2y} = \\sqrt{(5x)^2 \\cdot y} = |5x|\\sqrt{y}$.',
          'Vì $x < 0 \\Rightarrow 5x < 0 \\Rightarrow |5x| = -5x$. Vậy kết quả là $-5x\\sqrt{y}$.',
        ],
        result: '$6\\sqrt{2}$ và $-5x\\sqrt{y}$',
      },
    ],
    practice: {
      question: 'Rút gọn biểu thức $\\sqrt{48} - \\sqrt{27}$.',
      hint: 'Tách $48 = 16 \\cdot 3$ và $27 = 9 \\cdot 3$.',
      options: ['$\\sqrt{3}$', '$7\\sqrt{3}$', '$\\sqrt{21}$', '$3\\sqrt{3}$'],
      correctOptionIndex: 0,
      answer: '$\\sqrt{3}$',
      solution:
        '$\\sqrt{48} - \\sqrt{27} = \\sqrt{16 \\cdot 3} - \\sqrt{9 \\cdot 3} = 4\\sqrt{3} - 3\\sqrt{3} = \\sqrt{3}$.',
    },
    commonMistakes: [
      'Khi $x < 0$, quên dấu trừ khi bỏ $|x|$: viết sai $\\sqrt{x^2 y} = x\\sqrt{y}$ thay vì $-x\\sqrt{y}$.',
    ],
  },
  {
    id: 'rad-7',
    category: 'radical',
    order: 7,
    name: 'Đưa thừa số vào trong dấu căn',
    latex: 'A\\sqrt{B} = \\begin{cases} \\sqrt{A^2 B} & \\text{nếu } A \\ge 0, B \\ge 0 \\\\ -\\sqrt{A^2 B} & \\text{nếu } A < 0, B \\ge 0 \\end{cases}',
    conditions: '$B \\ge 0$. Phải xét dấu của $A$ trước khi đưa vào trong dấu căn.',
    symbols: [
      { symbol: '$A$', meaning: 'Thừa số bên ngoài dấu căn (có thể dương hoặc âm)' },
      { symbol: '$B$', meaning: 'Biểu thức không âm dưới dấu căn ($B \\ge 0$)' },
    ],
    explanation:
      'Thừa số âm KHÔNG được đưa cả dấu trừ vào trong căn để giữ nguyên dấu của biểu thức ban đầu; ta phải giữ dấu "$-$" ở phía trước dấu căn và chỉ đưa $|A|^2 = A^2$ vào trong căn. Phép biến đổi này rất hữu ích khi so sánh hai căn thức.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Đưa thừa số vào trong dấu căn: a) $3\\sqrt{5}$; b) $-2\\sqrt{7}$; c) $x\\sqrt{\\frac{3}{x^2}}$ với $x < 0$.',
        steps: [
          'a) Vì $3 > 0$, nên $3\\sqrt{5} = \\sqrt{3^2 \\cdot 5} = \\sqrt{45}$.',
          'b) Vì $-2 < 0$, giữ dấu trừ bên ngoài: $-2\\sqrt{7} = -\\sqrt{2^2 \\cdot 7} = -\\sqrt{28}$.',
          'c) Vì $x < 0$, nên $x\\sqrt{\\frac{3}{x^2}} = -\\sqrt{x^2 \\cdot \\frac{3}{x^2}} = -\\sqrt{3}$.',
        ],
        result: '$\\sqrt{45}$, $-\\sqrt{28}$ và $-\\sqrt{3}$',
      },
    ],
    practice: {
      question: 'So sánh $3\\sqrt{5}$ và $2\\sqrt{11}$.',
      hint: 'Đưa $3$ và $2$ vào trong dấu căn rồi so sánh hai số dưới căn.',
      options: [
        '$3\\sqrt{5} > 2\\sqrt{11}$',
        '$3\\sqrt{5} < 2\\sqrt{11}$',
        '$3\\sqrt{5} = 2\\sqrt{11}$',
        'Không so sánh được',
      ],
      correctOptionIndex: 0,
      answer: '$3\\sqrt{5} > 2\\sqrt{11}$',
      solution:
        'Ta có $3\\sqrt{5} = \\sqrt{3^2 \\cdot 5} = \\sqrt{45}$ và $2\\sqrt{11} = \\sqrt{2^2 \\cdot 11} = \\sqrt{44}$. Vì $45 > 44$ nên $\\sqrt{45} > \\sqrt{44}$, suy ra $3\\sqrt{5} > 2\\sqrt{11}$.',
    },
    commonMistakes: [
      'Đưa luôn dấu âm vào trong bình phương: viết sai $-2\\sqrt{7} = \\sqrt{(-2)^2 \\cdot 7} = \\sqrt{28}$ (làm số âm biến thành số dương!).',
    ],
  },
  {
    id: 'rad-8',
    category: 'radical',
    order: 8,
    name: 'Khử mẫu của biểu thức lấy căn',
    latex: '\\sqrt{\\frac{A}{B}} = \\frac{\\sqrt{AB}}{|B|}',
    conditions: '$A \\cdot B \\ge 0$ và $B \\ne 0$.',
    symbols: [
      { symbol: '$A$', meaning: 'Tử số dưới dấu căn' },
      { symbol: '$B$', meaning: 'Mẫu số dưới dấu căn ($B \\ne 0$, cùng dấu với $A$ hoặc $A=0$)' },
    ],
    explanation:
      'Nhân cả tử và mẫu của phân thức bên trong dấu căn với $B$ (hoặc thừa số phụ thích hợp) để mẫu trở thành bình phương $B^2$, rồi đưa $|B|$ ra ngoài dấu căn. Nhờ vậy biểu thức không còn chứa phân số bên trong dấu căn.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Khử mẫu của biểu thức lấy căn: $\\sqrt{\\frac{3}{5}}$ và $\\sqrt{\\frac{-3}{x}}$ ($x < 0$).',
        steps: [
          '$\\sqrt{\\frac{3}{5}} = \\sqrt{\\frac{3 \\cdot 5}{5^2}} = \\frac{\\sqrt{15}}{5}$.',
          'Với $x < 0$, ta có $\\frac{-3}{x} > 0$. Nhân tử và mẫu với $x$: $\\sqrt{\\frac{-3x}{x^2}} = \\frac{\\sqrt{-3x}}{|x|} = \\frac{\\sqrt{-3x}}{-x}$.',
        ],
        result: '$\\frac{\\sqrt{15}}{5}$ và $\\frac{\\sqrt{-3x}}{-x}$',
      },
    ],
    practice: {
      question: 'Khử mẫu của biểu thức $\\sqrt{\\frac{5}{12}}$ (rút gọn tối giản).',
      hint: 'Nhận thấy $12 \\cdot 3 = 36 = 6^2$, nên chỉ cần nhân tử và mẫu với $3$.',
      options: [
        '$\\frac{\\sqrt{15}}{6}$',
        '$\\frac{\\sqrt{60}}{12}$',
        '$\\frac{\\sqrt{5}}{6}$',
        '$\\frac{\\sqrt{15}}{12}$',
      ],
      correctOptionIndex: 0,
      answer: '$\\frac{\\sqrt{15}}{6}$',
      solution:
        '$\\sqrt{\\frac{5}{12}} = \\sqrt{\\frac{5 \\cdot 3}{12 \\cdot 3}} = \\sqrt{\\frac{15}{36}} = \\frac{\\sqrt{15}}{6}$.',
    },
    commonMistakes: [
      'Khi mẫu là biến $B$ có thể âm (với $A$ cũng âm), lại viết $\\sqrt{B^2} = B$ thay vì $|B|$.',
    ],
  },
  {
    id: 'rad-9',
    category: 'radical',
    order: 9,
    name: 'Trục căn thức ở mẫu (Dạng đơn $\\frac{A}{\\sqrt{B}}$)',
    latex: '\\frac{A}{\\sqrt{B}} = \\frac{A\\sqrt{B}}{B}',
    conditions: '$B > 0$.',
    symbols: [
      { symbol: '$A$', meaning: 'Biểu thức ở tử số' },
      { symbol: '$\\sqrt{B}$', meaning: 'Căn thức đơn ở mẫu số ($B > 0$)' },
    ],
    explanation:
      'Nhân cả tử và mẫu với $\\sqrt{B}$ để chuyển mẫu $\\sqrt{B} \\cdot \\sqrt{B} = B$ thành biểu thức không còn dấu căn.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Trục căn thức ở mẫu của $\\frac{6}{\\sqrt{3}}$.',
        steps: [
          'Nhân cả tử và mẫu với $\\sqrt{3}$: $\\frac{6\\sqrt{3}}{\\sqrt{3} \\cdot \\sqrt{3}} = \\frac{6\\sqrt{3}}{3}$.',
          'Rút gọn $6 : 3 = 2$.',
        ],
        result: '$2\\sqrt{3}$',
      },
    ],
    practice: {
      question: 'Trục căn thức ở mẫu của $\\frac{10}{\\sqrt{5}}$.',
      hint: 'Nhân cả tử và mẫu với $\\sqrt{5}$ rồi rút gọn.',
      options: ['$2\\sqrt{5}$', '$5\\sqrt{5}$', '$\\frac{\\sqrt{5}}{2}$', '$10\\sqrt{5}$'],
      correctOptionIndex: 0,
      answer: '$2\\sqrt{5}$',
      solution: '$\\frac{10}{\\sqrt{5}} = \\frac{10\\sqrt{5}}{(\\sqrt{5})^2} = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$.',
    },
    commonMistakes: [
      'Chỉ nhân $\\sqrt{B}$ ở tử hoặc chỉ khử căn ở mẫu mà quên nhân tử với $\\sqrt{B}$.',
    ],
  },
  {
    id: 'rad-10',
    category: 'radical',
    order: 10,
    name: 'Trục căn thức ở mẫu (Dạng $\\frac{C}{\\sqrt{A} \\pm B}$)',
    latex: '\\frac{C}{\\sqrt{A} \\pm B} = \\frac{C(\\sqrt{A} \\mp B)}{A - B^2}',
    conditions: '$A \\ge 0$ và $A \\ne B^2$.',
    symbols: [
      { symbol: '$C$', meaning: 'Biểu thức ở tử số' },
      { symbol: '$\\sqrt{A} \\mp B$', meaning: 'Biểu thức liên hợp của $\\sqrt{A} \\pm B$' },
    ],
    explanation:
      'Nhân cả tử và mẫu với biểu thức liên hợp để áp dụng hằng đẳng thức $(X - Y)(X + Y) = X^2 - Y^2$. Khi đó mẫu trở thành $(\\sqrt{A})^2 - B^2 = A - B^2$ hết dấu căn.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Trục căn thức ở mẫu của $\\frac{4}{\\sqrt{5} - 1}$.',
        steps: [
          'Nhân tử và mẫu với lượng liên hợp $(\\sqrt{5} + 1)$:',
          '$\\frac{4(\\sqrt{5} + 1)}{(\\sqrt{5} - 1)(\\sqrt{5} + 1)} = \\frac{4(\\sqrt{5} + 1)}{5 - 1^2} = \\frac{4(\\sqrt{5} + 1)}{4}$.',
          'Rút gọn số $4$ ở tử và mẫu.',
        ],
        result: '$\\sqrt{5} + 1$',
      },
    ],
    practice: {
      question: 'Trục căn thức ở mẫu của biểu thức $\\frac{6}{\\sqrt{7} + 2}$.',
      hint: 'Nhân tử và mẫu với biểu thức liên hợp $\\sqrt{7} - 2$.',
      options: [
        '$2\\sqrt{7} - 4$',
        '$2\\sqrt{7} + 4$',
        '$\\frac{6(\\sqrt{7} - 2)}{5}$',
        '$\\sqrt{7} - 2$',
      ],
      correctOptionIndex: 0,
      answer: '$2\\sqrt{7} - 4$',
      solution:
        '$\\frac{6}{\\sqrt{7} + 2} = \\frac{6(\\sqrt{7} - 2)}{7 - 2^2} = \\frac{6(\\sqrt{7} - 2)}{3} = 2(\\sqrt{7} - 2) = 2\\sqrt{7} - 4$.',
    },
    commonMistakes: [
      'Quên bình phương số $B$ ở mẫu: viết nhầm mẫu thành $A - B$ thay vì $A - B^2$.',
    ],
  },
  {
    id: 'rad-11',
    category: 'radical',
    order: 11,
    name: 'Trục căn thức ở mẫu (Dạng $\\frac{C}{\\sqrt{A} \\pm \\sqrt{B}}$)',
    latex: '\\frac{C}{\\sqrt{A} \\pm \\sqrt{B}} = \\frac{C(\\sqrt{A} \\mp \\sqrt{B})}{A - B}',
    conditions: '$A \\ge 0, B \\ge 0$ và $A \\ne B$.',
    symbols: [
      { symbol: '$C$', meaning: 'Biểu thức ở tử số' },
      { symbol: '$\\sqrt{A} \\mp \\sqrt{B}$', meaning: 'Biểu thức liên hợp của $\\sqrt{A} \\pm \\sqrt{B}$' },
    ],
    explanation:
      'Nhân cả tử và mẫu với biểu thức liên hợp $\\sqrt{A} \\mp \\sqrt{B}$. Theo hằng đẳng thức hiệu hai bình phương, mẫu trở thành $(\\sqrt{A})^2 - (\\sqrt{B})^2 = A - B$.',
    examples: [
      {
        title: 'Ví dụ minh họa',
        problem: 'Trục căn thức ở mẫu của $\\frac{2}{\\sqrt{7} - \\sqrt{5}}$.',
        steps: [
          'Biểu thức liên hợp của $\\sqrt{7} - \\sqrt{5}$ là $\\sqrt{7} + \\sqrt{5}$.',
          '$\\frac{2(\\sqrt{7} + \\sqrt{5})}{(\\sqrt{7} - \\sqrt{5})(\\sqrt{7} + \\sqrt{5})} = \\frac{2(\\sqrt{7} + \\sqrt{5})}{7 - 5} = \\frac{2(\\sqrt{7} + \\sqrt{5})}{2}$.',
          'Rút gọn được $\\sqrt{7} + \\sqrt{5}$.',
        ],
        result: '$\\sqrt{7} + \\sqrt{5}$',
      },
    ],
    practice: {
      question: 'Rút gọn biểu thức $M = \\frac{1}{\\sqrt{3} + \\sqrt{2}} - \\frac{1}{\\sqrt{3} - \\sqrt{2}}$.',
      hint: 'Trục căn thức ở từng phân số trước rồi trừ hai kết quả.',
      options: ['$-2\\sqrt{2}$', '$2\\sqrt{3}$', '$2\\sqrt{2}$', '$0$'],
      correctOptionIndex: 0,
      answer: '$-2\\sqrt{2}$',
      solution:
        'Ta có $\\frac{1}{\\sqrt{3}+\\sqrt{2}} = \\frac{\\sqrt{3}-\\sqrt{2}}{3-2} = \\sqrt{3}-\\sqrt{2}$ và $\\frac{1}{\\sqrt{3}-\\sqrt{2}} = \\sqrt{3}+\\sqrt{2}$. Suy ra $M = (\\sqrt{3}-\\sqrt{2}) - (\\sqrt{3}+\\sqrt{2}) = -2\\sqrt{2}$.',
    },
    commonMistakes: [
      'Không đổi dấu toàn bộ biểu thức trong ngoặc khi thực hiện phép trừ hai phân thức sau khi trục căn.',
    ],
  },
];

export const DEFAULT_FORMULAS: FormulaItem[] = [
  ...IDENTITY_FORMULAS,
  ...RADICAL_FORMULAS,
];
