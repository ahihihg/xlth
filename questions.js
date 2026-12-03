// Ngân hàng câu hỏi trắc nghiệm Xử lý tín hiệu (IT4172 - HUST)
// Đã đối chiếu, giải kiểm chứng toán học 100% toàn bộ 81 câu hỏi duy nhất từ bộ đề.

window.CHAPTERS = [
  {
    id: 1,
    shortTitle: 'Chương 1',
    title: 'Tín hiệu rời rạc & Lấy mẫu',
    subtitle: 'Phân loại tín hiệu, năng lượng, phép biến đổi thời gian, lấy mẫu Nyquist & hiện tượng trùm phổ',
    color: '#2563eb',
    icon: 'wave',
  },
  {
    id: 2,
    shortTitle: 'Chương 2',
    title: 'Hệ thống LTI & Tổng chập',
    subtitle: 'Tuyến tính, bất biến, nhân quả, ổn định BIBO, ghép nối tiếp/song song & tính tổng chập',
    color: '#0d9488',
    icon: 'blocks',
  },
  {
    id: 3,
    shortTitle: 'Chương 3',
    title: 'Biến đổi Z & Hàm truyền đạt',
    subtitle: 'Biến đổi Z hai phía, miền hội tụ ROC, hàm truyền đạt H(z), điểm cực & tính ổn định',
    color: '#7c3aed',
    icon: 'zplane',
  },
  {
    id: 4,
    shortTitle: 'Chương 4',
    title: 'Biến đổi Fourier (DTFT, DFT)',
    subtitle: 'Phổ tín hiệu rời rạc, tính chất dịch thời gian, đáp ứng tần số, đáp ứng xác lập & DFT',
    color: '#d97706',
    icon: 'spectrum',
  },
  {
    id: 5,
    shortTitle: 'Chương 5',
    title: 'Bộ lọc số (Lý tưởng & FIR)',
    subtitle: 'Bộ lọc lý tưởng pha không (LP, HP, BP, BS), bộ lọc FIR loại I–IV & lọc nhiễu băng hẹp',
    color: '#dc2626',
    icon: 'filter',
  },
];

window.QUESTIONS = [
  // =========================================================================
  // CHƯƠNG 1: TÍN HIỆU RỜI RẠC & LẤY MẪU (19 câu)
  // =========================================================================
  {
    id: 'C1-01',
    source: 'Thi Quá trình (#c1dd58)',
    chapter: 1,
    topic: 'Khái niệm cơ bản',
    question: 'Mối quan hệ giữa tín hiệu và thông tin là gì?',
    options: [
      'Không có đáp án nào đúng',
      'Thông tin và tín hiệu đều được biểu diễn dưới dạng vật lý cụ thể',
      'Tín hiệu là biểu hiện vật lý của thông tin',
      'Thông tin là biểu diễn vật lý của tín hiệu',
    ],
    correct: 2,
    explanation:
      'Theo định nghĩa cơ bản trong Xử lý tín hiệu: **Thông tin** là nội dung trừu tượng cần truyền đạt, còn **tín hiệu** là **biểu hiện vật lý của thông tin** (ví dụ: điện áp, dòng điện, sóng âm, sóng ánh sáng thay đổi theo thời gian hoặc không gian để mang thông tin).',
  },
  {
    id: 'C1-02',
    source: 'Thi Quá trình (#c93d39)',
    chapter: 1,
    topic: 'Phân loại tín hiệu',
    question: 'Tín hiệu có dạng biểu diễn sau đây là tín hiệu gì?',
    diagram: 'continuousSine',
    options: [
      'Tín hiệu số',
      'Tín hiệu rời rạc',
      'Tín hiệu lượng tử hóa',
      'Tín hiệu liên tục',
    ],
    correct: 3,
    explanation:
      'Quan sát đồ thị thấy đường cong trơn liền nét theo cả hai trục: trục hoành (thời gian $t$) nhận giá trị liên tục trên đoạn $[0, 100]\\text{ s}$ và trục tung (biên độ) nhận giá trị liên tục trên $[-1, 1]\\text{ V}$. Do đó đây là **tín hiệu liên tục** (tín hiệu tương tự / analog).',
  },
  {
    id: 'C1-03',
    source: 'Thi Quá trình (#7e79ae)',
    chapter: 1,
    topic: 'Năng lượng & Công suất',
    question: 'Năng lượng của tín hiệu $x(n) = A e^{j\\omega_0 n}$ (với $A \\neq 0$) sẽ là:',
    options: [
      '$A^2$',
      '$\\infty$',
      '$0$',
      '$A$',
    ],
    correct: 1,
    explanation:
      'Năng lượng của tín hiệu rời rạc được tính theo công thức: $$E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2$$ Với $x(n) = A e^{j\\omega_0 n}$, ta có $|e^{j\\omega_0 n}| = 1 \\Rightarrow |x(n)|^2 = |A|^2 = A^2$ với mọi $n$. Khi lấy tổng trên toàn trục $n \\in (-\\infty, +\\infty)$: $$E_x = \\sum_{n=-\\infty}^{\\infty} A^2 = \\infty$$ **Lưu ý tránh bẫy:** $A^2$ là **công suất trung bình** ($P_x = A^2$), không phải năng lượng!',
  },
  {
    id: 'C1-04',
    source: 'Mã đề 02 - Câu 7',
    chapter: 1,
    topic: 'Năng lượng & Công suất',
    question: 'Năng lượng của tín hiệu $x(n) = \\begin{cases} 1/2, & n \\ge 0 \\\\ 0, & n < 0 \\end{cases}$ sẽ là:',
    options: [
      '$\\infty$',
      '$1$',
      '$\\dfrac{1}{2}$',
      '$0$',
    ],
    correct: 0,
    explanation:
      'Áp dụng công thức tính năng lượng tín hiệu rời rạc: $$E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = \\sum_{n=0}^{\\infty} \\left(\\frac{1}{2}\\right)^2 = \\sum_{n=0}^{\\infty} \\frac{1}{4} = \\infty$$ Vì tổng vô hạn các số hạng dương không đổi bằng $\\frac{1}{4}$ phân kỳ ra vô cùng. (Đây là tín hiệu công suất với $P_x = \\frac{1}{8}$.)',
  },
  {
    id: 'C1-05',
    source: 'Thi Quá trình (#9bd76b)',
    chapter: 1,
    topic: 'Tín hiệu hàm mũ phức',
    question: 'Xác định pha của tín hiệu rời rạc sau: $x(n) = a^n$ với $a = r e^{j\\Phi}$, $r$ là một số thực dương.',
    options: [
      '$\\tan^{-1}(n\\Phi)$',
      '$n\\Phi$',
      '$\\Phi$',
      '$\\tan(n\\Phi)$',
    ],
    correct: 1,
    explanation:
      'Thay $a = r e^{j\\Phi}$ vào biểu thức $x(n)$: $$x(n) = a^n = \\left(r e^{j\\Phi}\\right)^n = r^n e^{j(n\\Phi)}$$ Do $r > 0 \\Rightarrow r^n > 0$ chính là mô-đun (biên độ) của $x(n)$, nên góc pha (argument) của tín hiệu $x(n)$ là: $$\\arg\\{x(n)\\} = n\\Phi$$',
  },
  {
    id: 'C1-06',
    source: 'Mã đề 02 - Câu 8',
    chapter: 1,
    topic: 'Tín hiệu cơ bản',
    question: 'Tín hiệu $x(n) = \\delta(n-2) + \\delta(n-3)$ là tín hiệu nào sau đây?',
    options: [
      '$u(n-2) - u(n-4)$',
      '$u(n-2) - u(n-5)$',
      '$u(n) - u(n-4)$',
      '$u(n) - u(n-3)$',
    ],
    correct: 0,
    explanation:
      'Nhắc lại hàm bước nhảy đơn vị: $u(n - k) = 1$ với $n \\ge k$ và bằng $0$ với $n < k$.<br>• $u(n-2) = 1$ tại $n = 2, 3, 4, 5, \\dots$<br>• $u(n-4) = 1$ tại $n = 4, 5, 6, \\dots$<br>Lấy hiệu hai tín hiệu sẽ triệt tiêu mọi mẫu từ $n = 4$ trở đi, chỉ còn lại giá trị $1$ tại $n = 2$ và $n = 3$: $$u(n-2) - u(n-4) = \\delta(n-2) + \\delta(n-3)$$',
  },
  {
    id: 'C1-07',
    source: 'Thi Quá trình (#aed4df)',
    chapter: 1,
    topic: 'Phép biến đổi thời gian',
    question: 'Cho tín hiệu $x(n)$ và $y(n)$ có dạng đồ thị như hình vẽ. Xác định mối quan hệ giữa 2 tín hiệu $x(n)$ và $y(n)$:',
    diagram: 'shiftLeftPlots',
    options: [
      '$y(n) = x(1-n)$',
      '$y(n) = x(n+1)$',
      '$x(n) = y(n-1)$',
      '$y(n) = x(n-1)$',
    ],
    correct: 1,
    explanation:
      'Đọc các mẫu khác 0 từ đồ thị:<br>• $x(n)$: $x(-1)=1, x(0)=1, x(1)=1, x(2)=2, x(3)=3$.<br>• $y(n)$: $y(-2)=1, y(-1)=1, y(0)=1, y(1)=2, y(2)=3$.<br>Ta thấy $y(n)$ là kết quả dịch toàn bộ đồ thị $x(n)$ **sang trái 1 mẫu** (sớm hơn 1 mẫu). Kiểm tra tại $n = 2$: $y(2) = 3 = x(3) = x(2+1)$. Vậy **$y(n) = x(n+1)$**.<br>*(Ghi chú: Về mặt đại số $x(n) = y(n-1)$ cũng tương đương khi đặt $m = n+1$, nhưng đáp án chuẩn trong ngân hàng đề biểu diễn $y(n)$ theo $x(n)$ là $y(n) = x(n+1)$.)*',
  },
  {
    id: 'C1-08',
    source: 'Thi Quá trình (#dcd0)',
    chapter: 1,
    topic: 'Phép biến đổi thời gian',
    question: 'Cho tín hiệu $x(n)$ và $y(n)$ có dạng đồ thị như hình vẽ. Xác định mối quan hệ giữa 2 tín hiệu $x(n)$ và $y(n)$:',
    diagram: 'flipShiftPlots',
    options: [
      '$y(n) = x(1-n)$',
      '$y(n) = x(n+1)$',
      '$x(n) = y(n-1)$',
      '$y(n) = x(n-1)$',
    ],
    correct: 0,
    explanation:
      'Đọc các mẫu từ đồ thị:<br>• $x(n)$: $x(-1)=1, x(0)=1, x(1)=1, x(2)=2, x(3)=3$.<br>• $y(n)$: $y(-2)=3, y(-1)=2, y(0)=1, y(1)=1, y(2)=1$.<br>Tín hiệu $y(n)$ bị **đảo ngược trục thời gian** so với $x(n)$ rồi dịch phải 1 đơn vị. Kiểm tra trực tiếp công thức $y(n) = x(1-n)$:<br>• $n = -2 \\Rightarrow y(-2) = x(1 - (-2)) = x(3) = 3$ (Đúng)<br>• $n = -1 \\Rightarrow y(-1) = x(2) = 2$ (Đúng)<br>• $n = 2 \\Rightarrow y(2) = x(-1) = 1$ (Đúng).',
  },
  {
    id: 'C1-09',
    source: 'Thi Quá trình (#2ef990)',
    chapter: 1,
    topic: 'Lấy mẫu tín hiệu',
    question: 'Cho tín hiệu analog có phương trình sau: $x_a(t) = 2\\sin(120\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 360\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:',
    options: [
      '$2\\sin(3\\pi n)$',
      '$6\\sin(3\\pi n)$',
      '$6\\sin\\left(\\dfrac{\\pi n}{3}\\right)$',
      '$2\\sin\\left(\\dfrac{\\pi n}{3}\\right)$',
    ],
    correct: 3,
    explanation:
      'Quá trình lấy mẫu với tần số $F_s$ thay biến thời gian liên tục $t = n T_s = \\dfrac{n}{F_s}$ vào $x_a(t)$ (biên độ giữ nguyên): $$x(n) = x_a\\left(\\frac{n}{F_s}\\right) = 2\\sin\\left(120\\pi \\cdot \\frac{n}{360}\\right) = 2\\sin\\left(\\frac{\\pi n}{3}\\right)$$',
  },
  {
    id: 'C1-10',
    source: 'Thi Quá trình (#dc45c6)',
    chapter: 1,
    topic: 'Chu kỳ tín hiệu rời rạc',
    question: 'Cho tín hiệu analog có phương trình sau: $x_a(t) = 2\\sin(120\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 360\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. $x(n)$ tuần hoàn với chu kỳ:',
    options: [
      '8 mẫu',
      '4 mẫu',
      '6 mẫu',
      '2 mẫu',
    ],
    correct: 2,
    explanation:
      'Sau khi lấy mẫu: $x(n) = 2\\sin\\left(\\dfrac{\\pi}{3} n\\right)$, có tần số góc chuẩn hóa $\\omega_0 = \\dfrac{\\pi}{3}$ hay tần số chuẩn hóa: $$f_0 = \\frac{\\omega_0}{2\\pi} = \\frac{1}{6} = \\frac{k}{N}$$ Vì $\\frac{1}{6}$ đã tối giản nên chu kỳ cơ sở của $x(n)$ là **$N = 6$ mẫu**.',
  },
  {
    id: 'C1-11',
    source: 'Mã đề 02 - Câu 3',
    chapter: 1,
    topic: 'Lấy mẫu tín hiệu',
    question: 'Cho tín hiệu Analog có phương trình sau $x_a(t) = 2\\cos(60\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 240\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:',
    options: [
      '$2\\cos\\left(\\dfrac{\\pi n}{4}\\right)$',
      '$2\\cos(4\\pi n)$',
      '$4\\cos(4\\pi n)$',
      '$4\\cos\\left(\\dfrac{\\pi n}{4}\\right)$',
    ],
    correct: 0,
    explanation:
      'Thay $t = \\dfrac{n}{F_s} = \\dfrac{n}{240}$ vào $x_a(t)$: $$x(n) = 2\\cos\\left(60\\pi \\cdot \\frac{n}{240}\\right) = 2\\cos\\left(\\frac{\\pi n}{4}\\right)$$',
  },
  {
    id: 'C1-12',
    source: 'Mã đề 02 - Câu 1',
    chapter: 1,
    topic: 'Chu kỳ tín hiệu rời rạc',
    question: 'Cho tín hiệu tương tự $x_a(t) = 2\\sin(50\\pi t)$. Tín hiệu $x(n)$ là tín hiệu được lấy mẫu từ $x_a(t)$ với tần số lấy mẫu $F_s = 250\\text{ Hz}$. Chu kỳ của $x(n)$ là:',
    options: [
      '8 mẫu',
      '9 mẫu',
      '10 mẫu',
      '11 mẫu',
    ],
    correct: 2,
    explanation:
      'Tần số của tín hiệu tương tự: $2\\pi F_0 = 50\\pi \\Rightarrow F_0 = 25\\text{ Hz}$.<br>Tần số chuẩn hóa sau lấy mẫu: $$f_0 = \\frac{F_0}{F_s} = \\frac{25}{250} = \\frac{1}{10}$$ Phân số $\\frac{1}{10}$ đã tối giản $\\Rightarrow$ chu kỳ của $x(n)$ là **$N = 10$ mẫu**.',
  },
  {
    id: 'C1-13',
    source: 'Thi Quá trình (#a5255c)',
    chapter: 1,
    topic: 'Định lý Nyquist - Shannon',
    question: 'Cho tín hiệu tương tự $x_a(t) = 2\\cos(50\\pi t) + 5\\sin(300\\pi t) - 3\\cos(100\\pi t)$. Hãy xác định tần số lấy mẫu Nyquist (tần số lấy mẫu Shannon) đối với tín hiệu này?',
    options: [
      '$F_s = 150\\text{ Hz}$',
      '$F_s = 300\\text{ Hz}$',
      '$F_s = 100\\text{ Hz}$',
      '$F_s = 50\\text{ Hz}$',
    ],
    correct: 1,
    explanation:
      'Xác định tần số của từng thành phần điều hòa bằng công thức $2\\pi F = \\Omega$:<br>• $2\\pi F_1 = 50\\pi \\Rightarrow F_1 = 25\\text{ Hz}$<br>• $2\\pi F_2 = 300\\pi \\Rightarrow F_2 = 150\\text{ Hz}$<br>• $2\\pi F_3 = 100\\pi \\Rightarrow F_3 = 50\\text{ Hz}$<br>Tần số cực đại trong tín hiệu là $F_{\\max} = 150\\text{ Hz}$.<br>Theo định lý lấy mẫu Nyquist–Shannon, tần số lấy mẫu Nyquist là: $$F_N = 2 F_{\\max} = 2 \\times 150 = 300\\text{ Hz}$$',
  },
  {
    id: 'C1-14',
    source: 'Mã đề 02 - Câu 2',
    chapter: 1,
    topic: 'Định lý Nyquist - Shannon',
    question: 'Một tín hiệu cảm biến có chứa các tần số có ích lên đến $50\\text{ Hz}$, vậy cần lấy mẫu tín hiệu này với tần số lấy mẫu $F_s$ là bao nhiêu để không bị mất mát thông tin hữu ích?',
    options: [
      '$F_s = 50\\text{ Hz}$',
      '$F_s = 75\\text{ Hz}$',
      '$50\\text{ Hz} < F_s < 75\\text{ Hz}$',
      '$F_s \\ge 100\\text{ Hz}$',
    ],
    correct: 3,
    explanation:
      'Để khôi phục chính xác tín hiệu mà không bị hiện tượng trùm phổ (aliasing), theo định lý lấy mẫu Nyquist–Shannon tần số lấy mẫu phải thỏa mãn: $$F_s \\ge 2 F_{\\max} = 2 \\times 50 = 100\\text{ Hz}$$',
  },
  {
    id: 'C1-15',
    source: 'Thi Quá trình (#9c274)',
    chapter: 1,
    topic: 'Đọc đồ thị tín hiệu lấy mẫu',
    question: 'Một tín hiệu hình sin được lấy mẫu với tần số lấy mẫu $F_s = 1\\text{ kHz}$ và có dạng biểu diễn sau lấy mẫu như hình vẽ. Xác định tần số của tín hiệu sin:',
    diagram: 'sampledSine50Hz',
    options: [
      '$100\\pi\\text{ Hz}$',
      '$100\\text{ Hz}$',
      '$1000\\text{ Hz}$',
      '$50\\text{ Hz}$',
    ],
    correct: 3,
    explanation:
      'Quan sát đồ thị tín hiệu rời rạc:<br>• Một chu kỳ hoàn chỉnh bắt đầu từ $n = 0$, đạt đỉnh dương tại $n = 5$, về $0$ tại $n = 10$, đạt đỉnh âm tại $n = 15$ và kết thúc chu kỳ tại $n = 20$. Vậy chu kỳ là **$N = 20$ mẫu**.<br>• Chu kỳ thời gian lấy mẫu: $T_s = \\dfrac{1}{F_s} = \\dfrac{1}{1000}\\text{ s}$.<br>• Chu kỳ thực của tín hiệu sin: $T = N \\cdot T_s = \\dfrac{20}{1000} = 0.02\\text{ s}$.<br>• Tần số của tín hiệu sin: $$F = \\frac{1}{T} = \\frac{F_s}{N} = \\frac{1000}{20} = 50\\text{ Hz}$$',
  },
  {
    id: 'C1-16',
    source: 'Thi Quá trình (#205f12)',
    chapter: 1,
    topic: 'Hiện tượng trùm phổ (Aliasing)',
    question: 'Một tín hiệu tương tự được lấy mẫu với tần số $F_s = 50\\text{ Hz}$. Giả thiết có hiện tượng trùm phổ. Vậy tần số tương tự $10\\text{ Hz}$ bị trùm phổ với tần số nào sau đây?',
    options: [
      '$50\\text{ Hz}$',
      '$45\\text{ Hz}$',
      '$60\\text{ Hz}$',
      '$35\\text{ Hz}$',
    ],
    correct: 2,
    explanation:
      'Khi lấy mẫu với tần số $F_s$, hai tần số tương tự $F_1$ và $F_2$ bị trùm phổ (alias) với nhau nếu thỏa mãn $F_2 = |k F_s \\pm F_1|$ với $k \\in \\mathbb{Z}$.<br>Với $F_1 = 10\\text{ Hz}$, $F_s = 50\\text{ Hz}$ và $k = 1$, các tần số trùm phổ là $50 - 10 = 40\\text{ Hz}$ và **$50 + 10 = 60\\text{ Hz}$**.',
  },
  {
    id: 'C1-17',
    source: 'Mã đề 02 - Câu 4',
    chapter: 1,
    topic: 'Hiện tượng trùm phổ (Aliasing)',
    question: 'Cho tín hiệu tương tự chứa các thành phần tần số lên đến $10\\text{ kHz}$. Lấy mẫu tín hiệu này ở tần số $F_s = 8\\text{ kHz}$. Thành phần tần số $F_1 = 9\\text{ kHz}$ sẽ bị trùm phổ với thành phần tần số nào sau đây?',
    options: [
      '$F_2 = 4\\text{ kHz}$',
      '$F_2 = 3\\text{ kHz}$',
      '$F_2 = 2\\text{ kHz}$',
      '$F_2 = 1\\text{ kHz}$',
    ],
    correct: 3,
    explanation:
      'Vì $F_1 = 9\\text{ kHz} > \\dfrac{F_s}{2} = 4\\text{ kHz}$ nên xảy ra hiện tượng trùm phổ. Tần số ảnh (alias) nằm trong dải cơ sở $[0, F_s/2]$ là: $$F_2 = |F_1 - k F_s| = |9 - 1 \\times 8| = 1\\text{ kHz}$$',
  },
  {
    id: 'C1-18',
    source: 'Thi Quá trình (#7ca8e8)',
    chapter: 1,
    topic: 'Hiện tượng trùm phổ (Aliasing)',
    question: 'Cho tín hiệu $x(t) = \\cos(2\\pi \\cdot 500 t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc đầu ra sẽ là tín hiệu nào dưới đây?',
    options: [
      'Không có đáp án nào đúng',
      '$s(n) = \\cos(2\\pi \\cdot 100 n)$',
      '$s(n) = \\cos(2\\pi \\cdot 0.25 n)$',
      '$s(n) = \\cos(2\\pi \\cdot 500 n)$',
    ],
    correct: 2,
    explanation:
      'Thay $t = \\dfrac{n}{F_s} = \\dfrac{n}{400}$ vào $x(t)$: $$x(n) = \\cos\\left(2\\pi \\cdot \\frac{500}{400} n\\right) = \\cos\\left(2\\pi \\cdot 1.25 n\\right) = \\cos\\left(2\\pi n + 2\\pi \\cdot 0.25 n\\right)$$ Vì $n \\in \\mathbb{Z}$ nên cộng thêm bội nguyên của $2\\pi$ không làm thay đổi giá trị $\\cos$: $$x(n) = \\cos(2\\pi \\cdot 0.25 n)$$',
  },
  {
    id: 'C1-19',
    source: 'Thi Quá trình (#e4ce95)',
    chapter: 1,
    topic: 'Hiện tượng trùm phổ (Aliasing)',
    question: 'Cho tín hiệu $x(t) = \\sin(2\\pi \\cdot 500 t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc đầu ra của tín hiệu này sẽ có dạng tương đương với tín hiệu tương tự nào dưới đây khi cùng được lấy mẫu ở tần số $F_s$?',
    options: [
      'Không có đáp án nào đúng',
      '$s = \\cos(2\\pi \\cdot 200 t)$',
      '$s = \\cos(2\\pi \\cdot 300 t)$',
      '$s = \\cos(2\\pi \\cdot 100 t)$',
    ],
    correct: 0,
    explanation:
      'Khi lấy mẫu $x(t) = \\sin(2\\pi \\cdot 500 t)$ tại $F_s = 400\\text{ Hz}$: $$x(n) = \\sin\\left(2\\pi \\cdot \\frac{500}{400} n\\right) = \\sin\\left(2\\pi n + \\frac{\\pi}{2} n\\right) = \\sin\\left(\\frac{\\pi}{2} n\\right) = \\sin\\left(2\\pi \\cdot \\frac{100}{400} n\\right)$$ Tín hiệu tương tự tương đương phải là **$\\sin(2\\pi \\cdot 100 t)$** (hàm sin, có $x(0)=0$). Cả 3 phương án kia đều là hàm **$\\cos$** (tại $n=0$ cho giá trị $1 \\neq 0$), do đó **Không có đáp án nào đúng**.',
  },

  // =========================================================================
  // CHƯƠNG 2: HỆ THỐNG LTI & TỔNG CHẬP (24 câu)
  // =========================================================================
  {
    id: 'C2-01',
    source: 'Thi Quá trình (#adcbfa)',
    chapter: 2,
    topic: 'Tính chất hệ thống',
    question: 'Đối với một hệ thống, nếu ta có $y(n)$ là đáp ứng đối với tín hiệu vào $x(n)$ còn $y(n - n_0)$ là đáp ứng với tín hiệu vào $x(n - n_0)$ với mọi $n_0$ nguyên dương (hoặc nguyên bất kỳ), thì hệ thống đó được gọi là:',
    options: [
      'Hệ thống bất biến',
      'Hệ thống ổn định',
      'Hệ thống nhân quả',
      'Hệ thống tuyến tính',
    ],
    correct: 0,
    explanation:
      'Đây chính là định nghĩa của **hệ thống bất biến theo thời gian (Time-Invariant)**: khi tín hiệu vào bị trễ đi $n_0$ mẫu thì tín hiệu ra cũng bị trễ đi đúng $n_0$ mẫu mà không làm thay đổi hình dạng.',
  },
  {
    id: 'C2-02',
    source: 'Thi Quá trình (#ea284a)',
    chapter: 2,
    topic: 'Tính tuyến tính',
    question: 'Trong các hệ thống được biểu diễn bằng phương trình vào-ra sau, hệ thống nào **không tuyến tính**?',
    options: [
      '$y(n) = x^3(n)$',
      '$y(n) = x(2n+1)$',
      '$y(n) = x(n^2+1)$',
      '$y(n) = x(n) - 2x(n-1)$',
    ],
    correct: 0,
    explanation:
      '• $y(n) = x^3(n)$ chứa phép nâng lũy thừa bậc 3 lên biên độ tín hiệu vào: $T[a x(n)] = a^3 x^3(n) \\neq a T[x(n)]$ $\\Rightarrow$ **Phi tuyến (không tuyến tính)**.<br>• Các hệ $x(2n+1)$ và $x(n^2+1)$ chỉ biến đổi **chỉ số thời gian $n$** nên vẫn thỏa mãn $T[a x_1 + b x_2] = a T[x_1] + b T[x_2]$ $\\Rightarrow$ Tuyến tính.<br>• $x(n) - 2x(n-1)$ là tổ hợp tuyến tính $\\Rightarrow$ Tuyến tính.',
  },
  {
    id: 'C2-03',
    source: 'Thi Quá trình (#ea11ce)',
    chapter: 2,
    topic: 'Tính tuyến tính',
    question: 'Cho hai hệ thống có quan hệ vào-ra lần lượt như sau:<br>• Hệ thống thứ nhất: $y(n) = x^2(n)$<br>• Hệ thống thứ hai: $y(n) = x(n^2)$<br>Phát biểu nào sau đây về hai hệ thống là đúng?',
    options: [
      'Cả hai hệ thống là phi tuyến',
      'Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính',
      'Cả hai hệ thống là tuyến tính',
      'Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến',
    ],
    correct: 1,
    explanation:
      '• **Hệ 1:** $y(n) = x^2(n)$ có bình phương biên độ: $(a x_1 + b x_2)^2 \\neq a x_1^2 + b x_2^2 \\Rightarrow$ **Phi tuyến**.<br>• **Hệ 2:** $y(n) = x(n^2)$ chỉ thay đổi chỉ số thời gian: $T[a x_1(n) + b x_2(n)] = a x_1(n^2) + b x_2(n^2) = a y_1(n) + b y_2(n) \\Rightarrow$ **Tuyến tính**.',
  },
  {
    id: 'C2-04',
    source: 'Thi Quá trình (#3ca749)',
    chapter: 2,
    topic: 'Tính tuyến tính',
    question: 'Cho hai hệ thống có quan hệ vào-ra lần lượt như sau:<br>• Hệ thống thứ nhất: $y(n) = 2x(n) + x(n-1)$<br>• Hệ thống thứ hai: $y(n) = 2x(n) + 2$<br>Phát biểu nào sau đây về hai hệ thống là đúng?',
    options: [
      'Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến',
      'Cả hai hệ thống là tuyến tính',
      'Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính',
      'Cả hai hệ thống là phi tuyến',
    ],
    correct: 0,
    explanation:
      '• **Hệ 1:** $y(n) = 2x(n) + x(n-1)$ thỏa mãn hoàn toàn tính chất xếp chồng $\\Rightarrow$ **Tuyến tính**.<br>• **Hệ 2:** $y(n) = 2x(n) + 2$ có hằng số cộng tự do $+2$. Khi $x(n) = 0$ thì $y(n) = 2 \\neq 0$, vi phạm điều kiện cần của hệ tuyến tính ($T[0] = 0$) $\\Rightarrow$ **Phi tuyến** (còn gọi là hệ affine).',
  },
  {
    id: 'C2-05',
    source: 'Mã đề 02 - Câu 9',
    chapter: 2,
    topic: 'Tính tuyến tính',
    question: 'Cho hệ thống thứ nhất: $y(n) = x(n^3)$ và hệ thống thứ hai: $y(n) = 2x(n)$. Đâu là phát biểu đúng về tính tuyến tính của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến',
      'Cả hai hệ thống là tuyến tính',
      'Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính',
      'Cả hai hệ thống là phi tuyến',
    ],
    correct: 1,
    explanation:
      '• **Hệ 1:** $T[a x_1(n) + b x_2(n)] = a x_1(n^3) + b x_2(n^3) = a y_1(n) + b y_2(n) \\Rightarrow$ **Tuyến tính** (phép lũy thừa đặt trên chỉ số $n$, không đặt trên biên độ $x$).<br>• **Hệ 2:** $y(n) = 2x(n)$ là phép khuếch đại hằng số $\\Rightarrow$ **Tuyến tính**.<br>Vậy **cả hai hệ thống đều là tuyến tính**.',
  },
  {
    id: 'C2-06',
    source: 'Thi Quá trình (#b5af5b)',
    chapter: 2,
    topic: 'Tuyến tính & Bất biến',
    question: 'Hệ thống mô tả bởi quan hệ đầu vào-ra $y(n) = x(n^3)$ là hệ thống gì?',
    options: [
      'Không tuyến tính và không bất biến',
      'Không tuyến tính và bất biến',
      'Tuyến tính và bất biến',
      'Tuyến tính và không bất biến',
    ],
    correct: 3,
    explanation:
      '• **Tuyến tính:** $T[a x_1(n) + b x_2(n)] = a x_1(n^3) + b x_2(n^3) \\Rightarrow$ **Tuyến tính**.<br>• **Bất biến:** Đưa vào tín hiệu trễ $x_1(n) = x(n - n_0)$ thu được $y_1(n) = x_1(n^3) = x(n^3 - n_0)$. Trong khi đó dịch đầu ra thu được $y(n - n_0) = x((n - n_0)^3) \\neq y_1(n) \\Rightarrow$ **Không bất biến**.',
  },
  {
    id: 'C2-07',
    source: 'Thi Quá trình (#b)',
    chapter: 2,
    topic: 'Tuyến tính & Bất biến',
    question: 'Hệ thống mô tả bởi quan hệ đầu vào-ra $y(n) = x^3(n)$ là hệ thống gì?',
    options: [
      'Không tuyến tính và không bất biến',
      'Không tuyến tính và bất biến',
      'Tuyến tính và bất biến',
      'Tuyến tính và không bất biến',
    ],
    correct: 1,
    explanation:
      '• **Tuyến tính:** Chứa lũy thừa bậc 3 của tín hiệu vào $x^3(n)$ nên **không tuyến tính**.<br>• **Bất biến:** Với đầu vào trễ $x_1(n) = x(n - n_0)$, đầu ra là $y_1(n) = x_1^3(n) = x^3(n - n_0) = y(n - n_0)$ với mọi $n_0 \\Rightarrow$ **Bất biến**.',
  },
  {
    id: 'C2-08',
    source: 'Thi Quá trình (#6cc6a1)',
    chapter: 2,
    topic: 'Tuyến tính & Bất biến',
    question: 'Hệ thống mô tả bởi quan hệ đầu vào-ra $y(n) = n x^2(n)$ là hệ thống gì?',
    options: [
      'Không tuyến tính và không bất biến',
      'Không tuyến tính và bất biến',
      'Tuyến tính và bất biến',
      'Tuyến tính và không bất biến',
    ],
    correct: 0,
    explanation:
      '• **Tuyến tính:** Chứa $x^2(n)$ nên **không tuyến tính**.<br>• **Bất biến:** Có hệ số $n$ phụ thuộc tường minh vào thời gian: với $x_1(n) = x(n-n_0)$ thì $y_1(n) = n x^2(n-n_0) \\neq (n-n_0) x^2(n-n_0) = y(n-n_0)$ nên **không bất biến**.',
  },
  {
    id: 'C2-09',
    source: 'Thi Quá trình (#5e08ae)',
    chapter: 2,
    topic: 'Tính nhân quả',
    question: 'Cho hai hệ thống TTBB có quan hệ vào-ra như sau:<br>• Hệ thống thứ nhất: $y(n) = x(n) + 3x(n-2)$<br>• Hệ thống thứ hai: $y(n) = 2x(n+1) + x(n+3)$<br>Đâu là nhận xét đúng về tính nhân quả của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là nhân quả, hệ thống thứ hai phản nhân quả',
      'Cả hai hệ thống đều không nhân quả',
      'Hệ thống thứ nhất không nhân quả, hệ thống thứ hai phản nhân quả',
      'Cả hai hệ thống đều nhân quả',
    ],
    correct: 0,
    explanation:
      '• **Hệ 1:** $y(n)$ chỉ phụ thuộc vào đầu vào hiện tại $x(n)$ và quá khứ $x(n-2)$ ($h_1(n)=0$ với $n < 0$) $\\Rightarrow$ **Nhân quả (causal)**.<br>• **Hệ 2:** $y(n)$ chỉ phụ thuộc vào các mẫu đầu vào ở tương lai $x(n+1), x(n+3)$ ($h_2(n)=0$ với $n \\ge 0$) $\\Rightarrow$ **Phản nhân quả (anti-causal)**.',
  },
  {
    id: 'C2-10',
    source: 'Mã đề 02 - Câu 10',
    chapter: 2,
    topic: 'Tính nhân quả',
    question: 'Cho hệ thống thứ nhất: $y(n) = x(n)u(n)$ và hệ thống thứ hai: $y(n) = x(n^2)$. Đâu là phát biểu đúng về tính nhân quả của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả',
      'Cả hai hệ thống là nhân quả',
      'Hệ thống thứ nhất là không nhân quả, hệ thống thứ hai là nhân quả',
      'Cả hai hệ thống là không nhân quả',
    ],
    correct: 0,
    explanation:
      '• **Hệ 1:** $y(n) = x(n)u(n)$ chỉ phụ thuộc vào $x(n)$ tại đúng thời điểm hiện tại $n$ $\\Rightarrow$ **Nhân quả**.<br>• **Hệ 2:** $y(n) = x(n^2)$. Xét tại $n = 2$: $y(2) = x(4)$ phụ thuộc vào mẫu đầu vào ở tương lai ($4 > 2$) $\\Rightarrow$ **Không nhân quả**.',
  },
  {
    id: 'C2-11',
    source: 'Mã đề 02 - Câu 11',
    chapter: 2,
    topic: 'Tính nhân quả',
    question: 'Cho hệ thống thứ nhất: $y(n) = x(n-3)$ và hệ thống thứ hai: $y(n) = x(3-n)$. Đâu là phát biểu đúng về tính nhân quả của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả',
      'Cả hai hệ thống là nhân quả',
      'Hệ thống thứ nhất là không nhân quả, hệ thống thứ hai là nhân quả',
      'Cả hai hệ thống là không nhân quả',
    ],
    correct: 0,
    explanation:
      '• **Hệ 1:** $y(n) = x(n-3)$ luôn có $n-3 < n$ với mọi $n$ (chỉ dùng quá khứ) $\\Rightarrow$ **Nhân quả**.<br>• **Hệ 2:** $y(n) = x(3-n)$. Tại $n = 0$: $y(0) = x(3)$ phụ thuộc vào mẫu tương lai ($3 > 0$) $\\Rightarrow$ **Không nhân quả**.',
  },
  {
    id: 'C2-12',
    source: 'Mã đề 02 - Câu 12',
    chapter: 2,
    topic: 'Tính ổn định BIBO',
    question: 'Cho hệ thống thứ nhất: $y(n) = x(n)u(n)$ và hệ thống thứ hai: $y(n) = \\text{sign}[x(n)]$. Đâu là phát biểu đúng về tính ổn định của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là ổn định, hệ thống thứ hai là không ổn định',
      'Cả hai hệ thống là ổn định',
      'Hệ thống thứ nhất là không ổn định, hệ thống thứ hai là ổn định',
      'Cả hai hệ thống là không ổn định',
    ],
    correct: 1,
    explanation:
      'Giả sử đầu vào bị chặn: $|x(n)| \\le M < \\infty$ với mọi $n$.<br>• **Hệ 1:** $|y(n)| = |x(n)u(n)| \\le |x(n)| \\le M < \\infty \\Rightarrow$ **Ổn định BIBO**.<br>• **Hệ 2:** Hàm dấu $\\text{sign}[x(n)] \\in \\{-1, 0, 1\\} \\Rightarrow |y(n)| \\le 1 < \\infty \\Rightarrow$ **Ổn định BIBO**.',
  },
  {
    id: 'C2-13',
    source: 'Mã đề 02 - Câu 13',
    chapter: 2,
    topic: 'Tính ổn định BIBO',
    question: 'Cho hệ thống thứ nhất: $y(n) = \\cos[x(n)]$ và hệ thống thứ hai: $y(n) = x(n)\\cos(\\omega_0 n)$. Đâu là phát biểu đúng về tính ổn định của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là ổn định, hệ thống thứ hai là không ổn định',
      'Cả hai hệ thống là ổn định',
      'Hệ thống thứ nhất là không ổn định, hệ thống thứ hai là ổn định',
      'Cả hai hệ thống là không ổn định',
    ],
    correct: 1,
    explanation:
      'Giả sử đầu vào bị chặn $|x(n)| \\le M < \\infty$:<br>• **Hệ 1:** $|y(n)| = |\\cos[x(n)]| \\le 1 < \\infty \\Rightarrow$ **Ổn định BIBO**.<br>• **Hệ 2:** $|y(n)| = |x(n)|\\cdot|\\cos(\\omega_0 n)| \\le M \\cdot 1 = M < \\infty \\Rightarrow$ **Ổn định BIBO**.',
  },
  {
    id: 'C2-14',
    source: 'Mã đề 02 - Câu 5',
    chapter: 2,
    topic: 'Tính đáp ứng từ phương trình vào-ra',
    question: 'Cho tín hiệu $x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$. Hãy xác định $y(3)$ biết $y(n)$ là tín hiệu ra của hệ thống: $$y(n) = \\frac{1}{3}[x(n+1) + x(n) + x(n-1)]$$',
    options: [
      '$y(3) = 0$',
      '$y(3) = \\dfrac{2}{3}$',
      '$y(3) = \\dfrac{5}{3}$',
      '$y(3) = 1$',
    ],
    correct: 2,
    explanation:
      'Thay $n = 3$ trực tiếp vào phương trình vào-ra: $$y(3) = \\frac{1}{3}[x(4) + x(3) + x(2)]$$ Tra định nghĩa của $x(n)$:<br>• $x(4) = 0$ (vì $4 > 3$)<br>• $x(3) = |3| = 3$<br>• $x(2) = |2| = 2$<br>Suy ra: $y(3) = \\dfrac{1}{3}(0 + 3 + 2) = \\dfrac{5}{3}$.',
  },
  {
    id: 'C2-15',
    source: 'Mã đề 02 - Câu 6',
    chapter: 2,
    topic: 'Tính đáp ứng từ phương trình vào-ra',
    question: 'Cho tín hiệu $x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$. Hãy xác định $y(1)$ biết $y(n)$ là tín hiệu ra của hệ thống tích lũy: $$y(n) = \\sum_{k=-\\infty}^{n} x(k)$$',
    options: [
      '$y(1) = 6$',
      '$y(1) = 7$',
      '$y(1) = 8$',
      '$y(1) = 9$',
    ],
    correct: 1,
    explanation:
      'Vì $x(k) = 0$ với mọi $k < -3$, tổng tích lũy tại $n = 1$ là: $$y(1) = \\sum_{k=-3}^{1} x(k) = x(-3) + x(-2) + x(-1) + x(0) + x(1)$$ $$= |-3| + |-2| + |-1| + |0| + |1| = 3 + 2 + 1 + 0 + 1 = 7$$',
  },
  {
    id: 'C2-16',
    source: 'Thi Quá trình (#ad831a)',
    chapter: 2,
    topic: 'Tính chất tổng chập',
    question: 'Tín hiệu $y(n) = x(n) * \\delta(n - M)$ là tín hiệu nào dưới đây?',
    options: [
      '$y(n) = \\delta(n - M)$',
      '$y(n) = x(n - M)$',
      '$y(n) = x(n + M)$',
      '$y(n) = x(M)$',
    ],
    correct: 1,
    explanation:
      'Theo tính chất dịch thời gian của phép tích chập với xung đơn vị $\\delta(n - M)$: $$x(n) * \\delta(n - M) = \\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - M - k) = x(n - M)$$',
  },
  {
    id: 'C2-17',
    source: 'Thi Quá trình (#a81221)',
    chapter: 2,
    topic: 'Ghép hệ thống TTBB',
    question: 'Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\delta(n) + 2\\delta(n-1)$ và $h_2(n) = 3\\delta(n) + \\delta(n-1)$ được mắc **nối tiếp**. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương:',
    options: [
      '$h(n) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$',
      '$h(n) = 4\\delta(n-1) + 3\\delta(n-2)$',
      '$h(n) = 3\\delta(n-1) + 7\\delta(n-2) + 2\\delta(n-3)$',
      '$h(n) = 4\\delta(n) + 3\\delta(n-1)$',
    ],
    correct: 0,
    explanation:
      'Hai hệ thống TTBB mắc **nối tiếp** có đáp ứng xung tương đương là **tích chập** $h(n) = h_1(n) * h_2(n)$: $$h(n) = [\\delta(n) + 2\\delta(n-1)] * [3\\delta(n) + \\delta(n-1)]$$ $$= 3\\delta(n) + \\delta(n-1) + 6\\delta(n-1) + 2\\delta(n-2) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$$',
  },
  {
    id: 'C2-18',
    source: 'Thi Quá trình (#0ee605)',
    chapter: 2,
    topic: 'Ghép hệ thống TTBB',
    question: 'Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\delta(n) + 2\\delta(n-1)$ và $h_2(n) = 3\\delta(n) + \\delta(n-1)$ được mắc **song song**. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương:',
    options: [
      '$h(n) = 4\\delta(n) + 3\\delta(n-1)$',
      '$h(n) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$',
      '$h(n) = 4\\delta(n-1) + 3\\delta(n-2)$',
      '$h(n) = 3\\delta(n-1) + 7\\delta(n-2) + 2\\delta(n-3)$',
    ],
    correct: 0,
    explanation:
      'Hai hệ thống TTBB mắc **song song** có đáp ứng xung tương đương bằng **tổng** hai đáp ứng xung: $$h(n) = h_1(n) + h_2(n) = (1+3)\\delta(n) + (2+1)\\delta(n-1) = 4\\delta(n) + 3\\delta(n-1)$$',
  },
  {
    id: 'C2-19',
    source: 'Thi Quá trình (#0ba44e)',
    chapter: 2,
    topic: 'Tính tổng chập',
    question: 'Cho hệ thống TTBB có đáp ứng xung $h(n) = 3\\delta(n) + 2\\delta(n-1)$. Với tín hiệu vào $x(n) = \\text{rect}_3(n)$, hãy tính đáp ứng $y(n)$ của hệ thống:',
    options: [
      '$y(n) = 5\\delta(n) + 3\\delta(n-1) + 5\\delta(n-2)$',
      '$y(n) = 5\\delta(n) + 3\\delta(n-1) + 3\\delta(n-2) + 5\\delta(n-3)$',
      '$y(n) = 3\\delta(n) + 5\\delta(n-1) + 3\\delta(n-2)$',
      '$y(n) = 3\\delta(n) + 5\\delta(n-1) + 5\\delta(n-2) + 2\\delta(n-3)$',
    ],
    correct: 3,
    explanation:
      'Ta có $x(n) = \\text{rect}_3(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$ (bằng $1$ tại $n = 0, 1, 2$).<br>Tính tổng chập $y(n) = x(n) * h(n) = 3x(n) + 2x(n-1)$: $$y(n) = 3[\\delta(n) + \\delta(n-1) + \\delta(n-2)] + 2[\\delta(n-1) + \\delta(n-2) + \\delta(n-3)]$$ $$= 3\\delta(n) + 5\\delta(n-1) + 5\\delta(n-2) + 2\\delta(n-3)$$',
  },
  {
    id: 'C2-20',
    source: 'Thi Quá trình (#eaccb8)',
    chapter: 2,
    topic: 'Tính tổng chập',
    question: 'Cho hệ thống TTBB có đáp ứng xung $h(n) = \\delta(n-1) + 3\\delta(n-2)$. Với tín hiệu vào $x(n) = \\delta(n) + 2\\delta(n-1) + \\delta(n-2)$, hãy tính đáp ứng $y(n)$ của hệ thống:',
    options: [
      '$y(n) = \\delta(n) + 5\\delta(n-1) + 7\\delta(n-2) + 3\\delta(n-3)$',
      '$y(n) = \\delta(n-1) + 3\\delta(n-2) + 4\\delta(n-3)$',
      '$y(n) = \\delta(n-1) + 5\\delta(n-2) + 7\\delta(n-3) + 3\\delta(n-4)$',
      '$y(n) = \\delta(n) + 3\\delta(n-1) + 4\\delta(n-2)$',
    ],
    correct: 2,
    explanation:
      'Tính $y(n) = x(n) * h(n) = x(n-1) + 3x(n-2)$:<br>• $x(n-1) = \\delta(n-1) + 2\\delta(n-2) + \\delta(n-3)$<br>• $3x(n-2) = 3\\delta(n-2) + 6\\delta(n-3) + 3\\delta(n-4)$<br>Cộng theo từng vị trí $n$: $$y(n) = \\delta(n-1) + 5\\delta(n-2) + 7\\delta(n-3) + 3\\delta(n-4)$$',
  },
  {
    id: 'C2-21',
    source: 'Mã đề 02 - Câu 14',
    chapter: 2,
    topic: 'Ghép hệ thống hỗn hợp',
    question: 'Cho các hệ thống TTBB có đáp ứng xung $h_1(n) = \\text{rect}_3(n)$, $h_2(n) = 0.5\\delta(n) + \\delta(n-1)$ và $h_3(n) = 0.5\\delta(n) + 0.5\\delta(n-1)$ được mắc như hình vẽ. Cho $x(n) = \\delta(n) + \\delta(n-2)$. Tính $y(3)$?',
    diagram: 'blockDiagramDe2Q14',
    options: [
      '$y(3) = 0.5$',
      '$y(3) = 1$',
      '$y(3) = 1.5$',
      '$y(3) = 2$',
    ],
    correct: 2,
    explanation:
      'Tìm đáp ứng xung tương đương của hệ thống:<br>• Cụm song song: $h_{23}(n) = h_2(n) + h_3(n) = \\delta(n) + 1.5\\delta(n-1)$.<br>• Ghép nối tiếp với $h_1(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$: $$h(n) = h_1(n) * h_{23}(n) = \\delta(n) + 2.5\\delta(n-1) + 2.5\\delta(n-2) + 1.5\\delta(n-3)$$ Suy ra $h(3) = 1.5$ và $h(1) = 2.5$.<br>**Lưu ý quan trọng về đề gốc (Mã đề 02):** Nếu tính đúng $y(n) = x(n)*h(n) = h(n) + h(n-2)$ thì $y(3) = h(3) + h(1) = 1.5 + 2.5 = 4$ (không có trong 4 phương án). Đáp án chính thức của Mã đề 02 chọn **C ($1.5$)** chính là giá trị $h(3) = 1.5$ (hoặc $y(5) = 1.5$) do lỗi đánh máy trong đề gốc.',
  },
  {
    id: 'C2-22',
    source: 'Mã đề 02 - Câu 15',
    chapter: 2,
    topic: 'Ghép hệ thống song song',
    question: 'Cho các hệ thống TTBB có đáp ứng xung $h_1(n) = \\dfrac{n}{2}$ với $1 \\le n \\le 2$ (và bằng $0$ với $n$ còn lại), và $h_2(n) = \\delta(n) + \\dfrac{1}{2}\\delta(n-1)$ được mắc song song như hình vẽ. Cho $x(n) = \\text{rect}_2(n)$. Tính $y(1)$?',
    diagram: 'blockDiagramDe2Q15',
    options: [
      '$y(1) = 0$',
      '$y(1) = 1$',
      '$y(1) = 2$',
      '$y(1) = 3$',
    ],
    correct: 2,
    explanation:
      '• Viết tường minh $h_1(n) = \\frac{1}{2}\\delta(n-1) + \\delta(n-2)$ và $h_2(n) = \\delta(n) + \\frac{1}{2}\\delta(n-1)$.<br>• Mắc song song: $h(n) = h_1(n) + h_2(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$.<br>• Với $x(n) = \\text{rect}_2(n) = \\delta(n) + \\delta(n-1)$, ta có: $$y(n) = x(n) * h(n) = h(n) + h(n-1)$$ • Tại $n = 1$: $y(1) = h(1) + h(0) = 1 + 1 = 2$.',
  },
  {
    id: 'C2-23',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 1)',
    chapter: 2,
    topic: 'Tính tổng chập',
    question: 'Tính tổng chập $y(n) = x(n) * h(n)$ với $x(n) = \\text{rect}_5(n)$ và $h(n) = u(n) - u(n-3)$:',
    options: [
      '$y(n) = \\{1, 2, 3, 3, 3, 2, 1\\}$ với $0 \\le n \\le 6$',
      '$y(n) = \\{1, 2, 3, 4, 3, 2, 1\\}$ với $0 \\le n \\le 6$',
      '$y(n) = \\{1, 2, 3, 3, 2, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 2, 2, 2, 2, 1\\}$ với $0 \\le n \\le 5$',
    ],
    correct: 0,
    explanation:
      '• $x(n) = \\{1, 1, 1, 1, 1\\}$ ($n = 0..4$, chiều dài $L_1 = 5$).<br>• $h(n) = u(n) - u(n-3) = \\{1, 1, 1\\}$ ($n = 0..2$, chiều dài $L_2 = 3$).<br>• Tích chập có chiều dài $L = 5 + 3 - 1 = 7$ (từ $n = 0$ đến $n = 6$), và $y(n) = x(n) + x(n-1) + x(n-2)$:<br>$y(0)=1,\\; y(1)=2,\\; y(2)=3,\\; y(3)=3,\\; y(4)=3,\\; y(5)=2,\\; y(6)=1$.<br>Kiểm tra nhanh tổng: $\\sum y(n) = 15 = 5 \\times 3$.',
  },
  {
    id: 'C2-24',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 1)',
    chapter: 2,
    topic: 'Tính tổng chập',
    question: 'Tính tổng chập $y(n) = x(n) * h(n)$ với $x(n) = \\text{rect}_3(n)$ và $h(n) = u(n) - u(n-4) + \\delta(n-2)$:',
    options: [
      '$y(n) = \\{1, 2, 3, 3, 2, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 2, 4, 4, 3, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 2, 4, 3, 2, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 3, 4, 4, 2, 1\\}$ với $0 \\le n \\le 5$',
    ],
    correct: 1,
    explanation:
      '• $x(n) = \\{1, 1, 1\\}$ ($n = 0..2$).<br>• $u(n) - u(n-4) = \\{1, 1, 1, 1\\}$ ($n = 0..3$), cộng thêm $\\delta(n-2)$ tại $n=2$ ta được $h(n) = \\{1, 1, 2, 1\\}$ ($n = 0..3$).<br>• Tính $y(n) = h(n) + h(n-1) + h(n-2)$ trên $n = 0..5$:<br>$y(0) = 1$<br>$y(1) = 1 + 1 = 2$<br>$y(2) = 2 + 1 + 1 = 4$<br>$y(3) = 1 + 2 + 1 = 4$<br>$y(4) = 0 + 1 + 2 = 3$<br>$y(5) = 0 + 0 + 1 = 1$<br>Kiểm tra tổng: $\\sum y(n) = 15 = 3 \\times 5$.',
  },

  // =========================================================================
  // CHƯƠNG 3: BIẾN ĐỔI Z & HÀM TRUYỀN ĐẠT (7 câu)
  // =========================================================================
  {
    id: 'C3-01',
    source: 'Mã đề 02 - Câu 16',
    chapter: 3,
    topic: 'Biến đổi Z của dãy hữu hạn',
    question: 'Biến đổi Z của tín hiệu $x(n) = \\{3, 5, 1, 0, 8\\}$ với $x(0) = 1$ là:',
    options: [
      '$3z^2 + 5z + 1 + 8z^{-2}$',
      '$3z^2 + 5z + 8z^{-1}$',
      '$3 + 5z^{-1} + z^{-2} + 8z^{-4}$',
      '$3 + 5z + 1 + 8z^{-2}$',
    ],
    correct: 0,
    explanation:
      'Do $x(0) = 1$ nên chỉ số các mẫu lần lượt là: $x(-2)=3$, $x(-1)=5$, $x(0)=1$, $x(1)=0$, $x(2)=8$.<br>Áp dụng định nghĩa $X(z) = \\sum_{n=-\\infty}^{\\infty} x(n) z^{-n}$: $$X(z) = 3z^{-(-2)} + 5z^{-(-1)} + 1\\cdot z^0 + 0\\cdot z^{-1} + 8z^{-2} = 3z^2 + 5z + 1 + 8z^{-2}$$',
  },
  {
    id: 'C3-02',
    source: 'Mã đề 02 - Câu 17',
    chapter: 3,
    topic: 'Biến đổi Z hai phía & ROC',
    question: 'Tín hiệu $x(n) = \\left(-\\dfrac{2}{3}\\right)^{n-1} u(n-1)$ sẽ có biến đổi Z hai phía nào sau đây?',
    options: [
      '$X(z) = \\dfrac{z}{z - 2/3},\\; |z| > 2/3$',
      '$X(z) = \\dfrac{1}{z + 2/3},\\; |z| < 2/3$',
      '$X(z) = \\dfrac{z}{z - 2/3},\\; |z| < 2/3$',
      '$X(z) = \\dfrac{1}{z + 2/3},\\; |z| > 2/3$',
    ],
    correct: 3,
    explanation:
      'Ta có cặp biến đổi Z cơ bản với tín hiệu bên phải: $$a^n u(n) \\xleftrightarrow{\\;\\mathcal{Z}\\;} \\frac{1}{1 - a z^{-1}} = \\frac{z}{z - a}, \\quad |z| > |a|$$ Với $a = -\\frac{2}{3}$: $\\left(-\\frac{2}{3}\\right)^n u(n) \\xleftrightarrow{\\mathcal{Z}} \\dfrac{z}{z + 2/3}$, miền hội tụ $|z| > \\dfrac{2}{3}$.<br>Áp dụng tính chất dịch thời gian $x(n-1) \\xleftrightarrow{\\mathcal{Z}} z^{-1} X(z)$: $$X(z) = z^{-1} \\cdot \\frac{z}{z + 2/3} = \\frac{1}{z + 2/3}, \\quad |z| > \\frac{2}{3}$$',
  },
  {
    id: 'C3-03',
    source: 'Mã đề 02 - Câu 18',
    chapter: 3,
    topic: 'Điểm cực & Tính ổn định',
    question: 'Hệ thống TTBB nhân quả có hàm truyền đạt $H(z) = \\dfrac{z}{(z - 1)\\left(z + \\frac{2}{3}\\right)}$ ổn định — Đúng hay Sai?',
    options: [
      'Đúng',
      'Sai',
    ],
    correct: 1,
    explanation:
      'Một hệ thống TTBB **nhân quả** ổn định BIBO khi và chỉ khi **tất cả các điểm cực** nằm hoàn toàn **bên trong** đường tròn đơn vị ($|p_k| < 1$).<br>Ở đây $H(z)$ có hai điểm cực là $p_1 = 1$ và $p_2 = -\\frac{2}{3}$. Vì $|p_1| = 1$ nằm ngay trên đường tròn đơn vị (ROC $|z| > 1$ không chứa đường tròn đơn vị $|z| = 1$) nên hệ thống **không ổn định** $\\Rightarrow$ **Sai**.',
  },
  {
    id: 'C3-04',
    source: 'Mã đề 02 - Câu 19',
    chapter: 3,
    topic: 'Hàm truyền đạt từ PTSP',
    question: 'Cho hệ thống TTBB nhân quả có phương trình sai phân: $$y(n) = \\frac{5}{6}y(n-1) - \\frac{1}{6}y(n-2) + x(n)$$ Hàm truyền đạt $H(z)$ của hệ thống là:',
    options: [
      '$\\dfrac{z^2}{\\left(z - \\frac{1}{2}\\right)\\left(z - \\frac{1}{3}\\right)}$',
      '$\\dfrac{z^2}{\\left(z - \\frac{1}{5}\\right)\\left(z - \\frac{1}{3}\\right)}$',
      '$\\dfrac{z^2}{(z - 1)\\left(z - \\frac{1}{4}\\right)}$',
      '$\\dfrac{z^2}{(z - 1)\\left(z - \\frac{1}{5}\\right)}$',
    ],
    correct: 0,
    explanation:
      'Biến đổi Z hai vế phương trình sai phân (điều kiện đầu bằng 0): $$Y(z)\\left(1 - \\frac{5}{6}z^{-1} + \\frac{1}{6}z^{-2}\\right) = X(z)$$ $$\\Rightarrow H(z) = \\frac{Y(z)}{X(z)} = \\frac{1}{1 - \\frac{5}{6}z^{-1} + \\frac{1}{6}z^{-2}} = \\frac{z^2}{z^2 - \\frac{5}{6}z + \\frac{1}{6}} = \\frac{z^2}{\\left(z - \\frac{1}{2}\\right)\\left(z - \\frac{1}{3}\\right)}$$',
  },
  {
    id: 'C3-05',
    source: 'Mã đề 02 - Câu 20',
    chapter: 3,
    topic: 'Biến đổi Z ngược tìm h(n)',
    question: 'Hệ TTBB và nhân quả có phương trình sai phân $y(n) = \\dfrac{5}{4}y(n-1) - \\dfrac{1}{4}y(n-2) + x(n)$. Tìm đáp ứng xung $h(n)$:',
    options: [
      '$h(n) = 3\\left(\\dfrac{1}{4}\\right)^n u(n) - \\dfrac{4}{3}u(n)$',
      '$h(n) = 4\\left(\\dfrac{1}{3}\\right)^n u(n) + 3\\left(\\dfrac{1}{4}\\right)^n u(n)$',
      '$h(n) = \\left(\\dfrac{1}{4}\\right)^n u(n) - \\left(\\dfrac{1}{5}\\right)^n u(n)$',
      '$h(n) = \\dfrac{4}{3}u(n) - \\dfrac{1}{3}\\left(\\dfrac{1}{4}\\right)^n u(n)$',
    ],
    correct: 3,
    explanation:
      'Tìm hàm truyền đạt: $$H(z) = \\frac{1}{1 - \\frac{5}{4}z^{-1} + \\frac{1}{4}z^{-2}} = \\frac{1}{(1 - z^{-1})\\left(1 - \\frac{1}{4}z^{-1}\\right)} = \\frac{A}{1 - z^{-1}} + \\frac{B}{1 - \\frac{1}{4}z^{-1}}$$ Tìm các hệ số phân thức:<br>• $A = \\left.\\dfrac{1}{1 - \\frac{1}{4}z^{-1}}\\right|_{z^{-1}=1} = \\dfrac{1}{3/4} = \\dfrac{4}{3}$<br>• $B = \\left.\\dfrac{1}{1 - z^{-1}}\\right|_{z^{-1}=4} = \\dfrac{1}{1 - 4} = -\\dfrac{1}{3}$<br>Vì hệ nhân quả nên biến đổi Z ngược cho: $$h(n) = \\frac{4}{3}u(n) - \\frac{1}{3}\\left(\\frac{1}{4}\\right)^n u(n)$$ *(Mẹo kiểm tra nhanh: tại $n=0$, $h(0) = \\frac{4}{3} - \\frac{1}{3} = 1$, khớp với hệ số của $x(n)$!)*',
  },
  {
    id: 'C3-06',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 2)',
    chapter: 3,
    topic: 'Hàm truyền đạt từ sơ đồ khối',
    question: 'Tìm hàm truyền đạt $H(z)$ và xác định tính ổn định của hệ nhân quả cho bởi sơ đồ khối sau:',
    diagram: 'blockDiagramBtkt1',
    options: [
      '$H(z) = (1 - z^{-1})^2 = 1 - 2z^{-1} + z^{-2}$, hệ thống ổn định',
      '$H(z) = (1 - z^{-1})^2 = 1 - 2z^{-1} + z^{-2}$, hệ thống không ổn định',
      '$H(z) = \\dfrac{1}{(1 - z^{-1})^2}$, hệ thống không ổn định',
      '$H(z) = 1 - z^{-2}$, hệ thống ổn định',
    ],
    correct: 0,
    explanation:
      'Hệ thống gồm 2 khâu giống nhau mắc nối tiếp, không có hồi tiếp:<br>• Khâu 1: $w(n) = x(n) - x(n-1) \\Rightarrow H_1(z) = 1 - z^{-1}$.<br>• Khâu 2: $y(n) = w(n) - w(n-1) \\Rightarrow H_2(z) = 1 - z^{-1}$.<br>Hàm truyền đạt toàn hệ: $$H(z) = H_1(z) H_2(z) = (1 - z^{-1})^2 = 1 - 2z^{-1} + z^{-2} = \\frac{(z-1)^2}{z^2}$$ Hệ có cực kép duy nhất tại $z = 0$ (nằm bên trong đường tròn đơn vị; đây là hệ FIR hữu hạn) nên **luôn ổn định**.',
  },
  {
    id: 'C3-07',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 2)',
    chapter: 3,
    topic: 'Hàm truyền đạt từ sơ đồ khối',
    question: 'Tìm hàm truyền đạt $H(z)$ và xác định tính ổn định của hệ nhân quả cho bởi sơ đồ khối sau:',
    diagram: 'blockDiagramBtkt2',
    options: [
      '$H(z) = \\dfrac{1 - z^{-1}}{1 + z^{-1}} = \\dfrac{z - 1}{z + 1}$, hệ thống ổn định',
      '$H(z) = \\dfrac{1 - z^{-1}}{1 + z^{-1}} = \\dfrac{z - 1}{z + 1}$, hệ thống không ổn định',
      '$H(z) = \\dfrac{1 + z^{-1}}{1 - z^{-1}} = \\dfrac{z + 1}{z - 1}$, hệ thống không ổn định',
      '$H(z) = 1 - z^{-2}$, hệ thống ổn định',
    ],
    correct: 1,
    explanation:
      'Phân tích hai tầng của sơ đồ khối:<br>• Tầng 1 (nhánh tiến): $w(n) = x(n) - x(n-1) \\Rightarrow W(z) = (1 - z^{-1})X(z)$.<br>• Tầng 2 (nhánh hồi tiếp từ đầu ra $y(n)$ qua nhân $-1$ rồi trễ $D$): $y(n) = w(n) - y(n-1) \\Rightarrow Y(z)(1 + z^{-1}) = W(z)$.<br>Suy ra hàm truyền đạt: $$H(z) = \\frac{Y(z)}{X(z)} = \\frac{1 - z^{-1}}{1 + z^{-1}} = \\frac{z - 1}{z + 1}$$ Điểm cực là $p = -1$ có $|p| = 1$ nằm ngay trên đường tròn đơn vị (hệ nhân quả có ROC $|z| > 1$ không chứa $|z| = 1$) $\\Rightarrow$ **Hệ thống không ổn định**.',
  },

  // =========================================================================
  // CHƯƠNG 4: BIẾN ĐỔI FOURIER (DTFT, DFT) & ĐÁP ỨNG TẦN SỐ (15 câu)
  // =========================================================================
  {
    id: 'C4-01',
    source: 'Thi Quá trình (#60f4be)',
    chapter: 4,
    topic: 'Biến đổi Fourier (DTFT)',
    question: 'Tín hiệu rời rạc $x(n) = a^n u(n)$ sẽ có biến đổi Fourier nào sau đây?',
    options: [
      '$X(e^{j\\omega}) = 1 / (1 - a e^{-j\\omega})$ với $|a| < 1$',
      '$X(e^{j\\omega}) = 1 / (1 + a e^{-j\\omega})$ với $|a| < 1$',
      '$X(e^{j\\omega}) = 1 / (1 - a e^{-j\\omega})$ với $|a| > 1$',
      '$X(e^{j\\omega}) = 1 / (1 + a e^{-j\\omega})$ với $|a| > 1$',
    ],
    correct: 0,
    explanation:
      'Theo định nghĩa DTFT: $$X(e^{j\\omega}) = \\sum_{n=0}^{\\infty} a^n e^{-j\\omega n} = \\sum_{n=0}^{\\infty} \\left(a e^{-j\\omega}\\right)^n$$ Đây là cấp số nhân lùi vô hạn có công bội $q = a e^{-j\\omega}$. Chuỗi hội tụ khi và chỉ khi $|q| = |a| < 1$, và tổng bằng $\\dfrac{1}{1 - a e^{-j\\omega}}$.',
  },
  {
    id: 'C4-02',
    source: 'Thi Quá trình (#298e35)',
    chapter: 4,
    topic: 'Biến đổi Fourier (DTFT)',
    question: 'Cho tín hiệu $x(n) = (3/4)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?',
    options: [
      '$X(e^{j\\omega}) = 1 / (1 - 3 e^{-j\\omega}/4)$',
      '$X(e^{j\\omega}) = 1 / (1 - 3 e^{j\\omega}/4)$',
      '$X(e^{j\\omega}) = 1 / (1 + 3 e^{j\\omega}/4)$',
      'Không tồn tại',
    ],
    correct: 0,
    explanation:
      'Vì $|a| = \\dfrac{3}{4} < 1$, tín hiệu khả tổng tuyệt đối nên tồn tại biến đổi Fourier (DTFT): $$X(e^{j\\omega}) = \\frac{1}{1 - \\frac{3}{4}e^{-j\\omega}}$$',
  },
  {
    id: 'C4-03',
    source: 'Thi Quá trình (#a229d1)',
    chapter: 4,
    topic: 'Điều kiện hội tụ DTFT',
    question: 'Cho tín hiệu $x(n) = (4/3)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?',
    options: [
      '$X(e^{j\\omega}) = 1 / (1 - 4 e^{-j\\omega}/3)$',
      '$X(e^{j\\omega}) = 1 / (1 - 4 e^{j\\omega}/3)$',
      '$X(e^{j\\omega}) = 1 / (1 + 4 e^{j\\omega}/3)$',
      '$X(e^{j\\omega}) = \\infty$',
    ],
    correct: 3,
    explanation:
      '**Cẩn thận bẫy cực hay gặp!** Điều kiện tồn tại DTFT của $a^n u(n)$ là $|a| < 1$. Ở đây $a = \\dfrac{4}{3} > 1$, tín hiệu tăng nhanh ra vô cùng khi $n \\to \\infty$, do đó chuỗi $\\sum_{n=0}^{\\infty} (4/3)^n e^{-j\\omega n}$ **phân kỳ** (không hội tụ, đáp án là $X(e^{j\\omega}) = \\infty$).',
  },
  {
    id: 'C4-04',
    source: 'Mã đề 02 - Câu 21',
    chapter: 4,
    topic: 'Biến đổi Fourier (DTFT)',
    question: 'Cho tín hiệu $x(n) = \\left(\\dfrac{1}{4}\\right)^{n-1} u(n-1)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?',
    options: [
      '$X(e^{j\\omega}) = \\dfrac{1}{4 e^{-j\\omega} + 1}$',
      '$X(e^{j\\omega}) = \\dfrac{4}{4 e^{-j\\omega} - 1}$',
      '$X(e^{j\\omega}) = \\dfrac{1}{4 e^{-j\\omega} - 1}$',
      '$X(e^{j\\omega}) = \\dfrac{4}{4 e^{-j\\omega} + 1}$',
    ],
    correct: 1,
    explanation:
      'Tính chính xác bằng định nghĩa (đặt $m = n - 1 \\ge 0$): $$X(e^{j\\omega}) = \\sum_{n=1}^{\\infty} \\left(\\frac{1}{4}\\right)^{n-1} e^{-j\\omega n} = e^{-j\\omega} \\sum_{m=0}^{\\infty} \\left(\\frac{1}{4}e^{-j\\omega}\\right)^m = \\frac{e^{-j\\omega}}{1 - \\frac{1}{4}e^{-j\\omega}} = \\frac{4}{4 e^{j\\omega} - 1}$$ Kiểm tra tại $\\omega = 0$: $X(e^{j0}) = \\frac{4}{4-1} = \\frac{4}{3}$, chỉ khớp với phương án **B**.<br>**Lưu ý lỗi in đề gốc (Mã đề 02):** Từ $X(z) = \\frac{4}{4z-1}$, đề in nhầm dấu mũ thành $4e^{-j\\omega}-1$ thay vì $4e^{j\\omega}-1$ ở phương án B.',
  },
  {
    id: 'C4-05',
    source: 'Thi Quá trình (#2d15b3)',
    chapter: 4,
    topic: 'Tính chất của DTFT',
    question: 'Biến đổi Fourier của tín hiệu rời rạc $x(n-k)$ sẽ là công thức nào sau đây?',
    options: [
      '$e^{-j\\omega k} X(e^{-j\\omega})$',
      '$e^{j\\omega k} X(e^{-j\\omega})$',
      '$e^{-j\\omega k} X(e^{j\\omega})$',
      '$e^{j\\omega k} X(e^{j\\omega})$',
    ],
    correct: 2,
    explanation:
      'Đặt $m = n - k \\Rightarrow n = m + k$: $$\\mathcal{F}\\{x(n-k)\\} = \\sum_{n=-\\infty}^{\\infty} x(n-k)e^{-j\\omega n} = \\sum_{m=-\\infty}^{\\infty} x(m)e^{-j\\omega(m+k)} = e^{-j\\omega k} X(e^{j\\omega})$$ **Lưu ý tránh bẫy:** Bên trong $X(\\cdot)$ vẫn giữ nguyên là $e^{+j\\omega}$, KHÔNG đổi thành $e^{-j\\omega}$!',
  },
  {
    id: 'C4-06',
    source: 'Thi Quá trình (#63e)',
    chapter: 4,
    topic: 'Phổ biên độ & Phổ pha',
    question: 'Hãy chọn phổ của tín hiệu $x(n)$ có **phổ pha bằng 0** trong các đáp án sau:',
    options: [
      '$X(e^{j\\omega}) = -|X(e^{j\\omega})| e^{j\\omega}$',
      '$X(e^{j\\omega}) = |X(e^{j\\omega})|$',
      '$X(e^{j\\omega}) = -|X(e^{j\\omega})|$',
      '$X(e^{j\\omega}) = |X(e^{j\\omega})| e^{j\\omega}$',
    ],
    correct: 1,
    explanation:
      'Biểu diễn dạng mũ của phổ: $X(e^{j\\omega}) = |X(e^{j\\omega})| e^{j\\phi(\\omega)}$.<br>Khi phổ pha $\\phi(\\omega) = 0$ thì $e^{j0} = 1$, suy ra $X(e^{j\\omega}) = |X(e^{j\\omega})|$ (thực và không âm). Lưu ý $-|X(e^{j\\omega})|$ tương ứng với pha $\\pm\\pi$.',
  },
  {
    id: 'C4-07',
    source: 'Thi Quá trình (#5dbf88)',
    chapter: 4,
    topic: 'Đáp ứng tần số',
    question: 'Thành phần $\\phi(\\omega)$ trong công thức $H(e^{j\\omega}) = |H(e^{j\\omega})| e^{j\\phi(\\omega)}$ biểu diễn đại lượng nào sau đây?',
    options: [
      'Đáp ứng tần số của hệ thống',
      'Pha của tín hiệu',
      'Đáp ứng pha của hệ thống',
      'Đáp ứng biên độ của hệ thống',
    ],
    correct: 2,
    explanation:
      'Trong biểu thức dạng cực của đáp ứng tần số hệ thống $H(e^{j\\omega}) = |H(e^{j\\omega})| e^{j\\phi(\\omega)}$:<br>• $H(e^{j\\omega})$: Đáp ứng tần số của hệ thống.<br>• $|H(e^{j\\omega})|$: Đáp ứng biên độ của hệ thống.<br>• $\\phi(\\omega) = \\arg\\{H(e^{j\\omega})\\}$: **Đáp ứng pha của hệ thống**.',
  },
  {
    id: 'C4-08',
    source: 'Thi Quá trình (#06403e)',
    chapter: 4,
    topic: 'Đáp ứng tần số từ PTSP',
    question: 'Một hệ thống TTBB mô tả bởi phương trình sai phân sau: $y(n) = a y(n-1) + b x(n),\\; 0 < a < 1$. Hãy lựa chọn đáp ứng tần số của hệ thống:',
    options: [
      '$H(e^{j\\omega}) = \\dfrac{b e^{-j\\omega}}{e^{-j\\omega} + a}$',
      '$H(e^{j\\omega}) = \\dfrac{b e^{j\\omega}}{e^{j\\omega} - a}$',
      '$H(e^{j\\omega}) = \\dfrac{b e^{-j\\omega}}{e^{-j\\omega} - a}$',
      '$H(e^{j\\omega}) = \\dfrac{b e^{j\\omega}}{e^{j\\omega} + a}$',
    ],
    correct: 1,
    explanation:
      'Biến đổi Fourier hai vế phương trình sai phân: $$Y(e^{j\\omega}) = a e^{-j\\omega} Y(e^{j\\omega}) + b X(e^{j\\omega}) \\Rightarrow H(e^{j\\omega}) = \\frac{b}{1 - a e^{-j\\omega}}$$ Nhân cả tử và mẫu với $e^{j\\omega}$ (chú ý $e^{-j\\omega} \\cdot e^{j\\omega} = 1$): $$H(e^{j\\omega}) = \\frac{b e^{j\\omega}}{e^{j\\omega} - a}$$',
  },
  {
    id: 'C4-09',
    source: 'Mã đề 02 - Câu 22',
    chapter: 4,
    topic: 'Biến đổi DFT',
    question: 'Kết quả biến đổi DFT 4 điểm của tín hiệu $x(n) = \\{0, 2, 1, 1\\}$ với $x(0) = 0$ là:',
    options: [
      '$\\{-4,\\; -1 - j,\\; -2,\\; -1 + j\\}$',
      '$\\{-4,\\; -1 - j,\\; 2,\\; -1 + j\\}$',
      '$\\{4,\\; -1 - j,\\; -2,\\; -1 + j\\}$',
      '$\\{4,\\; -1 + j,\\; -2,\\; -1 - j\\}$',
    ],
    correct: 2,
    explanation:
      'Áp dụng công thức DFT với $N = 4$, $W_4 = e^{-j\\frac{2\\pi}{4}} = -j$: $$X(k) = \\sum_{n=0}^{3} x(n) (-j)^{kn} = 0 + 2(-j)^k + 1(-j)^{2k} + 1(-j)^{3k}$$ Tính từng giá trị $k = 0, 1, 2, 3$:<br>• $X(0) = 2(1) + 1(1) + 1(1) = 4$<br>• $X(1) = 2(-j) + 1(-1) + 1(j) = -1 - j$<br>• $X(2) = 2(-1) + 1(1) + 1(-1) = -2$<br>• $X(3) = 2(j) + 1(-1) + 1(-j) = -1 + j$ (cũng chính là $X^*(1)$).',
  },
  {
    id: 'C4-10',
    source: 'Thi Quá trình (#dbbe7a)',
    chapter: 4,
    topic: 'Tính chất đối xứng của DFT',
    question: 'Chọn đáp án đúng về tính chất của DFT với $x(n)$ là tín hiệu thực rời rạc và $X(k)$ là biến đổi DFT $N$ điểm ($X^*(k)$ là liên hợp phức của $X(k)$):',
    options: [
      'Tất cả các đáp án trên đều đúng',
      '$X(N - k) = X^*(k)$',
      '$X(-k) = X^*(k)$',
      '$X(N - k) = X(-k)$',
    ],
    correct: 0,
    explanation:
      'Với tín hiệu thực $x(n)$:<br>1. Tính tuần hoàn chu kỳ $N$ của DFT: $X(N - k) = X(-k)$.<br>2. Tính đối xứng liên hợp phức: $X(-k) = \\sum_{n=0}^{N-1} x(n) e^{j\\frac{2\\pi}{N}kn} = \\left[\\sum_{n=0}^{N-1} x(n) e^{-j\\frac{2\\pi}{N}kn}\\right]^* = X^*(k)$.<br>3. Kết hợp (1) và (2): $X(N - k) = X(-k) = X^*(k)$.<br>Cả 3 đẳng thức đều đúng!',
  },
  {
    id: 'C4-11',
    source: 'Mã đề 02 - Câu 23',
    chapter: 4,
    topic: 'Đáp ứng xác lập miền tần số',
    question: 'Cho đáp ứng xung của một hệ thống TTBB: $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 2$ là:',
    options: [
      '$2 + 2\\sqrt{3}$',
      '$2 - 2\\sqrt{3}$',
      '$(1 + \\sqrt{3})\\cos\\left(-\\dfrac{\\pi}{6}\\right)$',
      '$(1 - \\sqrt{3})\\cos\\left(\\dfrac{\\pi}{6}\\right)$',
    ],
    correct: 0,
    explanation:
      'Đáp ứng tần số của hệ thống: $$H(e^{j\\omega}) = (1 + \\sqrt{3}) - e^{-j\\omega} + e^{-j2\\omega}$$ Tín hiệu hằng $x(n) = 2 = 2 e^{j 0 \\cdot n}$ có tần số $\\omega_0 = 0$.<br>Tính $H(e^{j0}) = (1 + \\sqrt{3}) - 1 + 1 = 1 + \\sqrt{3}$.<br>Vậy đáp ứng đầu ra: $y(n) = 2 \\cdot H(e^{j0}) = 2 + 2\\sqrt{3}$.',
  },
  {
    id: 'C4-12',
    source: 'Mã đề 02 - Câu 24',
    chapter: 4,
    topic: 'Đáp ứng xác lập miền tần số',
    question: 'Cho đáp ứng xung của một hệ thống TTBB: $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 3\\cos\\left(\\dfrac{\\pi}{2}n\\right)$ là:',
    options: [
      '$3\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{3}\\right)$',
      '$3\\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{3}\\right)$',
      '$6\\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{6}\\right)$',
      '$6\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right)$',
    ],
    correct: 3,
    explanation:
      'Tính đáp ứng tần số $H(e^{j\\omega}) = (1 + \\sqrt{3}) - e^{-j\\omega} + e^{-j2\\omega}$ tại $\\omega_0 = \\dfrac{\\pi}{2}$ (với $e^{-j\\pi/2} = -j$, $e^{-j\\pi} = -1$): $$H(e^{j\\pi/2}) = (1 + \\sqrt{3}) - (-j) + (-1) = \\sqrt{3} + j$$ Đổi sang dạng cực:<br>• Biên độ: $|H(e^{j\\pi/2})| = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$.<br>• Pha: $\\phi(\\pi/2) = \\arctan\\left(\\dfrac{1}{\\sqrt{3}}\\right) = \\dfrac{\\pi}{6}$.<br>Suy ra: $$y(n) = 3 \\cdot 2 \\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{6}\\right) = 6\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{6}\\right)$$',
  },
  {
    id: 'C4-13',
    source: 'Mã đề 02 - Câu 25',
    chapter: 4,
    topic: 'Đáp ứng xác lập miền tần số',
    question: 'Cho đáp ứng xung của một hệ thống TTBB: $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 2\\cos(\\pi n)$ là:',
    options: [
      '$(6 + 2\\sqrt{3})\\cos\\left(\\pi n + \\dfrac{\\pi}{3}\\right)$',
      '$(6 + 2\\sqrt{3})\\cos(\\pi n)$',
      '$(6 - 2\\sqrt{3})\\cos\\left(\\pi n + \\dfrac{2\\pi}{3}\\right)$',
      '$(6 - 2\\sqrt{3})\\cos\\left(\\pi n - \\dfrac{2\\pi}{3}\\right)$',
    ],
    correct: 1,
    explanation:
      'Tính $H(e^{j\\omega}) = (1 + \\sqrt{3}) - e^{-j\\omega} + e^{-j2\\omega}$ tại $\\omega_0 = \\pi$ (với $e^{-j\\pi} = -1$, $e^{-j2\\pi} = 1$): $$H(e^{j\\pi}) = (1 + \\sqrt{3}) - (-1) + 1 = 3 + \\sqrt{3}$$ Do $3 + \\sqrt{3} > 0$ là số thực dương nên pha $\\phi(\\pi) = 0$. Vậy: $$y(n) = 2(3 + \\sqrt{3})\\cos(\\pi n) = (6 + 2\\sqrt{3})\\cos(\\pi n)$$',
  },
  {
    id: 'C4-14',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 3)',
    chapter: 4,
    topic: 'Đáp ứng với hàm mũ phức',
    question: 'Cho hệ TTBB nhân quả có $h(n) = (0.5)^n u(n)$. Hãy tính đáp ứng $y(n)$ của hệ với tín hiệu vào $x(n) = A e^{j\\frac{\\pi}{2}n}$:',
    options: [
      '$y(n) = A(0.8 - 0.4j) e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = A(0.8 + 0.4j) e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = 2A e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = \\dfrac{2}{3}A e^{j\\frac{\\pi}{2}n}$',
    ],
    correct: 0,
    explanation:
      'Hàm mũ phức $e^{j\\omega_0 n}$ là hàm riêng của hệ TTBB nên $y(n) = H(e^{j\\omega_0}) x(n)$.<br>• Đáp ứng tần số: $H(e^{j\\omega}) = \\dfrac{1}{1 - 0.5 e^{-j\\omega}}$.<br>• Tại $\\omega_0 = \\dfrac{\\pi}{2}$ ($e^{-j\\pi/2} = -j$): $$H(e^{j\\pi/2}) = \\frac{1}{1 - 0.5(-j)} = \\frac{1}{1 + 0.5j} = \\frac{1 - 0.5j}{1^2 + 0.5^2} = \\frac{1 - 0.5j}{1.25} = 0.8 - 0.4j$$ Vậy $y(n) = A(0.8 - 0.4j) e^{j\\frac{\\pi}{2}n}$ (hoặc dạng cực $\\dfrac{2A}{\\sqrt{5}} e^{j(\\frac{\\pi}{2}n - \\arctan 0.5)}$).',
  },
  {
    id: 'C4-15',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 3)',
    chapter: 4,
    topic: 'Đáp ứng xác lập nhiều thành phần',
    question: 'Cho hệ TTBB nhân quả có $h(n) = (0.5)^n u(n)$. Hãy tính đáp ứng $y(n)$ của hệ với tín hiệu vào $x(n) = 10 + 5\\sin\\left(\\dfrac{\\pi}{2}n\\right) + 20\\cos(\\pi n)$:',
    options: [
      '$y(n) = 20 + 2\\sqrt{5}\\sin\\left(\\dfrac{\\pi}{2}n - \\arctan(0.5)\\right) + \\dfrac{40}{3}\\cos(\\pi n)$',
      '$y(n) = 20 + 2\\sqrt{5}\\sin\\left(\\dfrac{\\pi}{2}n + \\arctan(0.5)\\right) + \\dfrac{40}{3}\\cos(\\pi n)$',
      '$y(n) = 5 + 2\\sqrt{5}\\sin\\left(\\dfrac{\\pi}{2}n - \\arctan(0.5)\\right) + 40\\cos(\\pi n)$',
      '$y(n) = 20 + 5\\sin\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{4}\\right) + \\dfrac{20}{3}\\cos(\\pi n)$',
    ],
    correct: 0,
    explanation:
      'Với $H(e^{j\\omega}) = \\dfrac{1}{1 - 0.5 e^{-j\\omega}}$, áp dụng nguyên lý xếp chồng cho 3 tần số:<br>1. $\\omega_1 = 0$: $H(e^{j0}) = \\dfrac{1}{1 - 0.5} = 2 \\Rightarrow y_1(n) = 10 \\times 2 = 20$.<br>2. $\\omega_2 = \\dfrac{\\pi}{2}$: $H(e^{j\\pi/2}) = \\dfrac{1}{1 + 0.5j} \\Rightarrow |H| = \\dfrac{2}{\\sqrt{5}},\\; \\phi = -\\arctan(0.5) \\Rightarrow y_2(n) = 5\\cdot\\dfrac{2}{\\sqrt{5}}\\sin\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right) = 2\\sqrt{5}\\sin\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right)$.<br>3. $\\omega_3 = \\pi$: $H(e^{j\\pi}) = \\dfrac{1}{1 - 0.5(-1)} = \\dfrac{2}{3} \\Rightarrow y_3(n) = 20\\cdot\\dfrac{2}{3}\\cos(\\pi n) = \\dfrac{40}{3}\\cos(\\pi n)$.',
  },

  // =========================================================================
  // CHƯƠNG 5: BỘ LỌC SỐ (LÝ TƯỞNG & FIR) (16 câu)
  // =========================================================================
  {
    id: 'C5-01',
    source: 'Thi Quá trình (#32579f)',
    chapter: 5,
    topic: 'Bộ lọc số lý tưởng',
    question: 'Đáp ứng xung của bộ lọc số lý tưởng có chiều dài như thế nào?',
    options: [
      'Có thể hữu hạn hoặc vô hạn',
      'Có chiều dài vô hạn',
      'Có chiều dài hữu hạn',
    ],
    correct: 1,
    explanation:
      'Bộ lọc số lý tưởng có đáp ứng tần số dạng hàm chữ nhật (nhảy bậc gián đoạn tại tần số cắt $\\omega_c$). Biến đổi Fourier ngược cho đáp ứng xung dạng hàm $\\dfrac{\\sin(\\omega_c n)}{\\pi n}$ kéo dài từ $n = -\\infty$ đến $+\\infty$, tức **có chiều dài vô hạn** (và không nhân quả, không thể thực hiện trực tiếp về mặt vật lý).',
  },
  {
    id: 'C5-02',
    source: 'Thi Quá trình (#d3ac1f)',
    chapter: 5,
    topic: 'Bộ lọc lý tưởng pha không',
    question: 'Bộ lọc **thông thấp** lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{lp}(n)$. Hãy tính $h_{lp}(0)$?',
    options: [
      '$1$',
      '$\\dfrac{1}{3}$',
      '$\\dfrac{2}{3}$',
      '$0$',
    ],
    correct: 1,
    explanation:
      'Đáp ứng xung của bộ lọc thông thấp lý tưởng pha không: $$h_{lp}(n) = \\frac{\\sin(\\omega_c n)}{\\pi n} \\quad (n \\neq 0), \\qquad h_{lp}(0) = \\frac{\\omega_c}{\\pi}$$ Thay $\\omega_c = \\dfrac{\\pi}{3}$ ta được: $$h_{lp}(0) = \\frac{\\pi / 3}{\\pi} = \\frac{1}{3}$$',
  },
  {
    id: 'C5-03',
    source: 'Thi Quá trình (#5d6d0f)',
    chapter: 5,
    topic: 'Bộ lọc lý tưởng pha không',
    question: 'Bộ lọc **thông cao** lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{hp}(n)$. Hãy tính $h_{hp}(0)$?',
    options: [
      '$1$',
      '$\\dfrac{1}{3}$',
      '$\\dfrac{2}{3}$',
      '$0$',
    ],
    correct: 2,
    explanation:
      'Bộ lọc thông cao lý tưởng là phần bù của bộ lọc thông thấp lý tưởng: $H_{hp}(e^{j\\omega}) = 1 - H_{lp}(e^{j\\omega}) \\Rightarrow h_{hp}(n) = \\delta(n) - h_{lp}(n)$.<br>Do đó tại $n = 0$: $$h_{hp}(0) = 1 - \\frac{\\omega_c}{\\pi} = 1 - \\frac{1}{3} = \\frac{2}{3}$$',
  },
  {
    id: 'C5-04',
    source: 'Thi Quá trình (#8e3bc6)',
    chapter: 5,
    topic: 'Bộ lọc lý tưởng pha không',
    question: 'Bộ lọc **thông dải** lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung tương ứng là $h_{bp}(n)$. Hãy tính $h_{bp}(0)$?',
    options: [
      '$\\dfrac{1}{2}$',
      '$\\dfrac{1}{6}$',
      '$\\dfrac{1}{3}$',
      '$0$',
    ],
    correct: 1,
    explanation:
      'Bộ lọc thông dải lý tưởng bằng hiệu hai bộ lọc thông thấp có tần số cắt $\\omega_{c2}$ và $\\omega_{c1}$: $$h_{bp}(0) = \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = \\frac{\\frac{\\pi}{2} - \\frac{\\pi}{3}}{\\pi} = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$$',
  },
  {
    id: 'C5-05',
    source: 'Thi Quá trình (#db53d9)',
    chapter: 5,
    topic: 'Bộ lọc lý tưởng pha không',
    question: 'Bộ lọc **chắn dải** lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung tương ứng là $h_{bs}(n)$. Hãy tính $h_{bs}(0)$?',
    options: [
      '$1$',
      '$\\dfrac{1}{6}$',
      '$\\dfrac{5}{6}$',
      '$0$',
    ],
    correct: 2,
    explanation:
      'Bộ lọc chắn dải lý tưởng là phần bù của bộ lọc thông dải: $h_{bs}(n) = \\delta(n) - h_{bp}(n)$.<br>Tại $n = 0$: $$h_{bs}(0) = 1 - h_{bp}(0) = 1 - \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = 1 - \\frac{1}{6} = \\frac{5}{6}$$',
  },
  {
    id: 'C5-06',
    source: 'Thi Quá trình (#ab0795)',
    chapter: 5,
    topic: 'Đặc điểm bộ lọc FIR',
    question: 'Đặc điểm của bộ lọc FIR là một hệ thống:',
    options: [
      'Có thể ổn định hoặc không ổn định',
      'Luôn ổn định',
      'Không ổn định',
    ],
    correct: 1,
    explanation:
      'Bộ lọc FIR (Finite Impulse Response) có đáp ứng xung chiều dài hữu hạn $M$ mẫu với các hệ số hữu hạn nên tổng $\\sum_{n=0}^{M-1} |h(n)| < \\infty$ luôn hội tụ (tất cả điểm cực đều nằm tại gốc $z = 0$). Do đó bộ lọc FIR **luôn ổn định BIBO**.',
  },
  {
    id: 'C5-07',
    source: 'Thi Quá trình (#cd8185 / #102ffa)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại I',
    question: 'Cho bộ lọc FIR loại I có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$8$',
      '$6$',
      '$9$',
      '$7$',
    ],
    correct: 2,
    explanation:
      'Tại $\\omega = 0$, ta luôn có $e^{-j0\\cdot n} = 1$, nên $H(e^{j0}) = \\sum h(n)$:<br>$$H(e^{j0}) = 1 + 2 + 3 + 2 + 1 = 9 \\Rightarrow |H(0)| = 9$$',
  },
  {
    id: 'C5-08',
    source: 'Thi Quá trình (#2e5535 / #803e30)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại I',
    question: 'Cho bộ lọc FIR loại I có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$4$',
      '$2$',
      '$3$',
      '$1$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = \\pi$, ta có $e^{-j\\pi n} = (-1)^n$, do đó lấy tổng đan dấu các hệ số $h(n)$: $$H(e^{j\\pi}) = \\sum_{n=0}^{4} h(n)(-1)^n = 1 - 2 + 3 - 2 + 1 = 1$$ Suy ra $|H(\\pi)| = |1| = 1$.<br>*(Lưu ý: FIR loại I đối xứng chẵn, chiều dài lẻ không bị ép bằng 0 tại $\\omega=0$ hay $\\omega=\\pi$, nên dùng được cho mọi loại bộ lọc LP, HP, BP, BS!)*',
  },
  {
    id: 'C5-09',
    source: 'Thi Quá trình (#e5e136)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại II',
    question: 'Cho bộ lọc FIR loại II có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$13$',
      '$11$',
      '$12$',
      '$10$',
    ],
    correct: 2,
    explanation:
      'Tại $\\omega = 0$: $$H(e^{j0}) = \\sum_{n=0}^{5} h(n) = 1 + 2 + 3 + 3 + 2 + 1 = 12 \\Rightarrow |H(0)| = 12$$',
  },
  {
    id: 'C5-10',
    source: 'Thi Quá trình (#d3)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại II',
    question: 'Cho bộ lọc FIR loại II có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$: $$H(e^{j\\pi}) = 1 - 2 + 3 - 3 + 2 - 1 = 0 \\Rightarrow |H(\\pi)| = 0$$ **Quy tắc nhớ nhanh:** Bộ lọc FIR loại II (đối xứng chẵn, chiều dài chẵn) **luôn có $|H(\\pi)| = 0$**, vì vậy không dùng để thiết kế bộ lọc thông cao hay chắn dải.',
  },
  {
    id: 'C5-11',
    source: 'Thi Quá trình (#b012bc)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại III',
    question: 'Cho bộ lọc FIR loại III có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-3) + 2\\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = 0$: $$H(e^{j0}) = -2 - 1 + 0 + 1 + 2 = 0 \\Rightarrow |H(0)| = 0$$ **Quy tắc nhớ nhanh:** Bộ lọc FIR loại III (đối xứng lẻ, chiều dài lẻ) **luôn có $|H(0)| = 0$ và $|H(\\pi)| = 0$**.',
  },
  {
    id: 'C5-12',
    source: 'Thi Quá trình (#0f25d9)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại III',
    question: 'Cho bộ lọc FIR loại III có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-3) + 2\\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$ (chú ý $h(2) = 0$): $$H(e^{j\\pi}) = (-2)(+1) + (-1)(-1) + (0)(+1) + (1)(-1) + (2)(+1) = -2 + 1 - 1 + 2 = 0$$ Suy ra $|H(\\pi)| = 0$. (Đặc trưng của FIR loại III là luôn triệt tiêu tại cả $\\omega = 0$ và $\\omega = \\pi$.)',
  },
  {
    id: 'C5-13',
    source: 'Thi Quá trình (#f28e04)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại IV',
    question: 'Cho bộ lọc FIR loại IV có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = 0$: $$H(e^{j0}) = -2 - 1 + 0 + 0 + 1 + 2 = 0 \\Rightarrow |H(0)| = 0$$ **Quy tắc nhớ nhanh:** Bộ lọc FIR loại IV (đối xứng lẻ, chiều dài chẵn) **luôn có $|H(0)| = 0$**, nhưng $|H(\\pi)|$ nói chung khác 0.',
  },
  {
    id: 'C5-14',
    source: 'Thi Quá trình (#71d94a)',
    chapter: 5,
    topic: 'Bộ lọc FIR Loại IV',
    question: 'Cho bộ lọc FIR loại IV có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 2,
    explanation:
      'Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$ (chú ý $h(2) = h(3) = 0$):<br>• $n=0$: $-2 \\times (+1) = -2$<br>• $n=1$: $-1 \\times (-1) = +1$<br>• $n=4$: $+1 \\times (+1) = +1$<br>• $n=5$: $+2 \\times (-1) = -2$<br>Cộng lại: $H(e^{j\\pi}) = -2 + 1 + 1 - 2 = -2$.<br>Vậy đáp ứng biên độ là $|H(\\pi)| = |-2| = 2$.',
  },
  {
    id: 'C5-15',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 4)',
    chapter: 5,
    topic: 'Bộ lọc triệt nhiễu (Notch FIR)',
    question: 'Cho bộ lọc có phương trình sai phân $y(n) = x(n) - x(n-1) + x(n-2)$. Nếu tín hiệu vào có tần số lấy mẫu $F_s = 1000\\text{ Hz}$, hãy xác định tần số của nhiễu băng hẹp (tone) sẽ bị lọc (triệt tiêu hoàn toàn) bởi hệ thống này:',
    options: [
      '$166.67\\text{ Hz}$',
      '$250.00\\text{ Hz}$',
      '$333.33\\text{ Hz}$',
      '$125.00\\text{ Hz}$',
    ],
    correct: 0,
    explanation:
      'Viết đáp ứng tần số của bộ lọc FIR loại I đối xứng: $$H(e^{j\\omega}) = 1 - e^{-j\\omega} + e^{-j2\\omega} = e^{-j\\omega}\\left(e^{j\\omega} - 1 + e^{-j\\omega}\\right) = e^{-j\\omega}(2\\cos\\omega - 1)$$ Nhiễu bị triệt tiêu hoàn toàn khi $|H(e^{j\\omega})| = 0$: $$2\\cos\\omega - 1 = 0 \\iff \\cos\\omega = \\frac{1}{2} \\iff \\omega = \\frac{\\pi}{3} \\quad (\\omega \\in [0, \\pi])$$ Quy đổi sang tần số tương tự $F$ với $F_s = 1000\\text{ Hz}$: $$F = \\frac{\\omega}{2\\pi} F_s = \\frac{\\pi/3}{2\\pi} \\times 1000 = \\frac{1000}{6} \\approx 166.67\\text{ Hz}$$',
  },
  {
    id: 'C5-16',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 4)',
    chapter: 5,
    topic: 'Bộ lọc triệt nhiễu (Notch FIR)',
    question: 'Cho bộ lọc có phương trình sai phân $y(n) = 2x(n) - x(n-1) + 2x(n-2)$. Nếu tín hiệu vào có tần số lấy mẫu $F_s = 2000\\text{ Hz}$, hãy xác định tần số của nhiễu băng hẹp (tone) sẽ bị lọc (triệt tiêu hoàn toàn) bởi hệ thống này:',
    options: [
      '$333.33\\text{ Hz}$',
      '$419.57\\text{ Hz}$',
      '$500.00\\text{ Hz}$',
      '$666.67\\text{ Hz}$',
    ],
    correct: 1,
    explanation:
      'Tính đáp ứng tần số: $$H(e^{j\\omega}) = 2 - e^{-j\\omega} + 2e^{-j2\\omega} = e^{-j\\omega}\\left(2e^{j\\omega} - 1 + 2e^{-j\\omega}\\right) = e^{-j\\omega}(4\\cos\\omega - 1)$$ Điểm triệt tiêu nhiễu $|H(e^{j\\omega})| = 0$: $$4\\cos\\omega - 1 = 0 \\iff \\cos\\omega = 0.25 \\iff \\omega = \\arccos(0.25) \\approx 1.3181\\text{ rad}$$ Quy đổi sang tần số $F$ với $F_s = 2000\\text{ Hz}$: $$F = \\frac{\\arccos(0.25)}{2\\pi} \\times 2000 \\approx 419.57\\text{ Hz}$$',
  },
];
