import { ExerciseLevel, TutorSolution } from '../types';

// ---------- Rational & Radical Arithmetic Helpers ----------

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

interface Frac {
  n: number;
  d: number;
}

function makeFrac(n: number, d = 1): Frac {
  if (d === 0) return { n: 0, d: 1 };
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return { n: (sign * n) / g, d: Math.abs(d) / g };
}

function mulFrac(a: Frac, b: Frac): Frac {
  return makeFrac(a.n * b.n, a.d * b.d);
}

function fracToLatex(f: Frac): string {
  const r = makeFrac(f.n, f.d);
  if (r.d === 1) return `${r.n}`;
  if (r.n < 0) return `-\\frac{${Math.abs(r.n)}}{${r.d}}`;
  return `\\frac{${r.n}}{${r.d}}`;
}

function factorSquare(n: number): { out: number; rem: number } {
  const absN = Math.abs(Math.round(n));
  if (absN === 0) return { out: 0, rem: 1 };
  let out = 1;
  let rem = absN;
  for (let p = 2; p * p <= rem; p++) {
    while (rem % (p * p) === 0) {
      out *= p;
      rem /= p * p;
    }
  }
  return { out, rem };
}

function formatRadicalTerm(coeff: Frac, rad: number, isFirst = false): string {
  const c = makeFrac(coeff.n, coeff.d);
  if (c.n === 0) return '';
  const neg = c.n < 0;
  const absC = makeFrac(Math.abs(c.n), c.d);
  const signStr = neg ? (isFirst ? '-' : ' - ') : isFirst ? '' : ' + ';

  if (rad === 1) {
    return `${signStr}${fracToLatex(absC)}`;
  }
  if (absC.n === 1 && absC.d === 1) {
    return `${signStr}\\sqrt{${rad}}`;
  }
  if (absC.d === 1) {
    return `${signStr}${absC.n}\\sqrt{${rad}}`;
  }
  return `${signStr}\\frac{${absC.n}\\sqrt{${rad}}}{${absC.d}}`;
}

function normalizeInput(raw: string): string {
  return raw
    .replace(/√\s*\(/g, 'sqrt(')
    .replace(/√\s*([a-zA-Z0-9]+)/g, 'sqrt($1)')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/×/g, '*')
    .replace(/·/g, '*')
    .replace(/÷/g, '/')
    .replace(/:/g, '/')
    .replace(/−/g, '-')
    .replace(/–/g, '-')
    .replace(/,/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------- 1. Solver for Condition of Existence (ĐKXĐ) ----------

function trySolveCondition(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);
  const lower = norm.toLowerCase();

  // Check if user explicitly asks ĐKXĐ or expression has sqrt(...) with x
  const isConditionExplicit =
    lower.includes('đkxđ') ||
    lower.includes('dkxd') ||
    lower.includes('điều kiện') ||
    lower.includes('có nghĩa') ||
    lower.includes('xác định');

  // Pattern A: 1 / sqrt(ax + b) or k / sqrt(ax + b)
  const denomSqrtMatch = norm.match(
    /(?:^|[\s=])(-?\d+)\s*\/\s*sqrt\(\s*([+-]?\d*)\s*\*?\s*x\s*([+-]\s*\d+)?\s*\)$/i
  );
  if (denomSqrtMatch) {
    const num = Number(denomSqrtMatch[1]);
    const aStr = denomSqrtMatch[2].replace(/\s/g, '');
    const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
    const b = denomSqrtMatch[3] ? Number(denomSqrtMatch[3].replace(/\s/g, '')) : 0;
    if (a !== 0 && !Number.isNaN(a) && !Number.isNaN(b)) {
      const bound = makeFrac(-b, a);
      const signRel = a > 0 ? '>' : '<';
      const boundLatex = fracToLatex(bound);
      const exprLatex = `${a === 1 ? '' : a === -1 ? '-' : a}x${b === 0 ? '' : b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`}`;

      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Tìm điều kiện xác định',
        difficulty,
        step1Analysis: `Biểu thức có dạng phân thức $\\frac{${num}}{\\sqrt{${exprLatex}}}$. Vì biểu thức chứa biến nằm cả dưới dấu căn bậc hai và dưới mẫu số, nên điều kiện xác định phải chặt hơn: biểu thức dưới căn phải lớn hơn hẳn $0$.`,
        step2Knowledge: [
          {
            name: 'Điều kiện xác định của căn ở mẫu',
            latex: '\\frac{C}{\\sqrt{A}} \\text{ xác định} \\iff A > 0',
            reason: 'Căn bậc hai cần $A \\ge 0$, mẫu số cần $\\sqrt{A} \\ne 0 \\iff A \\ne 0$. Kết hợp lại được $A > 0$.',
          },
        ],
        step3Transformations: [
          `\\text{Biểu thức xác định} \\iff ${exprLatex} > 0`,
          `${a === 1 ? '' : a === -1 ? '-' : a}x > ${-b}`,
          a < 0
            ? `x < \\frac{${-b}}{${a}} \\quad (\\text{đổi chiều vì chia cho } ${a} < 0)`
            : `x > \\frac{${-b}}{${a}}`,
          `x ${signRel} ${boundLatex}`,
        ],
        step4Explanations: [
          {
            line: `$${exprLatex} > 0$`,
            explanation: 'Do căn thức nằm dưới mẫu nên biểu thức trong căn phải dương.',
          },
          {
            line: `$${a === 1 ? '' : a === -1 ? '-' : a}x > ${-b}$`,
            explanation: `Chuyển hằng số $${b}$ sang vế phải và đổi dấu thành $${-b}$.`,
          },
          {
            line: `$x ${signRel} ${boundLatex}$`,
            explanation:
              a < 0
                ? `Chia cả hai vế cho số âm $${a}$ nên ta phải ĐỔI CHIỀU dấu $>$ thành $<$.`
                : `Chia cả hai vế cho số dương $${a}$ nên giữ nguyên chiều bất đẳng thức.`,
          },
        ],
        step5Conclusion: `Điều kiện xác định của biểu thức là $x ${signRel} ${boundLatex}$.`,
        step6QuickTip:
          'Mẹo nhớ nhanh: Căn trên TỬ lấy $\\ge 0$, căn dưới MẪU lấy $> 0$. Luôn kiểm tra dấu hệ số của $x$ trước khi chia!',
        step7SimilarProblem: {
          question: `Tìm điều kiện xác định của biểu thức $\\frac{2}{\\sqrt{${a > 0 ? `${a + 1}x - ${(a + 1) * 2}` : `${Math.abs(a) + 3} - ${Math.abs(a)}x`}}}$.`,
          hint: 'Cho biểu thức dưới dấu căn ở mẫu lớn hơn hẳn $0$.',
          answer: a > 0 ? '$x > 2$' : `$x < ${fracToLatex(makeFrac(Math.abs(a) + 3, Math.abs(a)))}$`,
          solution:
            a > 0
              ? `Điều kiện: $${a + 1}x - ${(a + 1) * 2} > 0 \\iff x > 2$.`
              : `Điều kiện: $${Math.abs(a) + 3} - ${Math.abs(a)}x > 0 \\iff -${Math.abs(a)}x > -${Math.abs(a) + 3} \\iff x < ${fracToLatex(makeFrac(Math.abs(a) + 3, Math.abs(a)))}$.`,
        },
        createdAt: new Date().toISOString(),
      };
    }
  }

  // Pattern B: sqrt(ax + b) or sqrt(b + ax)
  const simpleSqrtMatch = norm.match(
    /sqrt\(\s*([+-]?\d*)\s*\*?\s*x\s*([+-]\s*\d+)?\s*\)/i
  );
  const revSqrtMatch = norm.match(
    /sqrt\(\s*([+-]?\d+)\s*([+-])\s*(\d*)\s*\*?\s*x\s*\)/i
  );

  // Also check denominator (cx + d) if present: / (x - 2)
  const extraDenomMatch = norm.match(
    /\/\s*\(?\s*([+-]?\d*)\s*\*?\s*x\s*([+-]\s*\d+)?\s*\)?$/i
  );

  let a = 0;
  let b = 0;
  let foundLinearSqrt = false;

  if (simpleSqrtMatch && !norm.includes('x^2')) {
    const aStr = simpleSqrtMatch[1].replace(/\s/g, '');
    a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
    b = simpleSqrtMatch[2] ? Number(simpleSqrtMatch[2].replace(/\s/g, '')) : 0;
    foundLinearSqrt = a !== 0 && !Number.isNaN(a) && !Number.isNaN(b);
  } else if (revSqrtMatch && !norm.includes('x^2')) {
    b = Number(revSqrtMatch[1]);
    const sign = revSqrtMatch[2] === '-' ? -1 : 1;
    const mag = revSqrtMatch[3] === '' ? 1 : Number(revSqrtMatch[3]);
    a = sign * mag;
    foundLinearSqrt = a !== 0 && !Number.isNaN(a) && !Number.isNaN(b);
  }

  if (foundLinearSqrt && (isConditionExplicit || !norm.includes('='))) {
    // Check if there is NO equality and it contains variable x (and not inside another algebraic fraction expression)
    const hasOnlyOneSqrt = (norm.match(/sqrt\(/gi) || []).length === 1;
    if (hasOnlyOneSqrt && (isConditionExplicit || !norm.includes('+'))) {
      const bound = makeFrac(-b, a);
      const signRel = a > 0 ? '\\ge' : '\\le';
      const boundLatex = fracToLatex(bound);
      const exprLatex =
        revSqrtMatch && !simpleSqrtMatch
          ? `${b} ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x`
          : `${a === 1 ? '' : a === -1 ? '-' : a}x${b === 0 ? '' : b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`}`;

      let denomLine = '';
      let denomNeqLatex = '';
      if (extraDenomMatch && !extraDenomMatch[0].includes('sqrt')) {
        const cStr = extraDenomMatch[1].replace(/\s/g, '');
        const c = cStr === '' || cStr === '+' ? 1 : cStr === '-' ? -1 : Number(cStr);
        const d = extraDenomMatch[2] ? Number(extraDenomMatch[2].replace(/\s/g, '')) : 0;
        if (c !== 0) {
          denomNeqLatex = fracToLatex(makeFrac(-d, c));
          denomLine = `${c === 1 ? '' : c === -1 ? '-' : c}x ${d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`} \\ne 0 \\iff x \\ne ${denomNeqLatex}`;
        }
      }

      const transformations = [
        `\\text{Để } \\sqrt{${exprLatex}} \\text{ xác định} \\iff ${exprLatex} \\ge 0`,
        `${a === 1 ? '' : a === -1 ? '-' : a}x \\ge ${-b}`,
        `x ${signRel} ${boundLatex}`,
      ];
      if (denomLine) transformations.push(denomLine);

      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Tìm điều kiện xác định',
        difficulty,
        step1Analysis: `Bài toán yêu cầu tìm điều kiện xác định của biểu thức chứa căn bậc hai $\\sqrt{${exprLatex}}$${denomLine ? ' kết hợp mẫu thức chứa biến' : ''}.`,
        step2Knowledge: [
          {
            name: 'Điều kiện xác định của căn thức bậc hai',
            latex: '\\sqrt{A} \\text{ có nghĩa} \\iff A \\ge 0',
            reason: 'Biểu thức lấy căn phải không âm trong tập số thực $\\mathbb{R}$.',
          },
        ],
        step3Transformations: transformations,
        step4Explanations: [
          {
            line: `$${exprLatex} \\ge 0$`,
            explanation: 'Đặt biểu thức dưới dấu căn lớn hơn hoặc bằng $0$.',
          },
          {
            line: `$${a === 1 ? '' : a === -1 ? '-' : a}x \\ge ${-b}$`,
            explanation: 'Chuyển hạng tử tự do sang vế phải và đổi dấu.',
          },
          {
            line: `$x ${signRel} ${boundLatex}$`,
            explanation:
              a < 0
                ? `Chia hai vế cho $${a} < 0$, phải đổi chiều $\\ge$ thành $\\le$.`
                : `Chia hai vế cho $${a} > 0$, giữ nguyên chiều bất đẳng thức.`,
          },
          ...(denomLine
            ? [
                {
                  line: `$${denomLine}$`,
                  explanation: 'Mẫu số phải khác $0$ để phân thức xác định.',
                },
              ]
            : []),
        ],
        step5Conclusion: denomNeqLatex
          ? `Điều kiện xác định là $x ${signRel} ${boundLatex}$ và $x \\ne ${denomNeqLatex}$.`
          : `Điều kiện xác định là $x ${signRel} ${boundLatex}$.`,
        step6QuickTip:
          'Luôn kiểm tra lại bằng cách thử thay 1 giá trị $x$ nằm trong khoảng vừa tìm (ví dụ $x$ bằng hoặc lớn hơn biên) vào biểu thức gốc xem trong căn có $\\ge 0$ không.',
        step7SimilarProblem: {
          question: `Tìm điều kiện xác định của $\\sqrt{${a > 0 ? `${a}x + ${Math.abs(b) + 2}` : `${Math.abs(b) + 4} - ${Math.abs(a)}x`}}$.`,
          hint: 'Giải bất phương trình bậc nhất biểu thức trong căn $\\ge 0$.',
          answer:
            a > 0
              ? `$x \\ge ${fracToLatex(makeFrac(-(Math.abs(b) + 2), a))}$`
              : `$x \\le ${fracToLatex(makeFrac(Math.abs(b) + 4, Math.abs(a)))}$`,
          solution:
            a > 0
              ? `$${a}x + ${Math.abs(b) + 2} \\ge 0 \\iff x \\ge ${fracToLatex(makeFrac(-(Math.abs(b) + 2), a))}$.`
              : `$${Math.abs(b) + 4} - ${Math.abs(a)}x \\ge 0 \\iff x \\le ${fracToLatex(makeFrac(Math.abs(b) + 4, Math.abs(a)))}$.`,
        },
        createdAt: new Date().toISOString(),
      };
    }
  }

  return null;
}

// ---------- 2. Solver for Numerical Radical Expressions ----------

function trySolveRadicalAbsSquare(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);
  // Match sqrt((A +- B*sqrt(C))^2) or sqrt((sqrt(A) +- B)^2) or sqrt((A*sqrt(B) +- C*sqrt(D))^2)
  const m = norm.match(/^sqrt\(\s*\((.+)\)\s*\^2\s*\)$/i);
  if (!m) return null;

  const inner = m[1].trim();
  const splitMatch = inner.match(/^(.+?)\s*([+-])\s*(.+)$/);
  if (!splitMatch) return null;

  const parseTermVal = (t: string): { latex: string; sqVal: number; exactNum: number } | null => {
    const clean = t.replace(/\s+/g, '');
    const mNum = clean.match(/^(\d+)$/);
    if (mNum) {
      const v = Number(mNum[1]);
      return { latex: `${v}`, sqVal: v * v, exactNum: v };
    }
    const mRad = clean.match(/^(\d*)\*?sqrt\((\d+)\)$/);
    if (mRad) {
      const k = mRad[1] ? Number(mRad[1]) : 1;
      const r = Number(mRad[2]);
      return {
        latex: k === 1 ? `\\sqrt{${r}}` : `${k}\\sqrt{${r}}`,
        sqVal: k * k * r,
        exactNum: k * Math.sqrt(r),
      };
    }
    return null;
  };

  const t1 = parseTermVal(splitMatch[1]);
  const op = splitMatch[2];
  const t2 = parseTermVal(splitMatch[3]);
  if (!t1 || !t2) return null;

  const innerLatex = `${t1.latex} ${op} ${t2.latex}`;
  let resultLatex = '';
  let compareLine = '';
  let explainSign = '';

  if (op === '+') {
    resultLatex = innerLatex;
    compareLine = `${innerLatex} > 0`;
    explainSign = `Vì $${t1.latex} > 0$ và $${t2.latex} > 0$ nên tổng $${innerLatex} > 0$.`;
  } else {
    if (t1.sqVal >= t2.sqVal) {
      resultLatex = `${t1.latex} - ${t2.latex}`;
      compareLine = `(${t1.latex})^2 = ${t1.sqVal} \\ge ${t2.sqVal} = (${t2.latex})^2 \\implies ${t1.latex} \\ge ${t2.latex} \\implies ${innerLatex} \\ge 0`;
      explainSign = `Ta bình phương để so sánh: $(${t1.latex})^2 = ${t1.sqVal}$ và $(${t2.latex})^2 = ${t2.sqVal}$. Vì $${t1.sqVal} \\ge ${t2.sqVal}$ nên biểu thức bên trong giá trị tuyệt đối không âm, khi phá dấu giữ nguyên $${resultLatex}$.`;
    } else {
      resultLatex = `${t2.latex} - ${t1.latex}`;
      compareLine = `(${t1.latex})^2 = ${t1.sqVal} < ${t2.sqVal} = (${t2.latex})^2 \\implies ${t1.latex} < ${t2.latex} \\implies ${innerLatex} < 0`;
      explainSign = `So sánh hai số dương bằng cách bình phương: $(${t1.latex})^2 = ${t1.sqVal} < ${t2.sqVal} = (${t2.latex})^2$, suy ra $${t1.latex} < ${t2.latex}$, do đó $${innerLatex} < 0$. Khi phá trị tuyệt đối phải đổi dấu thành $-(${innerLatex}) = ${resultLatex}$.`;
    }
  }

  return {
    id: `tut-${Date.now()}`,
    problemText: raw,
    mathType: 'Hằng đẳng thức căn bậc hai',
    difficulty,
    step1Analysis: `Biểu thức có dạng $\\sqrt{(${innerLatex})^2}$ là căn bậc hai của một bình phương. Cần đưa về giá trị tuyệt đối trước rồi mới xét dấu để phá trị tuyệt đối.`,
    step2Knowledge: [
      {
        name: 'Hằng đẳng thức căn bậc hai',
        latex: '\\sqrt{A^2} = |A| = \\begin{cases} A & (A \\ge 0) \\\\ -A & (A < 0) \\end{cases}',
        reason: 'Kết quả khai phương luôn không âm.',
      },
    ],
    step3Transformations: [
      `\\sqrt{(${innerLatex})^2} = |${innerLatex}|`,
      compareLine,
      `|${innerLatex}| = ${resultLatex}`,
    ],
    step4Explanations: [
      {
        line: `$\\sqrt{(${innerLatex})^2} = |${innerLatex}|$`,
        explanation: 'Áp dụng trực tiếp hằng đẳng thức $\\sqrt{A^2} = |A|$.',
      },
      {
        line: `$${compareLine}$`,
        explanation: explainSign,
      },
      {
        line: `Kết quả $= ${resultLatex}$`,
        explanation: 'Phá dấu giá trị tuyệt đối theo kết quả xét dấu vừa tìm được.',
      },
    ],
    step5Conclusion: `Vậy $\\sqrt{(${innerLatex})^2} = ${resultLatex}$.`,
    step6QuickTip:
      'Mẹo: Khi gặp $\\sqrt{(a - b)^2}$, luôn đặt số LỚN HƠN đứng trước dấu trừ: $\\text{Số lớn} - \\text{Số bé}$!',
    step7SimilarProblem: {
      question: 'Rút gọn biểu thức $\\sqrt{(3 - \\sqrt{10})^2}$.',
      hint: 'So sánh $3 = \\sqrt{9}$ với $\\sqrt{10}$ trước khi phá dấu $|\\cdot|$.',
      answer: '$\\sqrt{10} - 3$',
      solution:
        '$\\sqrt{(3 - \\sqrt{10})^2} = |3 - \\sqrt{10}| = \\sqrt{10} - 3$ (vì $3 = \\sqrt{9} < \\sqrt{10}$).',
    },
    createdAt: new Date().toISOString(),
  };
}

function trySolveNestedRadical(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);
  // Matches sqrt(M +- K*sqrt(N))
  const m = norm.match(/^sqrt\(\s*(\d+)\s*([+-])\s*(\d*)\*?sqrt\((\d+)\)\s*\)$/i);
  if (!m) return null;

  const M = Number(m[1]);
  const op = m[2];
  const K = m[3] ? Number(m[3]) : 1;
  const N = Number(m[4]);

  // We want u + v = M and 4*u*v = K^2 * N
  // (u - v)^2 = M^2 - K^2 * N
  const disc = M * M - K * K * N;
  if (disc < 0) return null;
  const sqrtDisc = Math.round(Math.sqrt(disc));
  if (sqrtDisc * sqrtDisc !== disc) return null;

  const uNum = M + sqrtDisc;
  const vNum = M - sqrtDisc;
  if (uNum % 2 !== 0 || vNum % 2 !== 0) return null;

  const u = uNum / 2;
  const v = vNum / 2; // u >= v >= 0

  const fu = factorSquare(u);
  const fv = factorSquare(v);
  const uLatex = fu.rem === 1 ? `${fu.out}` : fu.out === 1 ? `\\sqrt{${fu.rem}}` : `${fu.out}\\sqrt{${fu.rem}}`;
  const vLatex = fv.rem === 1 ? `${fv.out}` : fv.out === 1 ? `\\sqrt{${fv.rem}}` : `${fv.out}\\sqrt{${fv.rem}}`;

  const origLatex = `\\sqrt{${M} ${op} ${K === 1 ? '' : K}\\sqrt{${N}}}`;
  const resLatex = `${uLatex} ${op} ${vLatex}`;
  const midCoeff = K / 2;
  const insideProduct = midCoeff * midCoeff * N;

  return {
    id: `tut-${Date.now()}`,
    problemText: raw,
    mathType: 'Khử căn bậc hai lồng nhau',
    difficulty,
    step1Analysis: `Biểu thức $${origLatex}$ là dạng căn kép $\\sqrt{M ${op} 2\\sqrt{P}}$. Ta cần tách biểu thức bên trong dấu căn thành bình phương của một ${op === '+' ? 'tổng' : 'hiệu'} $(a ${op} b)^2$.`,
    step2Knowledge: [
      {
        name: op === '+' ? 'Bình phương của một tổng' : 'Bình phương của một hiệu',
        latex: op === '+' ? '(a + b)^2 = a^2 + 2ab + b^2' : '(a - b)^2 = a^2 - 2ab + b^2',
        reason: 'Biến đổi biểu thức dưới căn thành bình phương đúng.',
      },
      {
        name: 'Hằng đẳng thức căn bậc hai',
        latex: '\\sqrt{A^2} = |A|',
        reason: 'Khử dấu căn ngoài cùng sau khi đưa về dạng bình phương.',
      },
    ],
    step3Transformations: [
      ...(K === 2 ? [] : [`${origLatex} = \\sqrt{${M} ${op} 2\\sqrt{${insideProduct}}}`]),
      `${K === 2 ? `${origLatex} ` : ''}= \\sqrt{${u} ${op} 2\\cdot ${uLatex} \\cdot ${vLatex} + ${v}}`,
      `= \\sqrt{(${uLatex})^2 ${op} 2\\cdot ${uLatex}\\cdot ${vLatex} + (${vLatex})^2}`,
      `= \\sqrt{(${resLatex})^2} = |${resLatex}| = ${resLatex}`,
    ],
    step4Explanations: [
      {
        line: `Tách $${K === 1 ? '' : K}\\sqrt{${N}} = 2\\sqrt{${insideProduct}}$`,
        explanation: `Đưa về dạng chuẩn $2\\sqrt{u\\cdot v}$ để dễ tìm hai số hạng bình phương.`,
      },
      {
        line: `Tìm hai số $u = ${u}, v = ${v}$`,
        explanation: `Ta kiểm tra $u + v = ${u} + ${v} = ${M}$ và $u \\cdot v = ${u} \\cdot ${v} = ${insideProduct}$.`,
      },
      {
        line: `$\\sqrt{(${resLatex})^2} = |${resLatex}|$`,
        explanation: 'Áp dụng hằng đẳng thức $\\sqrt{A^2} = |A|$.',
      },
      {
        line: `$= ${resLatex}$`,
        explanation:
          op === '+'
            ? 'Tổng hai số dương luôn dương nên bỏ trị tuyệt đối giữ nguyên dấu.'
            : `Vì $${u} \\ge ${v}$ nên $${uLatex} \\ge ${vLatex}$, suy ra hiệu không âm.`,
      },
    ],
    step5Conclusion: `Vậy $${origLatex} = ${resLatex}$.`,
    step6QuickTip:
      'Mẹo giải nhanh bằng máy tính: Bấm tìm hai nghiệm của phương trình $X^2 - MX + \\frac{K^2 N}{4} = 0$, hai nghiệm đó chính là $u$ và $v$ để viết thành $(\\sqrt{u} \\pm \\sqrt{v})^2$!',
    step7SimilarProblem: {
      question: `Rút gọn biểu thức $\\sqrt{11 ${op === '+' ? '-' : '+'} 6\\sqrt{2}}$.`,
      hint: 'Tách $6\\sqrt{2} = 2 \\cdot 3 \\cdot \\sqrt{2}$ và nhận thấy $11 = 9 + 2 = 3^2 + (\\sqrt{2})^2$.',
      answer: op === '+' ? '$3 - \\sqrt{2}$' : '$3 + \\sqrt{2}$',
      solution: `Ta có $11 ${op === '+' ? '-' : '+'} 6\\sqrt{2} = 3^2 ${op === '+' ? '-' : '+'} 2\\cdot 3\\sqrt{2} + (\\sqrt{2})^2 = (3 ${op === '+' ? '-' : '+'} \\sqrt{2})^2$. Khai căn được $${op === '+' ? '3 - \\sqrt{2}' : '3 + \\sqrt{2}'}$.`,
    },
    createdAt: new Date().toISOString(),
  };
}

function trySolveRadicalSum(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);
  // Check it contains sqrt and no x/y/= and no brackets except sqrt(...)
  if (/[xy=]/i.test(norm)) return null;
  if (!/sqrt\(/i.test(norm)) return null;

  // Handle single product/quotient like sqrt(12)*sqrt(3) or sqrt(75)/sqrt(3)
  const mulMatch = norm.match(/^(\d*)\*?sqrt\((\d+)\)\s*\*\s*(\d*)\*?sqrt\((\d+)\)$/i);
  if (mulMatch) {
    const k1 = mulMatch[1] ? Number(mulMatch[1]) : 1;
    const r1 = Number(mulMatch[2]);
    const k2 = mulMatch[3] ? Number(mulMatch[3]) : 1;
    const r2 = Number(mulMatch[4]);
    const prod = r1 * r2;
    const f = factorSquare(prod);
    const totalOut = k1 * k2 * f.out;
    const resLatex = formatRadicalTerm(makeFrac(totalOut, 1), f.rem, true);

    return {
      id: `tut-${Date.now()}`,
      problemText: raw,
      mathType: 'Nhân các căn bậc hai',
      difficulty,
      step1Analysis: `Biểu thức là phép nhân hai căn bậc hai số học của các số không âm.`,
      step2Knowledge: [
        {
          name: 'Khai phương một tích',
          latex: '\\sqrt{A} \\cdot \\sqrt{B} = \\sqrt{A \\cdot B} \\quad (A \\ge 0, B \\ge 0)',
          reason: 'Gộp các số dưới dấu căn thành tích để xuất hiện số chính phương.',
        },
      ],
      step3Transformations: [
        `${k1 === 1 ? '' : k1}\\sqrt{${r1}} \\cdot ${k2 === 1 ? '' : k2}\\sqrt{${r2}} = ${k1 * k2 === 1 ? '' : k1 * k2}\\sqrt{${r1} \\cdot ${r2}}`,
        `= ${k1 * k2 === 1 ? '' : k1 * k2}\\sqrt{${prod}} = ${k1 * k2 === 1 ? '' : k1 * k2}\\sqrt{${f.out}^2 \\cdot ${f.rem}}`,
        `= ${resLatex}`,
      ],
      step4Explanations: [
        {
          line: `Gộp dưới một dấu căn: $\\sqrt{${r1} \\cdot ${r2}} = \\sqrt{${prod}}$`,
          explanation: 'Áp dụng quy tắc nhân các căn bậc hai.',
        },
        {
          line: `Tách $${prod} = ${f.out}^2 \\cdot ${f.rem}$`,
          explanation: 'Đưa thừa số chính phương ra ngoài dấu căn để rút gọn tối giản.',
        },
      ],
      step5Conclusion: `Kết quả của phép tính là $${resLatex}$.`,
      step6QuickTip:
        'Không nên tính thừa số quá lớn; có thể phân tích từng căn trước hoặc gộp nhân rồi tách thừa số chính phương.',
      step7SimilarProblem: {
        question: 'Tính $\\sqrt{8} \\cdot \\sqrt{18}$.',
        hint: 'Gộp thành $\\sqrt{8 \\cdot 18} = \\sqrt{144}$.',
        answer: '$12$',
        solution: '$\\sqrt{8} \\cdot \\sqrt{18} = \\sqrt{144} = 12$.',
      },
      createdAt: new Date().toISOString(),
    };
  }

  const divMatch = norm.match(/^(\d*)\*?sqrt\((\d+)\)\s*\/\s*(\d*)\*?sqrt\((\d+)\)$/i);
  if (divMatch) {
    const k1 = divMatch[1] ? Number(divMatch[1]) : 1;
    const r1 = Number(divMatch[2]);
    const k2 = divMatch[3] ? Number(divMatch[3]) : 1;
    const r2 = Number(divMatch[4]);
    if (r2 === 0 || k2 === 0) return null;
    const q = makeFrac(r1, r2);
    const fNum = factorSquare(q.n * q.d); // sqrt(n/d) = sqrt(n*d)/d
    const coef = mulFrac(makeFrac(k1, k2), makeFrac(fNum.out, q.d));
    const resLatex = formatRadicalTerm(coef, fNum.rem, true);

    return {
      id: `tut-${Date.now()}`,
      problemText: raw,
      mathType: 'Chia các căn bậc hai',
      difficulty,
      step1Analysis: `Biểu thức là phép chia hai căn bậc hai số học. Ta đưa thương hai căn về căn của một thương rồi rút gọn phân số bên trong.`,
      step2Knowledge: [
        {
          name: 'Khai phương một thương',
          latex: '\\frac{\\sqrt{A}}{\\sqrt{B}} = \\sqrt{\\frac{A}{B}} \\quad (A \\ge 0, B > 0)',
          reason: 'Gộp tử và mẫu về chung một dấu căn để rút gọn ước chung.',
        },
      ],
      step3Transformations: [
        `\\frac{${k1 === 1 ? '' : k1}\\sqrt{${r1}}}{${k2 === 1 ? '' : k2}\\sqrt{${r2}}} = ${k1 === k2 ? '' : `${fracToLatex(makeFrac(k1, k2))}\\cdot`}\\sqrt{\\frac{${r1}}{${r2}}}`,
        `= ${k1 === k2 ? '' : `${fracToLatex(makeFrac(k1, k2))}\\cdot`}\\sqrt{${fracToLatex(q)}}`,
        `= ${resLatex}`,
      ],
      step4Explanations: [
        {
          line: `Gộp thương hai căn thành $\\sqrt{\\frac{${r1}}{${r2}}}$`,
          explanation: 'Áp dụng quy tắc chia hai căn bậc hai.',
        },
        {
          line: `Rút gọn thành $${resLatex}$`,
          explanation: 'Tối giản phân số dưới căn và khai phương hoặc khử mẫu.',
        },
      ],
      step5Conclusion: `Kết quả rút gọn là $${resLatex}$.`,
      step6QuickTip:
        'Luôn thử chia hai số dưới dấu căn cho nhau trước khi khai phương từng số để tính nhanh hơn nhiều!',
      step7SimilarProblem: {
        question: 'Tính $\\frac{\\sqrt{108}}{\\sqrt{3}}$.',
        hint: 'Gộp thành $\\sqrt{\\frac{108}{3}}$.',
        answer: '$6$',
        solution: '$\\frac{\\sqrt{108}}{\\sqrt{3}} = \\sqrt{36} = 6$.',
      },
      createdAt: new Date().toISOString(),
    };
  }

  // Parse sum/difference of terms: [+-]? (k*sqrt(n) or m)
  const spaced = norm.replace(/([+-])/g, ' $1').trim();
  const rawTokens = spaced.split(/\s+/).filter(Boolean);
  if (rawTokens.length === 0) return null;

  interface ParsedRadTerm {
    sign: number;
    coeff: number;
    rad: number;
    origLatex: string;
    out: number;
    rem: number;
    newCoeff: number;
  }

  const parsedTerms: ParsedRadTerm[] = [];
  for (let i = 0; i < rawTokens.length; i++) {
    let tok = rawTokens[i];
    if ((tok === '+' || tok === '-') && i + 1 < rawTokens.length) {
      tok = tok + rawTokens[i + 1];
      i++;
    }
    const mInt = tok.match(/^([+-]?\d+)$/);
    if (mInt) {
      const val = Number(mInt[1]);
      parsedTerms.push({
        sign: val < 0 ? -1 : 1,
        coeff: Math.abs(val),
        rad: 1,
        origLatex: `${val}`,
        out: Math.abs(val),
        rem: 1,
        newCoeff: val,
      });
      continue;
    }

    const mRad = tok.match(/^([+-]?)(\d*)\*?sqrt\((\d+)\)$/i);
    if (!mRad) return null;
    const sign = mRad[1] === '-' ? -1 : 1;
    const coeff = mRad[2] ? Number(mRad[2]) : 1;
    const rad = Number(mRad[3]);
    const f = factorSquare(rad);
    const origLatex = `${sign < 0 && parsedTerms.length > 0 ? '- ' : sign < 0 ? '-' : parsedTerms.length > 0 ? '+ ' : ''}${coeff === 1 ? '' : coeff}\\sqrt{${rad}}`;
    parsedTerms.push({
      sign,
      coeff,
      rad,
      origLatex,
      out: f.out,
      rem: f.rem,
      newCoeff: sign * coeff * f.out,
    });
  }

  if (parsedTerms.length === 0) return null;

  const lineOrig = parsedTerms
    .map((t, idx) =>
      formatRadicalTerm(makeFrac(t.sign * t.coeff, 1), t.rad, idx === 0)
    )
    .join('');

  const lineSplit = parsedTerms
    .map((t, idx) => {
      if (t.rad === 1 || t.out === 1) {
        return formatRadicalTerm(makeFrac(t.sign * t.coeff, 1), t.rad, idx === 0);
      }
      const s = t.sign < 0 ? (idx === 0 ? '-' : ' - ') : idx === 0 ? '' : ' + ';
      if (t.rem === 1) {
        return `${s}${t.coeff === 1 ? '' : `${t.coeff}\\cdot`}\\sqrt{${t.out}^2}`;
      }
      return `${s}${t.coeff === 1 ? '' : `${t.coeff}\\cdot`}\\sqrt{${t.out}^2 \\cdot ${t.rem}}`;
    })
    .join('');

  const lineOut = parsedTerms
    .map((t, idx) =>
      formatRadicalTerm(makeFrac(t.newCoeff, 1), t.rem, idx === 0)
    )
    .join('');

  // Group by rem
  const groups = new Map<number, number>();
  parsedTerms.forEach((t) => {
    groups.set(t.rem, (groups.get(t.rem) ?? 0) + t.newCoeff);
  });

  const groupEntries = Array.from(groups.entries()).sort((a, b) => a[0] - b[0]);
  const finalParts = groupEntries
    .map(([rem, total], idx) => formatRadicalTerm(makeFrac(total, 1), rem, idx === 0))
    .filter(Boolean);
  const finalLatex = finalParts.length > 0 ? finalParts.join('') : '0';

  const groupLine = groupEntries
    .map(([rem]) => {
      const matching = parsedTerms.filter((t) => t.rem === rem).map((t) => t.newCoeff);
      if (matching.length <= 1) {
        const val = matching[0] ?? 0;
        return formatRadicalTerm(makeFrac(val, 1), rem, true);
      }
      const sumExpr = matching.map((v, i) => (i === 0 ? `${v}` : v >= 0 ? ` + ${v}` : ` - ${Math.abs(v)}`)).join('');
      return rem === 1 ? `(${sumExpr})` : `(${sumExpr})\\sqrt{${rem}}`;
    })
    .join(' + ')
    .replace(/\+ -/g, '- ');

  return {
    id: `tut-${Date.now()}`,
    problemText: raw,
    mathType: 'Tính và rút gọn biểu thức chứa căn',
    difficulty,
    step1Analysis: `Biểu thức gồm tổng hiệu các căn bậc hai của những số tự nhiên. Ta cần phân tích từng số dưới dấu căn thành tích của số chính phương lớn nhất với thừa số còn lại để xuất hiện các căn thức đồng dạng.`,
    step2Knowledge: [
      {
        name: 'Đưa thừa số ra ngoài dấu căn',
        latex: '\\sqrt{A^2 B} = A\\sqrt{B} \\quad (A \\ge 0, B \\ge 0)',
        reason: 'Biến đổi các căn bậc hai về cùng căn đồng dạng.',
      },
      {
        name: 'Cộng trừ căn thức đồng dạng',
        latex: 'm\\sqrt{B} \\pm n\\sqrt{B} = (m \\pm n)\\sqrt{B} \\quad (B \\ge 0)',
        reason: 'Thu gọn hệ số của các căn thức có cùng biểu thức dưới dấu căn.',
      },
    ],
    step3Transformations: [
      `P = ${lineOrig}`,
      `P = ${lineSplit}`,
      `P = ${lineOut}`,
      ...(parsedTerms.length > 1 ? [`P = ${groupLine}`] : []),
      `P = ${finalLatex}`,
    ],
    step4Explanations: [
      ...parsedTerms
        .filter((t) => t.rad > 1 && t.out > 1)
        .map((t) => {
          const outPart = t.rem === 1 ? `${t.out}` : `${t.out}\\sqrt{${t.rem}}`;
          const finalPart = t.rem === 1 ? `${Math.abs(t.newCoeff)}` : `${Math.abs(t.newCoeff)}\\sqrt{${t.rem}}`;
          return {
            line: `$${t.coeff === 1 ? '' : t.coeff}\\sqrt{${t.rad}} = ${t.coeff === 1 ? '' : `${t.coeff}\\cdot`}${outPart} = ${finalPart}$`,
            explanation:
              t.rem === 1
                ? `Vì $${t.rad} = ${t.out}^2$, khai phương được $${t.out}$${t.coeff > 1 ? ` rồi nhân với hệ số $${t.coeff}$` : ''}.`
                : `Vì $${t.rad} = ${t.out}^2 \\cdot ${t.rem}$, đưa $${t.out}$ ra ngoài dấu căn${t.coeff > 1 ? ` rồi nhân với hệ số $${t.coeff}$` : ''}.`,
          };
        }),
      {
        line: `Thu gọn thành $${finalLatex}$`,
        explanation: 'Cộng trừ các hệ số đứng trước các căn thức đồng dạng với nhau.',
      },
    ],
    step5Conclusion: `Vậy giá trị rút gọn của biểu thức là $${finalLatex}$.`,
    step6QuickTip:
      'Mẹo: Nhẩm nhanh bằng cách chia các số dưới căn cho $2, 3, 5, 7$ để tìm số chính phương ($4, 9, 16, 25, 36, 49\\dots$).',
    step7SimilarProblem: {
      question: 'Tính giá trị biểu thức $\\sqrt{18} + \\sqrt{50} - \\sqrt{8}$.',
      hint: 'Tách các số dưới căn thành tích với $2$: $18 = 9\\cdot 2$, $50 = 25\\cdot 2$, $8 = 4\\cdot 2$.',
      answer: '$6\\sqrt{2}$',
      solution: '$\\sqrt{18} + \\sqrt{50} - \\sqrt{8} = 3\\sqrt{2} + 5\\sqrt{2} - 2\\sqrt{2} = 6\\sqrt{2}$.',
    },
    createdAt: new Date().toISOString(),
  };
}

// ---------- 3. Solver for Rationalization (Trục căn thức ở mẫu) ----------

function trySolveRationalize(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);

  // Case 1: C / sqrt(B) or C / (k*sqrt(B))
  const singleMatch = norm.match(/^(-?\d+)\s*\/\s*\(?(\d*)\*?sqrt\((\d+)\)\)?$/i);
  if (singleMatch) {
    const C = Number(singleMatch[1]);
    const k = singleMatch[2] ? Number(singleMatch[2]) : 1;
    const B = Number(singleMatch[3]);
    if (B <= 0 || k === 0) return null;

    const fB = factorSquare(B);
    const denVal = k * B;
    const simp = makeFrac(C * fB.out, denVal);
    const resLatex = formatRadicalTerm(simp, fB.rem, true);

    return {
      id: `tut-${Date.now()}`,
      problemText: raw,
      mathType: 'Trục căn thức ở mẫu',
      difficulty,
      step1Analysis: `Phân số có mẫu chứa căn thức đơn $${k === 1 ? '' : k}\\sqrt{${B}}$. Cần nhân cả tử và mẫu với $\\sqrt{${B}}$ để làm mất dấu căn ở mẫu.`,
      step2Knowledge: [
        {
          name: 'Trục căn thức ở mẫu dạng đơn',
          latex: '\\frac{A}{\\sqrt{B}} = \\frac{A\\sqrt{B}}{B} \\quad (B > 0)',
          reason: 'Nhân tử và mẫu với $\\sqrt{B}$ vì $(\\sqrt{B})^2 = B$.',
        },
      ],
      step3Transformations: [
        `\\frac{${C}}{${k === 1 ? '' : k}\\sqrt{${B}}} = \\frac{${C}\\sqrt{${B}}}{${k === 1 ? '' : `${k}\\cdot`}(\\sqrt{${B}})^2}`,
        `= \\frac{${C}\\sqrt{${B}}}{${denVal}}`,
        `= ${resLatex}`,
      ],
      step4Explanations: [
        {
          line: `Nhân tử và mẫu với $\\sqrt{${B}}$`,
          explanation: 'Giúp mẫu thức trở thành số hữu tỉ không chứa dấu căn.',
        },
        {
          line: `Rút gọn về $${resLatex}$`,
          explanation: 'Rút gọn thừa số chung giữa tử và mẫu.',
        },
      ],
      step5Conclusion: `Kết quả sau khi trục căn thức ở mẫu là $${resLatex}$.`,
      step6QuickTip:
        'Nếu $C$ chia hết cho $B$ thì có thể nhẩm ngay $\\frac{C}{\\sqrt{B}} = \\frac{C}{B}\\sqrt{B}$ (ví dụ $\\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$).',
      step7SimilarProblem: {
        question: 'Trục căn thức ở mẫu của $\\frac{10}{\\sqrt{5}}$.',
        hint: 'Nhân cả tử và mẫu với $\\sqrt{5}$.',
        answer: '$2\\sqrt{5}$',
        solution: '$\\frac{10}{\\sqrt{5}} = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$.',
      },
      createdAt: new Date().toISOString(),
    };
  }

  // Case 2: C / (sqrt(A) +- B) or C / (sqrt(A) +- sqrt(B))
  const conjMatch = norm.match(
    /^(-?\d+)\s*\/\s*\(\s*sqrt\((\d+)\)\s*([+-])\s*(\d+|sqrt\(\d+\))\s*\)$/i
  );
  if (conjMatch) {
    const C = Number(conjMatch[1]);
    const A = Number(conjMatch[2]);
    const op = conjMatch[3];
    const opp = op === '+' ? '-' : '+';
    const rightRaw = conjMatch[4];
    const isRightSqrt = /sqrt/i.test(rightRaw);
    const BVal = isRightSqrt ? Number(rightRaw.match(/\d+/)?.[0]) : Number(rightRaw);
    const Bsq = isRightSqrt ? BVal : BVal * BVal;
    const den = A - Bsq;
    if (den === 0) return null;

    const rightLatex = isRightSqrt ? `\\sqrt{${BVal}}` : `${BVal}`;
    const conjLatex = `\\sqrt{${A}} ${opp} ${rightLatex}`;
    const factor = makeFrac(C, den);

    const fA = factorSquare(A);
    const fB = isRightSqrt ? factorSquare(BVal) : { out: BVal, rem: 1 };
    const t1 = formatRadicalTerm(factor, fA.rem === 1 ? 1 : fA.rem, true);
    const t1Full =
      fA.out === 1
        ? t1
        : formatRadicalTerm(mulFrac(factor, makeFrac(fA.out, 1)), fA.rem, true);
    const t2SignFactor = opp === '+' ? factor : makeFrac(-factor.n, factor.d);
    const t2Full = formatRadicalTerm(
      mulFrac(t2SignFactor, makeFrac(fB.out, 1)),
      fB.rem,
      false
    );

    const finalExpanded = `${t1Full}${t2Full}`;

    return {
      id: `tut-${Date.now()}`,
      problemText: raw,
      mathType: 'Trục căn thức ở mẫu bằng biểu thức liên hợp',
      difficulty,
      step1Analysis: `Mẫu số có dạng tổng/hiệu chứa căn thức $(\\sqrt{${A}} ${op} ${rightLatex})$. Ta nhân cả tử và mẫu với biểu thức liên hợp $(${conjLatex})$ để dùng hằng đẳng thức hiệu hai bình phương.`,
      step2Knowledge: [
        {
          name: 'Hiệu hai bình phương',
          latex: '(X - Y)(X + Y) = X^2 - Y^2',
          reason: 'Khử căn thức ở mẫu số bằng biểu thức liên hợp.',
        },
        {
          name: 'Trục căn thức ở mẫu',
          latex: isRightSqrt
            ? '\\frac{C}{\\sqrt{A} \\pm \\sqrt{B}} = \\frac{C(\\sqrt{A} \\mp \\sqrt{B})}{A - B}'
            : '\\frac{C}{\\sqrt{A} \\pm B} = \\frac{C(\\sqrt{A} \\mp B)}{A - B^2}',
          reason: 'Công thức chuẩn trục căn thức ở mẫu.',
        },
      ],
      step3Transformations: [
        `\\frac{${C}}{\\sqrt{${A}} ${op} ${rightLatex}} = \\frac{${C}(${conjLatex})}{(\\sqrt{${A}} ${op} ${rightLatex})(${conjLatex})}`,
        `= \\frac{${C}(${conjLatex})}{(\\sqrt{${A}})^2 - (${rightLatex})^2}`,
        `= \\frac{${C}(${conjLatex})}{${A} - ${Bsq}} = \\frac{${C}(${conjLatex})}{${den}}`,
        `= ${finalExpanded}`,
      ],
      step4Explanations: [
        {
          line: `Nhân tử và mẫu với liên hợp $(${conjLatex})$`,
          explanation: `Liên hợp của $\\sqrt{${A}} ${op} ${rightLatex}$ là $\\sqrt{${A}} ${opp} ${rightLatex}$.`,
        },
        {
          line: `Mẫu trở thành $${A} - ${Bsq} = ${den}$`,
          explanation: `Áp dụng $(X - Y)(X + Y) = X^2 - Y^2$, với $(\\sqrt{${A}})^2 = ${A}$ và $(${rightLatex})^2 = ${Bsq}$.`,
        },
        {
          line: `Rút gọn kết quả được $${finalExpanded}$`,
          explanation: `Chia hệ số $${C}$ cho mẫu $${den}$ rồi nhân phân phối vào trong ngoặc.`,
        },
      ],
      step5Conclusion: `Vậy $\\frac{${C}}{\\sqrt{${A}} ${op} ${rightLatex}} = ${finalExpanded}$.`,
      step6QuickTip:
        'Mẹo: Nhẩm hiệu bình phương ở mẫu trước ($A - B$ hoặc $A - B^2$) để xem có rút gọn hết được tử số không!',
      step7SimilarProblem: {
        question: 'Trục căn thức ở mẫu của $\\frac{4}{\\sqrt{7} - \\sqrt{3}}$.',
        hint: 'Nhân tử và mẫu với $\\sqrt{7} + \\sqrt{3}$, mẫu mới là $7 - 3 = 4$.',
        answer: '$\\sqrt{7} + \\sqrt{3}$',
        solution:
          '$\\frac{4}{\\sqrt{7} - \\sqrt{3}} = \\frac{4(\\sqrt{7} + \\sqrt{3})}{7 - 3} = \\sqrt{7} + \\sqrt{3}$.',
      },
      createdAt: new Date().toISOString(),
    };
  }

  return null;
}

// ---------- 4. Solver for Identities (Expansion & Factoring) ----------

function trySolveIdentity(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);

  // Expansion: (ax +- b)^2 or (ax +- b)^3
  const expMatch = norm.match(
    /^\(\s*([+-]?\d*)\s*\*?\s*x\s*([+-])\s*(\d+)\s*\)\s*\^\s*([23])$/i
  );
  if (expMatch) {
    const aStr = expMatch[1].replace(/\s/g, '');
    const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
    const op = expMatch[2];
    const b = Number(expMatch[3]);
    const pow = Number(expMatch[4]);
    const aLatex = a === 1 ? 'x' : `${a}x`;

    if (pow === 2) {
      const c2 = a * a;
      const c1 = 2 * a * b * (op === '-' ? -1 : 1);
      const c0 = b * b;
      const res = `${c2 === 1 ? '' : c2}x^2 ${c1 >= 0 ? '+' : '-'} ${Math.abs(c1)}x + ${c0}`;
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Khai triển hằng đẳng thức bậc 2',
        difficulty,
        step1Analysis: `Biểu thức có dạng $(A ${op} B)^2$ với $A = ${aLatex}$ và $B = ${b}$.`,
        step2Knowledge: [
          {
            name: op === '+' ? 'Bình phương của một tổng' : 'Bình phương của một hiệu',
            latex:
              op === '+'
                ? '(A + B)^2 = A^2 + 2AB + B^2'
                : '(A - B)^2 = A^2 - 2AB + B^2',
            reason: 'Khai triển bình phương hai hạng tử.',
          },
        ],
        step3Transformations: [
          `(${aLatex} ${op} ${b})^2 = (${aLatex})^2 ${op} 2 \\cdot (${aLatex}) \\cdot ${b} + ${b}^2`,
          `= ${res}`,
        ],
        step4Explanations: [
          {
            line: `Xác định $A = ${aLatex}, B = ${b}$`,
            explanation: `Khi bình phương $A = ${aLatex}$ cần bình phương cả hệ số: $(${aLatex})^2 = ${c2}x^2$.`,
          },
          {
            line: `Tính hạng tử giữa: $${op} 2 \\cdot (${aLatex}) \\cdot ${b} = ${c1 >= 0 ? '+' : '-'}${Math.abs(c1)}x$`,
            explanation: 'Nhân đúng hệ số 2 với tích hai biểu thức.',
          },
          {
            line: `Hạng tử cuối: $+ ${b}^2 = + ${c0}$`,
            explanation: 'Bình phương của số hạng thứ hai luôn mang dấu dương.',
          },
        ],
        step5Conclusion: `Vậy $(${aLatex} ${op} ${b})^2 = ${res}$.`,
        step6QuickTip:
          'Luôn kiểm tra đủ 3 hạng tử và đừng quên bình phương hệ số đứng trước $x$!',
        step7SimilarProblem: {
          question: `Khai triển biểu thức $(${a + 1}x ${op === '+' ? '-' : '+'} ${b + 1})^2$.`,
          hint: 'Áp dụng hằng đẳng thức bình phương của tổng/hiệu.',
          answer: `$${(a + 1) ** 2}x^2 ${op === '+' ? '-' : '+'} ${2 * (a + 1) * (b + 1)}x + ${(b + 1) ** 2}$`,
          solution: `$(${a + 1}x ${op === '+' ? '-' : '+'} ${b + 1})^2 = ${(a + 1) ** 2}x^2 ${op === '+' ? '-' : '+'} ${2 * (a + 1) * (b + 1)}x + ${(b + 1) ** 2}$.`,
        },
        createdAt: new Date().toISOString(),
      };
    }

    if (pow === 3) {
      const c3 = a ** 3;
      const c2 = 3 * a * a * b * (op === '-' ? -1 : 1);
      const c1 = 3 * a * b * b;
      const c0 = b ** 3 * (op === '-' ? -1 : 1);
      const res = `${c3 === 1 ? '' : c3}x^3 ${c2 >= 0 ? '+' : '-'} ${Math.abs(c2)}x^2 + ${c1}x ${c0 >= 0 ? '+' : '-'} ${Math.abs(c0)}`;
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Khai triển hằng đẳng thức bậc 3',
        difficulty,
        step1Analysis: `Biểu thức có dạng lập phương $(A ${op} B)^3$ với $A = ${aLatex}, B = ${b}$.`,
        step2Knowledge: [
          {
            name: op === '+' ? 'Lập phương của một tổng' : 'Lập phương của một hiệu',
            latex:
              op === '+'
                ? '(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3'
                : '(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3',
            reason: 'Khai triển lập phương của nhị thức.',
          },
        ],
        step3Transformations: [
          `(${aLatex} ${op} ${b})^3 = (${aLatex})^3 ${op} 3(${aLatex})^2 \\cdot ${b} + 3(${aLatex}) \\cdot ${b}^2 ${op} ${b}^3`,
          `= ${res}`,
        ],
        step4Explanations: [
          {
            line: `Bộ hệ số $(1, 3, 3, 1)$`,
            explanation: op === '-' ? 'Với hiệu, các dấu đan xen $+, -, +, -$.' : 'Với tổng, cả 4 hạng tử đều mang dấu cộng.',
          },
          {
            line: `Thu gọn các lũy thừa thành $${res}$`,
            explanation: 'Thực hiện lũy thừa trước rồi mới nhân với hệ số $3$.',
          },
        ],
        step5Conclusion: `Vậy $(${aLatex} ${op} ${b})^3 = ${res}$.`,
        step6QuickTip: 'Thay thử $x = 1$ vào đề bài và kết quả để kiểm tra nhanh phép tính!',
        step7SimilarProblem: {
          question: 'Khai triển $(x + 2)^3$.',
          hint: 'Áp dụng $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ với $a = x, b = 2$.',
          answer: '$x^3 + 6x^2 + 12x + 8$',
          solution: '$(x + 2)^3 = x^3 + 3x^2\\cdot 2 + 3x\\cdot 4 + 8 = x^3 + 6x^2 + 12x + 8$.',
        },
        createdAt: new Date().toISOString(),
      };
    }
  }

  // Factoring A^2x^2 - B^2 or x^3 +- B^3
  const diffSqMatch = norm.match(/^(\d*)\*?x\^2\s*-\s*(\d+)$/i);
  if (diffSqMatch && !norm.includes('=')) {
    const a2 = diffSqMatch[1] ? Number(diffSqMatch[1]) : 1;
    const b2 = Number(diffSqMatch[2]);
    const a = Math.round(Math.sqrt(a2));
    const b = Math.round(Math.sqrt(b2));
    if (a * a === a2 && b * b === b2) {
      const aLatex = a === 1 ? 'x' : `${a}x`;
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Phân tích đa thức bằng hằng đẳng thức',
        difficulty,
        step1Analysis: `Đa thức $${a2 === 1 ? '' : a2}x^2 - ${b2}$ có hiệu hai biểu thức đều viết được dưới dạng bình phương.`,
        step2Knowledge: [
          {
            name: 'Hiệu hai bình phương',
            latex: 'A^2 - B^2 = (A - B)(A + B)',
            reason: 'Phân tích hiệu hai bình phương thành tích.',
          },
        ],
        step3Transformations: [
          `${a2 === 1 ? '' : a2}x^2 - ${b2} = (${aLatex})^2 - ${b}^2`,
          `= (${aLatex} - ${b})(${aLatex} + ${b})`,
        ],
        step4Explanations: [
          {
            line: `Viết $${a2 === 1 ? '' : a2}x^2 = (${aLatex})^2$ và $${b2} = ${b}^2$`,
            explanation: 'Xác định đúng cơ số $A, B$.',
          },
          {
            line: `Phân tích thành $(${aLatex} - ${b})(${aLatex} + ${b})$`,
            explanation: 'Áp dụng trực tiếp hằng đẳng thức số 3.',
          },
        ],
        step5Conclusion: `Vậy $${a2 === 1 ? '' : a2}x^2 - ${b2} = (${aLatex} - ${b})(${aLatex} + ${b})$.`,
        step6QuickTip: 'Gặp hiệu hai số chính phương luôn tách ngay thành tích hiệu nhân tổng!',
        step7SimilarProblem: {
          question: 'Phân tích $9x^2 - 25$ thành nhân tử.',
          hint: 'Viết $9x^2 = (3x)^2$ và $25 = 5^2$.',
          answer: '$(3x - 5)(3x + 5)$',
          solution: '$9x^2 - 25 = (3x)^2 - 5^2 = (3x - 5)(3x + 5)$.',
        },
        createdAt: new Date().toISOString(),
      };
    }
  }

  // Factoring A^3 x^3 +- B^3
  const sumDiffCubeMatch = norm.match(/^(\d*)\*?x\^3\s*([+-])\s*(\d+)$/i);
  if (sumDiffCubeMatch && !norm.includes('=')) {
    const a3 = sumDiffCubeMatch[1] ? Number(sumDiffCubeMatch[1]) : 1;
    const op = sumDiffCubeMatch[2];
    const b3 = Number(sumDiffCubeMatch[3]);
    const a = Math.round(Math.cbrt(a3));
    const b = Math.round(Math.cbrt(b3));
    if (a ** 3 === a3 && b ** 3 === b3) {
      const aLatex = a === 1 ? 'x' : `${a}x`;
      const opp = op === '+' ? '-' : '+';
      const quad = `${a * a === 1 ? '' : a * a}x^2 ${opp} ${a * b === 1 ? '' : a * b}x + ${b * b}`;
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Phân tích tổng/hiệu hai lập phương',
        difficulty,
        step1Analysis: `Đa thức có dạng ${op === '+' ? 'tổng' : 'hiệu'} hai lập phương với $A = ${aLatex}, B = ${b}$.`,
        step2Knowledge: [
          {
            name: op === '+' ? 'Tổng hai lập phương' : 'Hiệu hai lập phương',
            latex:
              op === '+'
                ? 'A^3 + B^3 = (A + B)(A^2 - AB + B^2)'
                : 'A^3 - B^3 = (A - B)(A^2 + AB + B^2)',
            reason: 'Phân tích đa thức bậc 3 thành tích.',
          },
        ],
        step3Transformations: [
          `${a3 === 1 ? '' : a3}x^3 ${op} ${b3} = (${aLatex})^3 ${op} ${b}^3`,
          `= (${aLatex} ${op} ${b})((${aLatex})^2 ${opp} ${aLatex}\\cdot ${b} + ${b}^2)`,
          `= (${aLatex} ${op} ${b})(${quad})`,
        ],
        step4Explanations: [
          {
            line: `Viết dưới dạng lập phương $(${aLatex})^3 ${op} ${b}^3$`,
            explanation: `Vì $${a}^3 = ${a3}$ và $${b}^3 = ${b3}$.`,
          },
          {
            line: `Nhân tử thứ hai là bình phương thiếu $(${quad})$`,
            explanation: 'Chú ý không có hệ số $2$ trước tích $AB$, và dấu của $AB$ ngược với dấu ở ngoặc đầu.',
          },
        ],
        step5Conclusion: `Vậy $${a3 === 1 ? '' : a3}x^3 ${op} ${b3} = (${aLatex} ${op} ${b})(${quad})$.`,
        step6QuickTip:
          'Nhắc lại quy tắc dấu: Ngoặc nhỏ giữ nguyên dấu đề bài, ngoặc lớn có hạng tử giữa ĐỔI dấu!',
        step7SimilarProblem: {
          question: `Phân tích $8x^3 ${op === '+' ? '-' : '+'} 27$ thành nhân tử.`,
          hint: 'Viết $8x^3 = (2x)^3$ và $27 = 3^3$.',
          answer:
            op === '+'
              ? '$(2x - 3)(4x^2 + 6x + 9)$'
              : '$(2x + 3)(4x^2 - 6x + 9)$',
          solution: `$8x^3 ${op === '+' ? '-' : '+'} 27 = (2x ${op === '+' ? '-' : '+'} 3)(4x^2 ${op === '+' ? '+' : '-'} 6x + 9)$.`,
        },
        createdAt: new Date().toISOString(),
      };
    }
  }

  return null;
}

// ---------- 5. Solver for Equations (Linear, Quadratic, Radical) ----------

function parseQuadraticSide(side: string): { a: number; b: number; c: number } | null {
  const s = side
    .replace(/\s+/g, '')
    .replace(/([+-])/g, ' $1')
    .trim();
  if (!s) return null;
  const tokens = s.split(/\s+/).filter(Boolean);
  let a = 0;
  let b = 0;
  let c = 0;

  for (const tok of tokens) {
    if (tok.includes('x^2')) {
      const m = tok.match(/^([+-]?\d*)\*?x\^2$/);
      if (!m) return null;
      const k = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
      a += k;
    } else if (tok.includes('x')) {
      const m = tok.match(/^([+-]?\d*)\*?x$/);
      if (!m) return null;
      const k = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
      b += k;
    } else {
      const num = Number(tok);
      if (Number.isNaN(num)) return null;
      c += num;
    }
  }
  return { a, b, c };
}

function trySolveEquation(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);
  if (!norm.includes('=') || norm.includes('y')) return null;

  const parts = norm.split('=');
  if (parts.length !== 2) return null;
  const left = parts[0].trim();
  const right = parts[1].trim();

  // Radical equation: sqrt(ax + b) = c
  const radEqConst = left.match(
    /^sqrt\(\s*([+-]?\d*)\s*\*?\s*x\s*([+-]\s*\d+)?\s*\)$/i
  );
  if (radEqConst && /^-?\d+$/.test(right)) {
    const aStr = radEqConst[1].replace(/\s/g, '');
    const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
    const b = radEqConst[2] ? Number(radEqConst[2].replace(/\s/g, '')) : 0;
    const c = Number(right);
    if (a === 0) return null;

    const exprLatex = `${a === 1 ? '' : a === -1 ? '-' : a}x${b === 0 ? '' : b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`}`;

    if (c < 0) {
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Giải phương trình chứa căn',
        difficulty,
        step1Analysis: `Phương trình có dạng $\\sqrt{A} = ${c}$ với vế phải âm ($${c} < 0$).`,
        step2Knowledge: [
          {
            name: 'Tính chất không âm của căn bậc hai số học',
            latex: '\\sqrt{A} \\ge 0 \\quad (\\forall A \\ge 0)',
            reason: 'Căn bậc hai số học luôn không âm nên không thể bằng số âm.',
          },
        ],
        step3Transformations: [
          `\\sqrt{${exprLatex}} \\ge 0 \\text{ (với mọi } x \\text{ thỏa ĐKXĐ)}`,
          `\\text{Mà vế phải } ${c} < 0 \\implies \\text{Phương trình vô nghiệm}`,
        ],
        step4Explanations: [
          {
            line: 'Nhận xét dấu hai vế',
            explanation: `Vế trái $\\sqrt{${exprLatex}} \\ge 0$ trong khi vế phải bằng $${c} < 0$, nên không tồn tại giá trị $x$ nào thỏa mãn.`,
          },
        ],
        step5Conclusion: 'Vậy phương trình đã cho vô nghiệm ($S = \\varnothing$).',
        step6QuickTip:
          'Mẹo bẫy thi vào 10: Luôn nhìn dấu vế phải trước khi bình phương! Nếu vế phải âm thì kết luận vô nghiệm ngay.',
        step7SimilarProblem: {
          question: 'Giải phương trình $\\sqrt{2x - 1} = 5$.',
          hint: 'Đặt ĐKXĐ $x \\ge \\frac{1}{2}$ rồi bình phương hai vế.',
          answer: '$x = 13$',
          solution: 'ĐKXĐ: $x \\ge \\frac{1}{2}$. Bình phương hai vế: $2x - 1 = 25 \\iff 2x = 26 \\iff x = 13$ (nhận).',
        },
        createdAt: new Date().toISOString(),
      };
    }

    const bound = makeFrac(-b, a);
    const sol = makeFrac(c * c - b, a);
    const solLatex = fracToLatex(sol);
    const boundLatex = fracToLatex(bound);

    return {
      id: `tut-${Date.now()}`,
      problemText: raw,
      mathType: 'Giải phương trình chứa căn',
      difficulty,
      step1Analysis: `Phương trình có dạng $\\sqrt{A} = B$ với $B = ${c} \\ge 0$. Cần đặt ĐKXĐ cho biểu thức dưới dấu căn, sau đó bình phương hai vế.`,
      step2Knowledge: [
        {
          name: 'Phương trình chứa căn cơ bản',
          latex: '\\sqrt{A} = c \\;(c \\ge 0) \\iff A = c^2',
          reason: 'Bình phương hai vế không âm cho phương trình tương đương.',
        },
      ],
      step3Transformations: [
        `\\text{ĐKXĐ: } ${exprLatex} \\ge 0 \\iff x ${a > 0 ? '\\ge' : '\\le'} ${boundLatex}`,
        `\\sqrt{${exprLatex}} = ${c} \\iff ${exprLatex} = ${c}^2`,
        `${exprLatex} = ${c * c}`,
        `${a === 1 ? '' : a === -1 ? '-' : a}x = ${c * c - b}`,
        `x = ${solLatex} \\quad (\\text{thỏa mãn ĐKXĐ})`,
      ],
      step4Explanations: [
        {
          line: `ĐKXĐ: $x ${a > 0 ? '\\ge' : '\\le'} ${boundLatex}$`,
          explanation: 'Đảm bảo biểu thức dưới dấu căn có nghĩa.',
        },
        {
          line: `Bình phương hai vế: $${exprLatex} = ${c * c}$`,
          explanation: `Vì hai vế đều không âm nên bình phương hai vế được phương trình bậc nhất tương đương.`,
        },
        {
          line: `Giải được $x = ${solLatex}$`,
          explanation: `Thay kiểm tra: $${exprLatex} = ${c * c} \\implies \\sqrt{${c * c}} = ${c}$ (đúng).`,
        },
      ],
      step5Conclusion: `Vậy phương trình có nghiệm duy nhất $x = ${solLatex}$.`,
      step6QuickTip: 'Nhớ thử lại giá trị vừa tìm vào biểu thức trong căn để chắc chắn không sai số.',
      step7SimilarProblem: {
        question: `Giải phương trình $\\sqrt{3x + 4} = 5$.`,
        hint: 'Bình phương hai vế được $3x + 4 = 25$.',
        answer: '$x = 7$',
        solution: 'ĐKXĐ: $x \\ge -\\frac{4}{3}$. Bình phương: $3x + 4 = 25 \\iff 3x = 21 \\iff x = 7$ (thỏa mãn).',
      },
      createdAt: new Date().toISOString(),
    };
  }

  // Polynomial equation: linear or quadratic
  const L = parseQuadraticSide(left);
  const R = parseQuadraticSide(right);
  if (!L || !R) return null;

  const a = L.a - R.a;
  const b = L.b - R.b;
  const c = L.c - R.c;

  // Linear equation: bx + c = 0
  if (a === 0) {
    if (b === 0) {
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Giải phương trình bậc nhất',
        difficulty,
        step1Analysis: 'Chuyển toàn bộ các hạng tử sang một vế để thu gọn.',
        step2Knowledge: [
          {
            name: 'Phương trình dạng $0x + c = 0$',
            latex: '0x = -c',
            reason: 'Nếu $c = 0$ phương trình nghiệm đúng với mọi $x$; nếu $c \\ne 0$ phương trình vô nghiệm.',
          },
        ],
        step3Transformations: [`0x = ${-c}`],
        step4Explanations: [
          {
            line: `$0x = ${-c}$`,
            explanation: c === 0 ? 'Hai vế luôn bằng nhau với mọi $x$.' : 'Vế trái luôn bằng $0$ trong khi vế phải khác $0$.',
          },
        ],
        step5Conclusion: c === 0 ? 'Phương trình có vô số nghiệm $x \\in \\mathbb{R}$.' : 'Phương trình vô nghiệm ($S = \\varnothing$).',
        step6QuickTip: 'Luôn kiểm tra kỹ dấu khi chuyển vế các hạng tử.',
        step7SimilarProblem: {
          question: 'Giải phương trình $3x - 9 = 0$.',
          hint: 'Chuyển $-9$ sang vế phải.',
          answer: '$x = 3$',
          solution: '$3x = 9 \\iff x = 3$.',
        },
        createdAt: new Date().toISOString(),
      };
    }

    const sol = makeFrac(-c, b);
    const solLatex = fracToLatex(sol);
    return {
      id: `tut-${Date.now()}`,
      problemText: raw,
      mathType: 'Giải phương trình bậc nhất một ẩn',
      difficulty,
      step1Analysis: `Đưa phương trình về dạng chuẩn $ax + b = 0$ bằng cách chuyển các hạng tử chứa $x$ về vế trái, hằng số về vế phải.`,
      step2Knowledge: [
        {
          name: 'Giải phương trình bậc nhất',
          latex: 'ax + b = 0 \\;(a \\ne 0) \\iff x = -\\frac{b}{a}',
          reason: 'Quy tắc chuyển vế và chia hai vế cho hệ số khác $0$.',
        },
      ],
      step3Transformations: [
        `${b === 1 ? '' : b === -1 ? '-' : b}x ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = 0`,
        `${b === 1 ? '' : b === -1 ? '-' : b}x = ${-c}`,
        `x = ${solLatex}`,
      ],
      step4Explanations: [
        {
          line: `Thu gọn thành $${b}x = ${-c}$`,
          explanation: 'Gộp các hạng tử đồng dạng ở hai vế.',
        },
        {
          line: `Chia hai vế cho $${b}$`,
          explanation: `Tìm được $x = ${solLatex}$.`,
        },
      ],
      step5Conclusion: `Vậy tập nghiệm của phương trình là $S = \\left\\{${solLatex}\\right\\}$.`,
      step6QuickTip: 'Chuyển vế nhớ đổi dấu; kiểm tra lại bằng cách thay nghiệm vào phương trình ban đầu.',
      step7SimilarProblem: {
        question: 'Giải phương trình $4x - 12 = 0$.',
        hint: 'Chuyển $-12$ sang vế phải rồi chia cho $4$.',
        answer: '$x = 3$',
        solution: '$4x = 12 \\iff x = 3$.',
      },
      createdAt: new Date().toISOString(),
    };
  }

  // Quadratic equation: ax^2 + bx + c = 0
  const delta = b * b - 4 * a * c;
  const stdEq = `${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${b === 0 ? '' : b > 0 ? `+ ${b === 1 ? '' : b}x` : `- ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`} ${c === 0 ? '' : c > 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = 0`;

  const transformations: string[] = [
    `\\text{Phương trình dạng chuẩn: } ${stdEq}`,
    `\\text{Hệ số: } a = ${a},\\; b = ${b},\\; c = ${c}`,
    `\\Delta = b^2 - 4ac = (${b})^2 - 4 \\cdot (${a}) \\cdot (${c}) = ${b * b} - (${4 * a * c}) = ${delta}`,
  ];

  const explanations: { line: string; explanation: string }[] = [
    {
      line: `Xác định $a = ${a}, b = ${b}, c = ${c}$`,
      explanation: 'Chuyển hết sang vế trái để xác định đúng dấu các hệ số.',
    },
    {
      line: `Tính $\\Delta = ${delta}$`,
      explanation: 'Áp dụng công thức biệt thức $\\Delta = b^2 - 4ac$.',
    },
  ];

  let conclusion = '';
  if (delta < 0) {
    transformations.push(`\\text{Vì } \\Delta = ${delta} < 0 \\implies \\text{Phương trình vô nghiệm}`);
    explanations.push({
      line: `$\\Delta < 0$`,
      explanation: 'Phương trình bậc hai không có nghiệm thực nào.',
    });
    conclusion = 'Vậy phương trình đã cho vô nghiệm ($S = \\varnothing$).';
  } else if (delta === 0) {
    const x0 = makeFrac(-b, 2 * a);
    const x0Latex = fracToLatex(x0);
    transformations.push(
      `\\text{Vì } \\Delta = 0 \\implies \\text{PT có nghiệm kép } x_1 = x_2 = -\\frac{b}{2a} = -\\frac{${b}}{2 \\cdot (${a})} = ${x0Latex}`
    );
    explanations.push({
      line: `$x_1 = x_2 = ${x0Latex}$`,
      explanation: 'Khi $\\Delta = 0$, phương trình có nghiệm kép.',
    });
    conclusion = `Vậy phương trình có nghiệm kép $x_1 = x_2 = ${x0Latex}$.`;
  } else {
    const fD = factorSquare(delta);
    const sqrtDeltaLatex =
      fD.rem === 1
        ? `${fD.out}`
        : fD.out === 1
        ? `\\sqrt{${fD.rem}}`
        : `${fD.out}\\sqrt{${fD.rem}}`;
    transformations.push(`\\sqrt{\\Delta} = \\sqrt{${delta}} = ${sqrtDeltaLatex}`);

    let x1Latex = '';
    let x2Latex = '';
    if (fD.rem === 1) {
      const r1 = makeFrac(-b + fD.out, 2 * a);
      const r2 = makeFrac(-b - fD.out, 2 * a);
      x1Latex = fracToLatex(r1);
      x2Latex = fracToLatex(r2);
      transformations.push(
        `x_1 = \\frac{-b + \\sqrt{\\Delta}}{2a} = \\frac{${-b} + ${fD.out}}{${2 * a}} = ${x1Latex}`,
        `x_2 = \\frac{-b - \\sqrt{\\Delta}}{2a} = \\frac{${-b} - ${fD.out}}{${2 * a}} = ${x2Latex}`
      );
    } else {
      const gAll = gcd(gcd(Math.abs(b), fD.out), Math.abs(2 * a));
      const signDen = a < 0 ? -1 : 1;
      const bDiv = (-b * signDen) / gAll;
      const outDiv = fD.out / gAll;
      const denDiv = Math.abs(2 * a) / gAll;
      const outPart = outDiv === 1 ? `\\sqrt{${fD.rem}}` : `${outDiv}\\sqrt{${fD.rem}}`;
      const numPlus = bDiv === 0 ? outPart : `${bDiv} + ${outPart}`;
      const numMinus = bDiv === 0 ? `-${outPart}` : `${bDiv} - ${outPart}`;
      x1Latex = denDiv === 1 ? numPlus : `\\frac{${numPlus}}{${denDiv}}`;
      x2Latex = denDiv === 1 ? numMinus : `\\frac{${numMinus}}{${denDiv}}`;
      transformations.push(
        `x_1 = \\frac{${-b} + ${sqrtDeltaLatex}}{${2 * a}} = ${x1Latex}`,
        `x_2 = \\frac{${-b} - ${sqrtDeltaLatex}}{${2 * a}} = ${x2Latex}`
      );
    }

    const sumViet = fracToLatex(makeFrac(-b, a));
    const prodViet = fracToLatex(makeFrac(c, a));
    transformations.push(
      `\\text{Kiểm tra Vi-ét: } x_1 + x_2 = ${sumViet},\\; x_1 x_2 = ${prodViet}`
    );

    explanations.push({
      line: `Tính hai nghiệm $x_1 = ${x1Latex}$ và $x_2 = ${x2Latex}$`,
      explanation: 'Áp dụng công thức nghiệm $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ và rút gọn tối giản.',
    });
    conclusion = `Vậy phương trình có 2 nghiệm phân biệt $x_1 = ${x1Latex}$ và $x_2 = ${x2Latex}$.`;
  }

  return {
    id: `tut-${Date.now()}`,
    problemText: raw,
    mathType: 'Giải phương trình bậc hai một ẩn',
    difficulty,
    step1Analysis: `Đây là phương trình bậc hai một ẩn $ax^2 + bx + c = 0$ ($a = ${a} \\ne 0$). Ta tính biệt thức $\\Delta$ để xác định số nghiệm và tìm nghiệm chính xác.`,
    step2Knowledge: [
      {
        name: 'Công thức nghiệm phương trình bậc hai',
        latex: '\\Delta = b^2 - 4ac; \\qquad x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
        reason: 'Tìm nghiệm chính xác cho mọi phương trình bậc hai.',
      },
      {
        name: 'Hệ thức Vi-ét',
        latex: 'x_1 + x_2 = -\\frac{b}{a}; \\quad x_1 x_2 = \\frac{c}{a}',
        reason: 'Dùng để kiểm tra lại kết quả hai nghiệm.',
      },
    ],
    step3Transformations: transformations,
    step4Explanations: explanations,
    step5Conclusion: conclusion,
    step6QuickTip:
      'Mẹo nhẩm nhanh: Nếu $a + b + c = 0$ thì PT có 1 nghiệm $x_1 = 1$, nghiệm kia $x_2 = \\frac{c}{a}$. Nếu $a - b + c = 0$ thì $x_1 = -1$, $x_2 = -\\frac{c}{a}$!',
    step7SimilarProblem: {
      question: 'Giải phương trình $x^2 - 7x + 12 = 0$.',
      hint: 'Tính $\\Delta = (-7)^2 - 4\\cdot 1\\cdot 12 = 1$.',
      answer: '$x_1 = 4, x_2 = 3$',
      solution: '$\\Delta = 49 - 48 = 1 > 0 \\implies x_1 = \\frac{7+1}{2} = 4, x_2 = \\frac{7-1}{2} = 3$.',
    },
    createdAt: new Date().toISOString(),
  };
}

// ---------- 6. Solver for System of 2 Linear Equations ----------

function parseLinearXY(eq: string): { a: number; b: number; c: number } | null {
  const parts = eq.split('=');
  if (parts.length !== 2) return null;
  const parseSide = (s: string) => {
    const cleaned = s.replace(/\s+/g, '').replace(/([+-])/g, ' $1').trim();
    const toks = cleaned.split(/\s+/).filter(Boolean);
    let a = 0;
    let b = 0;
    let c = 0;
    for (const t of toks) {
      if (t.includes('x')) {
        const m = t.match(/^([+-]?\d*)\*?x$/i);
        if (!m) return null;
        a += m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
      } else if (t.includes('y')) {
        const m = t.match(/^([+-]?\d*)\*?y$/i);
        if (!m) return null;
        b += m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
      } else {
        const v = Number(t);
        if (Number.isNaN(v)) return null;
        c += v;
      }
    }
    return { a, b, c };
  };

  const L = parseSide(parts[0]);
  const R = parseSide(parts[1]);
  if (!L || !R) return null;
  return {
    a: L.a - R.a,
    b: L.b - R.b,
    c: R.c - L.c,
  };
}

function trySolveSystem(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw).replace(/[{}]/g, '');
  const eqs = norm
    .split(/[;\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.includes('='));
  if (eqs.length !== 2) return null;

  const e1 = parseLinearXY(eqs[0]);
  const e2 = parseLinearXY(eqs[1]);
  if (!e1 || !e2) return null;

  const D = e1.a * e2.b - e2.a * e1.b;
  const Dx = e1.c * e2.b - e2.c * e1.b;
  const Dy = e1.a * e2.c - e2.a * e1.c;

  const fmtEq = (a: number, b: number, c: number) =>
    `${a === 1 ? '' : a === -1 ? '-' : a}x ${b >= 0 ? `+ ${b === 1 ? '' : b}` : `- ${Math.abs(b) === 1 ? '' : Math.abs(b)}`}y = ${c}`;

  const eq1Latex = fmtEq(e1.a, e1.b, e1.c);
  const eq2Latex = fmtEq(e2.a, e2.b, e2.c);

  if (D === 0) {
    const isInf = Dx === 0 && Dy === 0;
    return {
      id: `tut-${Date.now()}`,
      problemText: raw,
      mathType: 'Giải hệ hai phương trình bậc nhất hai ẩn',
      difficulty,
      step1Analysis: `Hệ phương trình gồm hai phương trình đường thẳng $(1): ${eq1Latex}$ và $(2): ${eq2Latex}$.`,
      step2Knowledge: [
        {
          name: 'Phương pháp cộng đại số',
          latex: '\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}',
          reason: 'Khử một ẩn bằng cách cân bằng hệ số.',
        },
      ],
      step3Transformations: [
        `\\begin{cases} ${eq1Latex} \\\\ ${eq2Latex} \\end{cases}`,
        `\\text{Tính định thức hệ số } D = a_1 b_2 - a_2 b_1 = (${e1.a})(${e2.b}) - (${e2.a})(${e1.b}) = 0`,
      ],
      step4Explanations: [
        {
          line: 'Hai phương trình có cặp hệ số $(a_1, b_1)$ và $(a_2, b_2)$ tỉ lệ nhau',
          explanation: isInf
            ? 'Cả hệ số tự do cũng tỉ lệ nên hai phương trình trùng nhau (vô số nghiệm).'
            : 'Hệ số tự do không cùng tỉ lệ nên hai đường thẳng song song (vô nghiệm).',
        },
      ],
      step5Conclusion: isInf
        ? 'Hệ phương trình có vô số nghiệm.'
        : 'Hệ phương trình vô nghiệm.',
      step6QuickTip:
        'Kiểm tra nhanh tỉ số $\\frac{a_1}{a_2}, \\frac{b_1}{b_2}, \\frac{c_1}{c_2}$ để đoán ngay số nghiệm!',
      step7SimilarProblem: {
        question: 'Giải hệ phương trình: $3x + 2y = 7;\\; x - 2y = 1$.',
        hint: 'Cộng từng vế hai phương trình để khử $y$.',
        answer: '$(x; y) = (2; \\frac{1}{2})$',
        solution: 'Cộng hai phương trình: $4x = 8 \\iff x = 2$. Thay vào $2 - 2y = 1 \\iff y = \\frac{1}{2}$.',
      },
      createdAt: new Date().toISOString(),
    };
  }

  const xSol = makeFrac(Dx, D);
  const ySol = makeFrac(Dy, D);
  const xLatex = fracToLatex(xSol);
  const yLatex = fracToLatex(ySol);

  // Build explicit elimination steps eliminating y
  const lcmY = Math.abs(e1.b * e2.b) / gcd(Math.abs(e1.b), Math.abs(e2.b)) || 1;
  const m1 = e1.b !== 0 ? lcmY / Math.abs(e1.b) : 1;
  const m2 = e2.b !== 0 ? lcmY / Math.abs(e2.b) : 1;
  const sameSignY = e1.b * e2.b > 0;

  const elimA = m1 * e1.a + (sameSignY ? -m2 * e2.a : m2 * e2.a);
  const elimC = m1 * e1.c + (sameSignY ? -m2 * e2.c : m2 * e2.c);

  const transformations: string[] = [
    `\\begin{cases} ${eq1Latex} \\; (1) \\\\ ${eq2Latex} \\; (2) \\end{cases}`,
  ];

  if (e1.b !== 0 && e2.b !== 0) {
    if (m1 > 1 || m2 > 1) {
      transformations.push(
        `\\text{Nhân PT (1) với } ${m1},\\; \\text{PT (2) với } ${m2}:\\quad \\begin{cases} ${fmtEq(m1 * e1.a, m1 * e1.b, m1 * e1.c)} \\\\ ${fmtEq(m2 * e2.a, m2 * e2.b, m2 * e2.c)} \\end{cases}`
      );
    }
    transformations.push(
      `\\text{${sameSignY ? 'Trừ' : 'Cộng'} từng vế hai phương trình để khử } y:\\quad ${elimA}x = ${elimC} \\iff x = ${xLatex}`
    );
  } else {
    transformations.push(`\\text{Tìm trực tiếp } x = ${xLatex}`);
  }

  transformations.push(
    `\\text{Thay } x = ${xLatex} \\text{ vào PT (1): } ${e1.a}\\cdot (${xLatex}) + ${e1.b}y = ${e1.c} \\iff y = ${yLatex}`
  );

  return {
    id: `tut-${Date.now()}`,
    problemText: raw,
    mathType: 'Giải hệ hai phương trình bậc nhất hai ẩn',
    difficulty,
    step1Analysis: `Hệ hai phương trình bậc nhất hai ẩn $x, y$. Ta dùng phương pháp cộng đại số để khử ẩn $y$ trước, tìm $x$, rồi thế ngược lại để tìm $y$.`,
    step2Knowledge: [
      {
        name: 'Phương pháp cộng đại số',
        latex: '\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}',
        reason: 'Nhân hai phương trình với số thích hợp để hệ số của $y$ bằng nhau hoặc đối nhau.',
      },
    ],
    step3Transformations: transformations,
    step4Explanations: [
      {
        line: 'Cân bằng hệ số của $y$',
        explanation: sameSignY
          ? 'Hai hệ số của $y$ cùng dấu nên ta TRỪ từng vế hai phương trình.'
          : 'Hai hệ số của $y$ trái dấu nên ta CỘNG từng vế hai phương trình.',
      },
      {
        line: `Tìm được $x = ${xLatex}$`,
        explanation: 'Giải phương trình bậc nhất một ẩn thu được.',
      },
      {
        line: `Thế vào phương trình đầu tìm $y = ${yLatex}$`,
        explanation: 'Thử lại vào cả (1) và (2) đều thỏa mãn.',
      },
    ],
    step5Conclusion: `Vậy hệ phương trình có nghiệm duy nhất $(x; y) = \\left(${xLatex};\\; ${yLatex}\\right)$.`,
    step6QuickTip:
      'Mẹo: Luôn ưu tiên khử ẩn nào có cặp hệ số đối nhau (ví dụ $+y$ và $-y$) hoặc có bội chung nhỏ nhất bé nhất!',
    step7SimilarProblem: {
      question: 'Giải hệ phương trình: $2x + y = 7;\\; x - y = 2$.',
      hint: 'Cộng vế theo vế hai phương trình vì hệ số của $y$ là $+1$ và $-1$.',
      answer: '$(x; y) = (3; 1)$',
      solution: 'Cộng 2 PT: $3x = 9 \\iff x = 3$. Thay vào $3 - y = 2 \\iff y = 1$.',
    },
    createdAt: new Date().toISOString(),
  };
}

// ---------- 7. Solver for Linear Function y = ax + b ----------

function trySolveLinearFunction(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);
  const m = norm.match(/^y\s*=\s*([+-]?\d*)\*?x\s*([+-]\s*\d+)?$/i);
  if (!m) return null;

  const aStr = m[1].replace(/\s/g, '');
  const a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : Number(aStr);
  const b = m[2] ? Number(m[2].replace(/\s/g, '')) : 0;
  if (a === 0 || Number.isNaN(a) || Number.isNaN(b)) return null;

  const xInt = makeFrac(-b, a);
  const xIntLatex = fracToLatex(xInt);
  const oaVal = makeFrac(Math.abs(b), Math.abs(a));
  const obVal = Math.abs(b);
  const area = mulFrac(mulFrac(makeFrac(1, 2), oaVal), makeFrac(obVal, 1));
  const lineLatex = `y = ${a === 1 ? '' : a === -1 ? '-' : a}x${b === 0 ? '' : b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`}`;

  const transformations = [
    `\\text{Xét hàm số } ${lineLatex} \\text{ có } a = ${a} \\ne 0,\\; b = ${b}`,
    a > 0
      ? `\\text{Vì } a = ${a} > 0 \\implies \\text{Hàm số đồng biến trên } \\mathbb{R}`
      : `\\text{Vì } a = ${a} < 0 \\implies \\text{Hàm số nghịch biến trên } \\mathbb{R}`,
    `\\text{Giao điểm với } Oy \\; (x = 0):\\; y = ${b} \\implies B(0; ${b}) \\implies OB = |${b}| = ${obVal}`,
    `\\text{Giao điểm với } Ox \\; (y = 0):\\; ${a}x + ${b} = 0 \\iff x = ${xIntLatex} \\implies A\\left(${xIntLatex}; 0\\right) \\implies OA = ${fracToLatex(oaVal)}`,
  ];

  if (b !== 0) {
    transformations.push(
      `\\text{Diện tích } \\triangle OAB = \\frac{1}{2} OA \\cdot OB = \\frac{1}{2} \\cdot ${fracToLatex(oaVal)} \\cdot ${obVal} = ${fracToLatex(area)}\\text{ (đvdt)}`
    );
  }

  return {
    id: `tut-${Date.now()}`,
    problemText: raw,
    mathType: 'Khảo sát hàm số bậc nhất & Đồ thị',
    difficulty,
    step1Analysis: `Phân tích đầy đủ hàm số bậc nhất $${lineLatex}$: chiều biến thiên, tọa độ giao điểm với hai trục tọa độ $Ox, Oy$ và diện tích tam giác tạo bởi đường thẳng với hai trục.`,
    step2Knowledge: [
      {
        name: 'Tính chất hàm số bậc nhất',
        latex: 'y = ax + b \\;(a \\ne 0):\\; a > 0 \\text{ đồng biến},\\; a < 0 \\text{ nghịch biến}',
        reason: 'Hệ số góc $a$ quyết định chiều biến thiên của hàm số.',
      },
      {
        name: 'Diện tích tam giác tạo với 2 trục',
        latex: 'S_{\\triangle OAB} = \\frac{1}{2} OA \\cdot OB = \\frac{1}{2} \\left|-\\frac{b}{a}\\right| \\cdot |b|',
        reason: 'Vì $\\triangle OAB$ vuông tại gốc tọa độ $O$.',
      },
    ],
    step3Transformations: transformations,
    step4Explanations: [
      {
        line: `Hệ số $a = ${a}$`,
        explanation: a > 0 ? 'Hệ số $a > 0$ nên đồ thị đi lên từ trái sang phải (đồng biến).' : 'Hệ số $a < 0$ nên đồ thị đi xuống từ trái sang phải (nghịch biến).',
      },
      {
        line: `Tìm giao điểm $B(0; ${b})$ và $A(${xIntLatex}; 0)$`,
        explanation: 'Cho $x = 0$ để tìm giao điểm với trục tung $Oy$, cho $y = 0$ để tìm giao điểm với trục hoành $Ox$.',
      },
      ...(b !== 0
        ? [
            {
              line: `Tính diện tích $S_{\\triangle OAB} = ${fracToLatex(area)}$`,
              explanation: 'Luôn lấy giá trị tuyệt đối của hoành độ $A$ và tung độ $B$ để tính độ dài đoạn thẳng.',
            },
          ]
        : []),
    ],
    step5Conclusion: `Đồ thị là đường thẳng đi qua $A(${xIntLatex}; 0)$ và $B(0; ${b})$, hàm số ${a > 0 ? 'đồng biến' : 'nghịch biến'} trên $\\mathbb{R}$${b !== 0 ? `, tạo với hai trục tọa độ tam giác có diện tích bằng $${fracToLatex(area)}$ đvdt` : ''}.`,
    step6QuickTip:
      'Mẹo: Đường thẳng bất kỳ song song với đường thẳng này đều có dạng $y = ' + (a === 1 ? '' : a === -1 ? '-' : a) + 'x + b\'$ với $b\' \\ne ' + b + '$.',
    step7SimilarProblem: {
      question: 'Tìm diện tích tam giác tạo bởi đường thẳng $y = 2x - 6$ và hai trục tọa độ.',
      hint: 'Tìm giao điểm với $Ox$ là $(3; 0)$ và $Oy$ là $(0; -6)$.',
      answer: '$9$ (đvdt)',
      solution: '$OA = 3, OB = |-6| = 6 \\implies S = \\frac{1}{2}\\cdot 3\\cdot 6 = 9$ (đvdt).',
    },
    createdAt: new Date().toISOString(),
  };
}

// ---------- 8. Solver for Right Triangle Geometry ----------

function trySolveRightTriangle(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw);
  const abM = norm.match(/\bAB\s*=\s*(\d+(?:\.\d+)?)/i);
  const acM = norm.match(/\bAC\s*=\s*(\d+(?:\.\d+)?)/i);
  const bcM = norm.match(/\bBC\s*=\s*(\d+(?:\.\d+)?)/i);

  const AB = abM ? Number(abM[1]) : null;
  const AC = acM ? Number(acM[1]) : null;
  const BC = bcM ? Number(bcM[1]) : null;

  const count = [AB, AC, BC].filter((v) => v !== null && v > 0).length;
  if (count < 2) return null;

  let ab = AB ?? 0;
  let ac = AC ?? 0;
  let bc = BC ?? 0;

  let pytagoSteps: string[] = [];
  if (AB && AC) {
    bc = Math.sqrt(ab * ab + ac * ac);
    pytagoSteps = [
      `BC^2 = AB^2 + AC^2 = ${ab}^2 + ${ac}^2 = ${ab * ab + ac * ac}`,
      `\\implies BC = \\sqrt{${ab * ab + ac * ac}} ${Number.isInteger(bc) ? `= ${bc}` : `\\approx ${bc.toFixed(2)}`}`,
    ];
  } else if (AB && BC && BC > AB) {
    ac = Math.sqrt(bc * bc - ab * ab);
    pytagoSteps = [
      `AC^2 = BC^2 - AB^2 = ${bc}^2 - ${ab}^2 = ${bc * bc - ab * ab}`,
      `\\implies AC = \\sqrt{${bc * bc - ab * ab}} ${Number.isInteger(ac) ? `= ${ac}` : `\\approx ${ac.toFixed(2)}`}`,
    ];
  } else if (AC && BC && BC > AC) {
    ab = Math.sqrt(bc * bc - ac * ac);
    pytagoSteps = [
      `AB^2 = BC^2 - AC^2 = ${bc}^2 - ${ac}^2 = ${bc * bc - ac * ac}`,
      `\\implies AB = \\sqrt{${bc * bc - ac * ac}} ${Number.isInteger(ab) ? `= ${ab}` : `\\approx ${ab.toFixed(2)}`}`,
    ];
  } else {
    return null;
  }

  const ah = (ab * ac) / bc;
  const bh = (ab * ab) / bc;
  const ch = (ac * ac) / bc;
  const sinB = ac / bc;
  const fmt = (v: number) => (Number.isInteger(v) ? `${v}` : `${Number(v.toFixed(3))}`);

  return {
    id: `tut-${Date.now()}`,
    problemText: raw,
    mathType: 'Hệ thức lượng & Tỉ số lượng giác trong tam giác vuông',
    difficulty,
    step1Analysis: `Xét $\\triangle ABC$ vuông tại $A$ (đường cao $AH$). Biết 2 cạnh, ta tìm cạnh còn lại bằng định lý Pytago, sau đó áp dụng hệ thức lượng để tính đường cao $AH$, hai hình chiếu $BH, CH$ và tỉ số lượng giác $\\sin B$.`,
    step2Knowledge: [
      {
        name: 'Định lý Pytago',
        latex: 'BC^2 = AB^2 + AC^2',
        reason: 'Tính cạnh thứ ba của tam giác vuông.',
      },
      {
        name: 'Hệ thức lượng tam giác vuông',
        latex: 'AB \\cdot AC = BC \\cdot AH; \\quad AB^2 = BH \\cdot BC; \\quad AC^2 = CH \\cdot BC',
        reason: 'Tính đường cao $AH$ và hai hình chiếu $BH, CH$.',
      },
    ],
    step3Transformations: [
      ...pytagoSteps,
      `AH = \\frac{AB \\cdot AC}{BC} = \\frac{${fmt(ab)} \\cdot ${fmt(ac)}}{${fmt(bc)}} = ${fmt(ah)}`,
      `BH = \\frac{AB^2}{BC} = \\frac{${fmt(ab)}^2}{${fmt(bc)}} = ${fmt(bh)}; \\quad CH = \\frac{AC^2}{BC} = ${fmt(ch)}`,
      `\\sin B = \\frac{AC}{BC} = \\frac{${fmt(ac)}}{${fmt(bc)}} = ${fmt(sinB)}`,
    ],
    step4Explanations: [
      {
        line: 'Áp dụng định lý Pytago',
        explanation: 'Cạnh huyền $BC$ luôn là cạnh lớn nhất trong tam giác vuông tại $A$.',
      },
      {
        line: `Tính đường cao $AH = ${fmt(ah)}$`,
        explanation: 'Dùng công thức diện tích $AB \\cdot AC = BC \\cdot AH$.',
      },
      {
        line: `Tính hình chiếu $BH = ${fmt(bh)}, CH = ${fmt(ch)}$`,
        explanation: 'Kiểm tra lại $BH + CH = BC$ để xác nhận phép tính đúng.',
      },
    ],
    step5Conclusion: `Các đại lượng tìm được: $AB = ${fmt(ab)}, AC = ${fmt(ac)}, BC = ${fmt(bc)}, AH = ${fmt(ah)}, BH = ${fmt(bh)}, CH = ${fmt(ch)}, \\sin B \\approx ${fmt(sinB)}$.`,
    step6QuickTip:
      'Mẹo kiểm tra ngay: Luôn cộng thử $BH + CH$, nếu đúng bằng $BC$ và $AH^2 = BH \\cdot CH$ thì bài giải chính xác 100%!',
    step7SimilarProblem: {
      question: 'Cho $\\triangle ABC$ vuông tại $A$, $AB = 9, AC = 12$. Tính $BC$ và đường cao $AH$.',
      hint: 'Dùng Pytago tính $BC = 15$, rồi $AH = \\frac{AB \\cdot AC}{BC}$.',
      answer: '$BC = 15,\\; AH = 7{,}2$',
      solution: '$BC = \\sqrt{9^2 + 12^2} = 15$; $AH = \\frac{9 \\cdot 12}{15} = 7{,}2$.',
    },
    createdAt: new Date().toISOString(),
  };
}

// ---------- 9. Curated Classic Algebraic Radical Simplification Matcher ----------

function trySolveAlgebraicRadical(raw: string, difficulty: ExerciseLevel): TutorSolution | null {
  const norm = normalizeInput(raw).toLowerCase().replace(/\s+/g, '');

  // Pattern: (x - k^2) / (sqrt(x) +- k)
  const diffSqX = norm.match(/^\(?x-(\d+)\)?\/\(sqrt\(x\)([+-])(\d+)\)$/);
  if (diffSqX) {
    const k2 = Number(diffSqX[1]);
    const op = diffSqX[2];
    const k = Number(diffSqX[3]);
    if (k * k === k2) {
      const opp = op === '+' ? '-' : '+';
      const dkxd = op === '+' ? 'x \\ge 0' : `x \\ge 0, x \\ne ${k2}`;
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Rút gọn biểu thức chứa căn',
        difficulty,
        step1Analysis: `Biểu thức có tử thức $x - ${k2}$ chứa $x = (\\sqrt{x})^2$ và ${k2} = ${k}^2$. Ta phân tích tử thức theo hằng đẳng thức hiệu hai bình phương để rút gọn với mẫu.`,
        step2Knowledge: [
          {
            name: 'Hiệu hai bình phương với biến căn',
            latex: 'x - k^2 = (\\sqrt{x} - k)(\\sqrt{x} + k) \\quad (x \\ge 0)',
            reason: 'Phân tích tử thức thành tích để triệt tiêu nhân tử chung với mẫu.',
          },
        ],
        step3Transformations: [
          `\\text{ĐKXĐ: } ${dkxd}`,
          `\\frac{x - ${k2}}{\\sqrt{x} ${op} ${k}} = \\frac{(\\sqrt{x})^2 - ${k}^2}{\\sqrt{x} ${op} ${k}}`,
          `= \\frac{(\\sqrt{x} - ${k})(\\sqrt{x} + ${k})}{\\sqrt{x} ${op} ${k}}`,
          `= \\sqrt{x} ${opp} ${k}`,
        ],
        step4Explanations: [
          {
            line: `ĐKXĐ: $${dkxd}$`,
            explanation: 'Cần $x \\ge 0$ để $\\sqrt{x}$ có nghĩa và mẫu khác $0$.',
          },
          {
            line: `Phân tích tử $x - ${k2} = (\\sqrt{x} - ${k})(\\sqrt{x} + ${k})$`,
            explanation: 'Áp dụng hằng đẳng thức $a^2 - b^2 = (a-b)(a+b)$ với $a = \\sqrt{x}, b = ' + k + '$.',
          },
          {
            line: `Rút gọn còn $\\sqrt{x} ${opp} ${k}$`,
            explanation: `Chia cả tử và mẫu cho biểu thức $(\\sqrt{x} ${op} ${k}) \\ne 0$.`,
          },
        ],
        step5Conclusion: `Với $${dkxd}$, biểu thức rút gọn bằng $\\sqrt{x} ${opp} ${k}$.`,
        step6QuickTip:
          'Dạng này xuất hiện rất nhiều trong câu rút gọn thi vào 10. Luôn nhớ $x = (\\sqrt{x})^2$ khi $x \\ge 0$!',
        step7SimilarProblem: {
          question: `Rút gọn $\\frac{x - ${(k + 1) ** 2}}{\\sqrt{x} - ${k + 1}}$ với $x \\ge 0, x \\ne ${(k + 1) ** 2}$.`,
          hint: `Phân tích $x - ${(k + 1) ** 2} = (\\sqrt{x} - ${k + 1})(\\sqrt{x} + ${k + 1})$.`,
          answer: `$\\sqrt{x} + ${k + 1}$`,
          solution: `$\\frac{(\\sqrt{x} - ${k + 1})(\\sqrt{x} + ${k + 1})}{\\sqrt{x} - ${k + 1}} = \\sqrt{x} + ${k + 1}$.`,
        },
        createdAt: new Date().toISOString(),
      };
    }
  }

  // Pattern: (x*sqrt(x) +- k^3) / (sqrt(x) +- k)
  const cubeX = norm.match(/^\(?x\*?sqrt\(x\)([+-])(\d+)\)?\/\(sqrt\(x\)([+-])(\d+)\)$/);
  if (cubeX && cubeX[1] === cubeX[3]) {
    const op = cubeX[1];
    const k3 = Number(cubeX[2]);
    const k = Number(cubeX[4]);
    if (k ** 3 === k3) {
      const opp = op === '+' ? '-' : '+';
      const dkxd = op === '+' ? 'x \\ge 0' : `x \\ge 0, x \\ne ${k * k}`;
      const res = `x ${opp} ${k === 1 ? '' : k}\\sqrt{x} + ${k * k}`;
      return {
        id: `tut-${Date.now()}`,
        problemText: raw,
        mathType: 'Rút gọn biểu thức chứa căn (HĐT bậc 3)',
        difficulty,
        step1Analysis: `Tử thức có dạng $x\\sqrt{x} ${op} ${k3} = (\\sqrt{x})^3 ${op} ${k}^3$. Dùng hằng đẳng thức tổng/hiệu hai lập phương để rút gọn.`,
        step2Knowledge: [
          {
            name: op === '+' ? 'Tổng hai lập phương' : 'Hiệu hai lập phương',
            latex:
              op === '+'
                ? 'a^3 + b^3 = (a + b)(a^2 - ab + b^2)'
                : 'a^3 - b^3 = (a - b)(a^2 + ab + b^2)',
            reason: 'Phân tích $x\\sqrt{x} \\pm k^3$ thành tích.',
          },
        ],
        step3Transformations: [
          `\\text{ĐKXĐ: } ${dkxd}`,
          `\\frac{x\\sqrt{x} ${op} ${k3}}{\\sqrt{x} ${op} ${k}} = \\frac{(\\sqrt{x})^3 ${op} ${k}^3}{\\sqrt{x} ${op} ${k}}`,
          `= \\frac{(\\sqrt{x} ${op} ${k})(${res})}{\\sqrt{x} ${op} ${k}} = ${res}`,
        ],
        step4Explanations: [
          {
            line: `Viết $x\\sqrt{x} = (\\sqrt{x})^3$`,
            explanation: 'Vì với $x \\ge 0$ thì $(\\sqrt{x})^3 = (\\sqrt{x})^2 \\cdot \\sqrt{x} = x\\sqrt{x}$.',
          },
          {
            line: `Áp dụng hằng đẳng thức bậc 3 rồi rút gọn`,
            explanation: `Chia cả tử và mẫu cho $(\\sqrt{x} ${op} ${k}) \\ne 0$.`,
          },
        ],
        step5Conclusion: `Với $${dkxd}$, kết quả rút gọn là $${res}$.`,
        step6QuickTip:
          'Mỗi khi thấy $x\\sqrt{x} \\pm \\text{số}$ trong bài rút gọn lớp 9, hãy nghĩ ngay tới hằng đẳng thức bậc 3!',
        step7SimilarProblem: {
          question: 'Rút gọn $\\frac{x\\sqrt{x} + 8}{\\sqrt{x} + 2}$ với $x \\ge 0$.',
          hint: 'Viết $x\\sqrt{x} + 8 = (\\sqrt{x})^3 + 2^3$.',
          answer: '$x - 2\\sqrt{x} + 4$',
          solution: '$\\frac{(\\sqrt{x} + 2)(x - 2\\sqrt{x} + 4)}{\\sqrt{x} + 2} = x - 2\\sqrt{x} + 4$.',
        },
        createdAt: new Date().toISOString(),
      };
    }
  }

  return null;
}

// ---------- Main Exported Tutor Entry Point ----------

export interface TutorSamplePrompt {
  label: string;
  problem: string;
  mathType: string;
}

export const TUTOR_SAMPLES: TutorSamplePrompt[] = [
  {
    label: 'Rút gọn tổng căn đồng dạng',
    problem: 'sqrt(48) - 2*sqrt(27) + sqrt(12)',
    mathType: 'Tính / Rút gọn biểu thức chứa căn',
  },
  {
    label: 'Khử căn lồng nhau',
    problem: 'sqrt(7 - 4*sqrt(3))',
    mathType: 'Tính / Rút gọn biểu thức chứa căn',
  },
  {
    label: 'Hằng đẳng thức √(A²)=|A|',
    problem: 'sqrt((2 - sqrt(5))^2)',
    mathType: 'Tính / Rút gọn biểu thức chứa căn',
  },
  {
    label: 'Trục căn thức ở mẫu',
    problem: '4 / (sqrt(5) - 1)',
    mathType: 'Trục căn thức ở mẫu',
  },
  {
    label: 'Tìm ĐKXĐ của căn thức',
    problem: 'sqrt(10 - 5x)',
    mathType: 'Tìm điều kiện xác định',
  },
  {
    label: 'Giải phương trình chứa căn',
    problem: 'sqrt(4x - 8) = 6',
    mathType: 'Giải phương trình',
  },
  {
    label: 'Giải phương trình bậc hai',
    problem: 'x^2 - 5x + 6 = 0',
    mathType: 'Giải phương trình',
  },
  {
    label: 'Giải hệ phương trình',
    problem: '2x + y = 5; x - y = 1',
    mathType: 'Giải hệ phương trình',
  },
  {
    label: 'Khai triển hằng đẳng thức',
    problem: '(2x + 3)^2',
    mathType: 'Hằng đẳng thức & Phân tích đa thức',
  },
  {
    label: 'Hàm số bậc nhất',
    problem: 'y = 2x - 4',
    mathType: 'Hàm số bậc nhất & Đồ thị',
  },
  {
    label: 'Hình học tam giác vuông',
    problem: 'Tam giác ABC vuông tại A, AB = 6, AC = 8',
    mathType: 'Hình học tam giác vuông',
  },
  {
    label: 'Rút gọn phân thức chứa căn',
    problem: '(x - 9) / (sqrt(x) + 3)',
    mathType: 'Rút gọn biểu thức chứa biến',
  },
];

export function solveWithTutor(
  problemText: string,
  selectedType: string,
  difficulty: ExerciseLevel
): { solution: TutorSolution | null; error?: string } {
  const trimmed = problemText.trim();
  if (!trimmed) {
    return { solution: null, error: 'Vui lòng nhập đề bài toán cần giải.' };
  }

  // Try specialized solvers in clean priority order (or guided by selectedType)
  const attempts: (() => TutorSolution | null)[] = [];

  if (selectedType === 'Tìm điều kiện xác định') {
    attempts.push(() => trySolveCondition(trimmed, difficulty));
  } else if (selectedType === 'Giải hệ phương trình') {
    attempts.push(() => trySolveSystem(trimmed, difficulty));
  } else if (selectedType === 'Hàm số bậc nhất & Đồ thị') {
    attempts.push(() => trySolveLinearFunction(trimmed, difficulty));
  } else if (selectedType === 'Hình học tam giác vuông') {
    attempts.push(() => trySolveRightTriangle(trimmed, difficulty));
  } else if (selectedType === 'Trục căn thức ở mẫu') {
    attempts.push(() => trySolveRationalize(trimmed, difficulty));
  } else if (selectedType === 'Hằng đẳng thức & Phân tích đa thức') {
    attempts.push(() => trySolveIdentity(trimmed, difficulty));
  }

  // General auto-detection pipeline
  attempts.push(
    () => trySolveSystem(trimmed, difficulty),
    () => trySolveRightTriangle(trimmed, difficulty),
    () => trySolveLinearFunction(trimmed, difficulty),
    () => trySolveEquation(trimmed, difficulty),
    () => trySolveRadicalAbsSquare(trimmed, difficulty),
    () => trySolveNestedRadical(trimmed, difficulty),
    () => trySolveRationalize(trimmed, difficulty),
    () => trySolveAlgebraicRadical(trimmed, difficulty),
    () => trySolveCondition(trimmed, difficulty),
    () => trySolveIdentity(trimmed, difficulty),
    () => trySolveRadicalSum(trimmed, difficulty)
  );

  for (const fn of attempts) {
    const res = fn();
    if (res) {
      return { solution: res };
    }
  }

  return {
    solution: null,
    error:
      'Gia sư chưa nhận diện được đúng cú pháp của biểu thức này. Bạn hãy thử dùng các nút chèn nhanh hoặc nhập theo mẫu chuẩn (VD: `sqrt(48) - 2*sqrt(27)`, `sqrt(2x - 6)`, `x^2 - 5x + 6 = 0`, `2x + y = 5; x - y = 1`, `4 / (sqrt(5) - 1)`, `y = 2x - 4`, `AB = 6, AC = 8`) để đảm bảo kết quả chính xác tuyệt đối!',
  };
}
