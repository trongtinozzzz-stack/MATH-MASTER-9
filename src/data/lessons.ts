import { LessonItem } from '../types';

export const DEFAULT_LESSONS: LessonItem[] = [
  {
    id: 'lesson-1-can-bac-hai',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 1,
    order: 1,
    title: 'Căn bậc hai và căn bậc hai số học',
    summary: 'Phân biệt căn bậc hai và căn bậc hai số học; phương pháp so sánh các căn bậc hai.',
    difficulty: 'Cơ bản',
    estimatedMinutes: 15,
    objectives: [
      'Hiểu rõ khái niệm căn bậc hai của một số không âm và căn bậc hai số học.',
      'Phân biệt ký hiệu $\\sqrt{a}$ (chỉ lấy giá trị không âm) với hai căn bậc hai $\\pm\\sqrt{a}$.',
      'So sánh thành thạo hai căn bậc hai số học.',
    ],
    sections: [
      {
        heading: '1. Định nghĩa căn bậc hai số học',
        content:
          'Với số dương $a$, số $\\sqrt{a}$ được gọi là căn bậc hai số học của $a$. Số $0$ cũng có căn bậc hai số học là $0$. Mỗi số dương $a$ có đúng hai căn bậc hai là hai số đối nhau: $\\sqrt{a}$ và $-\\sqrt{a}$.',
        keyFormulaLatex: 'x = \\sqrt{a} \\iff \\begin{cases} x \\ge 0 \\\\ x^2 = a \\end{cases}',
        note: 'Số âm không có căn bậc hai trong tập số thực $\\mathbb{R}$.',
      },
      {
        heading: '2. So sánh hai căn bậc hai số học',
        content:
          'Với hai số không âm $a$ và $b$, tính chất đơn điệu giúp ta so sánh hai căn thức bằng cách bình phương hoặc đưa số vào trong dấu căn.',
        keyFormulaLatex: '0 \\le a < b \\iff \\sqrt{a} < \\sqrt{b}',
      },
    ],
    examples: [
      {
        title: 'Ví dụ 1: Tìm căn bậc hai và căn bậc hai số học',
        problem: 'Tìm các căn bậc hai và căn bậc hai số học của $25$ và $0{,}81$.',
        steps: [
          'Vì $5^2 = 25$ và $(-5)^2 = 25$ nên $25$ có hai căn bậc hai là $5$ và $-5$; căn bậc hai số học của $25$ là $\\sqrt{25} = 5$.',
          'Tương tự, $0{,}81$ có hai căn bậc hai là $0{,}9$ và $-0{,}9$; căn bậc hai số học của $0{,}81$ là $\\sqrt{0{,}81} = 0{,}9$.',
        ],
        answer: '$\\pm 5$ (CBHSH: $5$) và $\\pm 0{,}9$ (CBHSH: $0{,}9$)',
      },
      {
        title: 'Ví dụ 2: So sánh số và căn bậc hai',
        problem: 'So sánh $3$ và $\\sqrt{11}$; tìm $x \\ge 0$ biết $\\sqrt{x} < 4$.',
        steps: [
          'Ta có $3 = \\sqrt{9}$. Vì $9 < 11$ nên $\\sqrt{9} < \\sqrt{11}$, suy ra $3 < \\sqrt{11}$.',
          'Với $x \\ge 0$: $\\sqrt{x} < 4 \\iff \\sqrt{x} < \\sqrt{16} \\iff 0 \\le x < 16$.',
        ],
        answer: '$3 < \\sqrt{11}$ và $0 \\le x < 16$',
      },
    ],
    commonPitfalls: [
      'Viết sai $\\sqrt{9} = \\pm 3$. Ký hiệu $\\sqrt{9}$ là căn bậc hai số học nên chỉ bằng $+3$.',
      'Quên điều kiện $x \\ge 0$ khi giải bất phương trình $\\sqrt{x} < 4$ dẫn đến viết thiếu $0 \\le x$.',
    ],
    quickCheck: {
      question: 'Tìm số không âm $x$ thỏa mãn $\\sqrt{x} = 4$.',
      options: ['$x = 16$', '$x = 2$', '$x = \\pm 16$', '$x = 8$'],
      correctIndex: 0,
      explanation: 'Theo định nghĩa căn bậc hai số học, $\\sqrt{x} = 4 \\iff x = 4^2 = 16$ (thỏa mãn $x \\ge 0$).',
    },
    relatedFormulaIds: ['rad-1', 'rad-3'],
  },
  {
    id: 'lesson-2-can-thuc-bac-hai',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 1,
    order: 2,
    title: 'Căn thức bậc hai',
    summary: 'Nhận biết biểu thức lấy căn, tính giá trị căn thức bậc hai tại giá trị cho trước của biến.',
    difficulty: 'Cơ bản',
    estimatedMinutes: 15,
    objectives: [
      'Hiểu định nghĩa căn thức bậc hai $\\sqrt{A}$ với $A$ là biểu thức đại số.',
      'Tính được giá trị của căn thức bậc hai khi thay giá trị hợp lệ của biến.',
    ],
    sections: [
      {
        heading: '1. Khái niệm căn thức bậc hai',
        content:
          'Với $A$ là một biểu thức đại số, người ta gọi $\\sqrt{A}$ là căn thức bậc hai của $A$, còn $A$ được gọi là biểu thức lấy căn hay biểu thức dưới dấu căn.',
        keyFormulaLatex: '\\sqrt{A} \\quad (A \\text{ là biểu thức đại số})',
      },
      {
        heading: '2. Quy tắc tính giá trị căn thức',
        content:
          'Để tính giá trị của biểu thức chứa $\\sqrt{A(x)}$ tại $x = x_0$: Bước 1 kiểm tra xem tại $x_0$ thì $A(x_0) \\ge 0$ hay không; Bước 2 thay $x_0$ vào tính $A(x_0)$ rồi khai phương.',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Tính giá trị căn thức',
        problem: 'Cho biểu thức $M = \\sqrt{2x - 1} + \\sqrt{x^2 + 7}$. Tính $M$ tại $x = 5$.',
        steps: [
          'Thay $x = 5$ vào hai biểu thức dưới dấu căn: $2(5) - 1 = 9 \\ge 0$ và $5^2 + 7 = 32 \\ge 0$.',
          '$M = \\sqrt{9} + \\sqrt{32} = 3 + 4\\sqrt{2}$.',
        ],
        answer: '$3 + 4\\sqrt{2}$',
      },
    ],
    commonPitfalls: [
      'Thay giá trị biến làm biểu thức dưới căn bị âm nhưng vẫn tính toán tiếp.',
      'Tính sai $(-3)^2 = -9$ thay vì $+9$ khi thay số âm vào căn thức.',
    ],
    quickCheck: {
      question: 'Giá trị của biểu thức $\\sqrt{x^2 + 7}$ tại $x = -3$ là:',
      options: ['$4$', 'Không xác định', '$\\sqrt{2}$', '$-4$'],
      correctIndex: 0,
      explanation: 'Tại $x = -3$, ta có $(-3)^2 + 7 = 9 + 7 = 16$, suy ra $\\sqrt{16} = 4$.',
    },
    relatedFormulaIds: ['rad-1', 'rad-2'],
  },
  {
    id: 'lesson-3-dkxd-can-thuc',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 1,
    order: 3,
    title: 'Điều kiện xác định của căn thức',
    summary: 'Nắm vững 4 mô hình tìm điều kiện xác định (ĐKXĐ) xuất hiện thường xuyên trong đề thi vào 10.',
    difficulty: 'Cơ bản',
    estimatedMinutes: 20,
    objectives: [
      'Xác định chính xác ĐKXĐ cho căn thức bậc nhất, căn ở mẫu và phân thức chứa căn.',
      'Giải đúng bất phương trình bậc nhất khi hệ số của $x$ âm.',
    ],
    sections: [
      {
        heading: '1. Bốn dạng điều kiện xác định cốt lõi',
        content:
          'Mọi bài toán rút gọn hoặc giải phương trình chứa căn đều bắt đầu bằng việc đặt điều kiện xác định (ĐKXĐ) chuẩn xác:',
        keyFormulaLatex:
          '\\begin{aligned} &1)\\; \\sqrt{A} \\text{ xác định} \\iff A \\ge 0 \\\\ &2)\\; \\frac{1}{\\sqrt{A}} \\text{ xác định} \\iff A > 0 \\\\ &3)\\; \\frac{\\sqrt{A}}{B} \\text{ xác định} \\iff A \\ge 0 \\text{ và } B \\ne 0 \\\\ &4)\\; \\sqrt{\\frac{A}{B}} \\text{ xác định} \\iff \\frac{A}{B} \\ge 0 \\text{ và } B \\ne 0 \\end{aligned}',
        note: 'Đặc biệt chú ý: khi chia hai vế của bất phương trình cho số âm, phải ĐỔI CHIỀU dấu bất đẳng thức!',
      },
    ],
    examples: [
      {
        title: 'Ví dụ 1: Căn thức kết hợp phân thức',
        problem: 'Tìm điều kiện xác định của $A = \\frac{\\sqrt{x - 1}}{x - 3}$.',
        steps: [
          'Để $\\sqrt{x - 1}$ xác định thì $x - 1 \\ge 0 \\iff x \\ge 1$.',
          'Để mẫu số khác $0$ thì $x - 3 \\ne 0 \\iff x \\ne 3$.',
          'Kết hợp lại ta được ĐKXĐ: $x \\ge 1$ và $x \\ne 3$.',
        ],
        answer: '$x \\ge 1, x \\ne 3$',
      },
      {
        title: 'Ví dụ 2: Hệ số âm trước x',
        problem: 'Tìm ĐKXĐ của $\\sqrt{10 - 5x}$.',
        steps: [
          'Điều kiện: $10 - 5x \\ge 0$.',
          'Chuyển vế: $-5x \\ge -10$.',
          'Chia hai vế cho $-5 < 0$ (đổi chiều bất đẳng thức): $x \\le 2$.',
        ],
        answer: '$x \\le 2$',
      },
    ],
    commonPitfalls: [
      'Quên điều kiện mẫu khác $0$ khi thấy $\\sqrt{x} - 2$ ở mẫu (phải có $x \\ge 0$ và $x \\ne 4$).',
      'Với dạng $\\sqrt{\\frac{-3}{2x - 4}}$, vì tử $-3 < 0$ nên phân thức $\\ge 0$ khi và chỉ khi mẫu $2x - 4 < 0 \\iff x < 2$.',
    ],
    quickCheck: {
      question: 'Biểu thức $\\sqrt{\\frac{1}{2x - 4}}$ xác định khi nào?',
      options: ['$x > 2$', '$x \\ge 2$', '$x < 2$', '$x \\ne 2$'],
      correctIndex: 0,
      explanation: 'Vì tử $1 > 0$ và $2x - 4$ nằm dưới mẫu trong căn, nên cần $2x - 4 > 0 \\iff x > 2$.',
    },
    relatedFormulaIds: ['rad-1'],
  },
  {
    id: 'lesson-4-hang-dang-thuc',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 1,
    order: 4,
    title: 'Hằng đẳng thức đáng nhớ & √(A²) = |A|',
    summary: 'Kết hợp 7 hằng đẳng thức đáng nhớ với hằng đẳng thức căn bậc hai để phá căn lồng nhau.',
    difficulty: 'Trung bình',
    estimatedMinutes: 25,
    objectives: [
      'Vận dụng thành thạo $\\sqrt{A^2} = |A|$ và xét dấu để bỏ dấu giá trị tuyệt đối.',
      'Dùng $(a \\pm b)^2$ để đưa biểu thức dưới dấu căn về dạng bình phương của một tổng hoặc hiệu.',
    ],
    sections: [
      {
        heading: '1. Hằng đẳng thức căn bậc hai',
        content:
          'Với mọi biểu thức $A$, ta luôn có $\\sqrt{A^2} = |A|$. Nếu $A \\ge 0$ thì $|A| = A$; nếu $A < 0$ thì $|A| = -A$.',
        keyFormulaLatex: '\\sqrt{A^2} = |A| = \\begin{cases} A & (A \\ge 0) \\\\ -A & (A < 0) \\end{cases}',
      },
      {
        heading: '2. Kỹ thuật tách bình phương khử căn kép',
        content:
          'Khi gặp $\\sqrt{M \\pm 2\\sqrt{N}}$, ta tìm hai số $u, v \\ge 0$ sao cho $u + v = M$ và $u \\cdot v = N$. Khi đó $M \\pm 2\\sqrt{N} = (\\sqrt{u} \\pm \\sqrt{v})^2$.',
        keyFormulaLatex: '\\sqrt{M \\pm 2\\sqrt{N}} = |\\sqrt{u} \\pm \\sqrt{v}| \\quad (u+v=M,\\; uv=N)',
      },
    ],
    examples: [
      {
        title: 'Ví dụ 1: Phá trị tuyệt đối có chứa căn',
        problem: 'Rút gọn $P = \\sqrt{(1 - \\sqrt{2})^2} + \\sqrt{2}$.',
        steps: [
          'Áp dụng $\\sqrt{A^2} = |A|$: $P = |1 - \\sqrt{2}| + \\sqrt{2}$.',
          'So sánh $1 = \\sqrt{1} < \\sqrt{2}$ nên $1 - \\sqrt{2} < 0$.',
          'Do đó $|1 - \\sqrt{2}| = \\sqrt{2} - 1$.',
          'Suy ra $P = (\\sqrt{2} - 1) + \\sqrt{2} = 2\\sqrt{2} - 1$.',
        ],
        answer: '$2\\sqrt{2} - 1$',
      },
      {
        title: 'Ví dụ 2: Khử căn lồng nhau',
        problem: 'Tính $Q = \\sqrt{9 - 4\\sqrt{5}}$.',
        steps: [
          'Biến đổi $4\\sqrt{5} = 2 \\cdot 2\\sqrt{5} = 2 \\cdot \\sqrt{20}$.',
          'Tìm hai số có tổng bằng $9$ và tích bằng $20$: đó là $5$ và $4$.',
          'Suy ra $9 - 4\\sqrt{5} = (\\sqrt{5})^2 - 2\\cdot \\sqrt{5} \\cdot 2 + 2^2 = (\\sqrt{5} - 2)^2$.',
          'Vậy $Q = |\\sqrt{5} - 2| = \\sqrt{5} - 2$ (vì $\\sqrt{5} > \\sqrt{4} = 2$).',
        ],
        answer: '$\\sqrt{5} - 2$',
      },
    ],
    commonPitfalls: [
      'Viết trực tiếp $\\sqrt{(1 - \\sqrt{2})^2} = 1 - \\sqrt{2}$ mà không kiểm tra dấu.',
      'Nhầm $9 - 4\\sqrt{5}$ thành $(2 - \\sqrt{5})^2$ rồi quên đổi dấu thành $\\sqrt{5} - 2$.',
    ],
    quickCheck: {
      question: 'Rút gọn biểu thức $\\sqrt{8 + 2\\sqrt{15}}$ ta được:',
      options: ['$\\sqrt{5} + \\sqrt{3}$', '$\\sqrt{5} - \\sqrt{3}$', '$4 + \\sqrt{15}$', '$2\\sqrt{5} + \\sqrt{3}$'],
      correctIndex: 0,
      explanation: 'Vì $5 + 3 = 8$ và $5 \\cdot 3 = 15$, nên $8 + 2\\sqrt{15} = (\\sqrt{5} + \\sqrt{3})^2$. Do đó căn bằng $\\sqrt{5} + \\sqrt{3}$.',
    },
    relatedFormulaIds: ['hdt-1', 'hdt-2', 'rad-2'],
  },
  {
    id: 'lesson-5-bien-doi-can',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 1,
    order: 5,
    title: 'Các phép biến đổi căn thức',
    summary: 'Liên hệ giữa phép nhân, phép chia và phép khai phương; quy tắc cộng trừ căn đồng dạng.',
    difficulty: 'Cơ bản',
    estimatedMinutes: 20,
    objectives: [
      'Áp dụng thành thạo công thức khai phương một tích và khai phương một thương.',
      'Nhận biết khi nào có thể tách hoặc gộp các căn thức.',
    ],
    sections: [
      {
        heading: '1. Khai phương một tích và một thương',
        content:
          'Với $A \\ge 0, B \\ge 0$ ta tách hoặc gộp tích dưới dấu căn; với $A \\ge 0, B > 0$ ta tách hoặc gộp thương dưới dấu căn.',
        keyFormulaLatex:
          '\\sqrt{A \\cdot B} = \\sqrt{A} \\cdot \\sqrt{B} \\;(A, B \\ge 0); \\qquad \\sqrt{\\frac{A}{B}} = \\frac{\\sqrt{A}}{\\sqrt{B}} \\;(A \\ge 0, B > 0)',
      },
      {
        heading: '2. Phép cộng, trừ căn thức đồng dạng',
        content:
          'Chỉ cộng hoặc trừ các hệ số của những căn thức có cùng biểu thức dưới dấu căn: $m\\sqrt{A} + n\\sqrt{A} = (m + n)\\sqrt{A}$ ($A \\ge 0$). Tuyệt đối KHÔNG cộng bên trong dấu căn!',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Tính giá trị bằng cách phân tích thừa số',
        problem: 'Tính $A = \\sqrt{12 \\cdot 27}$ và $B = \\frac{\\sqrt{147}}{\\sqrt{3}}$.',
        steps: [
          '$A = \\sqrt{(4 \\cdot 3) \\cdot (3 \\cdot 9)} = \\sqrt{4 \\cdot 9 \\cdot 9} = \\sqrt{4} \\cdot \\sqrt{81} = 2 \\cdot 9 = 18$.',
          '$B = \\sqrt{\\frac{147}{3}} = \\sqrt{49} = 7$.',
        ],
        answer: '$A = 18$ và $B = 7$',
      },
    ],
    commonPitfalls: [
      'Sai lầm kinh điển: $\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$ (SAI! Phải bằng $\\sqrt{25} = 5$).',
    ],
    quickCheck: {
      question: 'Giá trị của biểu thức $\\sqrt{\\frac{16}{49}} \\cdot \\sqrt{49}$ bằng:',
      options: ['$4$', '$16$', '$7$', '$\\frac{4}{7}$'],
      correctIndex: 0,
      explanation: '$\\sqrt{\\frac{16}{49}} \\cdot \\sqrt{49} = \\frac{4}{7} \\cdot 7 = 4$.',
    },
    relatedFormulaIds: ['rad-4', 'rad-5'],
  },
  {
    id: 'lesson-6-dua-ra-ngoai',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 2,
    order: 6,
    title: 'Đưa thừa số ra ngoài dấu căn',
    summary: 'Phân tích số thành thừa số chính phương để rút gọn biểu thức số và biểu thức chứa biến.',
    difficulty: 'Trung bình',
    estimatedMinutes: 20,
    objectives: [
      'Phân tích nhanh một số nguyên dương thành tích của số chính phương lớn nhất và thừa số còn lại.',
      'Đưa thừa số chứa biến ra ngoài dấu căn an toàn nhờ giá trị tuyệt đối $|A|$.',
    ],
    sections: [
      {
        heading: '1. Quy tắc đưa thừa số ra ngoài dấu căn',
        content:
          'Với $B \\ge 0$, ta luôn đưa được bình phương $A^2$ ra ngoài dấu căn dưới dạng $|A|$. Sau đó căn cứ vào điều kiện của biến để phá trị tuyệt đối.',
        keyFormulaLatex: '\\sqrt{A^2 B} = |A|\\sqrt{B} \\quad (B \\ge 0)',
      },
    ],
    examples: [
      {
        title: 'Ví dụ 1: Rút gọn tổng hiệu các căn đồng dạng',
        problem: 'Rút gọn $P = \\sqrt{20} + 2\\sqrt{45} - 3\\sqrt{80}$.',
        steps: [
          'Tách thừa số chính phương: $\\sqrt{20} = \\sqrt{4\\cdot 5} = 2\\sqrt{5}$; $\\sqrt{45} = \\sqrt{9\\cdot 5} = 3\\sqrt{5}$; $\\sqrt{80} = \\sqrt{16\\cdot 5} = 4\\sqrt{5}$.',
          'Thay vào $P$: $P = 2\\sqrt{5} + 2(3\\sqrt{5}) - 3(4\\sqrt{5}) = 2\\sqrt{5} + 6\\sqrt{5} - 12\\sqrt{5}$.',
          'Cộng hệ số: $(2 + 6 - 12)\\sqrt{5} = -4\\sqrt{5}$.',
        ],
        answer: '$-4\\sqrt{5}$',
      },
      {
        title: 'Ví dụ 2: Biểu thức chứa biến âm',
        problem: 'Đưa thừa số ra ngoài dấu căn của $\\sqrt{16a^2 b}$ với $a < 0, b \\ge 0$.',
        steps: [
          '$\\sqrt{16a^2 b} = \\sqrt{(4a)^2 \\cdot b} = |4a|\\sqrt{b}$.',
          'Vì $a < 0 \\Rightarrow 4a < 0 \\Rightarrow |4a| = -4a$.',
          'Vậy kết quả là $-4a\\sqrt{b}$.',
        ],
        answer: '$-4a\\sqrt{b}$',
      },
    ],
    commonPitfalls: [
      'Quên nhân với hệ số đang đứng trước căn (ví dụ $2\\sqrt{45} = 2 \\cdot 3\\sqrt{5} = 6\\sqrt{5}$, không phải $3\\sqrt{5}$).',
      'Khi $a < 0$ lại viết $-4a$ là số âm! Thực chất vì $a < 0$ nên $-4a > 0$.',
    ],
    quickCheck: {
      question: 'Với $a < 0$, biểu thức $\\sqrt{16a^2}$ bằng:',
      options: ['$-4a$', '$4a$', '$16|a|$', '$-16a$'],
      correctIndex: 0,
      explanation: '$\\sqrt{16a^2} = |4a|$. Do $a < 0$ nên $|4a| = -4a$.',
    },
    relatedFormulaIds: ['rad-6', 'rad-2'],
  },
  {
    id: 'lesson-7-dua-vao-trong',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 2,
    order: 7,
    title: 'Đưa thừa số vào trong dấu căn',
    summary: 'Quy tắc giữ dấu khi đưa thừa số âm/dương vào trong căn để so sánh và rút gọn.',
    difficulty: 'Trung bình',
    estimatedMinutes: 15,
    objectives: [
      'Thực hiện đúng quy tắc đưa thừa số dương và thừa số âm vào trong dấu căn.',
      'Ứng dụng so sánh các biểu thức dạng $a\\sqrt{b}$ và khử mẫu chứa biến.',
    ],
    sections: [
      {
        heading: '1. Hai trường hợp dấu của thừa số bên ngoài',
        content:
          'Khi $A \\ge 0$, bình phương trực tiếp $A$ vào trong căn. Khi $A < 0$, BẮT BUỘC giữ một dấu trừ phía trước dấu căn để bảo toàn giá trị âm của biểu thức.',
        keyFormulaLatex:
          'A\\sqrt{B} = \\begin{cases} \\sqrt{A^2 B} & \\text{nếu } A \\ge 0, B \\ge 0 \\\\ -\\sqrt{A^2 B} & \\text{nếu } A < 0, B \\ge 0 \\end{cases}',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: So sánh dãy số chứa căn',
        problem: 'Sắp xếp các số $3\\sqrt{5};\\; 2\\sqrt{10};\\; 6;\\; \\sqrt{42}$ theo thứ tự tăng dần.',
        steps: [
          'Đưa hết vào trong dấu căn: $3\\sqrt{5} = \\sqrt{9 \\cdot 5} = \\sqrt{45}$.',
          '$2\\sqrt{10} = \\sqrt{4 \\cdot 10} = \\sqrt{40}$.',
          '$6 = \\sqrt{36}$.',
          'So sánh: $36 < 40 < 42 < 45 \\Rightarrow \\sqrt{36} < \\sqrt{40} < \\sqrt{42} < \\sqrt{45}$.',
        ],
        answer: '$6 < 2\\sqrt{10} < \\sqrt{42} < 3\\sqrt{5}$',
      },
    ],
    commonPitfalls: [
      'Viết $-3\\sqrt{2} = \\sqrt{(-3)^2 \\cdot 2} = \\sqrt{18}$ là sai hoàn toàn vì vế trái âm còn vế phải dương.',
    ],
    quickCheck: {
      question: 'Đưa thừa số vào trong dấu căn của $-5\\sqrt{3}$ ta được:',
      options: ['$-\\sqrt{75}$', '$\\sqrt{75}$', '$-\\sqrt{15}$', '$-\\sqrt{45}$'],
      correctIndex: 0,
      explanation: 'Vì $-5 < 0$, giữ dấu trừ bên ngoài: $-5\\sqrt{3} = -\\sqrt{5^2 \\cdot 3} = -\\sqrt{75}$.',
    },
    relatedFormulaIds: ['rad-7'],
  },
  {
    id: 'lesson-8-truc-can-mau',
    chapterId: 'ch1-can-thuc',
    chapterName: 'Chương I: Căn bậc hai & Căn bậc ba',
    stage: 2,
    order: 8,
    title: 'Trục căn thức ở mẫu và khử mẫu',
    summary: 'Sử dụng biểu thức liên hợp và hằng đẳng thức hiệu hai bình phương để loại bỏ dấu căn ở mẫu.',
    difficulty: 'Trung bình',
    estimatedMinutes: 25,
    objectives: [
      'Thành thạo 3 dạng trục căn thức ở mẫu và khử mẫu của biểu thức lấy căn.',
      'Nhân lượng liên hợp nhanh và chính xác trong bài rút gọn biểu thức.',
    ],
    sections: [
      {
        heading: '1. Ba mẫu trục căn thức quan trọng',
        content:
          'Nguyên tắc chung là nhân cả tử và mẫu với biểu thức liên hợp thích hợp để mẫu không còn dấu căn.',
        keyFormulaLatex:
          '\\frac{A}{\\sqrt{B}} = \\frac{A\\sqrt{B}}{B}; \\qquad \\frac{C}{\\sqrt{A} \\pm B} = \\frac{C(\\sqrt{A} \\mp B)}{A - B^2}; \\qquad \\frac{C}{\\sqrt{A} \\pm \\sqrt{B}} = \\frac{C(\\sqrt{A} \\mp \\sqrt{B})}{A - B}',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Trục căn thức nhiều phân số',
        problem: 'Rút gọn $K = \\frac{3}{\\sqrt{5} - \\sqrt{2}} - \\frac{2}{\\sqrt{5} + \\sqrt{3}}$.',
        steps: [
          'Trục căn phân số thứ nhất: $\\frac{3(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\frac{3(\\sqrt{5} + \\sqrt{2})}{3} = \\sqrt{5} + \\sqrt{2}$.',
          'Trục căn phân số thứ hai: $\\frac{2(\\sqrt{5} - \\sqrt{3})}{5 - 3} = \\frac{2(\\sqrt{5} - \\sqrt{3})}{2} = \\sqrt{5} - \\sqrt{3}$.',
          'Trừ hai kết quả (chú ý mở ngoặc đổi dấu): $K = (\\sqrt{5} + \\sqrt{2}) - (\\sqrt{5} - \\sqrt{3}) = \\sqrt{2} + \\sqrt{3}$.',
        ],
        answer: '$\\sqrt{2} + \\sqrt{3}$',
      },
    ],
    commonPitfalls: [
      'Quên đổi dấu số hạng thứ hai khi trừ một biểu thức trục căn.',
      'Khi trục căn $\\frac{1}{\\sqrt{x} - 2}$ lại viết mẫu mới là $x - 2$ thay vì $x - 4$.',
    ],
    quickCheck: {
      question: 'Kết quả trục căn thức ở mẫu của $\\frac{6}{\\sqrt{7} - 2}$ là:',
      options: ['$2\\sqrt{7} + 4$', '$2\\sqrt{7} - 4$', '$\\frac{6(\\sqrt{7} + 2)}{5}$', '$\\sqrt{7} + 2$'],
      correctIndex: 0,
      explanation: '$\\frac{6(\\sqrt{7} + 2)}{7 - 2^2} = \\frac{6(\\sqrt{7} + 2)}{3} = 2(\\sqrt{7} + 2) = 2\\sqrt{7} + 4$.',
    },
    relatedFormulaIds: ['rad-8', 'rad-9', 'rad-10', 'rad-11', 'hdt-3'],
  },
  {
    id: 'lesson-9-rut-gon-bieu-thuc',
    chapterId: 'ch2-rut-gon-v10',
    chapterName: 'Chương II: Rút gọn & Bài toán thi vào 10',
    stage: 2,
    order: 9,
    title: 'Rút gọn biểu thức chứa căn (Câu 1 thi vào 10)',
    summary: 'Quy trình 4 bước chuẩn giải câu rút gọn biểu thức chứa biến đạt điểm tuyệt đối trong đề vào lớp 10.',
    difficulty: 'Trung bình',
    estimatedMinutes: 30,
    objectives: [
      'Nắm chắc quy trình 4 bước: Tìm/kiểm tra ĐKXĐ -> Phân tích mẫu thành nhân tử -> Quy đồng -> Rút gọn.',
      'Biết cách phân tích các biểu thức chứa $\\sqrt{x}$ như $x - 1 = (\\sqrt{x}-1)(\\sqrt{x}+1)$ hay $x - \\sqrt{x} = \\sqrt{x}(\\sqrt{x}-1)$.',
    ],
    sections: [
      {
        heading: '1. Quy trình 4 bước giải câu rút gọn',
        content:
          'Bước 1: Nêu lại hoặc tìm ĐKXĐ ($x \\ge 0$, mẫu $\\ne 0$). Bước 2: Phân tích các mẫu thức thành nhân tử (thường dùng $x = (\\sqrt{x})^2$, đặt nhân tử chung $\\sqrt{x}$, hoặc hằng đẳng thức bậc 2, bậc 3). Bước 3: Quy đồng mẫu thức chung, chú ý dấu trừ trước phân thức. Bước 4: Thu gọn tử, phân tích tử để triệt tiêu nhân tử chung với mẫu.',
        keyFormulaLatex:
          'x - a^2 = (\\sqrt{x} - a)(\\sqrt{x} + a); \\qquad x - a\\sqrt{x} = \\sqrt{x}(\\sqrt{x} - a) \\quad (x \\ge 0)',
      },
    ],
    examples: [
      {
        title: 'Ví dụ chuẩn đề thi vào lớp 10',
        problem:
          'Rút gọn $A = \\left(\\frac{\\sqrt{x}}{\\sqrt{x} - 1} - \\frac{1}{x - \\sqrt{x}}\\right) : \\left(\\frac{1}{\\sqrt{x} + 1} + \\frac{2}{x - 1}\\right)$ với $x > 0, x \\ne 1$.',
        steps: [
          'Xử lý ngoặc thứ nhất: mẫu $x - \\sqrt{x} = \\sqrt{x}(\\sqrt{x} - 1)$, chọn mẫu chung là $\\sqrt{x}(\\sqrt{x} - 1)$.',
          '$\\frac{\\sqrt{x}}{\\sqrt{x} - 1} - \\frac{1}{\\sqrt{x}(\\sqrt{x} - 1)} = \\frac{x - 1}{\\sqrt{x}(\\sqrt{x} - 1)} = \\frac{(\\sqrt{x} - 1)(\\sqrt{x} + 1)}{\\sqrt{x}(\\sqrt{x} - 1)} = \\frac{\\sqrt{x} + 1}{\\sqrt{x}}$.',
          'Xử lý ngoặc thứ hai: mẫu $x - 1 = (\\sqrt{x} - 1)(\\sqrt{x} + 1)$. Quy đồng: $\\frac{\\sqrt{x} - 1 + 2}{(\\sqrt{x} - 1)(\\sqrt{x} + 1)} = \\frac{\\sqrt{x} + 1}{(\\sqrt{x} - 1)(\\sqrt{x} + 1)} = \\frac{1}{\\sqrt{x} - 1}$.',
          'Thực hiện phép chia: $A = \\frac{\\sqrt{x} + 1}{\\sqrt{x}} : \\frac{1}{\\sqrt{x} - 1} = \\frac{\\sqrt{x} + 1}{\\sqrt{x}} \\cdot (\\sqrt{x} - 1) = \\frac{x - 1}{\\sqrt{x}}$.',
        ],
        answer: '$A = \\frac{x - 1}{\\sqrt{x}}$ với $x > 0, x \\ne 1$',
      },
    ],
    commonPitfalls: [
      'Không đối chiếu giá trị $x$ với điều kiện xác định ở các câu hỏi phụ.',
      'Rút gọn nhầm từng hạng tử ở tổng trên tử với mẫu (chỉ được rút gọn khi đã phân tích thành TÍCH).',
    ],
    quickCheck: {
      question: 'Với $x \\ge 0, x \\ne 4$, biểu thức $\\frac{x - 4}{\\sqrt{x} + 2}$ rút gọn bằng:',
      options: ['$\\sqrt{x} - 2$', '$\\sqrt{x} + 2$', '$x - 2$', '$\\frac{1}{\\sqrt{x} - 2}$'],
      correctIndex: 0,
      explanation: 'Vì $x - 4 = (\\sqrt{x} - 2)(\\sqrt{x} + 2)$ nên chia cho $\\sqrt{x} + 2 \\ne 0$ được $\\sqrt{x} - 2$.',
    },
    relatedFormulaIds: ['hdt-3', 'hdt-6', 'hdt-7', 'rad-1'],
  },
  {
    id: 'lesson-10-tinh-gia-tri',
    chapterId: 'ch2-rut-gon-v10',
    chapterName: 'Chương II: Rút gọn & Bài toán thi vào 10',
    stage: 2,
    order: 10,
    title: 'Tính giá trị biểu thức & Bài toán phụ vào 10',
    summary: 'Tính giá trị khi x chứa căn, tìm x nguyên để biểu thức nguyên và tìm giá trị lớn nhất/nhỏ nhất.',
    difficulty: 'Khá',
    estimatedMinutes: 30,
    objectives: [
      'Tính giá trị biểu thức sau rút gọn khi $x$ là số vô tỉ dạng $m \\pm 2\\sqrt{n}$ hoặc phân số chứa căn.',
      'Giải thành thạo câu phụ: Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$, tìm GTLN/GTNN.',
    ],
    sections: [
      {
        heading: '1. Tính giá trị tại x có dạng phức tạp',
        content:
          'Trước khi thay vào biểu thức đã rút gọn, cần kiểm tra xem $x$ có thỏa mãn ĐKXĐ không, sau đó rút gọn $x$ (khử căn kép hoặc trục căn) để tìm $\\sqrt{x}$ thật đẹp.',
      },
      {
        heading: '2. Tìm x nguyên để biểu thức P nhận giá trị nguyên',
        content:
          'Tách phần nguyên: chia tử cho mẫu để đưa về dạng $P = Q + \\frac{k}{\\text{Mẫu}}$ với $k \\in \\mathbb{Z}$. Sau đó lập luận mẫu là ước của $k$, giải tìm $x$ và đối chiếu ĐKXĐ!',
        keyFormulaLatex: 'P = \\text{Phần nguyên} + \\frac{k}{M(\\sqrt{x})} \\in \\mathbb{Z} \\iff M(\\sqrt{x}) \\in \\text{Ư}(k)',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Hai câu phụ điển hình thi vào 10',
        problem:
          'Cho $P = \\frac{\\sqrt{x} + 2}{\\sqrt{x} - 1}$ với $x \\ge 0, x \\ne 1$. a) Tính $P$ khi $x = 4 + 2\\sqrt{3}$; b) Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$.',
        steps: [
          'a) Kiểm tra $x = 4 + 2\\sqrt{3} > 0, x \\ne 1$ (TMĐK). Ta có $x = (\\sqrt{3} + 1)^2 \\Rightarrow \\sqrt{x} = \\sqrt{3} + 1$.',
          'Thay vào $P$: $P = \\frac{\\sqrt{3} + 1 + 2}{\\sqrt{3} + 1 - 1} = \\frac{\\sqrt{3} + 3}{\\sqrt{3}} = 1 + \\sqrt{3}$.',
          'b) Tách $P = \\frac{(\\sqrt{x} - 1) + 3}{\\sqrt{x} - 1} = 1 + \\frac{3}{\\sqrt{x} - 1}$.',
          'Với $x \\in \\mathbb{Z}$, để $P \\in \\mathbb{Z}$ và tránh trường hợp $\\sqrt{x}$ vô tỉ (vì nếu $\\sqrt{x}$ vô tỉ thì $\\frac{3}{\\sqrt{x}-1}$ vô tỉ), $\\sqrt{x}$ phải là số nguyên, suy ra $\\sqrt{x} - 1 \\in \\text{Ư}(3) = \\{-3; -1; 1; 3\\}$.',
          'Vì $\\sqrt{x} \\ge 0$ nên loại $-3$ (cho $\\sqrt{x} = -2$). Còn lại $\\sqrt{x} \\in \\{0; 2; 4\\} \\Rightarrow x \\in \\{0; 4; 16\\}$ (đều thỏa mãn ĐKXĐ).',
        ],
        answer: 'a) $1 + \\sqrt{3}$; b) $x \\in \\{0; 4; 16\\}$',
      },
    ],
    commonPitfalls: [
      'Quên phân biệt giữa bài toán "Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$" (dùng ước) và "Tìm $x \\in \\mathbb{R}$ để $P \\in \\mathbb{Z}$" (phải chặn khoảng giá trị của $P$!).',
    ],
    quickCheck: {
      question: 'Với $P = \\frac{4}{\\sqrt{x} + 1}$ ($x \\ge 0$), giá trị lớn nhất của $P$ đạt được khi:',
      options: ['$x = 0$, GTLN là $4$', '$x = 1$, GTLN là $2$', '$x = 4$, GTLN là $\\frac{4}{3}$', 'Không có GTLN'],
      correctIndex: 0,
      explanation: 'Vì $\\sqrt{x} \\ge 0 \\Rightarrow \\sqrt{x} + 1 \\ge 1 \\Rightarrow P = \\frac{4}{\\sqrt{x}+1} \\le 4$. Dấu bằng xảy ra khi $x = 0$.',
    },
    relatedFormulaIds: ['hdt-1', 'rad-2', 'rad-10'],
  },
  {
    id: 'lesson-11-tim-dieu-kien-bien',
    chapterId: 'ch2-rut-gon-v10',
    chapterName: 'Chương II: Rút gọn & Bài toán thi vào 10',
    stage: 2,
    order: 11,
    title: 'Tìm điều kiện của biến (Phương trình & Bất PT chứa căn)',
    summary: 'Giải phương trình chứa căn, bất phương trình chứa căn và bài toán so sánh biểu thức.',
    difficulty: 'Khá',
    estimatedMinutes: 25,
    objectives: [
      'Giải đúng các phương trình cơ bản $\\sqrt{A} = B$ và $\\sqrt{A^2} = B$.',
      'Giải bất phương trình chứa căn bằng cách chuyển vế quy đồng và xét dấu tử – mẫu (tuyệt đối không nhân chéo khi chưa biết dấu mẫu).',
    ],
    sections: [
      {
        heading: '1. Hai dạng phương trình chứa căn chuẩn mực',
        content:
          'Luôn nhớ đặt điều kiện $B \\ge 0$ trước khi bình phương hai vế của $\\sqrt{A} = B$.',
        keyFormulaLatex:
          '\\sqrt{A} = B \\iff \\begin{cases} B \\ge 0 \\\\ A = B^2 \\end{cases}; \\qquad \\sqrt{A^2} = B \\iff |A| = B \\;(B \\ge 0)',
      },
      {
        heading: '2. Giải bất phương trình phân thức chứa căn',
        content:
          'Để giải $P > k$ hay $P < P^2$: Bước 1 chuyển hết về một vế ($P - k > 0$), Bước 2 quy đồng, Bước 3 lập luận dấu dựa vào ĐKXĐ. KHÔNG được nhân chéo khử mẫu nếu chưa biết mẫu dương hay âm.',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Giải phương trình có điều kiện vế phải',
        problem: 'Giải phương trình $\\sqrt{2x - 3} = x - 3$.',
        steps: [
          'Điều kiện: $x - 3 \\ge 0 \\iff x \\ge 3$ (khi đó $2x - 3 = (x-3)^2 \\ge 0$ tự động thỏa).',
          'Bình phương hai vế: $2x - 3 = (x - 3)^2 \\iff 2x - 3 = x^2 - 6x + 9$.',
          'Chuyển vế: $x^2 - 8x + 12 = 0 \\iff (x - 2)(x - 6) = 0$.',
          'Suy ra $x = 2$ (loại vì $2 < 3$) hoặc $x = 6$ (nhận vì $6 \\ge 3$).',
        ],
        answer: '$x = 6$',
      },
    ],
    commonPitfalls: [
      'Bình phương hai vế của $\\sqrt{2x - 3} = x - 3$ mà quên đặt điều kiện $x - 3 \\ge 0$, dẫn đến nhận nghiệm ngoại lai $x = 2$.',
      'Nhân chéo mẫu thức âm làm sai chiều bất đẳng thức.',
    ],
    quickCheck: {
      question: 'Tập nghiệm của phương trình $\\sqrt{x^2 - 6x + 9} = 5$ là:',
      options: ['$S = \\{-2; 8\\}$', '$S = \\{8\\}$', '$S = \\{2; 8\\}$', '$S = \\{-2\\}$'],
      correctIndex: 0,
      explanation: '$\\sqrt{(x-3)^2} = 5 \\iff |x - 3| = 5 \\iff x - 3 = 5$ hoặc $x - 3 = -5 \\iff x = 8$ hoặc $x = -2$.',
    },
    relatedFormulaIds: ['rad-1', 'rad-2', 'hdt-2'],
  },
  {
    id: 'lesson-12-ham-so-bac-nhat',
    chapterId: 'ch3-ham-so-pt',
    chapterName: 'Chương III: Hàm số & Phương trình',
    stage: 3,
    order: 12,
    title: 'Hàm số bậc nhất và đồ thị (Liên kết Parabol)',
    summary: 'Tính chất đồng biến/nghịch biến, vị trí tương đối hai đường thẳng, diện tích tam giác và tương giao với Parabol.',
    difficulty: 'Trung bình',
    estimatedMinutes: 30,
    objectives: [
      'Nắm vững tính chất đồ thị hàm số $y = ax + b$ ($a \\ne 0$).',
      'Xác định điều kiện để hai đường thẳng song song, cắt nhau, trùng nhau, vuông góc.',
      'Giải bài toán tương giao giữa đường thẳng $y = ax + b$ và Parabol $y = mx^2$ ($m \\ne 0$).',
    ],
    sections: [
      {
        heading: '1. Hàm số bậc nhất y = ax + b (a ≠ 0)',
        content:
          'Hàm số xác định với mọi $x \\in \\mathbb{R}$. Hàm số đồng biến trên $\\mathbb{R}$ khi $a > 0$, nghịch biến trên $\\mathbb{R}$ khi $a < 0$. Đồ thị là đường thẳng cắt trục tung tại $(0; b)$ và cắt trục hoành tại $(-\\frac{b}{a}; 0)$.',
        keyFormulaLatex:
          '(d_1) \\parallel (d_2) \\iff \\begin{cases} a_1 = a_2 \\\\ b_1 \\ne b_2 \\end{cases}; \\qquad (d_1) \\perp (d_2) \\iff a_1 \\cdot a_2 = -1',
      },
      {
        heading: '2. Tương giao giữa (d): y = ax + b và Parabol (P): y = mx²',
        content:
          'Lập phương trình hoành độ giao điểm $mx^2 = ax + b \\iff mx^2 - ax - b = 0$. Số giao điểm chính là số nghiệm của phương trình bậc hai này.',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Tính diện tích tam giác và tìm giao điểm với Parabol',
        problem:
          'Cho đường thẳng $(d): y = 2x - 4$. a) Tính diện tích tam giác $OAB$ tạo bởi $(d)$ với hai trục tọa độ. b) Tìm tọa độ giao điểm của $(d)$ và $(P): y = x^2$ (nếu thay đổi $(d\'): y = 2x + 3$).',
        steps: [
          'a) Cho $y = 0 \\Rightarrow 2x - 4 = 0 \\Rightarrow x = 2 \\Rightarrow A(2; 0)$, suy ra $OA = |2| = 2$.',
          'Cho $x = 0 \\Rightarrow y = -4 \\Rightarrow B(0; -4)$, suy ra $OB = |-4| = 4$.',
          'Vì $\\triangle OAB$ vuông tại $O$ nên $S_{\\triangle OAB} = \\frac{1}{2} OA \\cdot OB = \\frac{1}{2} \\cdot 2 \\cdot 4 = 4$ (đvdt).',
          'b) Với $(d\'): y = 2x + 3$ và $(P): y = x^2$: Xét $x^2 = 2x + 3 \\iff x^2 - 2x - 3 = 0 \\iff x = -1$ hoặc $x = 3$.',
          'Suy ra hai giao điểm là $(-1; 1)$ và $(3; 9)$.',
        ],
        answer: 'a) $4$ đvdt; b) $(-1; 1)$ và $(3; 9)$',
      },
    ],
    commonPitfalls: [
      'Khi tìm điều kiện song song $a_1 = a_2$ lại quên điều kiện $b_1 \\ne b_2$ (nếu $b_1 = b_2$ thì hai đường thẳng trùng nhau!).',
      'Quên dấu giá trị tuyệt đối khi tính độ dài đoạn thẳng $OB = |y_B|$ dẫn đến diện tích âm.',
    ],
    quickCheck: {
      question: 'Hàm số $y = (m - 2)x + 5$ đồng biến trên $\\mathbb{R}$ khi và chỉ khi:',
      options: ['$m > 2$', '$m \\ge 2$', '$m < 2$', '$m \\ne 2$'],
      correctIndex: 0,
      explanation: 'Hàm số bậc nhất $y = ax + b$ đồng biến khi hệ số $a > 0 \\iff m - 2 > 0 \\iff m > 2$.',
    },
    relatedFormulaIds: ['hdt-2', 'hdt-3'],
  },
  {
    id: 'lesson-13-phuong-trinh-he-pt',
    chapterId: 'ch3-ham-so-pt',
    chapterName: 'Chương III: Hàm số & Phương trình',
    stage: 3,
    order: 13,
    title: 'Phương trình, Hệ phương trình & Hệ thức Vi-ét',
    summary: 'Giải hệ phương trình bậc nhất hai ẩn, phương trình bậc hai một ẩn và ứng dụng Vi-ét trong đề vào 10.',
    difficulty: 'Khá',
    estimatedMinutes: 35,
    objectives: [
      'Giải nhanh hệ hai phương trình bậc nhất hai ẩn bằng phương pháp thế và cộng đại số.',
      'Áp dụng công thức nghiệm $\\Delta, \\Delta\'$ giải phương trình bậc hai $ax^2 + bx + c = 0$.',
      'Vận dụng hệ thức Vi-ét để tìm tham số $m$ thỏa mãn biểu thức đối xứng/bất đối xứng của $x_1, x_2$.',
    ],
    sections: [
      {
        heading: '1. Hệ phương trình bậc nhất hai ẩn',
        content:
          'Có hai phương pháp chuẩn là Thế (rút 1 ẩn từ 1 phương trình thế vào phương trình còn lại) và Cộng đại số (nhân thích hợp để hệ số của 1 ẩn bằng nhau hoặc đối nhau rồi trừ/cộng từng vế).',
      },
      {
        heading: '2. Công thức nghiệm & Hệ thức Vi-ét',
        content:
          'Với phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\ne 0$), tính $\\Delta = b^2 - 4ac$. Khi $\\Delta \\ge 0$, phương trình có hai nghiệm $x_1, x_2$ thỏa mãn hệ thức Vi-ét:',
        keyFormulaLatex:
          'x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}; \\qquad \\begin{cases} S = x_1 + x_2 = -\\frac{b}{a} \\\\ P = x_1 x_2 = \\frac{c}{a} \\end{cases}',
        note: 'Trong bài toán Vi-ét có tham số $m$, LUÔN phải tìm điều kiện $\\Delta \\ge 0$ (hoặc $\\Delta > 0$ nếu 2 nghiệm phân biệt) trước khi áp dụng Vi-ét!',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Hệ phương trình & Biểu thức Vi-ét',
        problem:
          'a) Giải hệ $\\begin{cases} 2x + y = 5 \\\\ x - y = 1 \\end{cases}$. b) Cho phương trình $x^2 - 5x + 3 = 0$ có 2 nghiệm $x_1, x_2$. Không giải phương trình, tính $A = x_1^2 + x_2^2$.',
        steps: [
          'a) Cộng từng vế hai phương trình: $(2x + x) + (y - y) = 5 + 1 \\iff 3x = 6 \\iff x = 2$.',
          'Thay $x = 2$ vào $x - y = 1 \\Rightarrow 2 - y = 1 \\Rightarrow y = 1$. Nghiệm $(x; y) = (2; 1)$.',
          'b) Ta có $\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 3 = 25 - 12 = 13 > 0$, nên phương trình có 2 nghiệm phân biệt.',
          'Theo hệ thức Vi-ét: $x_1 + x_2 = 5$ và $x_1 x_2 = 3$.',
          'Ta biến đổi: $A = x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 5^2 - 2 \\cdot 3 = 25 - 6 = 19$.',
        ],
        answer: 'a) $(2; 1)$; b) $A = 19$',
      },
    ],
    commonPitfalls: [
      'Nhầm dấu tổng $x_1 + x_2 = \\frac{b}{a}$ (quên dấu trừ!). Đúng phải là $-\\frac{b}{a}$.',
      'Áp dụng Vi-ét khi $\\Delta < 0$ (phương trình vô nghiệm thực!).',
    ],
    quickCheck: {
      question: 'Nếu $x_1, x_2$ là hai nghiệm của $x^2 - 4x + 1 = 0$, giá trị của $x_1^2 + x_2^2$ là:',
      options: ['$14$', '$16$', '$18$', '$12$'],
      correctIndex: 0,
      explanation: '$\\Delta = 16 - 4 = 12 > 0$. Theo Vi-ét: $x_1+x_2 = 4, x_1x_2 = 1$. Vậy $x_1^2+x_2^2 = 4^2 - 2\\cdot 1 = 14$.',
    },
    relatedFormulaIds: ['hdt-1', 'hdt-2'],
  },
  {
    id: 'lesson-14-hinh-hoc-lop-9',
    chapterId: 'ch4-hinh-hoc-9',
    chapterName: 'Chương IV: Hình học lớp 9 & Luyện thi vào 10',
    stage: 4,
    order: 14,
    title: 'Các dạng toán Hình học lớp 9 trọng tâm',
    summary: 'Hệ thức lượng trong tam giác vuông, tỉ số lượng giác, tính chất đường tròn và 4 cách chứng minh tứ giác nội tiếp.',
    difficulty: 'Khá',
    estimatedMinutes: 35,
    objectives: [
      'Thuộc lòng 5 hệ thức lượng trong tam giác vuông và các tỉ số lượng giác $\\sin, \\cos, \\tan, \\cot$.',
      'Nắm vững góc nội tiếp, góc tạo bởi tiếp tuyến và dây cung, tính chất hai tiếp tuyến cắt nhau.',
      'Nhận diện và chứng minh thành thạo tứ giác nội tiếp đường tròn (câu a hình học thi vào 10).',
    ],
    sections: [
      {
        heading: '1. Hệ thức lượng trong tam giác vuông ABC (vuông tại A, đường cao AH)',
        content:
          'Với $BC = a, AC = b, AB = c$, đường cao $AH = h$, hai hình chiếu $BH = c\', CH = b\'$:',
        keyFormulaLatex:
          '\\begin{aligned} &1)\\; b^2 = a\\cdot b\', \\; c^2 = a\\cdot c\' \\quad &2)\\; h^2 = b\'\\cdot c\' \\\\ &3)\\; a\\cdot h = b\\cdot c \\quad &4)\\; \\frac{1}{h^2} = \\frac{1}{b^2} + \\frac{1}{c^2} \\end{aligned}',
      },
      {
        heading: '2. Tỉ số lượng giác góc nhọn & Đường tròn',
        content:
          'Trong tam giác vuông: $\\sin = \\frac{\\text{Đối}}{\\text{Huyền}}$, $\\cos = \\frac{\\text{Kề}}{\\text{Huyền}}$, $\\tan = \\frac{\\text{Đối}}{\\text{Kề}}$, $\\cot = \\frac{\\text{Kề}}{\\text{Đối}}$ và $\\sin^2\\alpha + \\cos^2\\alpha = 1$.\nĐể chứng minh tứ giác $ABCD$ nội tiếp đường tròn, ưu tiên 2 dấu hiệu hay gặp nhất: (1) Tổng hai góc đối bằng $180^\\circ$; (2) Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới hai góc bằng nhau (đặc biệt cùng bằng $90^\\circ$).',
      },
    ],
    examples: [
      {
        title: 'Ví dụ: Tính toán trong tam giác vuông',
        problem: 'Cho $\\triangle ABC$ vuông tại $A$ có $AB = 6\\text{ cm}, AC = 8\\text{ cm}$. Tính $BC$, đường cao $AH$ và $\\sin B$.',
        steps: [
          'Áp dụng định lý Pytago: $BC = \\sqrt{AB^2 + AC^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ (cm)}$.',
          'Áp dụng hệ thức $AB \\cdot AC = BC \\cdot AH$: $AH = \\frac{6 \\cdot 8}{10} = 4{,}8\\text{ (cm)}$.',
          'Tính $\\sin B = \\frac{AC}{BC} = \\frac{8}{10} = 0{,}8$.',
        ],
        answer: '$BC = 10\\text{ cm};\\; AH = 4{,}8\\text{ cm};\\; \\sin B = 0{,}8$',
      },
    ],
    commonPitfalls: [
      'Nhầm lẫn giữa cạnh đối và cạnh kề khi xác định góc $B$ với góc $C$.',
      'Khi chứng minh tứ giác nội tiếp có hai góc vuông đối nhau (tổng $180^\\circ$) với hai góc vuông cùng nhìn 1 cạnh (hai đỉnh kề) lại viết nhầm dấu hiệu.',
    ],
    quickCheck: {
      question: 'Cho $\\triangle ABC$ vuông tại $A$, đường cao $AH$. Biết $BH = 4, CH = 9$. Độ dài $AH$ là:',
      options: ['$6$', '$13$', '$6{,}5$', '$36$'],
      correctIndex: 0,
      explanation: 'Áp dụng hệ thức $AH^2 = BH \\cdot CH = 4 \\cdot 9 = 36 \\Rightarrow AH = 6$.',
    },
    relatedFormulaIds: ['rad-4'],
  },
];

export interface RoadmapStageInfo {
  stage: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  targetGoal: string;
}

export const ROADMAP_STAGES: RoadmapStageInfo[] = [
  {
    stage: 1,
    title: 'Chặng 1: Nền tảng Căn thức & Hằng đẳng thức',
    subtitle: 'Làm chủ khái niệm căn bậc hai, ĐKXĐ và các phép biến đổi cơ bản.',
    targetGoal: 'Chắc điểm phần nhận biết – thông hiểu (2–3 điểm đề vào 10)',
  },
  {
    stage: 2,
    title: 'Chặng 2: Kỹ thuật Rút gọn & Bài toán phụ vào 10',
    subtitle: 'Chinh phục trọn vẹn Câu 1 kinh điển trong đề tuyển sinh lớp 10.',
    targetGoal: 'Đạt điểm tối đa 2,0–2,5đ phần biểu thức chứa căn',
  },
  {
    stage: 3,
    title: 'Chặng 3: Hàm số, Phương trình & Hệ thức Vi-ét',
    subtitle: 'Vẽ đồ thị, giải hệ phương trình và chinh phục câu Vi-ét phân loại.',
    targetGoal: 'Chắc 3,0đ phần Đại số hàm số & phương trình',
  },
  {
    stage: 4,
    title: 'Chặng 4: Hình học lớp 9 & Tứ giác nội tiếp',
    subtitle: 'Hệ thức lượng, lượng giác, tiếp tuyến và kỹ thuật chứng minh hình học.',
    targetGoal: 'Giải trọn vẹn câu a, b, c bài Hình học đường tròn (3,0–3,5đ)',
  },
  {
    stage: 5,
    title: 'Chặng 5: Tổng ôn & Thi thử vào lớp 10',
    subtitle: 'Luyện đề bấm giờ thực chiến 45p – 60p – 90p và khắc phục câu sai.',
    targetGoal: 'Sẵn sàng đạt 8.5 – 9.5+ điểm thi vào lớp 10',
  },
];
