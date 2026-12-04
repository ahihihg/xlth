// Ngân hàng câu hỏi trắc nghiệm Xử lý tín hiệu (IT4172 - HUST)
// Chia chuẩn theo 4 chương của Bài giảng học phần IT4172 (Lecture Note)
// Tổng cộng: 145 câu hỏi duy nhất (Ch1: 68, Ch2: 26, Ch3: 24, Ch4: 27), đã kiểm chứng toán học 100%.

window.CHAPTERS = [
  {
    id: 1,
    shortTitle: 'Chương 1',
    title: 'Tín hiệu và hệ thống',
    subtitle:
      'Mục 1.1 – 1.4: Khái niệm cơ bản, lấy mẫu & trùm phổ, tín hiệu rời rạc, tính chất hệ thống, tổng chập & sơ đồ khối',
    color: '#2563eb',
    sections: [
      { id: '1.1', label: '1.1 Khái niệm cơ bản' },
      { id: '1.2', label: '1.2 Lấy mẫu & Trùm phổ' },
      { id: '1.3', label: '1.3 Tín hiệu rời rạc' },
      { id: '1.4', label: '1.4 Hệ thống rời rạc' },
    ],
  },
  {
    id: 2,
    shortTitle: 'Chương 2',
    title: 'Phép biến đổi Fourier',
    subtitle:
      'Mục 2.1 – 2.2: Biến đổi Fourier rời rạc (DTFT, IDTFT), DFT & tính chất đối xứng, đáp ứng tần số của hệ LTI',
    color: '#d97706',
    sections: [
      { id: '2.1', label: '2.1 DTFT & DFT' },
      { id: '2.2', label: '2.2 Đáp ứng tần số' },
    ],
  },
  {
    id: 3,
    shortTitle: 'Chương 3',
    title: 'Phép biến đổi Z',
    subtitle:
      'Mục 3.1 – 3.3: Biến đổi Z hai phía & miền hội tụ ROC, biến đổi Z ngược, hàm truyền đạt H(z), điểm cực & ổn định',
    color: '#7c3aed',
    sections: [
      { id: '3.1', label: '3.1 Biến đổi Z & ROC' },
      { id: '3.2', label: '3.2 Biến đổi Z ngược' },
      { id: '3.3', label: '3.3 Hàm truyền & Ổn định' },
    ],
  },
  {
    id: 4,
    shortTitle: 'Chương 4',
    title: 'Bộ lọc số',
    subtitle:
      'Mục 4.1 – 4.4: Đặc điểm FIR/IIR, bộ lọc lý tưởng (LP/HP/BP/BS), FIR pha tuyến tính loại I–IV, cửa sổ & bất biến xung',
    color: '#dc2626',
    sections: [
      { id: '4.1', label: '4.1 Hệ FIR & IIR' },
      { id: '4.2', label: '4.2 Bộ lọc lý tưởng' },
      { id: '4.3', label: '4.3 FIR & Cửa sổ' },
      { id: '4.4', label: '4.4 IIR & Bất biến xung' },
    ],
  },
];

window.QUESTIONS = [
  // =========================================================================
  // CHƯƠNG 1: TÍN HIỆU VÀ HỆ THỐNG (42 câu hỏi trắc nghiệm)
  // =========================================================================

  // --- Mục 1.1: Các khái niệm cơ bản (3 câu) ---
  {
    id: 'C1-01',
    source: 'Thi Quá trình (#c1dd58 / #4d7d9c)',
    chapter: 1,
    section: '1.1',
    topic: '1.1 Khái niệm tín hiệu',
    question: 'Mối quan hệ giữa tín hiệu và thông tin là gì?',
    options: [
      'Không có đáp án nào đúng',
      'Thông tin và tín hiệu đều được biểu diễn dưới dạng vật lý cụ thể',
      'Tín hiệu là biểu hiện vật lý của thông tin',
      'Thông tin là biểu diễn vật lý của tín hiệu',
    ],
    correct: 2,
    explanation:
      'Theo định nghĩa tại **Mục 1.1.1 (Bài giảng IT4172)**: **Tín hiệu là biểu hiện vật lý của thông tin** (ví dụ: sóng ánh sáng mang thông tin tới mắt, sự biến đổi áp suất không khí mang âm thanh tới tai, điện áp mang dữ liệu...).',
  },
  {
    id: 'C1-02',
    source: 'Thi Quá trình (#c93d39 / #5f86f2)',
    chapter: 1,
    section: '1.1',
    topic: '1.1 Phân loại tín hiệu',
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
      'Theo **Mục 1.1.1 (Hình 1.3 & 1.4 trong bài giảng)**: Đường cong trơn liền nét theo cả trục thời gian (s) và trục biên độ (V) — tức cả thời gian và biên độ đều liên tục — nên đây là **tín hiệu liên tục** (tín hiệu tương tự).',
  },
  {
    id: 'C1-03',
    source: 'Thi Quá trình (#63c1e1)',
    chapter: 1,
    section: '1.1',
    topic: '1.1 Phân loại tín hiệu',
    question: 'Tín hiệu có dạng biểu diễn sau đây là tín hiệu gì?',
    diagram: 'discreteSineNeutral',
    options: [
      'Tín hiệu lượng tử hóa',
      'Tín hiệu rời rạc',
      'Tín hiệu liên tục',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 1.1.1 (Hình 1.3 & 1.4 trong bài giảng)**: Tín hiệu chỉ xác định tại các thời điểm rời rạc theo chỉ số **Mẫu** ($n = 0, 1, 2, \\dots$) với biên độ liên tục (biểu diễn bằng các vạch rời rạc, không lượng tử hóa theo mức bậc thang), do đó đây là **tín hiệu rời rạc**.',
  },
  {
    id: 'C1-43',
    source: 'Thi cuối kỳ 2023-1 (#d0c504 / #bbd0c5)',
    chapter: 1,
    section: '1.1',
    topic: '1.1 Phân loại tín hiệu',
    question: 'Hãy chọn cách trả lời đúng và đầy đủ nhất cho phát biểu: "Tín hiệu số là tín hiệu ..."',
    options: [
      'Có thời gian liên tục và biên độ rời rạc',
      'Có thời gian liên tục và biên độ liên tục',
      'Có thời gian rời rạc và biên độ rời rạc',
      'Có thời gian rời rạc và biên độ liên tục',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 1.1.1 (Hình 1.4, trang 9 bài giảng)**:<br>• Thời gian liên tục, biên độ liên tục: Tín hiệu tương tự.<br>• Thời gian liên tục, biên độ rời rạc: Tín hiệu lượng tử hóa.<br>• Thời gian rời rạc, biên độ liên tục: Tín hiệu rời rạc.<br>• **Thời gian rời rạc, biên độ rời rạc: Tín hiệu số.**',
  },
  {
    id: 'C1-44',
    source: 'Thi cuối kỳ 2023-1 (#3901ed)',
    chapter: 1,
    section: '1.1',
    topic: '1.1 Phân loại tín hiệu',
    question: 'Hãy chọn cách trả lời đúng và đầy đủ nhất cho phát biểu: "Tín hiệu rời rạc là tín hiệu ..."',
    options: [
      'Có thời gian liên tục và biên độ liên tục',
      'Có thời gian liên tục và biên độ rời rạc',
      'Có thời gian rời rạc và biên độ rời rạc',
      'Có thời gian rời rạc và biên độ liên tục',
    ],
    correct: 3,
    explanation:
      'Theo **Mục 1.1.1 (trang 8 & Hình 1.4 trang 9 bài giảng)**: Nếu **thời gian của tín hiệu là rời rạc** (chỉ xác định tại các thời điểm rời rạc $n$) còn **biên độ là liên tục** thì ta gọi đó là **tín hiệu rời rạc**.<br>**Lưu ý tránh bẫy:** Thời gian rời rạc + biên độ rời rạc là **tín hiệu số**, không phải tín hiệu rời rạc!',
  },

  // --- Mục 1.2: Chuyển đổi tín hiệu tương tự số - Lấy mẫu & Trùm phổ (11 câu) ---
  {
    id: 'C1-04',
    source: 'Thi Quá trình (#2ef990 / #22ef99)',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Quá trình lấy mẫu',
    question:
      'Cho tín hiệu analog có phương trình sau: $x_a(t) = 2\\sin(120\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 360\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:',
    options: [
      '$2\\sin(3\\pi n)$',
      '$6\\sin(3\\pi n)$',
      '$6\\sin\\left(\\dfrac{\\pi n}{3}\\right)$',
      '$2\\sin\\left(\\dfrac{\\pi n}{3}\\right)$',
    ],
    correct: 3,
    explanation:
      'Theo công thức lấy mẫu đều (**Mục 1.2.1**), thay $t = n T_s = \\dfrac{n}{F_s}$ vào $x_a(t)$ (biên độ giữ nguyên): $$x(n) = x_a\\left(\\frac{n}{F_s}\\right) = 2\\sin\\left(120\\pi \\cdot \\frac{n}{360}\\right) = 2\\sin\\left(\\frac{\\pi n}{3}\\right)$$',
  },
  {
    id: 'C1-05',
    source: 'Thi Quá trình (#dc45c6 / #aa733b)',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Chu kỳ sau lấy mẫu',
    question:
      'Cho tín hiệu analog có phương trình sau: $x_a(t) = 2\\sin(120\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 360\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. $x(n)$ tuần hoàn với chu kỳ:',
    options: [
      '8 mẫu',
      '4 mẫu',
      '6 mẫu',
      '2 mẫu',
    ],
    correct: 2,
    explanation:
      'Tần số tín hiệu tương tự là $F_a = \\dfrac{120\\pi}{2\\pi} = 60\\text{ Hz}$. Theo công thức (1.3) **Mục 1.2.1**: $$T_d = \\frac{F_s}{F_a} = \\frac{360}{60} = 6\\text{ mẫu}$$ Tương đương $x(n) = 2\\sin\\left(\\frac{\\pi}{3}n\\right)$ có tần số chuẩn hóa $f_d = \\frac{1}{6}$, suy ra chu kỳ là **6 mẫu**.',
  },
  {
    id: 'C1-06',
    source: 'Mã đề 02 - Câu 3',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Quá trình lấy mẫu',
    question:
      'Cho tín hiệu Analog có phương trình sau $x_a(t) = 2\\cos(60\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 240\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:',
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
    id: 'C1-07',
    source: 'Mã đề 02 - Câu 1',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Chu kỳ sau lấy mẫu',
    question:
      'Cho tín hiệu tương tự: $x_a(t) = 2\\sin(50\\pi t)$. Tín hiệu $x(n)$ là tín hiệu được lấy mẫu từ $x_a(t)$ với tần số lấy mẫu $F_s = 250\\text{ Hz}$. Chu kỳ của $x(n)$ là:',
    options: [
      '8 mẫu',
      '9 mẫu',
      '10 mẫu',
      '11 mẫu',
    ],
    correct: 2,
    explanation:
      'Tần số của tín hiệu tương tự là $F_a = \\dfrac{50\\pi}{2\\pi} = 25\\text{ Hz}$.<br>Chu kỳ tín hiệu rời rạc sau lấy mẫu: $$T_d = \\frac{F_s}{F_a} = \\frac{250}{25} = 10\\text{ mẫu}$$',
  },
  {
    id: 'C1-08',
    source: 'Thi Quá trình (#a5255c / #f56)',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Định lý lấy mẫu Shannon / Nyquist',
    question:
      'Cho tín hiệu tương tự $x_a(t) = 2\\cos(50\\pi t) + 5\\sin(300\\pi t) - 3\\cos(100\\pi t)$. Hãy xác định tần số lấy mẫu Nyquist (tần số lấy mẫu Shannon) đối với tín hiệu này?',
    options: [
      '$F_s = 150\\text{ Hz}$',
      '$F_s = 300\\text{ Hz}$',
      '$F_s = 100\\text{ Hz}$',
      '$F_s = 50\\text{ Hz}$',
    ],
    correct: 1,
    explanation:
      'Xác định tần số từng thành phần bằng $F = \\dfrac{\\Omega}{2\\pi}$:<br>• $50\\pi t \\Rightarrow F_1 = 25\\text{ Hz}$<br>• $300\\pi t \\Rightarrow F_2 = 150\\text{ Hz}$<br>• $100\\pi t \\Rightarrow F_3 = 50\\text{ Hz}$<br>Tần số lớn nhất là $F_{\\max} = 150\\text{ Hz}$. Theo **Định lý lấy mẫu Shannon (Mục 1.2.1)**, tần số lấy mẫu Nyquist là: $$F_{\\text{Nyq}} = 2 F_{\\max} = 2 \\times 150 = 300\\text{ Hz}$$',
  },
  {
    id: 'C1-09',
    source: 'Mã đề 02 - Câu 2',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Định lý lấy mẫu Shannon / Nyquist',
    question:
      'Một tín hiệu cảm biến có chứa các tần số có ích lên đến $50\\text{ Hz}$, vậy cần lấy mẫu tín hiệu này với tần số lấy mẫu $F_s$ là bao nhiêu để không bị mất mát thông tin hữu ích?',
    options: [
      '$F_s = 50\\text{ Hz}$',
      '$F_s = 75\\text{ Hz}$',
      '$50\\text{ Hz} < F_s < 75\\text{ Hz}$',
      '$F_s \\ge 100\\text{ Hz}$',
    ],
    correct: 3,
    explanation:
      'Theo **Định lý lấy mẫu Shannon (Mục 1.2.1)**, để không xảy ra hiện tượng trùm phổ và bảo toàn thông tin hữu ích, cần chọn: $$F_s \\ge 2 F_{\\max} = 2 \\times 50 = 100\\text{ Hz}$$',
  },
  {
    id: 'C1-10',
    source: 'Thi Quá trình (#9c274 / #6d919b)',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Quá trình lấy mẫu',
    question:
      'Một tín hiệu hình sin được lấy mẫu với tần số lấy mẫu $F_s = 1\\text{ kHz}$ và có dạng biểu diễn sau lấy mẫu như hình vẽ. Xác định tần số của tín hiệu sin:',
    diagram: 'sampledSine50Hz',
    options: [
      '$100\\pi\\text{ Hz}$',
      '$100\\text{ Hz}$',
      '$1000\\text{ Hz}$',
      '$50\\text{ Hz}$',
    ],
    correct: 3,
    explanation:
      'Đọc chu kỳ trên đồ thị mẫu: một chu kỳ hoàn chỉnh bắt đầu tại $n = 0$, đạt đỉnh dương tại $n = 5$, cắt trục $0$ tại $n = 10$, đạt đỉnh âm tại $n = 15$ và khép kín chu kỳ tại $n = 20$. Suy ra chu kỳ rời rạc là $T_d = 20\\text{ mẫu}$.<br>Áp dụng công thức $T_d = \\dfrac{F_s}{F_a}$: $$F_a = \\frac{F_s}{T_d} = \\frac{1000}{20} = 50\\text{ Hz}$$',
  },
  {
    id: 'C1-11',
    source: 'Thi Quá trình (#205f12 / #123dc2)',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Hiện tượng trùm phổ',
    question:
      'Một tín hiệu tương tự được lấy mẫu với tần số $F_s = 50\\text{ Hz}$. Giả thiết có hiện tượng trùm phổ. Vậy tần số tương tự $10\\text{ Hz}$ bị trùm phổ với tần số nào sau đây?',
    options: [
      '$50\\text{ Hz}$',
      '$45\\text{ Hz}$',
      '$60\\text{ Hz}$',
      '$35\\text{ Hz}$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 1.2.1 (Ví dụ 2 về hiện tượng trùm phổ)**, các tần số bị trùm phổ (aliasing) với $F_1 = 10\\text{ Hz}$ khi lấy mẫu ở $F_s = 50\\text{ Hz}$ thỏa mãn $F_2 = |k F_s \\pm F_1|$ ($k \\in \\mathbb{Z}$).<br>Với $k = 1$, ta có $50 - 10 = 40\\text{ Hz}$ và **$50 + 10 = 60\\text{ Hz}$**.',
  },
  {
    id: 'C1-12',
    source: 'Mã đề 02 - Câu 4',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Hiện tượng trùm phổ',
    question:
      'Cho tín hiệu tương tự chứa các thành phần tần số lên đến $10\\text{ kHz}$. Lấy mẫu tín hiệu này ở tần số $F_s = 8\\text{ kHz}$. Thành phần tần số $F_1 = 9\\text{ kHz}$ sẽ bị trùm phổ với thành phần tần số nào sau đây?',
    options: [
      '$F_2 = 4\\text{ kHz}$',
      '$F_2 = 3\\text{ kHz}$',
      '$F_2 = 2\\text{ kHz}$',
      '$F_2 = 1\\text{ kHz}$',
    ],
    correct: 3,
    explanation:
      'Do $F_1 = 9\\text{ kHz} > \\dfrac{F_s}{2} = 4\\text{ kHz}$ nên xảy ra trùm phổ. Tần số tương đương trong băng gốc $[0, F_s/2]$ là: $$F_2 = |F_1 - F_s| = |9 - 8| = 1\\text{ kHz}$$',
  },
  {
    id: 'C1-13',
    source: 'Thi Quá trình (#7ca8e8 / #77747c)',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Hiện tượng trùm phổ',
    question:
      'Cho tín hiệu $x(t) = \\cos(2\\pi \\cdot 500 t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc đầu ra sẽ là tín hiệu nào dưới đây?',
    options: [
      'Không có đáp án nào đúng',
      '$s = \\cos(2\\pi \\cdot 100 n)$',
      '$s = \\cos(2\\pi \\cdot 0.25 n)$',
      '$s = \\cos(2\\pi \\cdot 500 n)$',
    ],
    correct: 2,
    explanation:
      'Thay $t = \\dfrac{n}{F_s} = \\dfrac{n}{400}$ vào $x(t)$: $$x(n) = \\cos\\left(2\\pi \\cdot \\frac{500}{400} n\\right) = \\cos(2\\pi \\cdot 1.25 n) = \\cos(2\\pi n + 2\\pi \\cdot 0.25 n) = \\cos(2\\pi \\cdot 0.25 n)$$ Vì $n$ nguyên nên bội của $2\\pi n$ trong hàm $\\cos$ bị lược bỏ.',
  },
  {
    id: 'C1-14',
    source: 'Thi Quá trình (#e4ce95 / #e951ec)',
    chapter: 1,
    section: '1.2',
    topic: '1.2 Hiện tượng trùm phổ',
    question:
      'Cho tín hiệu $x = \\sin(2\\pi \\cdot 500 t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc đầu ra của tín hiệu này sẽ có dạng tương đương với tín hiệu tương tự nào dưới đây khi cùng được lấy mẫu ở tần số $F_s$?',
    options: [
      'Không có đáp án nào đúng',
      '$s = \\cos(2\\pi \\cdot 200 t)$',
      '$s = \\cos(2\\pi \\cdot 300 t)$',
      '$s = \\cos(2\\pi \\cdot 100 t)$',
    ],
    correct: 0,
    explanation:
      'Sau khi lấy mẫu: $$x(n) = \\sin\\left(2\\pi \\cdot \\frac{500}{400} n\\right) = \\sin\\left(2\\pi n + 2\\pi \\cdot \\frac{100}{400} n\\right) = \\sin\\left(2\\pi \\cdot \\frac{100}{400} n\\right)$$ Do đó tín hiệu tương tự tương đương phải là **$\\sin(2\\pi \\cdot 100 t)$** (hàm **sin**, có $x(0)=0$). Cả 3 phương án kia đều là hàm **$\\cos$** (tại $n=0$ bằng $1 \\neq 0$), nên **Không có đáp án nào đúng**.',
  },

  // --- Mục 1.3: Tín hiệu rời rạc (6 câu) ---
  {
    id: 'C1-15',
    source: 'Thi Quá trình (#7e79ae / #16f97e)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Năng lượng & Công suất',
    question: 'Năng lượng của tín hiệu $x(n) = A e^{j\\omega_0 n}$ (với $A \\neq 0$) sẽ là:',
    options: [
      '$A^2$',
      '$\\infty$',
      '$0$',
      '$A$',
    ],
    correct: 1,
    explanation:
      'Theo công thức (1.25) **Mục 1.3.2**: $$E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = \\sum_{n=-\\infty}^{\\infty} |A e^{j\\omega_0 n}|^2 = \\sum_{n=-\\infty}^{\\infty} |A|^2 = \\infty$$ **Lưu ý tránh bẫy:** $A^2$ là **công suất** ($P = A^2$), còn **năng lượng** bằng $\\infty$!',
  },
  {
    id: 'C1-16',
    source: 'Mã đề 02 - Câu 7',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Năng lượng & Công suất',
    question: 'Năng lượng của tín hiệu $x(n) = \\begin{cases} 1/2, & n \\ge 0 \\\\ 0, & n < 0 \\end{cases}$ sẽ là:',
    options: [
      '$\\infty$',
      '$1$',
      '$\\dfrac{1}{2}$',
      '$0$',
    ],
    correct: 0,
    explanation:
      'Áp dụng công thức năng lượng (1.25) **Mục 1.3.2** (tương tự Ví dụ 3 trong bài giảng): $$E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = \\sum_{n=0}^{\\infty} \\left(\\frac{1}{2}\\right)^2 = \\sum_{n=0}^{\\infty} \\frac{1}{4} = \\infty$$',
  },
  {
    id: 'C1-17',
    source: 'Thi Quá trình (#9bd76b / #9349bd)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Tín hiệu hàm mũ phức',
    question:
      'Xác định pha của tín hiệu rời rạc sau: $x(n) = a^n$ với $a = r e^{j\\Phi}$, $r$ là một số thực dương.',
    options: [
      '$\\tan^{-1}(n\\Phi)$',
      '$n\\Phi$',
      '$\\Phi$',
      '$\\tan(n\\Phi)$',
    ],
    correct: 1,
    explanation:
      'Khai triển theo dạng mũ của số phức: $$x(n) = a^n = \\left(r e^{j\\Phi}\\right)^n = r^n e^{j(n\\Phi)}$$ Vì $r > 0 \\Rightarrow r^n > 0$ là mô-đun (biên độ) của $x(n)$, nên pha của $x(n)$ chính là **$n\\Phi$**.',
  },
  {
    id: 'C1-18',
    source: 'Mã đề 02 - Câu 8',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Tín hiệu rời rạc cơ bản',
    question: 'Tín hiệu $x(n) = \\delta(n-2) + \\delta(n-3)$ là tín hiệu nào sau đây?',
    options: [
      '$u(n-2) - u(n-4)$',
      '$u(n-2) - u(n-5)$',
      '$u(n) - u(n-4)$',
      '$u(n) - u(n-3)$',
    ],
    correct: 0,
    explanation:
      'Theo định nghĩa xung nhảy bậc đơn vị $u(n)$ (**Mục 1.3.2**):<br>• $u(n-2) = 1$ với $n \\ge 2$.<br>• $u(n-4) = 1$ với $n \\ge 4$.<br>Lấy hiệu $u(n-2) - u(n-4)$ chỉ giữ lại các mẫu bằng $1$ tại $n = 2$ và $n = 3$, tức bằng $\\delta(n-2) + \\delta(n-3)$.',
  },
  {
    id: 'C1-19',
    source: 'Thi Quá trình (#aed4df / #c968fd)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Phép dịch thời gian',
    question:
      'Cho tín hiệu $x(n)$ và $y(n)$ có dạng đồ thị như hình vẽ. Xác định mối quan hệ giữa 2 tín hiệu $x(n)$ và $y(n)$:',
    diagram: 'shiftLeftPlots',
    options: [
      '$y(n) = x(1-n)$',
      '$y(n) = x(n+1)$',
      '$x(n) = y(n-1)$',
      '$y(n) = x(n-1)$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 1.3.3 (Hình 1.26 trong bài giảng)**:<br>• $x(n)$ có các mẫu tại $n \\in \\{-1, 0, 1, 2, 3\\}$ tương ứng $\\{1, 1, 1, 2, 3\\}$.<br>• $y(n)$ dịch toàn bộ $x(n)$ **sang trái 1 mẫu** (về $n \\in \\{-2, -1, 0, 1, 2\\}$).<br>Phép dịch trái $n_0 = 1$ mẫu có công thức **$y(n) = x(n+1)$** (kiểm tra: $y(2) = x(3) = 3$).<br>*(Ghi chú: Về mặt đại số $x(n) = y(n-1)$ cũng tương đương, nhưng dạng chuẩn biểu diễn $y(n)$ theo $x(n)$ trong đề là $y(n) = x(n+1)$.)*',
  },
  {
    id: 'C1-20',
    source: 'Thi Quá trình (#dcd0 / #5)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Phép đảo trục & dịch thời gian',
    question:
      'Cho tín hiệu $x(n)$ và $y(n)$ có dạng đồ thị như hình vẽ. Xác định mối quan hệ giữa 2 tín hiệu $x(n)$ và $y(n)$:',
    diagram: 'flipShiftPlots',
    options: [
      '$y(n) = x(1-n)$',
      '$y(n) = x(n+1)$',
      '$x(n) = y(n-1)$',
      '$y(n) = x(n-1)$',
    ],
    correct: 0,
    explanation:
      'Theo **Mục 1.3.3 (phép đảo trục và dịch thời gian)**:<br>• $x(n)$: $x(-1)=1, x(0)=1, x(1)=1, x(2)=2, x(3)=3$.<br>• $y(n)$: $y(-2)=3, y(-1)=2, y(0)=1, y(1)=1, y(2)=1$.<br>Kiểm tra trực tiếp $y(n) = x(1-n)$:<br>• $n=-2 \\Rightarrow x(1-(-2)) = x(3) = 3 = y(-2)$<br>• $n=-1 \\Rightarrow x(2) = 2 = y(-1)$<br>• $n=2 \\Rightarrow x(-1) = 1 = y(2)$. Đúng với mọi $n$!',
  },
  {
    id: 'C1-45',
    source: 'Thi cuối kỳ 2023-1 (#397c40 / #fa53)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Biểu diễn tín hiệu rời rạc',
    question:
      'Biểu diễn tín hiệu $x(n)$ bằng dãy số sau: $$x(n) = \\{5,\\; 3.5,\\; 4,\\; \\underset{\\uparrow}{2},\\; 2\\}$$ Biểu diễn trên cho chúng ta biết các giá trị sau:',
    options: [
      '$x(-2)=5;\\; x(-1)=3.5;\\; x(0)=4;\\; x(1)=2;\\; x(2)=2$',
      '$x(-3)=5;\\; x(-2)=3.5;\\; x(-1)=4;\\; x(0)=2;\\; x(1)=2$',
      '$x(1)=5;\\; x(2)=3.5;\\; x(3)=4;\\; x(4)=2;\\; x(5)=2$',
      '$x(0)=5;\\; x(1)=3.5;\\; x(2)=4;\\; x(3)=2;\\; x(4)=2$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 1.3.1 (Hình 1.13, trang 17 bài giảng)**, dấu mũi tên $\\uparrow$ chỉ mẫu tại **thời điểm gốc $n = 0$**.<br>Ở đây mũi tên đặt dưới phần tử thứ 4 (giá trị $2$), nên $x(0) = 2$. Đếm lùi sang trái được $x(-1) = 4,\\; x(-2) = 3.5,\\; x(-3) = 5$ và sang phải được $x(1) = 2$.',
  },
  {
    id: 'C1-46',
    source: 'Thi cuối kỳ 2023-1 (#6dab2 / #b2)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Biểu diễn tín hiệu rời rạc',
    question:
      'Biểu diễn tín hiệu $x(n)$ bằng dãy số sau: $$x(n) = \\{1,\\; \\underset{\\uparrow}{3},\\; 4.5,\\; 2,\\; 1\\}$$ Biểu diễn trên cho chúng ta biết các giá trị sau:',
    options: [
      '$x(0)=1;\\; x(1)=3;\\; x(2)=4.5;\\; x(3)=2;\\; x(4)=1$',
      '$x(-1)=1;\\; x(0)=3;\\; x(1)=4.5;\\; x(2)=2;\\; x(3)=1$',
      '$x(1)=1;\\; x(2)=3;\\; x(3)=4.5;\\; x(4)=2;\\; x(5)=1$',
      '$x(-2)=1;\\; x(-1)=3;\\; x(0)=4.5;\\; x(1)=2;\\; x(2)=1$',
    ],
    correct: 1,
    explanation:
      'Dấu mũi tên $\\uparrow$ chỉ vị trí $n = 0$ đặt ngay dưới phần tử $3$, suy ra $x(0) = 3$. Do đó các giá trị lần lượt là: $x(-1) = 1,\\; x(0) = 3,\\; x(1) = 4.5,\\; x(2) = 2,\\; x(3) = 1$.',
  },
  {
    id: 'C1-47',
    source: 'Thi cuối kỳ 2023-1 (#a2dff3)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Tín hiệu rời rạc cơ bản',
    question: 'Tín hiệu $x(n) = u(n-2) - u(n-5)$ là tín hiệu nào sau đây:',
    options: [
      '$\\text{rect}_2(n-2)$',
      '$\\text{rect}_3(n-2)$',
      '$\\text{rect}_3(n-5)$',
      '$\\text{rect}_2(n-5)$',
    ],
    correct: 1,
    explanation:
      '$u(n-2) - u(n-5)$ có giá trị bằng $1$ tại các điểm $n = 2, 3, 4$ (độ rộng gồm $5 - 2 = 3$ mẫu liên tiếp, bắt đầu từ $n = 2$) và bằng $0$ ở các điểm khác.<br>Theo định nghĩa xung chữ nhật $\\text{rect}_3(n)$ (**Mục 1.3.2**, bằng $1$ với $0 \\le n \\le 2$), khi dịch phải 2 mẫu ta được $\\text{rect}_3(n-2)$ (bằng $1$ với $2 \\le n \\le 4$).',
  },
  {
    id: 'C1-48',
    source: 'Thi cuối kỳ 2023-1 (Kíp 3 - Trang 8)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Phép toán với tín hiệu rời rạc',
    question:
      'Cho hai tín hiệu $x_1(n) = \\delta(n-1) + 2\\delta(n-2) + 3\\delta(n-3)$ và $x_2(n) = \\delta(n-2) + 2\\delta(n-3) - \\delta(n-4)$. Tín hiệu $x_1(n) - x_2(n)$ là tín hiệu nào sau đây?',
    options: [
      '$\\delta(n-2) + \\delta(n-3)$',
      '$\\delta(n-1) + \\delta(n-2) + \\delta(n-3) - \\delta(n-4)$',
      '$\\text{rect}_4(n-1)$',
      '$\\text{rect}_3(n-1)$',
    ],
    correct: 2,
    explanation:
      'Trừ từng hệ số theo đúng vị trí $n$ (chú ý dấu trừ nhân với $-\\delta(n-4)$ thành $+\\delta(n-4)$): $$x_1(n) - x_2(n) = \\delta(n-1) + (2-1)\\delta(n-2) + (3-2)\\delta(n-3) + \\delta(n-4)$$ $$= \\delta(n-1) + \\delta(n-2) + \\delta(n-3) + \\delta(n-4) = \\text{rect}_4(n-1)$$ (4 mẫu liên tiếp bằng $1$ tại $n = 1, 2, 3, 4$).',
  },
  {
    id: 'C1-49',
    source: 'Thi cuối kỳ 2023-1 (#016f22)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Năng lượng & Công suất',
    question: 'Công suất trung bình của tín hiệu $x(n)$ được tính theo công thức nào sau đây?',
    options: [
      '$P[x(n)] = \\lim\\limits_{N\\to\\infty} \\dfrac{1}{2N+1} \\sum\\limits_{n=-N}^{N} |x(n)|^2$',
      '$P[x(n)] = \\lim\\limits_{N\\to\\infty} \\dfrac{1}{2N-1} \\sum\\limits_{n=-N}^{N} |x(n)|^2$',
      '$P[x(n)] = \\lim\\limits_{N\\to\\infty} \\dfrac{1}{2N+1} \\sum\\limits_{n=-N}^{N} |x(n)|$',
    ],
    correct: 0,
    explanation:
      'Theo công thức (1.26) **Mục 1.3.2 (trang 19 bài giảng)**: trên đoạn $[-N, N]$ có đúng $2N + 1$ mẫu, và công suất trung bình bằng giới hạn trung bình cộng của **bình phương mô-đun** $|x(n)|^2$: $$P = \\lim_{N\\to\\infty} \\frac{1}{2N+1} \\sum_{n=-N}^{N} |x(n)|^2$$',
  },
  {
    id: 'C1-50',
    source: 'Thi cuối kỳ 2023-1 (#5ab36e)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Năng lượng & Công suất',
    question: 'Công suất trung bình của tín hiệu nhảy bậc đơn vị $u(n)$ sẽ là:',
    options: [
      '$1$',
      '$\\dfrac{1}{2}$',
      '$0$',
      '$\\infty$',
    ],
    correct: 1,
    explanation:
      'Đúng theo **Ví dụ 3 (công thức 1.28–1.31, trang 20 bài giảng)**: $$P = \\lim_{N\\to\\infty} \\frac{1}{2N+1} \\sum_{n=0}^{N} u(n)^2 = \\lim_{N\\to\\infty} \\frac{N+1}{2N+1} = \\frac{1}{2}$$ (Tín hiệu $u(n)$ có năng lượng $E = \\infty$ nhưng công suất hữu hạn $P = \\frac{1}{2}$ nên là tín hiệu công suất.)',
  },
  {
    id: 'C1-51',
    source: 'Thi cuối kỳ 2023-1 (#cfdc1e / #04)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Tín hiệu bị chặn',
    question:
      'Cho hai tín hiệu $x_1(n) = \\left(\\dfrac{1}{2}\\right)^n u(n)$ và $x_2(n) = 2^n u(n)$. Phát biểu nào sau đây là đúng và đủ về hai tín hiệu?',
    options: [
      'Cả hai tín hiệu đều bị chặn',
      'Tín hiệu $x_1(n)$ bị chặn, tín hiệu $x_2(n)$ không bị chặn',
      'Tín hiệu $x_1(n)$ không bị chặn, tín hiệu $x_2(n)$ bị chặn',
      'Cả hai tín hiệu đều không bị chặn',
    ],
    correct: 1,
    explanation:
      'Theo định nghĩa tín hiệu bị chặn (**Mục 1.4.5, trang 33**): tồn tại hằng số $M < \\infty$ sao cho $|x(n)| \\le M$ với mọi $n$.<br>• Với $x_1(n) = (1/2)^n u(n)$: $|x_1(n)| \\le 1 < \\infty$ với mọi $n$ (giảm dần về $0$) $\\Rightarrow$ **Bị chặn**.<br>• Với $x_2(n) = 2^n u(n)$: khi $n \\to +\\infty$ thì $2^n \\to +\\infty$, không tồn tại chặn trên hữu hạn $\\Rightarrow$ **Không bị chặn**.',
  },

  // --- Mục 1.4: Hệ thống rời rạc (22 câu) ---
  {
    id: 'C1-21',
    source: 'Thi Quá trình (#adcbfa / #fa5569)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Hệ thống bất biến',
    question:
      'Đối với một hệ thống TTBB, nếu ta có $y(n)$ là đáp ứng đối với tín hiệu vào $x(n)$ còn $y(n - n_0)$ là đáp ứng với tín hiệu vào $x(n - n_0)$ với mọi $n_0$ nguyên dương, thì hệ thống đó được gọi là:',
    options: [
      'Hệ thống bất biến',
      'Hệ thống ổn định',
      'Hệ thống nhân quả',
      'Hệ thống tuyến tính',
    ],
    correct: 0,
    explanation:
      'Theo định nghĩa tại **Mục 1.4.3 (Bài giảng IT4172)**: Hệ thống mà đáp ứng với tác động trễ $x(n-n_0)$ chính là $y(n-n_0)$ (chỉ bị trễ đúng $n_0$ mẫu) được gọi là **hệ thống bất biến** (theo thời gian).',
  },
  {
    id: 'C1-22',
    source: 'Thi Quá trình (#ea284a / #a1acf3)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Hệ thống tuyến tính',
    question:
      'Trong các hệ thống được biểu diễn bằng phương trình vào-ra sau, hệ thống nào **không tuyến tính**?',
    options: [
      '$y(n) = x^3(n)$',
      '$y(n) = x(2n+1)$',
      '$y(n) = x(n^2+1)$',
      '$y(n) = x(n) - 2x(n-1)$',
    ],
    correct: 0,
    explanation:
      'Kiểm tra theo tiêu chuẩn tuyến tính (**Mục 1.4.2**):<br>• $y(n) = x^3(n)$: $T[a x(n)] = a^3 x^3(n) \\neq a T[x(n)]$ (vi phạm tính chất tỷ lệ) $\\Rightarrow$ **Không tuyến tính**.<br>• Các hệ $x(2n+1)$, $x(n^2+1)$ chỉ biến đổi trục thời gian $n$, còn $x(n)-2x(n-1)$ là tổ hợp tuyến tính, nên cả 3 đều **tuyến tính**.',
  },
  {
    id: 'C1-23',
    source: 'Thi Quá trình (#ea11ce / #45e107)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Hệ thống tuyến tính',
    question:
      'Cho hai hệ thống có quan hệ vào-ra lần lượt như sau:<br>• Hệ thống thứ nhất: $y(n) = x^2(n)$<br>• Hệ thống thứ hai: $y(n) = x(n^2)$<br>Phát biểu nào sau đây về hai hệ thống là đúng?',
    options: [
      'Cả hai hệ thống là phi tuyến',
      'Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính',
      'Cả hai hệ thống là tuyến tính',
      'Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến',
    ],
    correct: 1,
    explanation:
      'So sánh trực tiếp (tương ứng **Bài tập 1.8(b, c)** trong bài giảng):<br>• **Hệ 1:** $y(n) = x^2(n)$ bình phương biên độ $\\Rightarrow T[a x_1 + b x_2] = (a x_1 + b x_2)^2 \\neq a x_1^2 + b x_2^2 \\Rightarrow$ **Phi tuyến**.<br>• **Hệ 2:** $y(n) = x(n^2)$ chỉ đổi chỉ số thời gian $\\Rightarrow T[a x_1(n) + b x_2(n)] = a x_1(n^2) + b x_2(n^2) \\Rightarrow$ **Tuyến tính**.',
  },
  {
    id: 'C1-24',
    source: 'Thi Quá trình (#3ca749 / #879337)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Hệ thống tuyến tính',
    question:
      'Cho hai hệ thống có quan hệ vào-ra lần lượt như sau:<br>• Hệ thống thứ nhất: $y(n) = 2x(n) + x(n-1)$<br>• Hệ thống thứ hai: $y(n) = 2x(n) + 2$<br>Phát biểu nào sau đây về hai hệ thống là đúng?',
    options: [
      'Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến',
      'Cả hai hệ thống là tuyến tính',
      'Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính',
      'Cả hai hệ thống là phi tuyến',
    ],
    correct: 0,
    explanation:
      '• **Hệ 1:** $y(n) = 2x(n) + x(n-1)$ thỏa mãn cả tính chất tỷ lệ và tính chất tổ hợp (**Mục 1.4.2**) $\\Rightarrow$ **Tuyến tính**.<br>• **Hệ 2:** $y(n) = 2x(n) + 2$ có dạng $Ax(n)+B$ (**Bài tập 1.8d**): khi $x(n) = 0$ thì $y(n) = 2 \\neq 0$, vi phạm $T[0]=0$ $\\Rightarrow$ **Phi tuyến**.',
  },
  {
    id: 'C1-25',
    source: 'Mã đề 02 - Câu 9',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Hệ thống tuyến tính',
    question:
      'Cho hệ thống thứ nhất: $y(n) = x(n^3)$ và hệ thống thứ hai: $y(n) = 2x(n)$. Đâu là phát biểu đúng về tính tuyến tính của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến',
      'Cả hai hệ thống là tuyến tính',
      'Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính',
      'Cả hai hệ thống là phi tuyến',
    ],
    correct: 1,
    explanation:
      '• **Hệ 1:** $T[a x_1(n) + b x_2(n)] = a x_1(n^3) + b x_2(n^3) \\Rightarrow$ **Tuyến tính**.<br>• **Hệ 2:** $y(n) = 2x(n)$ là phép nhân hằng số $\\Rightarrow$ **Tuyến tính**.<br>Vậy **cả hai hệ thống đều là tuyến tính**.',
  },
  {
    id: 'C1-26',
    source: 'Thi Quá trình (#b5af5b / #f5bfa3)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tuyến tính & Bất biến',
    question: 'Hệ thống mô tả bởi quan hệ đầu vào-ra $y(n) = x(n^3)$ là hệ thống gì?',
    options: [
      'Không tuyến tính và không bất biến',
      'Không tuyến tính và bất biến',
      'Tuyến tính và bất biến',
      'Tuyến tính và không bất biến',
    ],
    correct: 3,
    explanation:
      '• **Tuyến tính:** Chỉ biến đổi chỉ số thời gian $n \\to n^3$ nên thỏa mãn xếp chồng $\\Rightarrow$ **Tuyến tính**.<br>• **Bất biến:** Với đầu vào trễ $x_1(n) = x(n-n_0)$, đầu ra là $y_1(n) = x_1(n^3) = x(n^3 - n_0)$, khác với $y(n-n_0) = x((n-n_0)^3)$ $\\Rightarrow$ **Không bất biến**.',
  },
  {
    id: 'C1-27',
    source: 'Thi Quá trình (#b / #63d663)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tuyến tính & Bất biến',
    question: 'Hệ thống mô tả bởi quan hệ đầu vào-ra $y(n) = x^3(n)$ là hệ thống gì?',
    options: [
      'Không tuyến tính và không bất biến',
      'Không tuyến tính và bất biến',
      'Tuyến tính và bất biến',
      'Tuyến tính và không bất biến',
    ],
    correct: 1,
    explanation:
      '• **Tuyến tính:** Chứa lũy thừa bậc 3 của biên độ $x(n)$ $\\Rightarrow$ **Không tuyến tính**.<br>• **Bất biến:** Với $x_1(n) = x(n-n_0)$, đầu ra là $y_1(n) = x_1^3(n) = x^3(n-n_0) = y(n-n_0)$ $\\Rightarrow$ **Bất biến**.',
  },
  {
    id: 'C1-28',
    source: 'Thi Quá trình (#6cc6a1 / #fc5330)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tuyến tính & Bất biến',
    question: 'Hệ thống mô tả bởi quan hệ đầu vào-ra $y(n) = n x^2(n)$ là hệ thống gì?',
    options: [
      'Không tuyến tính và không bất biến',
      'Không tuyến tính và bất biến',
      'Tuyến tính và bất biến',
      'Tuyến tính và không bất biến',
    ],
    correct: 0,
    explanation:
      '• **Tuyến tính:** Chứa $x^2(n)$ nên **không tuyến tính**.<br>• **Bất biến:** Có hệ số $n$ phụ thuộc thời gian (**Mục 1.4.3**): $y_1(n) = n x^2(n-n_0) \\neq (n-n_0) x^2(n-n_0) = y(n-n_0)$ nên **không bất biến**.',
  },
  {
    id: 'C1-29',
    source: 'Thi Quá trình (#5e08ae / #08ae5b)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính nhân quả',
    question:
      'Cho hai hệ thống TTBB có quan hệ vào-ra như sau:<br>• Hệ thống thứ nhất: $y(n) = x(n) + 3x(n-2)$<br>• Hệ thống thứ hai: $y(n) = 2x(n+1) + x(n+3)$<br>Đâu là nhận xét đúng về tính nhân quả của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là nhân quả, hệ thống thứ hai phản nhân quả',
      'Cả hai hệ thống đều không nhân quả',
      'Hệ thống thứ nhất không nhân quả, hệ thống thứ hai phản nhân quả',
      'Cả hai hệ thống đều nhân quả',
    ],
    correct: 0,
    explanation:
      'Theo **Mục 1.4.4 (Bài giảng IT4172, trang 32)**:<br>• **Hệ 1:** $y(n)$ chỉ phụ thuộc hiện tại $x(n)$ và quá khứ $x(n-2)$ $\\Rightarrow$ **Nhân quả**.<br>• **Hệ 2:** $y(n)$ chỉ phụ thuộc hoàn toàn vào các mẫu ở tương lai $x(n+1), x(n+3)$ ($h(n)=0$ với $n \\ge 0$) $\\Rightarrow$ **Phản nhân quả**.',
  },
  {
    id: 'C1-30',
    source: 'Mã đề 02 - Câu 10',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính nhân quả',
    question:
      'Cho hệ thống thứ nhất: $y(n) = x(n)u(n)$ và hệ thống thứ hai: $y(n) = x(n^2)$. Đâu là phát biểu đúng về tính nhân quả của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả',
      'Cả hai hệ thống là nhân quả',
      'Hệ thống thứ nhất là không nhân quả, hệ thống thứ hai là nhân quả',
      'Cả hai hệ thống là không nhân quả',
    ],
    correct: 0,
    explanation:
      '• **Hệ 1:** $y(n) = x(n)u(n)$ chỉ dùng giá trị đầu vào tại đúng thời điểm hiện tại $n$ $\\Rightarrow$ **Nhân quả**.<br>• **Hệ 2:** $y(n) = x(n^2)$. Tại $n = 2$, $y(2) = x(4)$ phụ thuộc vào mẫu đầu vào ở tương lai ($4 > 2$) $\\Rightarrow$ **Không nhân quả**.',
  },
  {
    id: 'C1-31',
    source: 'Mã đề 02 - Câu 11',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính nhân quả',
    question:
      'Cho hệ thống thứ nhất: $y(n) = x(n-3)$ và hệ thống thứ hai: $y(n) = x(3-n)$. Đâu là phát biểu đúng về tính nhân quả của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả',
      'Cả hai hệ thống là nhân quả',
      'Hệ thống thứ nhất là không nhân quả, hệ thống thứ hai là nhân quả',
      'Cả hai hệ thống là không nhân quả',
    ],
    correct: 0,
    explanation:
      '• **Hệ 1:** $y(n) = x(n-3)$ luôn có $n - 3 < n$ (chỉ dùng quá khứ) $\\Rightarrow$ **Nhân quả**.<br>• **Hệ 2:** $y(n) = x(3-n)$. Tại $n = 0$, $y(0) = x(3)$ phụ thuộc vào tương lai ($3 > 0$) $\\Rightarrow$ **Không nhân quả**.',
  },
  {
    id: 'C1-32',
    source: 'Mã đề 02 - Câu 12',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính ổn định',
    question:
      'Cho hệ thống thứ nhất: $y(n) = x(n)u(n)$ và hệ thống thứ hai: $y(n) = \\text{sign}[x(n)]$. Đâu là phát biểu đúng về tính ổn định của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là ổn định, hệ thống thứ hai là không ổn định',
      'Cả hai hệ thống là ổn định',
      'Hệ thống thứ nhất là không ổn định, hệ thống thứ hai là ổn định',
      'Cả hai hệ thống là không ổn định',
    ],
    correct: 1,
    explanation:
      'Theo định nghĩa ổn định BIBO tại **Mục 1.4.5**: nếu $|x(n)| \\le M_x < \\infty$:<br>• **Hệ 1:** $|y(n)| = |x(n)u(n)| \\le M_x < \\infty \\Rightarrow$ **Ổn định**.<br>• **Hệ 2:** $|y(n)| = |\\text{sign}[x(n)]| \\le 1 < \\infty \\Rightarrow$ **Ổn định**.',
  },
  {
    id: 'C1-33',
    source: 'Mã đề 02 - Câu 13',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính ổn định',
    question:
      'Cho hệ thống thứ nhất: $y(n) = \\cos[x(n)]$ và hệ thống thứ hai: $y(n) = x(n)\\cos(\\omega_0 n)$. Đâu là phát biểu đúng về tính ổn định của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất là ổn định, hệ thống thứ hai là không ổn định',
      'Cả hai hệ thống là ổn định',
      'Hệ thống thứ nhất là không ổn định, hệ thống thứ hai là ổn định',
      'Cả hai hệ thống là không ổn định',
    ],
    correct: 1,
    explanation:
      'Giả sử đầu vào bị chặn $|x(n)| \\le M_x < \\infty$:<br>• **Hệ 1:** $|y(n)| = |\\cos[x(n)]| \\le 1 < \\infty \\Rightarrow$ **Ổn định**.<br>• **Hệ 2:** $|y(n)| = |x(n)\\cos(\\omega_0 n)| \\le M_x < \\infty \\Rightarrow$ **Ổn định**.',
  },
  {
    id: 'C1-34',
    source: 'Mã đề 02 - Câu 5',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính đáp ứng hệ thống',
    question:
      'Cho tín hiệu $x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$. Hãy xác định $y(3)$ biết $y(n)$ là tín hiệu ra khi cho $x(n)$ đi qua hệ thống: $$y(n) = \\frac{1}{3}[x(n+1) + x(n) + x(n-1)]$$',
    options: [
      '$y(3) = 0$',
      '$y(3) = \\dfrac{2}{3}$',
      '$y(3) = \\dfrac{5}{3}$',
      '$y(3) = 1$',
    ],
    correct: 2,
    explanation:
      'Tương ứng **Bài tập 1.7(d)** trong bài giảng. Thay $n = 3$: $$y(3) = \\frac{1}{3}[x(4) + x(3) + x(2)] = \\frac{1}{3}(0 + 3 + 2) = \\frac{5}{3}$$',
  },
  {
    id: 'C1-35',
    source: 'Mã đề 02 - Câu 6',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính đáp ứng hệ thống',
    question:
      'Cho tín hiệu $x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$. Hãy xác định $y(1)$ biết $y(n)$ là tín hiệu ra khi cho $x(n)$ đi qua hệ thống: $$y(n) = \\sum_{k=-\\infty}^{n} x(k) = x(n) + x(n-1) + x(n-2) + \\dots$$',
    options: [
      '$y(1) = 6$',
      '$y(1) = 7$',
      '$y(1) = 8$',
      '$y(1) = 9$',
    ],
    correct: 1,
    explanation:
      'Tương ứng **Bài tập 1.7(g)** trong bài giảng. Vì $x(k) = 0$ với $k < -3$: $$y(1) = x(-3) + x(-2) + x(-1) + x(0) + x(1) = 3 + 2 + 1 + 0 + 1 = 7$$',
  },
  {
    id: 'C1-36',
    source: 'Thi Quá trình (#ad831a / #344486)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tổng chập',
    question: 'Tín hiệu $y(n) = x(n) * \\delta(n - M)$ là tín hiệu nào dưới đây?',
    options: [
      '$y(n) = \\delta(n - M)$',
      '$y(n) = x(n - M)$',
      '$y(n) = x(n + M)$',
      '$y(n) = x(M)$',
    ],
    correct: 1,
    explanation:
      'Áp dụng định nghĩa tổng chập (**Mục 1.4.3**): $$x(n) * \\delta(n - M) = \\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - M - k) = x(n - M)$$',
  },
  {
    id: 'C1-37',
    source: 'Thi Quá trình (#a81221 / #221322)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Ghép nối tiếp hệ thống TTBB',
    question:
      'Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\delta(n) + 2\\delta(n-1)$ và $h_2(n) = 3\\delta(n) + \\delta(n-1)$ được mắc **nối tiếp**. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương với hai hệ thống đó?',
    options: [
      '$h(n) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$',
      '$h(n) = 4\\delta(n-1) + 3\\delta(n-2)$',
      '$h(n) = 3\\delta(n-1) + 7\\delta(n-2) + 2\\delta(n-3)$',
      '$h(n) = 4\\delta(n) + 3\\delta(n-1)$',
    ],
    correct: 0,
    explanation:
      'Theo tính chất kết hợp của tổng chập (**Mục 1.4.3, trang 30**), hai hệ mắc **nối tiếp** có đáp ứng xung tương đương $h(n) = h_1(n) * h_2(n)$: $$h(n) = [\\delta(n) + 2\\delta(n-1)] * [3\\delta(n) + \\delta(n-1)] = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$$',
  },
  {
    id: 'C1-38',
    source: 'Thi Quá trình (#0ee605 / #58f8)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Ghép song song hệ thống TTBB',
    question:
      'Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\delta(n) + 2\\delta(n-1)$ và $h_2(n) = 3\\delta(n) + \\delta(n-1)$ được mắc **song song**. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương với 2 hệ thống đó?',
    options: [
      '$h(n) = 4\\delta(n) + 3\\delta(n-1)$',
      '$h(n) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$',
      '$h(n) = 4\\delta(n-1) + 3\\delta(n-2)$',
      '$h(n) = 3\\delta(n-1) + 7\\delta(n-2) + 2\\delta(n-3)$',
    ],
    correct: 0,
    explanation:
      'Theo tính chất phân phối của tổng chập (**Mục 1.4.3, trang 31**), hai hệ mắc **song song** có đáp ứng xung tương đương là tổng: $$h(n) = h_1(n) + h_2(n) = (1+3)\\delta(n) + (2+1)\\delta(n-1) = 4\\delta(n) + 3\\delta(n-1)$$',
  },
  {
    id: 'C1-39',
    source: 'Thi Quá trình (#0ba44e / #d70ba4)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính tổng chập',
    question:
      'Cho hệ thống TTBB có đáp ứng xung: $h(n) = 3\\delta(n) + 2\\delta(n-1)$. Với tín hiệu vào $x(n) = \\text{rect}_3(n)$, hãy tính đáp ứng $y(n)$ của hệ thống:',
    options: [
      '$y(n) = 5\\delta(n) + 3\\delta(n-1) + 5\\delta(n-2)$',
      '$y(n) = 5\\delta(n) + 3\\delta(n-1) + 3\\delta(n-2) + 5\\delta(n-3)$',
      '$y(n) = 3\\delta(n) + 5\\delta(n-1) + 3\\delta(n-2)$',
      '$y(n) = 3\\delta(n) + 5\\delta(n-1) + 5\\delta(n-2) + 2\\delta(n-3)$',
    ],
    correct: 3,
    explanation:
      'Ta có $\\text{rect}_3(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$ (**Mục 1.3.2**).<br>Tính tổng chập $y(n) = x(n) * h(n) = 3x(n) + 2x(n-1)$: $$y(n) = 3[\\delta(n) + \\delta(n-1) + \\delta(n-2)] + 2[\\delta(n-1) + \\delta(n-2) + \\delta(n-3)]$$ $$= 3\\delta(n) + 5\\delta(n-1) + 5\\delta(n-2) + 2\\delta(n-3)$$',
  },
  {
    id: 'C1-40',
    source: 'Thi Quá trình (#eaccb8 / #ccb83d)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính tổng chập',
    question:
      'Cho hệ thống TTBB có đáp ứng xung $h(n) = \\delta(n-1) + 3\\delta(n-2)$. Với tín hiệu vào $x(n) = \\delta(n) + 2\\delta(n-1) + \\delta(n-2)$, hãy tính đáp ứng $y(n)$ của hệ thống:',
    options: [
      '$y(n) = \\delta(n) + 5\\delta(n-1) + 7\\delta(n-2) + 3\\delta(n-3)$',
      '$y(n) = \\delta(n-1) + 3\\delta(n-2) + 4\\delta(n-3)$',
      '$y(n) = \\delta(n-1) + 5\\delta(n-2) + 7\\delta(n-3) + 3\\delta(n-4)$',
      '$y(n) = \\delta(n) + 3\\delta(n-1) + 4\\delta(n-2)$',
    ],
    correct: 2,
    explanation:
      'Tính $y(n) = x(n) * h(n) = x(n-1) + 3x(n-2)$:<br>• $x(n-1) = \\delta(n-1) + 2\\delta(n-2) + \\delta(n-3)$<br>• $3x(n-2) = 3\\delta(n-2) + 6\\delta(n-3) + 3\\delta(n-4)$<br>Cộng lại: $$y(n) = \\delta(n-1) + 5\\delta(n-2) + 7\\delta(n-3) + 3\\delta(n-4)$$',
  },
  {
    id: 'C1-41',
    source: 'Mã đề 02 - Câu 14',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Ghép hệ thống hỗn hợp',
    question:
      'Cho các hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\text{rect}_3(n)$, $h_2(n) = 0.5\\delta(n) + \\delta(n-1)$ và $h_3(n) = 0.5\\delta(n) + 0.5\\delta(n-1)$ được mắc như hình vẽ. Cho $x(n) = \\delta(n) + \\delta(n-2)$. Tính $y(3)$?',
    diagram: 'blockDiagramDe2Q14',
    options: [
      '$y(3) = 0.5$',
      '$y(3) = 1$',
      '$y(3) = 1.5$',
      '$y(3) = 2$',
    ],
    correct: 2,
    explanation:
      'Đáp ứng xung tương đương của hệ thống:<br>• Cụm song song: $h_{23}(n) = h_2(n) + h_3(n) = \\delta(n) + 1.5\\delta(n-1)$.<br>• Ghép nối tiếp với $h_1(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$: $$h(n) = h_1(n) * h_{23}(n) = \\delta(n) + 2.5\\delta(n-1) + 2.5\\delta(n-2) + 1.5\\delta(n-3)$$ Suy ra $h(3) = 1.5$ và $h(1) = 2.5$.<br>**Lưu ý về đề gốc (Mã đề 02):** Tính đúng $y(n) = x(n)*h(n) = h(n) + h(n-2)$ sẽ cho $y(3) = h(3) + h(1) = 1.5 + 2.5 = 4$ (không nằm trong 4 lựa chọn). Bảng đáp án chính thức của Mã đề 02 chọn **C ($1.5$)** chính là giá trị $h(3) = 1.5$ do lỗi đánh máy trong đề gốc.',
  },
  {
    id: 'C1-42',
    source: 'Mã đề 02 - Câu 15',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Ghép song song hệ thống TTBB',
    question:
      'Cho các hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\dfrac{n}{2}$ với $1 \\le n \\le 2$ (và bằng $0$ với $n$ còn lại), và $h_2(n) = \\delta(n) + \\dfrac{1}{2}\\delta(n-1)$ được mắc như hình vẽ. Cho $x(n) = \\text{rect}_2(n)$. Tính $y(1)$?',
    diagram: 'blockDiagramDe2Q15',
    options: [
      '$y(1) = 0$',
      '$y(1) = 1$',
      '$y(1) = 2$',
      '$y(1) = 3$',
    ],
    correct: 2,
    explanation:
      '• Viết tường minh: $h_1(n) = \\frac{1}{2}\\delta(n-1) + \\delta(n-2)$ và $h_2(n) = \\delta(n) + \\frac{1}{2}\\delta(n-1)$.<br>• Mắc song song: $h(n) = h_1(n) + h_2(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$.<br>• Với $x(n) = \\text{rect}_2(n) = \\delta(n) + \\delta(n-1)$: $y(n) = h(n) + h(n-1)$.<br>• Tại $n = 1$: $y(1) = h(1) + h(0) = 1 + 1 = 2$.',
  },
  {
    id: 'C1-52',
    source: 'Thi cuối kỳ 2023-1 (#1096d7)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Định nghĩa hệ thống tuyến tính',
    question:
      'Hãy chọn câu trả lời đúng và tổng quát cho phát biểu sau: "Một hệ thống rời rạc được đặc trưng bởi phép biến đổi $T[\\cdot]$ biểu diễn mối quan hệ giữa tín hiệu vào và tín hiệu ra. Hệ thống là tuyến tính nếu $T[\\cdot]$ thỏa mãn điều kiện ..."',
    options: [
      '$T[x_1(n) + x_2(n)] = T[x_1(n)] \\cdot T[x_2(n)]$',
      '$T[x_1(n) + x_2(n)] = T[x_1(n)] + T[x_2(n)]$',
      '$T[a x(n)] = a T[x(n)]$',
      '$T[a x_1(n) + b x_2(n)] = a T[x_1(n)] + b T[x_2(n)]$',
    ],
    correct: 3,
    explanation:
      'Theo công thức (1.42) **Mục 1.4.2 (trang 26 bài giảng)**: điều kiện **tổng quát** của tính tuyến tính (gộp cả tính tỷ lệ và tính tổ hợp) là: $$T[a x_1(n) + b x_2(n)] = a T[x_1(n)] + b T[x_2(n)]$$ (Hai phương án B và C chỉ là từng điều kiện riêng lẻ, chưa đầy đủ.)',
  },
  {
    id: 'C1-53',
    source: 'Thi cuối kỳ 2023-1 (#48bcb3)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tổng chập',
    question: 'Phép tính tổng chập làm nhiệm vụ nào sau đây?',
    options: [
      'Xác định năng lượng của tín hiệu',
      'Xác định công suất của tín hiệu',
      'Không có đáp án nào đúng',
      'Xác định đáp ứng của hệ thống TTBB khi biết tín hiệu vào và đáp ứng xung',
    ],
    correct: 3,
    explanation:
      'Theo **Mục 1.4.3 (công thức 1.56, trang 28 bài giảng)**: đối với hệ thống tuyến tính bất biến (TTBB), đáp ứng đầu ra $y(n)$ được xác định bằng phép tổng chập $y(n) = x(n) * h(n)$ khi biết tín hiệu vào $x(n)$ và đáp ứng xung $h(n)$.',
  },
  {
    id: 'C1-54',
    source: 'Thi cuối kỳ 2023-1 (#c01254)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính tổng chập',
    question:
      'Biết hàm đáp ứng xung của hệ thống $h(n) = \\delta(n) - \\delta(n-1)$, hãy xác định giá trị $y(2)$ nếu tín hiệu đầu vào $x(n) = n^2$:',
    options: [
      '$0$',
      '$2$',
      '$3$',
      '$1$',
    ],
    correct: 2,
    explanation:
      'Tính đáp ứng $y(n)$ bằng tổng chập: $$y(n) = x(n) * [\\delta(n) - \\delta(n-1)] = x(n) - x(n-1)$$ Thay $n = 2$ với $x(n) = n^2$: $$y(2) = x(2) - x(1) = 2^2 - 1^2 = 4 - 1 = 3$$',
  },
  {
    id: 'C1-55',
    source: 'Thi cuối kỳ 2023-1 (#9)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Ghép hệ thống hỗn hợp',
    question:
      'Cho ba hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = 0.5\\delta(n) + \\delta(n-1)$, $h_2(n) = \\delta(n) + 1.5\\delta(n-1)$ và $h_3(n) = 0.5\\delta(n) + 0.5\\delta(n-1)$ được mắc như hình vẽ. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương với 3 hệ thống trên?',
    diagram: 'blockDiagramDe2Q14',
    options: [
      '$h(n) = \\delta(n) + 2.25\\delta(n-1) + 0.75\\delta(n-2)$',
      '$h(n) = \\delta(n-1) + 2.25\\delta(n-2) + 0.75\\delta(n-3)$',
      '$h(n) = 0.75\\delta(n) + 2.5\\delta(n-1) + 2\\delta(n-2)$',
      '$h(n) = 0.75\\delta(n-1) + 2.5\\delta(n-2) + 2\\delta(n-3)$',
    ],
    correct: 2,
    explanation:
      '• Cụm song song: $h_{23}(n) = h_2(n) + h_3(n) = (1 + 0.5)\\delta(n) + (1.5 + 0.5)\\delta(n-1) = 1.5\\delta(n) + 2\\delta(n-1)$.<br>• Mắc nối tiếp với $h_1(n) = 0.5\\delta(n) + \\delta(n-1)$: $$h(n) = [0.5\\delta(n) + \\delta(n-1)] * [1.5\\delta(n) + 2\\delta(n-1)]$$ $$= 0.75\\delta(n) + (1 + 1.5)\\delta(n-1) + 2\\delta(n-2) = 0.75\\delta(n) + 2.5\\delta(n-1) + 2\\delta(n-2)$$',
  },
  {
    id: 'C1-56',
    source: 'Thi cuối kỳ 2023-1 (#b47954)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Ghép song song hệ thống TTBB',
    question:
      'Cho hệ thống như trong sơ đồ sau với $h_1(n) = \\dfrac{n}{2}$ khi $1 \\le n \\le 2$ (và bằng $0$ với $n$ còn lại), $h_2(n) = \\text{rect}_3(n)$. Tìm đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = \\delta(n) - \\delta(n-1)$:',
    diagram: 'blockDiagramDe2Q15',
    options: [
      '$\\delta(n) + 0.5\\delta(n-1) + 0.5\\delta(n-2) - 2\\delta(n-3)$',
      '$\\delta(n) + 0.5\\delta(n-1) + 0.5\\delta(n-2) - \\delta(n-3)$',
      '$\\delta(n-1) + 0.5\\delta(n-2) + 0.5\\delta(n-3) - 2\\delta(n-4)$',
      '$\\delta(n) + 1.5\\delta(n-1) + 2\\delta(n-2) - 2\\delta(n-3)$',
    ],
    correct: 0,
    explanation:
      '• Viết tường minh: $h_1(n) = 0.5\\delta(n-1) + \\delta(n-2)$ và $h_2(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$.<br>• Mắc song song: $h(n) = h_1(n) + h_2(n) = \\delta(n) + 1.5\\delta(n-1) + 2\\delta(n-2)$.<br>• Tổng chập với $x(n) = \\delta(n) - \\delta(n-1)$: $$y(n) = h(n) - h(n-1) = [\\delta(n) + 1.5\\delta(n-1) + 2\\delta(n-2)] - [\\delta(n-1) + 1.5\\delta(n-2) + 2\\delta(n-3)]$$ $$= \\delta(n) + 0.5\\delta(n-1) + 0.5\\delta(n-2) - 2\\delta(n-3)$$',
  },
  {
    id: 'C1-57',
    source: 'Thi cuối kỳ 2023-1 (#f08)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính tổng chập',
    question:
      'Cho một hệ thống tuyến tính bất biến có hàm đáp ứng xung như sau: $h(n) = \\dfrac{n}{2} - 1$ với $0 \\le n \\le 4$ và bằng $0$ với các $n$ còn lại. Hãy xác định đáp ứng $y(n)$ của hệ thống với tín hiệu $x(n) = 2\\delta(n) + \\delta(n-1) - \\delta(n-3)$:',
    options: [
      '$y(n) = \\delta(n) + 2\\delta(n-1) + 0.5\\delta(n-2) + 3\\delta(n-3) + 3\\delta(n-4) + \\delta(n-5)$',
      '$y(n) = -2\\delta(n) - 2\\delta(n-1) - 0.5\\delta(n-2) + \\delta(n-3) + 2.5\\delta(n-4) + \\delta(n-5)$',
      '$y(n) = 2\\delta(n) - \\delta(n-1) + \\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) - \\delta(n-5)$',
      '$y(n) = -2\\delta(n) - 3\\delta(n-1) + 0.5\\delta(n-2) + 2\\delta(n-3) - 3\\delta(n-4) - \\delta(n-5)$',
    ],
    correct: 1,
    explanation:
      'Tính các mẫu $h(n)$ với $0 \\le n \\le 4$: $h(0)=-1,\\; h(1)=-0.5,\\; h(2)=0,\\; h(3)=0.5,\\; h(4)=1$.<br>• Tính $2h(n) + h(n-1)$: $$-2\\delta(n) - 2\\delta(n-1) - 0.5\\delta(n-2) + \\delta(n-3) + 2.5\\delta(n-4) + \\delta(n-5)$$ khớp chính xác từng hệ số với **phương án B**!<br>**Lưu ý lỗi đề gốc trên hệ thống thi:** Cả 4 phương án đều dừng ở $\\delta(n-5)$ do người ra đề bỏ sót thành phần $-h(n-3)$ khi tạo đáp án (nếu tính đầy đủ cả $-\\delta(n-3)$ thì kết quả sẽ có thêm $+\\delta(n-3)+0.5\\delta(n-4)-0.5\\delta(n-6)-\\delta(n-7)$). Khi gặp câu `#f08` trong đề thi, đáp án chuẩn của hệ thống là **B**.',
  },
  {
    id: 'C1-58',
    source: 'Thi cuối kỳ 2023-1 (#92093c / #592093)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính nhân quả',
    question: '$h(n)$ nào sau đây là đáp ứng xung của hệ thống TTBB và nhân quả?',
    options: [
      '$h(n) = u(n+1)$',
      '$h(n) = -u(-n-1)$',
      '$h(n) = -u(n-1)$',
      '$h(n) = -u(n+1)$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 1.4.4 (trang 32 bài giảng)**: hệ thống TTBB nhân quả khi và chỉ khi **$h(n) = 0$ với mọi $n < 0$**.<br>• $u(n+1)$ và $-u(n+1)$ khác $0$ tại $n = -1$ (không nhân quả).<br>• $-u(-n-1)$ khác $0$ với mọi $n \\le -1$ (phản nhân quả).<br>• **$-u(n-1)$** chỉ khác $0$ với $n \\ge 1$, tức bằng $0$ với mọi $n < 0$ $\\Rightarrow$ **Nhân quả**.',
  },
  {
    id: 'C1-59',
    source: 'Thi cuối kỳ 2023-1 (#9674ad)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Nhân quả & Ổn định',
    question: '$h(n)$ nào sau đây là đáp ứng xung của hệ TTBB, nhân quả (và ổn định)?',
    options: [
      '$h(n) = -u(n)$',
      '$h(n) = u(n) - u(n-3)$',
      '$h(n) = u(n)$',
      '$h(n) = 2^n u(n)$',
    ],
    correct: 1,
    explanation:
      '**Lưu ý câu bẫy/thiếu chữ trong đề gốc:** Trong đề gốc chỉ ghi <em>"hệ TTBB và nhân quả"</em>, nhưng cả 4 phương án đều có $h(n) = 0$ với $n < 0$ (đều nhân quả!). Xét thêm điều kiện **ổn định** ($\\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$, **Mục 1.4.5**):<br>• $-u(n)$, $u(n)$, $2^n u(n)$ đều có tổng $\\sum |h(n)| = \\infty$ (không ổn định).<br>• Duy nhất **$h(n) = u(n) - u(n-3) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$** có $\\sum |h(n)| = 3 < \\infty$ $\\Rightarrow$ vừa nhân quả vừa ổn định!',
  },
  {
    id: 'C1-60',
    source: 'Thi cuối kỳ 2023-1 (#d44a7a)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính ổn định',
    question:
      'Cho hai hệ thống TTBB nhân quả có quan hệ vào-ra lần lượt là:<br>• Hệ thống thứ nhất: $y(n) = x(n) + 3x(n-1)$<br>• Hệ thống thứ hai: $y(n) - 2y(n-1) = x(n)$<br>Đâu là phát biểu đúng về tính ổn định của hai hệ thống?',
    options: [
      'Hệ thống thứ nhất không ổn định, hệ thống thứ hai ổn định',
      'Hệ thống thứ nhất ổn định, hệ thống thứ hai không ổn định',
      'Cả hai hệ thống đều ổn định',
      'Cả hai hệ thống đều không ổn định',
    ],
    correct: 1,
    explanation:
      'Kiểm tra điều kiện khả tổng tuyệt đối $\\sum |h(n)| < \\infty$ (**Mục 1.4.5, trang 33–34 bài giảng**):<br>• **Hệ 1:** $h_1(n) = \\delta(n) + 3\\delta(n-1) \\Rightarrow \\sum |h_1(n)| = 1 + 3 = 4 < \\infty \\Rightarrow$ **Ổn định**.<br>• **Hệ 2:** Giải đệ quy với $x(n) = \\delta(n)$ (hệ nhân quả) được $h_2(n) = 2^n u(n)$. Vì $|a| = 2 \\ge 1$ nên $\\sum_{n=0}^{\\infty} 2^n = \\infty \\Rightarrow$ **Không ổn định**.',
  },
  {
    id: 'C1-61',
    source: 'Thi cuối kỳ 2023-1 (#b93c3c / #c7bd10)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính ổn định',
    question:
      'Cho hệ thống TTBB nhân quả có quan hệ vào-ra như sau: $y(n) - a \\cdot y(n-1) = x(n)$. Hãy xác định điều kiện của tham số $a$ để cho hệ thống ổn định?',
    options: [
      '$a < -1$ hoặc $a > 1$',
      '$a > 1$',
      '$-1 < a < 1$',
      '$a < -1$',
    ],
    correct: 2,
    explanation:
      'Trùng khớp **Bài tập 1.12(a) (trang 43) & Ví dụ trang 34** trong bài giảng. Hệ nhân quả có đáp ứng xung $h(n) = a^n u(n)$. Điều kiện ổn định BIBO: $$\\sum_{n=-\\infty}^{\\infty} |h(n)| = \\sum_{n=0}^{\\infty} |a|^n < \\infty \\iff |a| < 1 \\iff -1 < a < 1$$',
  },
  {
    id: 'C1-62',
    source: 'Thi cuối kỳ 2023-1 (#4)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Thực hiện hệ thống (PTSP)',
    question:
      'Phương trình sai phân tuyến tính hệ số hằng mô tả hệ thống rời rạc nào được sử dụng trong môn học sau đây:',
    options: [
      'Hệ thống tuyến tính',
      'Hệ thống bất biến',
      'Hệ thống tuyến tính bất biến',
      'Hệ thống phi tuyến',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 1.4.6 (trang 34 bài giảng)**: <em>"Các **hệ thống tuyến tính bất biến** trong thực tế thường được biểu diễn bằng phương trình sai phân tuyến tính hệ số hằng (PTSPTT-HSH)."</em>',
  },
  {
    id: 'C1-63',
    source: 'Thi cuối kỳ 2023-1 (#779 / #a3020f)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Hệ thống truy hồi & không truy hồi',
    question:
      'Hệ thống được mô tả bởi phương trình sai phân $\\sum\\limits_{k=0}^{N} a_k y(n-k) = \\sum\\limits_{r=0}^{M} b_r x(n-r)$ là **hệ thống truy hồi** nếu:',
    options: [
      '$N \\ge 0,\\; M > 0$',
      '$N > 0,\\; M > 0$',
      '$N = 0,\\; M > 0$',
      '$N \\le 0,\\; M > 0$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 1.4.6 (trang 34–36 bài giảng)**: Hệ thống truy hồi (IIR) có đầu ra $y(n)$ phụ thuộc thêm vào các mẫu quá khứ của chính $y(n)$ (như $y(n-1), \\dots, y(n-N)$), nên đòi hỏi bậc phản hồi **$N > 0$** (và $M > 0$).',
  },
  {
    id: 'C1-64',
    source: 'Thi cuối kỳ 2023-1 (#8324c0)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Hệ thống truy hồi & không truy hồi',
    question:
      'Hệ thống được mô tả bởi phương trình sai phân $\\sum\\limits_{k=0}^{N} a_k y(n-k) = \\sum\\limits_{r=0}^{M} b_r x(n-r)$ là **hệ thống không truy hồi** nếu:',
    options: [
      '$N \\ge 0,\\; M > 0$',
      '$N > 0,\\; M > 0$',
      '$N = 0,\\; M > 0$',
      '$N \\le 0,\\; M > 0$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 1.4.6 (công thức 1.81, trang 34 bài giảng)**: Khi **$N = 0$** (và $M > 0$), vế trái chỉ còn $a_0 y(n)$, đầu ra chỉ phụ thuộc vào các mẫu đầu vào $x(n-r)$ mà không phụ thuộc quá khứ của $y(n)$ $\\Rightarrow$ **Hệ thống không truy hồi (FIR)**.',
  },
  {
    id: 'C1-65',
    source: 'Thi cuối kỳ 2023-1 (#412fc)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Sơ đồ khối thực hiện hệ thống',
    question:
      'Cho hệ thống TTBB được mô tả bởi sơ đồ sau. Hãy cho biết phương trình sai phân mô tả quan hệ vào-ra của hệ thống?',
    diagram: 'blockDiagramFir3Delay',
    options: [
      '$y(n) = 3x(n) + 2x(n-1) + 5x(n-3)$',
      '$y(n) = 3x(n) + 2x(n-1) + 5x(n-2)$',
      '$y(n) = 3x(n-1) + 2x(n-2) + 5x(n-3)$',
      '$y(n) = 3x(n-1) + 2x(n-2) + 5x(n-4)$',
    ],
    correct: 0,
    explanation:
      'Đọc từng nhánh cộng vào đầu ra $y(n)$ theo **Mục 1.4.6 (Hình 1.33, trang 36 bài giảng)**:<br>• Nhánh trên cùng không qua trễ $D$, nhân $3$: $3x(n)$.<br>• Sau 1 khối trễ $D$ là $x(n-1)$, nhân $2$: $2x(n-1)$.<br>• Sau 2 khối trễ $D$ là $x(n-2)$: không trích nhánh (hệ số $0$).<br>• Sau 3 khối trễ $D$ nối tiếp là $x(n-3)$, nhân $5$: $5x(n-3)$.<br>Cộng tất cả các nhánh: $$y(n) = 3x(n) + 2x(n-1) + 5x(n-3)$$',
  },
  {
    id: 'C1-66',
    source: 'Thi cuối kỳ 2023-1 (#0e08f6)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Sơ đồ khối dạng trực tiếp I',
    question:
      'Cho hệ thống TTBB được mô tả bởi sơ đồ sau. Hãy cho biết phương trình sai phân mô tả quan hệ vào-ra của hệ thống?',
    diagram: 'blockDiagramIirDirect1',
    options: [
      '$y(n) + 4y(n-1) = 3x(n) + 2x(n-1) + 5x(n-2)$',
      '$y(n) + 4y(n-1) = 3x(n) + 2x(n-1) + 5x(n-3)$',
      '$y(n) - 4y(n-1) = 3x(n) + 2x(n-1) + 5x(n-3)$',
      '$y(n) - 4y(n-1) = 3x(n) + 2x(n-1) + 5x(n-2)$',
    ],
    correct: 2,
    explanation:
      'Đọc sơ đồ dạng trực tiếp I theo **Mục 1.4.6 (Hình 1.35, trang 37 bài giảng)**:<br>• Nửa bên trái (nhánh tiến theo $x(n)$): $w(n) = 3x(n) + 2x(n-1) + 5x(n-3)$ (chú ý có 3 khối $D$ trước nhánh nhân $5$).<br>• Nửa bên phải (nhánh hồi tiếp từ $y(n)$ qua 1 khối $D$ rồi nhân $+4$ cộng vào bộ cộng thứ hai): $y(n) = w(n) + 4y(n-1)$.<br>Chuyển vế $4y(n-1)$ sang bên trái: $$y(n) - 4y(n-1) = 3x(n) + 2x(n-1) + 5x(n-3)$$',
  },
  {
    id: 'C1-67',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 1)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính tổng chập',
    question:
      'Tính tổng chập $y(n) = x(n) * h(n)$ với $x(n) = \\text{rect}_5(n)$ và $h(n) = u(n) - u(n-3)$:',
    options: [
      '$y(n) = \\{1, 2, 3, 3, 3, 2, 1\\}$ với $0 \\le n \\le 6$',
      '$y(n) = \\{1, 2, 3, 4, 3, 2, 1\\}$ với $0 \\le n \\le 6$',
      '$y(n) = \\{1, 2, 3, 3, 2, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 2, 2, 2, 2, 1\\}$ với $0 \\le n \\le 5$',
    ],
    correct: 0,
    explanation:
      '• $x(n) = \\{1, 1, 1, 1, 1\\}$ ($n = 0..4$) và $h(n) = u(n) - u(n-3) = \\{1, 1, 1\\}$ ($n = 0..2$).<br>• Tích chập dài $5 + 3 - 1 = 7$ mẫu ($n = 0..6$), với $y(n) = x(n) + x(n-1) + x(n-2)$: $$y(n) = \\{1, 2, 3, 3, 3, 2, 1\\}$$ (Kiểm tra tổng: $\\sum y(n) = 15 = 5 \\times 3$.)',
  },
  {
    id: 'C1-68',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 1)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính tổng chập',
    question:
      'Tính tổng chập $y(n) = x(n) * h(n)$ với $x(n) = \\text{rect}_3(n)$ và $h(n) = u(n) - u(n-4) + \\delta(n-2)$:',
    options: [
      '$y(n) = \\{1, 2, 3, 3, 2, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 2, 4, 4, 3, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 2, 4, 3, 2, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{1, 3, 4, 4, 2, 1\\}$ với $0 \\le n \\le 5$',
    ],
    correct: 1,
    explanation:
      '• $x(n) = \\{1, 1, 1\\}$ ($n = 0..2$) và $h(n) = \\{1, 1, 2, 1\\}$ ($n = 0..3$).<br>• Tính $y(n) = h(n) + h(n-1) + h(n-2)$ trên $n = 0..5$: $y(0)=1,\\; y(1)=2,\\; y(2)=4,\\; y(3)=4,\\; y(4)=3,\\; y(5)=1$.<br>(Kiểm tra tổng: $\\sum y(n) = 15 = 3 \\times 5$.)',
  },
  {
    id: 'C1-69',
    source: 'Slide BT Chương 1 - Bài 1 & 2 (Tr. 1–2)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Phép dịch & đảo trục tín hiệu',
    question:
      'Cho tín hiệu $x(n)$ như hình vẽ. Câu (a): thực hiện phép trễ $2$ mẫu được $x_1(n)$, sau đó đảo trục được $x_2(n)$. Câu (b): thực hiện đảo trục được $x_3(n)$, sau đó trễ $2$ mẫu được $x_4(n)$. Hỏi biểu thức đúng và mối quan hệ giữa $x_2(n)$ và $x_4(n)$?',
    diagram: 'stemSlide1P1',
    options: [
      '$x_2(n) = x(-n-2)$ và $x_4(n) = x(-n+2)$; hai tín hiệu khác nhau ($x_4(n) = x_2(n-4)$)',
      '$x_2(n) = x(-n+2)$ và $x_4(n) = x(-n-2)$; hai tín hiệu bằng nhau với mọi $n$',
      '$x_2(n) = x(-n-2)$ và $x_4(n) = x(-n+2)$; hai tín hiệu bằng nhau với mọi $n$',
      '$x_2(n) = x(n-2)$ và $x_4(n) = x(-n-2)$; hai tín hiệu đối xứng nhau qua $n = 0$',
    ],
    correct: 0,
    explanation:
      'Đọc các mẫu khác $0$ của $x(n)$ ($n \\in [-3, 4]$): $x(n) = \\{2, 2, 2, \\underline{0}, 1, 2, 3, 4\\}$.<br>• **Câu (a):** Trễ $2$ mẫu (dịch phải $2$ đơn vị): $x_1(n) = x(n-2) = \\{2, \\underline{2}, 2, 0, 1, 2, 3, 4\\}$ ($n \\in [-1, 6]$). Đảo trục $x_1(n)$ (lấy đối xứng qua $n = 0$): $$x_2(n) = x_1(-n) = x(-n-2) = \\{4, 3, 2, 1, 0, 2, \\underline{2}, 2\\} \\quad (n \\in [-6, 1])$$• **Câu (b):** Đảo trục $x(n)$: $x_3(n) = x(-n) = \\{4, 3, 2, 1, \\underline{0}, 2, 2, 2\\}$ ($n \\in [-4, 3]$). Trễ $2$ mẫu trên $x_3(n)$ (dịch phải $2$ đơn vị): $$x_4(n) = x_3(n-2) = x(-(n-2)) = x(-n+2) = \\{4, 3, \\underline{2}, 1, 0, 2, 2, 2\\} \\quad (n \\in [-2, 5])$$• **So sánh & Nhận xét (Bài 1c & Bài 2):** Phép dịch thời gian $x(n-2)$ làm dịch phải tín hiệu đi $2$ mẫu (làm trễ), phép đảo trục $x(-n)$ lấy đối xứng qua gốc $n = 0$. Hai phép toán này **không giao hoán** nên $x_2(n) \\neq x_4(n)$, thực tế $x_4(n) = x_2(n-4)$ (dịch phải $x_2$ thêm $4$ mẫu).',
  },
  {
    id: 'C1-70',
    source: 'Slide BT Chương 1 (Tr. 14a–f)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Biến đổi biến độc lập',
    question:
      'Cho tín hiệu rời rạc $x(n)$ như hình vẽ. Hãy xác định dãy giá trị của $y_1(n) = x(2n)$ và $y_2(n) = x(2n+2)$:',
    diagram: 'stemSlide1P14',
    options: [
      '$x(2n) = \\{-1,\\, 0.5,\\, \\underline{1},\\, 1\\}$ ($n \\in [-2, 1]$); $x(2n+2) = \\{-1,\\, 0.5,\\, 1,\\, \\underline{1}\\}$ ($n \\in [-3, 0]$)',
      '$x(2n) = \\{-1,\\, 0.5,\\, \\underline{1},\\, 0.5\\}$ ($n \\in [-2, 1]$); $x(2n+2) = \\{-1,\\, \\underline{0.5},\\, 1,\\, 1\\}$ ($n \\in [-1, 2]$)',
      '$x(2n) = \\{-0.5,\\, 1,\\, \\underline{1},\\, 0.5\\}$ ($n \\in [-2, 1]$); $x(2n+2) = \\{-1,\\, 0.5,\\, 1,\\, \\underline{1}\\}$ ($n \\in [-3, 0]$)',
      '$x(2n) = \\{-1,\\, 0.5,\\, \\underline{1},\\, 1\\}$ ($n \\in [-2, 1]$); $x(2n+2) = \\{-1,\\, 0.5,\\, \\underline{1},\\, 1\\}$ ($n \\in [0, 3]$)',
    ],
    correct: 0,
    explanation:
      'Đọc mẫu khác $0$ của $x(n)$ ($n \\in [-4, 3]$): $x(n) = \\{-1,\\, -0.5,\\, 0.5,\\, 1,\\, \\underline{1},\\, 1,\\, 1,\\, 0.5\\}$.<br>• **a) $x(n-5)$:** Dịch phải $5$ mẫu $\\Rightarrow n \\in [1, 8]$: $x(n-5) = \\{-1, -0.5, 0.5, 1, 1, 1, 1, 0.5\\}$.<br>• **b) $x(4-n) = x(-(n-4))$:** Đảo trục rồi dịch phải $4$ mẫu $\\Rightarrow n \\in [1, 8]$: $\\{0.5, 1, 1, 1, 1, 0.5, -0.5, -1\\}$.<br>• **c) $x(2n)$ (giảm mẫu $2$ lần):** Chỉ giữ các chỉ số $2n$ là bội của $2$ ($x(-4)=-1,\\; x(-2)=0.5,\\; x(0)=1,\\; x(2)=1$) $\\Rightarrow x(2n) = \\{-1,\\, 0.5,\\, \\underline{1},\\, 1\\}$ tại $n = -2, -1, 0, 1$.<br>• **d) $x(2n+2) = x(2(n+1))$:** Dịch trái $1$ mẫu từ $x(2n)$ $\\Rightarrow n = -3, -2, -1, 0$: $x(2n+2) = \\{-1,\\, 0.5,\\, 1,\\, \\underline{1}\\}$.<br>• **e) $x(n)u(2-n)$:** Giữ phần $n \\le 2$, tức $\\{-1, -0.5, 0.5, 1, \\underline{1}, 1, 1\\}$ ($n \\in [-4, 2]$).<br>• **f) $x(n-2)u(3-n)$:** $x(n-2)$ dịch sang $[-2, 5]$, cắt bởi $n \\le 3$ còn $\\{-1, -0.5, \\underline{0.5}, 1, 1, 1\\}$ ($n \\in [-2, 3]$).',
  },
  {
    id: 'C1-71',
    source: 'Slide BT Chương 1 (Tr. 14g–i)',
    chapter: 1,
    section: '1.3',
    topic: '1.3 Biểu diễn tín hiệu qua xung & bước',
    question:
      'Với cùng tín hiệu $x(n)$ ở hình trên, kết quả đúng của ba tín hiệu $g(n) = x(n-3)\\delta(n-2)$, $h(n) = \\dfrac{1}{2}x(n) + \\dfrac{1}{2}(-1)^n x(n)$ và $q(n) = x\\big((n-1)^2\\big)$ là:',
    diagram: 'stemSlide1P14',
    options: [
      '$g(n) = \\delta(n-2)$; $h(n)$ chỉ giữ các mẫu $n$ lẻ; $q(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$',
      '$g(n) = \\delta(n-2)$; $h(n)$ chỉ giữ các mẫu $n$ chẵn ($\\{-1,\\, 0.5,\\, 1,\\, 1\\}$ tại $n=-4,-2,0,2$); $q(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$',
      '$g(n) = 0.5\\,\\delta(n-2)$; $h(n)$ chỉ giữ các mẫu $n$ chẵn; $q(n) = \\delta(n-1) + 0.5\\,\\delta(n-3)$',
      '$g(n) = \\delta(n-3)$; $h(n) = x(n)$; $q(n) = \\delta(n-1) + \\delta(n-2)$',
    ],
    correct: 1,
    explanation:
      '• **g) $g(n) = x(n-3)\\delta(n-2)$:** Xung $\\delta(n-2)$ chỉ bằng $1$ tại $n = 2$, nên thay $n = 2$ vào $x(n-3)$: $$g(n) = x(2-3)\\delta(n-2) = x(-1)\\delta(n-2) = 1\\cdot\\delta(n-2) = \\delta(n-2)$$• **h) $h(n) = \\dfrac{1 + (-1)^n}{2}x(n)$:** Khi $n$ chẵn, $\\frac{1+1}{2} = 1 \\Rightarrow h(n) = x(n)$; khi $n$ lẻ, $\\frac{1-1}{2} = 0 \\Rightarrow h(n) = 0$. Vậy $h(n)$ chỉ giữ các mẫu tại $n$ chẵn: $h(-4)=-1,\\; h(-2)=0.5,\\; h(0)=1,\\; h(2)=1$.<br>• **i) $q(n) = x\\big((n-1)^2\\big)$:** Thử lần lượt $(n-1)^2 \\ge 0$:<br>– $(n-1)^2 = 0 \\iff n = 1$: $q(1) = x(0) = 1$.<br>– $(n-1)^2 = 1 \\iff n = 0$ hoặc $n = 2$: $q(0) = q(2) = x(1) = 1$.<br>– Với $n \\notin \\{0, 1, 2\\}$, $(n-1)^2 \\ge 4$, mà $x(k) = 0\\; \\forall k \\ge 4 \\Rightarrow q(n) = 0$.<br>Suy ra $q(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$.',
  },
  {
    id: 'C1-72',
    source: 'Slide BT Chương 1 - Bài 1 (Tr. 3a–e)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Đáp ứng hệ thống trên miền thời gian',
    question:
      'Cho tín hiệu vào $x(n) = |n|$ với $-3 \\le n \\le 3$ (bằng $0$ ngoài đoạn này). Tính giá trị đáp ứng tại $n = -2, -1, 0, 1, 2$ của bộ lọc trung bình trượt $y_d(n) = \\dfrac{1}{3}[x(n+1)+x(n)+x(n-1)]$ và bộ lọc cực đại $y_e(n) = \\max[x(n+1), x(n), x(n-1)]$',
    options: [
      '$y_d(n)$: $\\{2,\\, 1,\\, \\frac{2}{3},\\, 1,\\, 2\\}$; $y_e(n)$: $\\{3,\\, 2,\\, 1,\\, 2,\\, 3\\}$',
      '$y_d(n)$: $\\{2,\\, \\frac{2}{3},\\, 0,\\, \\frac{2}{3},\\, 2\\}$; $y_e(n)$: $\\{3,\\, 2,\\, 0,\\, 2,\\, 3\\}$',
      '$y_d(n)$: $\\{\\frac{5}{3},\\, 1,\\, \\frac{2}{3},\\, 1,\\, \\frac{5}{3}\\}$; $y_e(n)$: $\\{3,\\, 3,\\, 1,\\, 3,\\, 3\\}$',
      '$y_d(n)$: $\\{2,\\, 1,\\, \\frac{1}{3},\\, 1,\\, 2\\}$; $y_e(n)$: $\\{3,\\, 2,\\, 2,\\, 2,\\, 3\\}$',
    ],
    correct: 0,
    explanation:
      'Tín hiệu vào trên đoạn $n \\in [-3, 3]$ là $x(n) = \\{3, 2, 1, \\underline{0}, 1, 2, 3\\}$. Kết quả từng câu (a)–(e) trên $n \\in [-4, 4]$:<br>• **a) $y_a(n) = x(n)$:** $\\{0, 3, 2, 1, \\underline{0}, 1, 2, 3, 0\\}$.<br>• **b) $y_b(n) = x(n-1)$:** dịch phải $1$ mẫu ($n \\in [-2, 4]$): $\\{3, 2, \\underline{1}, 0, 1, 2, 3\\}$.<br>• **c) $y_c(n) = x(n+1)$:** dịch trái $1$ mẫu ($n \\in [-4, 2]$): $\\{3, 2, 1, 0, \\underline{1}, 2, 3\\}$.<br>• **d) $y_d(n) = \\frac{1}{3}[x(n+1)+x(n)+x(n-1)]$:** Tại $n=-4..4$ lần lượt là $\\{1,\\, \\frac{5}{3},\\, 2,\\, 1,\\, \\underline{\\frac{2}{3}},\\, 1,\\, 2,\\, \\frac{5}{3},\\, 1\\}$. Riêng tại $n=-2..2$ là $\\{2,\\, 1,\\, \\frac{2}{3},\\, 1,\\, 2\\}$.<br>• **e) $y_e(n) = \\max[x(n+1), x(n), x(n-1)]$:** Tại $n=-4..4$ là $\\{3, 3, 3, 2, \\underline{1}, 2, 3, 3, 3\\}$. Riêng tại $n=-2..2$ là $\\{3, 2, 1, 2, 3\\}$. *(Slide trang 4 minh họa phép trượt cửa sổ cho phần d/b/c.)*',
  },
  {
    id: 'C1-73',
    source: 'Slide BT Chương 1 - Bài 1 (Tr. 3f)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Bộ tích lũy tín hiệu',
    question:
      'Với tín hiệu vào $x(n) = |n|$ khi $-3 \\le n \\le 3$ (bằng $0$ với mọi $n$ còn lại), đáp ứng của bộ tích lũy $y(n) = \\sum\\limits_{k=-\\infty}^{n} x(k)$ là:',
    options: [
      '$y(n) = 0$ ($n \\le -4$); $y(-3..2) = \\{3, 5, 6, 6, 7, 9\\}$; và $y(n) = 12$ với mọi $n \\ge 3$',
      '$y(n) = 0$ ($n \\le -4$); $y(-3..3) = \\{3, 5, 6, 6, 7, 9, 12\\}$; và $y(n) = 0$ với mọi $n \\ge 4$',
      '$y(n) = 0$ ($n \\le -4$); $y(-3..2) = \\{3, 2, 1, 0, 1, 2\\}$; và $y(n) = 3$ với mọi $n \\ge 3$',
      '$y(n) = 0$ ($n \\le -4$); $y(-3..2) = \\{3, 5, 6, 7, 8, 10\\}$; và $y(n) = 13$ với mọi $n \\ge 3$',
    ],
    correct: 0,
    explanation:
      'Cộng dồn giá trị của $x(k) = \\{3, 2, 1, \\underline{0}, 1, 2, 3\\}$ từ trái sang phải:<br>• $n \\le -4$: $y(n) = 0$.<br>• $n = -3$: $y(-3) = 3$.<br>• $n = -2$: $y(-2) = 3 + 2 = 5$.<br>• $n = -1$: $y(-1) = 5 + 1 = 6$.<br>• $n = 0$: $y(0) = 6 + 0 = 6$.<br>• $n = 1$: $y(1) = 6 + 1 = 7$.<br>• $n = 2$: $y(2) = 7 + 2 = 9$.<br>• $n \\ge 3$: $y(3) = 9 + 3 = 12$, và vì $x(k) = 0\\; \\forall k \\ge 4$ nên $y(n) = 12$ không đổi với mọi $n \\ge 3$.',
  },
  {
    id: 'C1-74',
    source: 'Slide BT Chương 1 - Bài 2 (Tr. 5)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Kiểm tra tính tuyến tính của hệ thống',
    question:
      'Cho 5 hệ thống rời rạc biểu diễn bởi phương trình vào-ra: (a) $y(n) = n\\,x(n)$; (b) $y(n) = x(n^2)$; (c) $y(n) = x^2(n)$; (d) $y(n) = A x(n) + B$ ($B \\neq 0$); (e) $y(n) = e^{x(n)}$. Những hệ thống nào có tính **tuyến tính**?',
    options: [
      'Chỉ (a) và (b)',
      'Chỉ (a), (b) và (d)',
      'Chỉ (a) và (c)',
      'Chỉ (a)',
    ],
    correct: 0,
    explanation:
      'Kiểm tra nguyên lý xếp chồng $T\\{a_1 x_1(n) + a_2 x_2(n)\\} \\stackrel{?}{=} a_1 y_1(n) + a_2 y_2(n)$:<br>• **(a) $y(n) = nx(n)$:** $T\\{a_1 x_1 + a_2 x_2\\} = n[a_1 x_1(n) + a_2 x_2(n)] = a_1 y_1(n) + a_2 y_2(n)$ $\\Rightarrow$ **Tuyến tính** *(dù biến đổi theo thời gian)*.<br>• **(b) $y(n) = x(n^2)$:** $T\\{a_1 x_1 + a_2 x_2\\} = a_1 x_1(n^2) + a_2 x_2(n^2) = a_1 y_1(n) + a_2 y_2(n)$ $\\Rightarrow$ **Tuyến tính**.<br>• **(c) $y(n) = x^2(n)$:** $(a_1 x_1 + a_2 x_2)^2$ có số hạng chéo $2a_1 a_2 x_1 x_2$ $\\Rightarrow$ **Phi tuyến**.<br>• **(d) $y(n) = Ax(n) + B$ ($B \\neq 0$):** Nếu $x(n) \\equiv 0$ thì $y(n) = B \\neq 0$ (vi phạm $T\\{0\\} = 0$) $\\Rightarrow$ **Phi tuyến** *(hệ affine)*.<br>• **(e) $y(n) = e^{x(n)}$:** $T\\{0\\} = e^0 = 1 \\neq 0$ $\\Rightarrow$ **Phi tuyến**.',
  },
  {
    id: 'C1-75',
    source: 'Slide BT Chương 1 - Bài 3 (Tr. 6)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tính tổng chập',
    question:
      'Biết một hệ thống TTBB có đáp ứng xung $h(n) = 1 - \\dfrac{n}{4}$ khi $0 \\le n \\le 4$ (bằng $0$ với các giá trị còn lại) và tín hiệu vào $x(n) = \\text{rect}_3(n)$. Tính đáp ứng ra $y(n) = x(n) * h(n)$:',
    options: [
      '$y(n) = \\{\\underline{1},\\, 1.75,\\, 2.25,\\, 1.5,\\, 0.75,\\, 0.25\\}$ (tại $n = 0, 1, 2, 3, 4, 5$)',
      '$y(n) = \\{\\underline{1},\\, 1.75,\\, 2.25,\\, 1.5,\\, 0.75\\}$ (tại $n = 0, 1, 2, 3, 4$)',
      '$y(n) = \\{\\underline{1},\\, 1.5,\\, 2.25,\\, 1.75,\\, 0.75,\\, 0.25\\}$ (tại $n = 0, 1, 2, 3, 4, 5$)',
      '$y(n) = \\{\\underline{1},\\, 1.75,\\, 2.5,\\, 1.5,\\, 0.75,\\, 0.25\\}$ (tại $n = 0, 1, 2, 3, 4, 5$)',
    ],
    correct: 0,
    explanation:
      '• Liệt kê mẫu: $h(n) = \\{\\underline{1},\\, 0.75,\\, 0.5,\\, 0.25,\\, 0\\}$ ($n = 0..4$) và $x(n) = \\text{rect}_3(n) = \\{\\underline{1},\\, 1,\\, 1\\}$ ($n = 0..2$).<br>• Vì $y(n) = h(n) + h(n-1) + h(n-2)$:<br>– $y(0) = h(0) = 1$<br>– $y(1) = h(1) + h(0) = 0.75 + 1 = 1.75$<br>– $y(2) = h(2) + h(1) + h(0) = 0.5 + 0.75 + 1 = 2.25$<br>– $y(3) = h(3) + h(2) + h(1) = 0.25 + 0.5 + 0.75 = 1.5$<br>– $y(4) = h(4) + h(3) + h(2) = 0 + 0.25 + 0.5 = 0.75$<br>– $y(5) = h(4) + h(3) = 0.25$; với $n \\ge 6$ hoặc $n < 0$, $y(n) = 0$.<br>*(Kiểm tra tổng: $\\sum y(n) = 7.5 = 2.5 \\times 3 = \\sum h \\cdot \\sum x$.)*',
  },
  {
    id: 'C1-76',
    source: 'Slide BT Chương 1 - Bài 4 (Tr. 7)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Đáp ứng xung hệ ghép nối tiếp & song song',
    question:
      'Tìm đáp ứng xung $h(n)$ của hệ thống như hình vẽ với $h_1(n) = 1 - \\dfrac{n}{2}$ ($0 \\le n \\le 2$, ngoài ra bằng $0$), $h_2(n) = \\dfrac{1}{2}\\delta(n-1) + u(n-2) + u(n-4)$ và $h_3(n) = \\text{rect}_3(n)$:',
    diagram: 'blockDiagramSlide1Bt4',
    options: [
      '$h(n) = \\{1,\\, 2,\\, 3,\\, 3,\\, 4,\\, 5,\\, 6,\\, 6,\\, 6,\\, \\dots\\}$ với $n \\ge 0$ (bằng $0$ với $n < 0$)',
      '$h(n) = \\{1,\\, 2,\\, 3,\\, 4,\\, 5,\\, 6,\\, 6,\\, 6,\\, \\dots\\}$ với $n \\ge 0$ (bằng $0$ với $n < 0$)',
      '$h(n) = \\{1,\\, 1.5,\\, 2.5,\\, 3,\\, 4,\\, 5,\\, 6,\\, 6,\\, \\dots\\}$ với $n \\ge 0$ (bằng $0$ với $n < 0$)',
      '$h(n) = \\{1,\\, 2,\\, 3,\\, 3,\\, 3,\\, 3,\\, \\dots\\}$ với $n \\ge 0$ (bằng $0$ với $n < 0$)',
    ],
    correct: 0,
    explanation:
      '• Tính cụm song song $g(n) = h_1(n) + h_2(n)$:<br>– $h_1(n) = \\delta(n) + 0.5\\,\\delta(n-1)$ (do $h_1(2) = 1 - 2/2 = 0$).<br>– Suy ra $g(n) = \\delta(n) + \\delta(n-1) + u(n-2) + u(n-4) = u(n) + u(n-4) = \\{1, 1, 1, 1, 2, 2, 2, \\dots\\}$ ($n \\ge 0$).<br>• Lấy tổng chập với $h_3(n) = \\text{rect}_3(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$: $$h(n) = g(n) + g(n-1) + g(n-2)$$ Tính từng mẫu: $h(0)=1,\\; h(1)=2,\\; h(2)=3,\\; h(3)=3,\\; h(4)=4,\\; h(5)=5$, và từ $n \\ge 6$ trở đi $h(n) = 2+2+2 = 6$.',
  },
  {
    id: 'C1-77',
    source: 'Slide BT Chương 1 - Bài 1 (Tr. 8)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Đáp ứng xung & tính nhân quả',
    question:
      'Tính đáp ứng xung $h(n)$ và khảo sát tính nhân quả của các hệ sau (riêng hệ d biết trước nhân quả): (a) $y(n) = 2x(n) + 3x(n-1)$; (b) $y(n) = 4x(n+1) + 5x(n+2)$; (c) $y(n) = 4x(n+1) + 2x(n) + 3x(n-1)$; (d) $y(n) - ay(n-1) = x(n)$:',
    options: [
      '(a) $h(n)=2\\delta(n)+3\\delta(n-1)$ (nhân quả); (d) $h(n)=a^n u(n)$ (nhân quả); (b) và (c) không nhân quả',
      '(a) $h(n)=2\\delta(n)+3\\delta(n-1)$ và (b) $h(n)=4\\delta(n+1)+5\\delta(n+2)$ đều nhân quả; (c) và (d) không nhân quả',
      '(a) và (c) nhân quả; (b) và (d) không nhân quả',
      'Chỉ duy nhất hệ (a) là nhân quả vì không có hồi tiếp',
    ],
    correct: 0,
    explanation:
      'Thay $x(n) = \\delta(n)$ và kiểm tra điều kiện hệ TTBB nhân quả ($h(n) = 0\\; \\forall n < 0$):<br>• **(a)** $h(n) = 2\\delta(n) + 3\\delta(n-1)$: bằng $0$ với mọi $n < 0 \\Rightarrow$ **Nhân quả**.<br>• **(b)** $h(n) = 4\\delta(n+1) + 5\\delta(n+2)$: khác $0$ tại $n = -1, -2 \\Rightarrow$ **Không nhân quả**.<br>• **(c)** $h(n) = 4\\delta(n+1) + 2\\delta(n) + 3\\delta(n-1)$: khác $0$ tại $n = -1 \\Rightarrow$ **Không nhân quả**.<br>• **(d)** Vì hệ nhân quả nên $y(n) = 0\\; \\forall n < 0$ khi $x(n) = \\delta(n)$. Truy hồi: $h(0)=1,\\; h(1)=a,\\; h(2)=a^2,\\dots \\Rightarrow h(n) = a^n u(n)$ $\\Rightarrow$ **Nhân quả**.',
  },
  {
    id: 'C1-78',
    source: 'Slide BT Chương 1 - Bài 2 (Tr. 9)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Điều kiện ổn định BIBO',
    question:
      'Tìm điều kiện của tham số để các hệ thống sau ổn định: (a) Hệ nhân quả $y(n) - ay(n-1) = x(n)$; (b) Hệ có đáp ứng xung $h(n) = a^n$ ($n \\ge 0$) và $h(n) = b^n$ ($n < 0$):',
    options: [
      'Câu (a): $|a| < 1$; Câu (b): $|a| < 1$ và $|b| > 1$',
      'Câu (a): $|a| \\le 1$; Câu (b): $|a| < 1$ và $|b| < 1$',
      'Câu (a): $|a| > 1$; Câu (b): $|a| > 1$ và $|b| < 1$',
      'Câu (a): $|a| < 1$; Câu (b): $|a| > 1$ và $|b| > 1$',
    ],
    correct: 0,
    explanation:
      'Áp dụng điều kiện cần và đủ để hệ TTBB ổn định BIBO: $\\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$.<br>• **Câu (a):** Hệ nhân quả nên $h(n) = a^n u(n)$. Khi đó $\\sum_{n=0}^{\\infty} |a|^n$ hội tụ $\\iff |a| < 1$ (tổng bằng $\\frac{1}{1-|a|}$).<br>• **Câu (b):** Tách tổng thành hai phía: $$\\sum_{n=-\\infty}^{\\infty} |h(n)| = \\sum_{n=0}^{\\infty} |a|^n + \\sum_{n=-\\infty}^{-1} |b|^n = \\sum_{n=0}^{\\infty} |a|^n + \\sum_{m=1}^{\\infty} |b|^{-m}$$ Tổng thứ nhất hội tụ $\\iff |a| < 1$; tổng thứ hai hội tụ $\\iff |b|^{-1} < 1 \\iff |b| > 1$.',
  },
  {
    id: 'C1-79',
    source: 'Slide BT Chương 1 - Bài 3 (Tr. 10)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Các hệ thống TTBB cơ bản & hệ đảo',
    question:
      'Xét 5 hệ TTBB ($n_d, M_1, M_2 > 0$): ① $h_1[n]=\\delta[n-n_d]$; ② $h_2[n]=\\frac{1}{M_1+M_2+1}\\sum_{k=-M_1}^{M_2}\\delta[n-k]$; ③ $h_3[n]=\\sum_{k=-\\infty}^{n}\\delta[k]$; ④ $h_4[n]=\\delta[n+1]-\\delta[n]$; ⑤ $h_5[n]=\\delta[n]-\\delta[n-1]$. Phát biểu nào sau đây **đúng**?',
    options: [
      'Hệ ①, ⑤ vừa ổn định vừa nhân quả; hệ ③ nhân quả nhưng không ổn định và là hệ đảo của ⑤; ghép nối tiếp ① ($n_d=1$) với ④ cho ra ⑤',
      'Cả 5 hệ đều ổn định và nhân quả; ghép nối tiếp ① ($n_d=1$) với ⑤ cho ra ④',
      'Hệ ② và ④ nhân quả; hệ ③ vừa ổn định vừa nhân quả',
      'Hệ ③ là hệ đảo của ④; hệ ① chỉ ổn định khi $n_d = 1$',
    ],
    correct: 0,
    explanation:
      '• **Xét từng hệ:**<br>– ① $\\delta[n-n_d]$ ($n_d > 0$): $\\sum|h_1|=1 < \\infty$ (**ổn định**), bằng $0$ với $n<0$ (**nhân quả**).<br>– ② Trung bình trượt trên $[-M_1, M_2]$ ($M_1 > 0$): **ổn định** (tổng $= 1$), **không nhân quả** vì $h_2[-M_1] \\neq 0$.<br>– ③ $h_3[n] = u[n]$: **nhân quả**, nhưng $\\sum_{n=0}^{\\infty} 1 = \\infty$ (**không ổn định**).<br>– ④ $\\delta[n+1]-\\delta[n]$: **ổn định** ($\\sum|h_4|=2$), **không nhân quả** (tại $n=-1$).<br>– ⑤ $\\delta[n]-\\delta[n-1]$: **ổn định** ($\\sum|h_5|=2$) và **nhân quả**.<br>• **Chứng minh ghép nối tiếp ($n_d = 1$):** $$h_1[n] * h_4[n] = \\delta[n-1] * (\\delta[n+1]-\\delta[n]) = \\delta[n] - \\delta[n-1] = h_5[n]$$• **Chứng minh hệ đảo:** $$h_3[n] * h_5[n] = u[n] * (\\delta[n]-\\delta[n-1]) = u[n] - u[n-1] = \\delta[n]$$ (Tức mắc nối tiếp ③ và ⑤ thu được hệ đồng nhất $y[n]=x[n]$, nên ③ là hệ đảo của ⑤.)',
  },
  {
    id: 'C1-80',
    source: 'Slide BT Chương 1 - Bài 1 & 2 (Tr. 11–12)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tổng chập hệ ghép nối tiếp',
    question:
      'Cho hai hệ TTBB mắc nối tiếp có $h_1(n) = \\delta(n) - \\delta(n-3)$ và $h_2(n) = (0.8)^n u(n)$ với tín hiệu vào $x(n) = u(n)$. Tìm đáp ứng $y(n)$ của hệ (tính theo cả 2 cách: chập tuần tự qua $w(n)$ hoặc tìm $h_{tđ}(n) = h_1(n)*h_2(n)$):',
    options: [
      '$y(0) = 1,\\; y(1) = 1.8$, và $y(n) = 2.44\\,(0.8)^{n-2}$ với mọi $n \\ge 2$ (bằng $0$ với $n < 0$)',
      '$y(n) = 5\\big[1 - (0.8)^{n+1}\\big]u(n)$ với mọi $n \\ge 0$',
      '$y(0) = 1,\\; y(1) = 1.8$, và $y(n) = 2.44\\,(0.8)^n$ với mọi $n \\ge 2$ (bằng $0$ với $n < 0$)',
      '$y(0) = 1,\\; y(1) = 0.8,\\; y(2) = 0.64$, và $y(n) = 0$ với mọi $n \\ge 3$',
    ],
    correct: 0,
    explanation:
      '• **Cách 1 (Chập tuần tự):**<br>1) $w(n) = x(n) * h_1(n) = u(n) - u(n-3) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$.<br>2) $y(n) = w(n) * h_2(n) = h_2(n) + h_2(n-1) + h_2(n-2)$:<br>– $n < 0$: $y(n) = 0$; $n = 0$: $y(0) = 1$; $n = 1$: $y(1) = 0.8 + 1 = 1.8$.<br>– $n \\ge 2$: $y(n) = (0.8)^n + (0.8)^{n-1} + (0.8)^{n-2} = (0.8^2 + 0.8 + 1)(0.8)^{n-2} = 2.44\\,(0.8)^{n-2}$.<br>• **Cách 2 (Tìm $h_{tđ}(n)$ trước):**<br>$h_{tđ}(n) = h_2(n) - h_2(n-3)$. Khi lấy tổng chập với $x(n) = u(n)$:<br>$y(n) = \\sum_{k=0}^{n} h_{tđ}(k) = \\sum_{k=0}^{n} (0.8)^k - \\sum_{k=0}^{n-3} (0.8)^k$. Với $n \\ge 2$, chỉ còn $3$ số hạng cuối $\\sum_{k=n-2}^{n} (0.8)^k = 2.44\\,(0.8)^{n-2}$, trùng khớp hoàn toàn Cách 1.<br>*(Ghi chú Bài 2 trang 12: Cả 3 hệ $\\delta(n+2)$ với $\\sum=1$, $(1/2)^n u(n)$ với $\\sum=2$, và $2^n u(-n)$ với $\\sum_{n=-\\infty}^{0} 2^n = \\sum_{m=0}^{\\infty} (1/2)^m = 2 < \\infty$ đều ổn định.)*',
  },
  {
    id: 'C1-81',
    source: 'Slide BT Chương 1 (Tr. 13)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Ghép nối tiếp phương trình sai phân',
    question:
      'Hệ $S$ thu được bằng cách mắc nối tiếp $S_1: y_1(n) = 2x_1(n) + 4x_1(n-1)$ theo sau bởi $S_2: y_2(n) = x_2(n-2) + \\dfrac{1}{2}x_2(n-3)$. Hỏi quan hệ vào-ra của $S$ và quan hệ này có thay đổi nếu đổi thứ tự thành $S_2$ trước $S_1$ sau không?',
    options: [
      '$y(n) = 2x(n-2) + 5x(n-3) + 2x(n-4)$; không thay đổi khi đổi thứ tự vì $S_1, S_2$ đều là hệ TTBB',
      '$y(n) = 2x(n-2) + 4x(n-3) + 2x(n-4)$; có thay đổi khi đổi thứ tự',
      '$y(n) = 2x(n-2) + 5x(n-3) + 2x(n-4)$; có thay đổi khi đổi thứ tự',
      '$y(n) = 2x(n) + 5x(n-1) + 2x(n-2)$; không thay đổi khi đổi thứ tự',
    ],
    correct: 0,
    explanation:
      '• **Câu (a):** Đặt $x_1(n) = x(n)$ và $x_2(n) = y_1(n) = 2x(n) + 4x(n-1)$. Thay vào phương trình của $S_2$: $$\\begin{aligned} y(n) &= y_1(n-2) + \\frac{1}{2}y_1(n-3) \\\\ &= [2x(n-2) + 4x(n-3)] + \\frac{1}{2}[2x(n-3) + 4x(n-4)] \\\\ &= 2x(n-2) + 5x(n-3) + 2x(n-4) \\end{aligned}$$• **Câu (b):** Cả $S_1$ và $S_2$ đều là hệ thống tuyến tính bất biến (TTBB) có $h_1(n) = 2\\delta(n)+4\\delta(n-1)$ và $h_2(n) = \\delta(n-2)+\\frac{1}{2}\\delta(n-3)$. Do phép tổng chập có **tính giao hoán** ($h_1 * h_2 = h_2 * h_1$) nên quan hệ vào-ra **không thay đổi** khi đảo thứ tự $S_2$ trước $S_1$.',
  },
  {
    id: 'C1-82',
    source: 'Slide BT Chương 1 (Tr. 15)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Tổng chập các xung rời rạc',
    question:
      'Cho $x(n) = \\delta(n) + 2\\delta(n-1) - 3\\delta(n-3)$ và $h(n) = 3\\delta(n+1) + 3\\delta(n-1)$. Kết quả của $y_1(n) = x(n) * h(n)$ và $y_2(n) = x(n+2) * h(n)$ là:',
    options: [
      '$y_1(n) = 3\\delta(n+1) + 6\\delta(n) + 3\\delta(n-1) - 3\\delta(n-2) - 9\\delta(n-4)$ và $y_2(n) = y_1(n+2)$',
      '$y_1(n) = 3\\delta(n+1) + 6\\delta(n) + 3\\delta(n-1) + 3\\delta(n-2) - 9\\delta(n-4)$ và $y_2(n) = y_1(n-2)$',
      '$y_1(n) = 3\\delta(n) + 6\\delta(n-1) - 9\\delta(n-3)$ và $y_2(n) = y_1(n+2)$',
      '$y_1(n) = 3\\delta(n+1) + 6\\delta(n) - 3\\delta(n-2) - 9\\delta(n-4)$ và $y_2(n) = y_1(n+2)$',
    ],
    correct: 0,
    explanation:
      '• **Câu (a):** Dùng tính chất chập với xung dịch $x(n) * \\delta(n-k) = x(n-k)$: $$\\begin{aligned} y_1(n) &= 3x(n+1) + 3x(n-1) \\\\ &= 3[\\delta(n+1) + 2\\delta(n) - 3\\delta(n-2)] + 3[\\delta(n-1) + 2\\delta(n-2) - 3\\delta(n-4)] \\\\ &= 3\\delta(n+1) + 6\\delta(n) + 3\\delta(n-1) - 3\\delta(n-2) - 9\\delta(n-4) \\end{aligned}$$• **Câu (b):** Do tính bất biến theo thời gian, dịch tín hiệu vào sang trái $2$ mẫu thì đáp ứng ra cũng dịch trái $2$ mẫu: $$y_2(n) = y_1(n+2) = 3\\delta(n+3) + 6\\delta(n+2) + 3\\delta(n+1) - 3\\delta(n) - 9\\delta(n-2)$$',
  },
  {
    id: 'C1-83',
    source: 'Slide BT Chương 1 - Bài 1 (Tr. 16)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Sơ đồ trực tiếp I, II & số khâu trễ',
    question:
      'Xét 2 hệ thống: (a) $y(n)-2y(n-1)+3y(n-2) = x(n)+x(n-1)+2x(n-4)$ và (b) $5y(n)+3y(n-1)+6y(n-4) = x(n)+3x(n-2)+5x(n-3)$. Để vẽ sơ đồ **dạng trực tiếp I** và **dạng trực tiếp II**, mỗi hệ cần ít nhất bao nhiêu phần tử trễ $D$?',
    options: [
      'Hệ (a): $6$ (dạng I) và $4$ (dạng II); Hệ (b): $7$ (dạng I) và $4$ (dạng II)',
      'Hệ (a): $4$ (dạng I) và $2$ (dạng II); Hệ (b): $4$ (dạng I) và $3$ (dạng II)',
      'Hệ (a): $6$ (dạng I) và $2$ (dạng II); Hệ (b): $7$ (dạng I) và $3$ (dạng II)',
      'Hệ (a): $5$ (dạng I) và $4$ (dạng II); Hệ (b): $6$ (dạng I) và $4$ (dạng II)',
    ],
    correct: 0,
    explanation:
      'Với phương trình sai phân bậc tiến $M$ và bậc hồi tiếp $N$, **dạng trực tiếp I** cần $M + N$ khối trễ $D$, còn **dạng trực tiếp II** (chính tắc) gộp chung dây trễ nên chỉ cần $\\max(M, N)$ khối $D$:<br>• **(a)** $M = 4,\\; N = 2 \\Rightarrow$ Trực tiếp I: $6$ khối $D$, Trực tiếp II: $4$ khối $D$. Mã giả dạng II: <code>w = x[n] + 2&#42;w1 - 3&#42;w2; y[n] = w + w1 + 2&#42;w4</code> rồi dịch trạng thái <code>w4=w3; w3=w2; w2=w1; w1=w</code>.<br>• **(b)** Chia $5$: $y(n) = 0.2x(n)+0.6x(n-2)+x(n-3) - 0.6y(n-1) - 1.2y(n-4)$ ($M=3,\\; N=4$) $\\Rightarrow$ Trực tiếp I: $7$ khối $D$, Trực tiếp II: $4$ khối $D$.<br>• **(c)** $2y(n)+6y(n-3)+3y(n-4)=x(n) \\Rightarrow y(n) = 0.5x(n) - 3y(n-3) - 1.5y(n-4)$ ($M=0, N=4 \\Rightarrow$ cả dạng I & II đều dùng $4$ khối $D$).<br>• **(d)** $3y(n) = x(n-1)+3x(n-3)+4x(n-5) \\Rightarrow y(n) = \\frac{1}{3}x(n-1) + x(n-3) + \\frac{4}{3}x(n-5)$ ($M=5, N=0 \\Rightarrow$ cả hai dạng đều dùng $5$ khối $D$).',
  },
  {
    id: 'C1-84',
    source: 'Slide BT Chương 1 - Bài 2 (Tr. 17)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Đáp ứng xung & ổn định từ sơ đồ khối',
    question:
      'Xác định đáp ứng xung $h(n)$ và khảo sát tính ổn định của hệ thống biểu diễn bởi sơ đồ khối sau:',
    diagram: 'blockDiagramSlide1Bt2',
    options: [
      '$h(n) = \\{\\underline{0.5},\\, 1,\\, 1.5,\\, 2,\\, 1.5,\\, 1,\\, 0.5\\}$ ($0 \\le n \\le 6$); hệ thống ổn định',
      '$h(n) = \\{\\underline{0.5},\\, 1,\\, 1.5,\\, 1.5,\\, 1,\\, 0.5\\}$ ($0 \\le n \\le 5$); hệ thống ổn định',
      '$h(n) = \\{\\underline{1},\\, 1.5,\\, 2,\\, 2.5,\\, 2,\\, 1.5,\\, 1\\}$ ($0 \\le n \\le 6$); hệ thống không ổn định',
      '$h(n) = \\{\\underline{0.5},\\, 0.5,\\, 0.5,\\, 0.5\\}$ ($0 \\le n \\le 3$); hệ thống ổn định',
    ],
    correct: 0,
    explanation:
      'Hệ gồm $2$ tầng FIR mắc nối tiếp:<br>• **Tầng 1 (nửa trái):** $w(n) = x(n) + x(n-1) + x(n-2) + x(n-3) \\Rightarrow h_1(n) = \\{1, 1, 1, 1\\}$ ($0 \\le n \\le 3$).<br>• **Tầng 2 (nửa phải):** $y(n) = 0.5[w(n)+w(n-1)+w(n-2)+w(n-3)] \\Rightarrow h_2(n) = \\{0.5, 0.5, 0.5, 0.5\\}$ ($0 \\le n \\le 3$).<br>• **Đáp ứng xung toàn hệ:** $h(n) = h_1(n) * h_2(n)$ dài $4 + 4 - 1 = 7$ mẫu ($n = 0..6$): $$h(n) = \\{\\underline{0.5},\\, 1,\\, 1.5,\\, 2,\\, 1.5,\\, 1,\\, 0.5\\}$$ Vì $\\sum_{n=-\\infty}^{\\infty} |h(n)| = 8 < \\infty$ nên hệ thống **ổn định**.',
  },
  {
    id: 'C1-85',
    source: 'Slide BT Chương 1 - Bài 3 (Tr. 18)',
    chapter: 1,
    section: '1.4',
    topic: '1.4 Đáp ứng xung & ổn định hệ hồi tiếp',
    question:
      'Xác định đáp ứng xung $h(n)$ và khảo sát tính ổn định của hệ thống biểu diễn bởi sơ đồ khối sau:',
    diagram: 'blockDiagramSlide1Bt3',
    options: [
      '$h(n) = u(n) + u(n-3)$ (tức $1, 1, 1, 2, 2, 2, \\dots$ với $n \\ge 0$); hệ thống không ổn định',
      '$h(n) = u(n) - u(n-3)$ (tức $\\{1, 1, 1\\}$ tại $n=0,1,2$); hệ thống ổn định',
      '$h(n) = u(n) + u(n-2)$ (tức $1, 1, 2, 2, \\dots$ với $n \\ge 0$); hệ thống không ổn định',
      '$h(n) = \\delta(n) + \\delta(n-3)$; hệ thống ổn định',
    ],
    correct: 0,
    explanation:
      '• **Tầng 1 (nửa trái):** $w(n) = x(n) + x(n-3) \\Rightarrow h_1(n) = \\delta(n) + \\delta(n-3)$.<br>• **Tầng 2 (nửa phải, có hồi tiếp):** $y(n) = w(n) + y(n-1)$ (bộ tích lũy nhân quả) $\\Rightarrow h_2(n) = u(n)$.<br>• **Đáp ứng xung toàn hệ:** $$h(n) = h_1(n) * h_2(n) = u(n) + u(n-3) = \\begin{cases} 0, & n < 0 \\\\ 1, & 0 \\le n \\le 2 \\\\ 2, & n \\ge 3 \\end{cases}$$• **Ổn định:** $\\sum_{n=0}^{\\infty} |h(n)| = 3 + \\sum_{n=3}^{\\infty} 2 = \\infty$ (không hội tụ) $\\Rightarrow$ Hệ thống **không ổn định**.',
  },
  {
    id: 'C1-86',
    source: 'Đề xuất luyện thi (Thay số từ câu lấy mẫu)',
    chapter: 1,
    section: '1.1',
    difficulty: 'easy',
    topic: '1.1 Định lý lấy mẫu Nyquist',
    question:
      'Tín hiệu tương tự $x_a(t) = 3\\cos(200\\pi t) + 5\\sin(500\\pi t)$ được lấy mẫu đều với tần số $F_s$. Tần số lấy mẫu tối thiểu $F_s$ theo định lý Nyquist để không bị chồng phổ là:',
    options: [
      '$250\\text{ Hz}$',
      '$500\\text{ Hz}$',
      '$1000\\text{ Hz}$',
      '$700\\text{ Hz}$',
    ],
    correct: 1,
    explanation:
      'Tách hai thành phần tần số của tín hiệu tương tự:<br>• $\\omega_1 = 200\\pi \\Rightarrow f_1 = \\frac{200\\pi}{2\\pi} = 100\\text{ Hz}$.<br>• $\\omega_2 = 500\\pi \\Rightarrow f_2 = \\frac{500\\pi}{2\\pi} = 250\\text{ Hz}$.<br>Tần số cực đại của phổ là $F_{\\max} = 250\\text{ Hz}$. Theo định lý Nyquist: $$F_s \\ge 2F_{\\max} = 2 \\times 250 = 500\\text{ Hz}$$',
  },
  {
    id: 'C1-87',
    source: 'Đề xuất luyện thi (Thay số từ câu chu kỳ)',
    chapter: 1,
    section: '1.2',
    difficulty: 'easy',
    topic: '1.2 Chu kỳ tín hiệu điều hòa rời rạc',
    question:
      'Xác định chu kỳ cơ bản $N$ của tín hiệu rời rạc $x(n) = 4\\cos\\left(\\dfrac{3\\pi}{10}n - \\dfrac{\\pi}{6}\\right)$:',
    options: [
      '$N = 10$ mẫu',
      '$N = 30$ mẫu',
      '$N = 20$ mẫu',
      'Không tuần hoàn',
    ],
    correct: 2,
    explanation:
      'Ta có tần số góc rời rạc $\\omega_0 = \\dfrac{3\\pi}{10}$. Lập tỷ số: $$\\frac{\\omega_0}{2\\pi} = \\frac{3\\pi / 10}{2\\pi} = \\frac{3}{20}$$ Vì phân số $\\dfrac{3}{20}$ là hữu tỷ và đã tối giản ($\\gcd(3, 20) = 1$), tín hiệu tuần hoàn với chu kỳ cơ bản nhỏ nhất là $N = 20$ mẫu.',
  },
  {
    id: 'C1-88',
    source: 'Đề xuất luyện thi (Thay số từ câu năng lượng)',
    chapter: 1,
    section: '1.3',
    difficulty: 'medium',
    topic: '1.3 Tính năng lượng tín hiệu rời rạc',
    question:
      'Tính năng lượng $E_x$ của tín hiệu rời rạc $x(n) = 2\\left(\\dfrac{1}{3}\\right)^n u(n)$:',
    options: [
      '$4.5$',
      '$3.0$',
      '$6.0$',
      '$2.25$',
    ],
    correct: 0,
    explanation:
      'Áp dụng công thức tính năng lượng tín hiệu năng lượng: $$E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = \\sum_{n=0}^{\\infty} 4\\left(\\frac{1}{9}\\right)^n = 4 \\cdot \\frac{1}{1 - \\frac{1}{9}} = 4 \\cdot \\frac{9}{8} = 4.5$$',
  },
  {
    id: 'C1-89',
    source: 'Đề xuất luyện thi (Thay số từ câu dịch & đảo trục)',
    chapter: 1,
    section: '1.3',
    difficulty: 'medium',
    topic: '1.3 Phép dịch và đảo trục tín hiệu',
    question:
      'Cho tín hiệu $x(n) = \\{2,\\, -1,\\, \\underline{4},\\, 3,\\, 1\\}$ ($n \\in [-2, 2]$). Giá trị của tín hiệu $y(n) = x(-n + 1)$ tại $n = 0$ và $n = 2$ lần lượt là:',
    options: [
      '$y(0) = -1$ và $y(2) = 3$',
      '$y(0) = 4$ và $y(2) = 1$',
      '$y(0) = 3$ và $y(2) = 1$',
      '$y(0) = 3$ và $y(2) = -1$',
    ],
    correct: 3,
    explanation:
      'Từ ký hiệu $\\underline{4}$ là gốc $n = 0$, ta có: $x(-2)=2,\\; x(-1)=-1,\\; x(0)=4,\\; x(1)=3,\\; x(2)=1$.<br>Thay trực tiếp vào biểu thức $y(n) = x(-n+1)$:<br>• Tại $n = 0$: $y(0) = x(1) = 3$.<br>• Tại $n = 2$: $y(2) = x(-2+1) = x(-1) = -1$.',
  },
  {
    id: 'C1-90',
    source: 'Đề xuất luyện thi (Thay số từ câu tổng chập)',
    chapter: 1,
    section: '1.4',
    difficulty: 'medium',
    topic: '1.4 Tính tổng chập dãy hữu hạn',
    question:
      'Tính tổng chập $y(n) = x(n) * h(n)$ với hai dãy nhân quả $x(n) = \\{\\underline{1},\\, 2,\\, 1\\}$ và $h(n) = \\{\\underline{2},\\, -1,\\, 3\\}$:',
    options: [
      '$y(n) = \\{\\underline{2},\\, 3,\\, 5,\\, 5,\\, 3\\}$',
      '$y(n) = \\{\\underline{2},\\, 3,\\, 3,\\, 5,\\, 3\\}$',
      '$y(n) = \\{\\underline{2},\\, 5,\\, 3,\\, 5,\\, 3\\}$',
      '$y(n) = \\{\\underline{2},\\, 3,\\, 3,\\, 4,\\, 3\\}$',
    ],
    correct: 1,
    explanation:
      'Tích chập hai dãy dài $3$ mẫu cho dãy kết quả dài $3 + 3 - 1 = 5$ mẫu ($n = 0..4$), với $y(n) = h(n) + 2h(n-1) + h(n-2)$:<br>• $y(0) = 2$<br>• $y(1) = -1 + 2(2) = 3$<br>• $y(2) = 3 + 2(-1) + 2 = 3$<br>• $y(3) = 2(3) + (-1) = 5$<br>• $y(4) = 3$.<br>*(Kiểm tra tổng: $\\sum y(n) = 16 = 4 \\times 4 = \\sum x \\cdot \\sum h$.)*',
  },
  {
    id: 'C1-91',
    source: 'Đề xuất luyện thi (Thay số từ BT Kiểm tra quá trình)',
    chapter: 1,
    section: '1.4',
    difficulty: 'hard',
    topic: '1.4 Tính tổng chập',
    question:
      'Tính tổng chập $y(n) = x(n) * h(n)$ với $x(n) = \\text{rect}_4(n)$ và $h(n) = u(n) - u(n-3) + 2\\delta(n-1)$:',
    options: [
      '$y(n) = \\{\\underline{1},\\, 3,\\, 5,\\, 5,\\, 3,\\, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{\\underline{1},\\, 4,\\, 5,\\, 4,\\, 1\\}$ với $0 \\le n \\le 4$',
      '$y(n) = \\{\\underline{1},\\, 4,\\, 5,\\, 5,\\, 4,\\, 1\\}$ với $0 \\le n \\le 5$',
      '$y(n) = \\{\\underline{1},\\, 4,\\, 6,\\, 6,\\, 4,\\, 1\\}$ với $0 \\le n \\le 5$',
    ],
    correct: 2,
    explanation:
      '• Ta có $x(n) = \\{1, 1, 1, 1\\}$ ($n = 0..3$) và $h(n) = \\{1, 1, 1\\} + \\{0, 2, 0\\} = \\{1, 3, 1\\}$ ($n = 0..2$).<br>• Dãy $y(n) = h(n) + h(n-1) + h(n-2) + h(n-3)$ dài $4 + 3 - 1 = 6$ mẫu ($n = 0..5$):<br>$y(0)=1,\\; y(1)=1+3=4,\\; y(2)=1+3+1=5,\\; y(3)=1+3+1=5,\\; y(4)=3+1=4,\\; y(5)=1$.<br>*(Kiểm tra tổng: $\\sum y(n) = 20 = 4 \\times 5$.)*',
  },
  {
    id: 'C1-92',
    source: 'Đề xuất luyện thi (Thay số từ câu ghép hệ thống)',
    chapter: 1,
    section: '1.4',
    difficulty: 'hard',
    topic: '1.4 Ghép nối tiếp phương trình sai phân',
    question:
      'Hệ TTBB $S$ thu được bằng cách mắc nối tiếp $S_1: y_1(n) = 3x_1(n) - x_1(n-1)$ theo sau bởi $S_2: y_2(n) = x_2(n-1) + 2x_2(n-2)$. Quan hệ vào-ra của hệ $S$ là:',
    options: [
      '$y(n) = 3x(n-1) + 5x(n-2) - 2x(n-3)$',
      '$y(n) = 3x(n-1) + 7x(n-2) - 2x(n-3)$',
      '$y(n) = 3x(n-1) - 5x(n-2) - 2x(n-3)$',
      '$y(n) = 3x(n) + 5x(n-1) - 2x(n-2)$',
    ],
    correct: 0,
    explanation:
      'Đặt $x_1(n) = x(n)$ và $x_2(n) = y_1(n) = 3x(n) - x(n-1)$. Thay vào phương trình của $S_2$: $$\\begin{aligned} y(n) &= y_1(n-1) + 2y_1(n-2) \\\\ &= [3x(n-1) - x(n-2)] + 2[3x(n-2) - x(n-3)] \\\\ &= 3x(n-1) + 5x(n-2) - 2x(n-3) \\end{aligned}$$',
  },
  {
    id: 'C1-93',
    source: 'Đề xuất luyện thi (Thay số từ câu ổn định BIBO)',
    chapter: 1,
    section: '1.4',
    difficulty: 'hard',
    topic: '1.4 Điều kiện ổn định hệ truy hồi & hai phía',
    question:
      'Cho hệ TTBB nhân quả có PTSP $y(n) - \\alpha\\, y(n-1) = 2x(n) - x(n-2)$ và hệ hai phía có $h_2(n) = (0.4)^n u(n) + \\beta^n u(-n-1)$. Điều kiện để **cả hai hệ** đều ổn định BIBO là:',
    options: [
      '$|\\alpha| < 1$ và $|\\beta| < 1$',
      '$|\\alpha| < 1$ và $|\\beta| > 1$',
      '$|\\alpha| > 1$ và $|\\beta| > 1$',
      '$|\\alpha| \\le 1$ và $|\\beta| \\ge 1$',
    ],
    correct: 1,
    explanation:
      '• **Hệ 1:** Đáp ứng xung của hệ nhân quả thỏa mãn $h_1(n) = 2\\alpha^n u(n) - \\alpha^{n-2}u(n-2)$, tổng $\\sum |h_1(n)| < \\infty \\iff |\\alpha| < 1$.<br>• **Hệ 2:** Tách $\\sum_{n=-\\infty}^{\\infty} |h_2(n)| = \\sum_{n=0}^{\\infty} (0.4)^n + \\sum_{m=1}^{\\infty} |\\beta|^{-m}$. Phần nhân quả đã hội tụ ($0.4 < 1$), phần phản nhân quả hội tụ $\\iff |\\beta|^{-1} < 1 \\iff |\\beta| > 1$.',
  },

  // =========================================================================
  // CHƯƠNG 2: PHÉP BIẾN ĐỔI FOURIER (44 câu)
  // =========================================================================

  // --- Mục 2.1: Phép biến đổi Fourier (DTFT & DFT) (9 câu) ---
  {
    id: 'C2-01',
    source: 'Thi Quá trình (#60f4be / #717560)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi Fourier DTFT',
    question: 'Tín hiệu rời rạc $x(n) = a^n u(n)$ sẽ có biến đổi Fourier nào sau đây?',
    options: [
      '$X(e^{j\\omega}) = 1 / (1 - a e^{-j\\omega})$ với $|a| < 1$',
      '$X(e^{j\\omega}) = 1 / (1 + a e^{-j\\omega})$ với $|a| < 1$',
      '$X(e^{j\\omega}) = 1 / (1 - a e^{-j\\omega})$ với $|a| > 1$',
      '$X(e^{j\\omega}) = 1 / (1 + a e^{-j\\omega})$ với $|a| > 1$',
    ],
    correct: 0,
    explanation:
      'Theo định nghĩa DTFT (**Mục 2.1.4, trang 53–55**): $$X(e^{j\\omega}) = \\sum_{n=0}^{\\infty} a^n e^{-j\\omega n} = \\sum_{n=0}^{\\infty} \\left(a e^{-j\\omega}\\right)^n$$ Chuỗi hình học này hội tụ khi và chỉ khi $|a e^{-j\\omega}| = |a| < 1$, và cho tổng $X(e^{j\\omega}) = \\dfrac{1}{1 - a e^{-j\\omega}}$.',
  },
  {
    id: 'C2-02',
    source: 'Thi Quá trình (#298e35)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi Fourier DTFT',
    question: 'Cho tín hiệu $x(n) = (3/4)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây:',
    options: [
      '$X(e^{j\\omega}) = 1 / (1 - 3 e^{-j\\omega}/4)$',
      '$X(e^{j\\omega}) = 1 / (1 - 3 e^{j\\omega}/4)$',
      '$X(e^{j\\omega}) = 1 / (1 + 3 e^{j\\omega}/4)$',
      'Không tồn tại',
    ],
    correct: 0,
    explanation:
      'Vì $|a| = \\dfrac{3}{4} < 1$, tín hiệu thỏa mãn điều kiện hội tụ DTFT nên có phổ: $$X(e^{j\\omega}) = \\frac{1}{1 - \\frac{3}{4} e^{-j\\omega}}$$',
  },
  {
    id: 'C2-03',
    source: 'Thi Quá trình (#a229d1 / #9d1035)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Điều kiện hội tụ DTFT',
    question: 'Cho tín hiệu $x(n) = (4/3)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây:',
    options: [
      '$X(e^{j\\omega}) = 1 / (1 - 4 e^{-j\\omega}/3)$',
      '$X(e^{j\\omega}) = 1 / (1 - 4 e^{j\\omega}/3)$',
      '$X(e^{j\\omega}) = 1 / (1 + 4 e^{j\\omega}/3)$',
      '$X(e^{j\\omega}) = \\infty$',
    ],
    correct: 3,
    explanation:
      '**Cẩn thận bẫy!** Điều kiện tồn tại DTFT của $a^n u(n)$ là $|a| < 1$. Với $a = \\dfrac{4}{3} > 1$, chuỗi $\\sum_{n=0}^{\\infty} (4/3)^n e^{-j\\omega n}$ phân kỳ (không hội tụ, $|x(n)| \\to \\infty$), nên đáp án đúng là **$X(e^{j\\omega}) = \\infty$**.',
  },
  {
    id: 'C2-04',
    source: 'Mã đề 02 - Câu 21',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi Fourier DTFT',
    question: 'Cho tín hiệu $x(n) = \\left(\\dfrac{1}{4}\\right)^{n-1} u(n-1)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?',
    options: [
      '$X(e^{j\\omega}) = \\dfrac{1}{4 e^{-j\\omega} + 1}$',
      '$X(e^{j\\omega}) = \\dfrac{4}{4 e^{-j\\omega} - 1}$',
      '$X(e^{j\\omega}) = \\dfrac{1}{4 e^{-j\\omega} - 1}$',
      '$X(e^{j\\omega}) = \\dfrac{4}{4 e^{-j\\omega} + 1}$',
    ],
    correct: 1,
    explanation:
      'Tính chính xác bằng định nghĩa DTFT (đặt $m = n - 1 \\ge 0$): $$X(e^{j\\omega}) = \\sum_{n=1}^{\\infty} \\left(\\frac{1}{4}\\right)^{n-1} e^{-j\\omega n} = \\frac{e^{-j\\omega}}{1 - \\frac{1}{4} e^{-j\\omega}} = \\frac{4}{4 e^{j\\omega} - 1}$$ Kiểm tra tại $\\omega = 0$: $X(e^{j0}) = \\dfrac{4}{4 - 1} = \\dfrac{4}{3}$, chỉ khớp với phương án **B**.<br>**Lưu ý lỗi in đề gốc (Mã đề 02):** Phương án B in nhầm dấu mũ thành $4e^{-j\\omega} - 1$ thay vì $4e^{j\\omega} - 1$.',
  },
  {
    id: 'C2-05',
    source: 'Thi Quá trình (#2d15b3 / #bce1a0)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Tính chất dịch thời gian DTFT',
    question: 'Biến đổi Fourier của tín hiệu rời rạc $x(n-k)$ sẽ là công thức nào sau đây?',
    options: [
      '$e^{-j\\omega k} X(e^{-j\\omega})$',
      '$e^{j\\omega k} X(e^{-j\\omega})$',
      '$e^{-j\\omega k} X(e^{j\\omega})$',
      '$e^{j\\omega k} X(e^{j\\omega})$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 2.1.4 phần 4 (Phép trễ, trang 56 bài giảng)**: $$\\mathcal{F}\\{x(n-k)\\} = \\sum_{n=-\\infty}^{\\infty} x(n-k)e^{-j\\omega n} = e^{-j\\omega k} X(e^{j\\omega})$$ **Lưu ý tránh bẫy:** Bên trong $X(\\cdot)$ vẫn là $e^{+j\\omega}$ (không đổi dấu thành $e^{-j\\omega}$).',
  },
  {
    id: 'C2-06',
    source: 'Thi Quá trình (#63e / #03de0b)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Phổ biên độ & Phổ pha',
    question: 'Hãy chọn phổ của tín hiệu $x(n)$ có **phổ pha bằng 0** trong các đáp án sau:',
    options: [
      '$X(e^{j\\omega}) = -|X(e^{j\\omega})| e^{j\\omega}$',
      '$X(e^{j\\omega}) = |X(e^{j\\omega})|$',
      '$X(e^{j\\omega}) = -|X(e^{j\\omega})|$',
      '$X(e^{j\\omega}) = |X(e^{j\\omega})| e^{j\\omega}$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 2.1.4 (trang 53 bài giảng)**: $X(e^{j\\omega}) = |X(e^{j\\omega})| e^{j\\varphi(\\omega)}$. Khi phổ pha $\\varphi(\\omega) = 0$ thì $e^{j0} = 1$, suy ra $X(e^{j\\omega}) = |X(e^{j\\omega})|$ (giá trị thực không âm; còn dấu trừ $-|X(e^{j\\omega})|$ tương ứng góc pha $\\pm\\pi$).',
  },
  {
    id: 'C2-07',
    source: 'Thi Quá trình (#dbbe7a / #4629ab)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Tính chất của DFT',
    question:
      'Chọn đáp án đúng về tính chất của DFT với $x(n)$ là tín hiệu thực rời rạc và $X(k)$ là biến đổi DFT $N$ điểm ($X^*(k)$ là liên hợp phức của $X(k)$)?',
    options: [
      'Tất cả các đáp án trên đều đúng',
      '$X(N - k) = X^*(k)$',
      '$X(-k) = X^*(k)$',
      '$X(N - k) = X(-k)$',
    ],
    correct: 0,
    explanation:
      'Với tín hiệu thực $x(n)$ và biến đổi DFT $N$ điểm (**Mục 2.1.5**):<br>• Tính tuần hoàn chu kỳ $N$: $X(N - k) = X(-k)$.<br>• Tính đối xứng liên hợp phức: $X(-k) = \\sum_{n=0}^{N-1} x(n)e^{j\\frac{2\\pi}{N}kn} = X^*(k)$.<br>• Suy ra $X(N - k) = X(-k) = X^*(k)$, cả 3 đẳng thức đều đúng!',
  },
  {
    id: 'C2-08',
    source: 'Mã đề 02 - Câu 22',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Tính DFT N điểm',
    question: 'Kết quả biến đổi DFT của tín hiệu $x(n) = \\{0, 2, 1, 1\\}$ với $x(0) = 0$ là:',
    options: [
      '$\\{-4,\\; -1 - j,\\; -2,\\; -1 + j\\}$',
      '$\\{-4,\\; -1 - j,\\; 2,\\; -1 + j\\}$',
      '$\\{4,\\; -1 - j,\\; -2,\\; -1 + j\\}$',
      '$\\{4,\\; -1 + j,\\; -2,\\; -1 - j\\}$',
    ],
    correct: 2,
    explanation:
      'Áp dụng công thức DFT thuận (**Mục 2.1.5, trang 57**) với $N = 4$, $W_4 = e^{-j\\frac{2\\pi}{4}} = -j$: $$X(k) = \\sum_{n=0}^{3} x(n)(-j)^{kn} = 2(-j)^k + (-j)^{2k} + (-j)^{3k}$$ Tính từng điểm:<br>• $X(0) = 0 + 2 + 1 + 1 = 4$<br>• $X(1) = 2(-j) + 1(-1) + 1(j) = -1 - j$<br>• $X(2) = 2(-1) + 1(1) + 1(-1) = -2$<br>• $X(3) = 2(j) + 1(-1) + 1(-j) = -1 + j$.',
  },
  {
    id: 'C2-09',
    source: 'Thi Quá trình (#d96e56)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Tính DFT N điểm',
    question: 'Kết quả biến đổi DFT của tín hiệu $x(n) = \\{0, 1, 2, 3\\}$ là:',
    options: [
      '$\\{6,\\; -2 - 2j,\\; -2,\\; -2 + 2j\\}$',
      '$\\{6,\\; -2 - 2j,\\; 2,\\; -2 + 2j\\}$',
      '$\\{6,\\; -2 + 2j,\\; -2,\\; -2 - 2j\\}$',
      '$\\{6,\\; -2 + 2j,\\; -2,\\; -2 + 2j\\}$',
    ],
    correct: 2,
    explanation:
      'Áp dụng công thức DFT $N = 4$ điểm (**Mục 2.1.5**) với $W_4 = e^{-j\\frac{\\pi}{2}} = -j$: $$X(k) = \\sum_{n=0}^{3} x(n)(-j)^{kn} = 1(-j)^k + 2(-j)^{2k} + 3(-j)^{3k}$$ Tính cẩn thận dấu phần ảo:<br>• $k = 0$: $X(0) = 0 + 1 + 2 + 3 = 6$<br>• $k = 1$: $X(1) = 1(-j) + 2(-1) + 3(+j) = -2 + 2j$<br>• $k = 2$: $X(2) = 1(-1) + 2(+1) + 3(-1) = -2$<br>• $k = 3$: $X(3) = 1(+j) + 2(-1) + 3(-j) = -2 - 2j = X^*(1)$<br>**Lưu ý tránh bẫy:** Rất dễ nhầm dấu $W_4^3 = (-j)^3 = +j$ nên tính nhầm $X(1)$ thành $-2 - 2j$!',
  },
  {
    id: 'C2-15',
    source: 'Thi cuối kỳ 2023-1 (#f8d602 / #d6a0c0)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Khái niệm phổ (Spectrum)',
    question: 'Chọn đáp án đúng nếu nói thuật ngữ <em>spectrum</em> là:',
    options: [
      'Góc pha của tín hiệu theo thời gian',
      'Phân bố biên độ theo thời gian của tín hiệu',
      'Phân bố tần số của tín hiệu',
      'Góc pha của tín hiệu theo tần số',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 2.1.1 (trang 45 bài giảng)**: <em>"Spectrum (phổ): đề cập đến nội dung tần số / **phân bố tần số của tín hiệu**."</em>',
  },
  {
    id: 'C2-16',
    source: 'Thi cuối kỳ 2023-1 (#f79dee)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Định nghĩa DTFT',
    question: 'Chọn đáp án đúng cho biến đổi Fourier của tín hiệu rời rạc $x(n)$ được định nghĩa như sau:',
    options: [
      '$X(e^{j\\omega}) = \\sum\\limits_{n=0}^{\\infty} x(n) e^{-j\\omega n}$',
      '$X(e^{j\\omega}) = \\sum\\limits_{n=0}^{\\infty} x(n) e^{j\\omega n}$',
      '$X(e^{j\\omega}) = \\sum\\limits_{n=-\\infty}^{\\infty} x(n) e^{j\\omega n}$',
      '$X(e^{j\\omega}) = \\sum\\limits_{n=-\\infty}^{\\infty} x(n) e^{-j\\omega n}$',
    ],
    correct: 3,
    explanation:
      'Theo công thức (2.2) **Mục 2.1.4 (trang 53 bài giảng)**: phép biến đổi Fourier thuận của tín hiệu rời rạc (DTFT) lấy tổng trên toàn trục thời gian $n \\in (-\\infty, +\\infty)$ với nhân $e^{-j\\omega n}$: $$X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n) e^{-j\\omega n}$$',
  },
  {
    id: 'C2-17',
    source: 'Thi cuối kỳ 2023-1 (#dca962)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi Fourier ngược (IDTFT)',
    question: 'Biến đổi Fourier ngược IFT của tín hiệu rời rạc được định nghĩa như sau:',
    options: [
      '$x(n) = \\dfrac{1}{2\\pi j} \\int_{-\\pi}^{\\pi} X(e^{j\\omega}) e^{j\\omega n} d\\omega$',
      '$x(n) = \\dfrac{1}{2\\pi} \\int_{-\\pi}^{\\pi} X(e^{j\\omega}) e^{-j\\omega n} d\\omega$',
      '$x(n) = \\dfrac{1}{2\\pi} \\int_{-\\pi}^{\\pi} X(e^{j\\omega}) e^{j\\omega n} d\\omega$',
      '$x(n) = \\dfrac{1}{2\\pi j} \\int_{-\\pi}^{\\pi} X(e^{j\\omega}) e^{-j\\omega n} d\\omega$',
    ],
    correct: 2,
    explanation:
      'Công thức biến đổi Fourier ngược (IDTFT) chuẩn toán học (khớp công thức trang 121 bài giảng): $$x(n) = \\frac{1}{2\\pi} \\int_{-\\pi}^{\\pi} X(e^{j\\omega}) e^{+j\\omega n}\\, d\\omega$$ (Hệ số phía trước là $\\frac{1}{2\\pi}$ không có $j$, và số mũ là **$+j\\omega n$** ngược dấu với biến đổi thuận $e^{-j\\omega n}$. Lưu ý công thức 2.3 ở trang 53 trong bài giảng bị lỗi in nhầm dấu trừ ở mũ.)',
  },
  {
    id: 'C2-18',
    source: 'Thi cuối kỳ 2023-1 (#3e261a / #24131f)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi Fourier DTFT',
    question: 'Biến đổi Fourier của tín hiệu rời rạc $\\delta(n-1)$ sẽ là:',
    options: [
      '$X(e^{j\\omega}) = e^{-j\\omega}$',
      '$X(e^{j\\omega}) = e^{j\\omega}$',
      '$X(e^{j\\omega}) = -e^{-j\\omega}$',
      '$X(e^{j\\omega}) = -e^{j\\omega}$',
    ],
    correct: 0,
    explanation:
      'Thay $x(n) = \\delta(n-1)$ vào định nghĩa DTFT (**Mục 2.1.4, tương tự Ví dụ trang 54**): $$X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} \\delta(n-1) e^{-j\\omega n} = e^{-j\\omega \\cdot 1} = e^{-j\\omega}$$',
  },
  {
    id: 'C2-19',
    source: 'Thi cuối kỳ 2023-1 (#11a8bd / #3c1c30)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Phổ biên độ & Phổ pha',
    question: 'Ký hiệu $|X(e^{j\\omega})|$ biểu diễn:',
    options: [
      'Phổ biên độ của tín hiệu $x(n)$',
      'Đáp ứng tần số của hệ thống',
      'Đáp ứng biên độ tần số của hệ thống',
      'Phổ của tín hiệu $x(n)$',
    ],
    correct: 0,
    explanation:
      'Theo **Mục 2.1.4 (trang 53 bài giảng)**: $X(e^{j\\omega})$ là phổ của tín hiệu $x(n)$, còn mô-đun **$|X(e^{j\\omega})|$** là **phổ biên độ của tín hiệu $x(n)$** (luôn $\\ge 0$). *(Phân biệt với $|H(e^{j\\omega})|$ là đáp ứng biên độ của hệ thống.)*',
  },
  {
    id: 'C2-20',
    source: 'Thi cuối kỳ 2023-1 (#e / #cb03a3)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Tính chất của DTFT',
    question: 'Phép tính tổng chập trên miền thời gian rời rạc trở thành phép nhân trên miền tần số — Đúng hay Sai?',
    options: [
      'Đúng',
      'Sai',
    ],
    correct: 0,
    explanation:
      'Theo **Mục 2.1.4 phần 4 (trang 56 bài giảng)** về tính chất tổng chập của phép biến đổi Fourier: $$y(n) = x(n) * h(n) \\xrightarrow{\\;\\mathcal{F}\\;} Y(e^{j\\omega}) = X(e^{j\\omega}) \\cdot H(e^{j\\omega})$$ Do đó phát biểu trên là **Đúng**.',
  },
  {
    id: 'C2-21',
    source: 'Thi cuối kỳ 2023-1 (#c)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Tính tuần hoàn của phổ DTFT',
    question:
      'Các tín hiệu rời rạc được sinh ra từ quá trình lấy mẫu có tần số lấy mẫu $F_s$ thì phổ (trên miền tần số góc rời rạc $\\omega$) có tính chất:',
    options: [
      'Không tuần hoàn',
      'Tuần hoàn với chu kỳ $2\\pi$',
      'Tuần hoàn với chu kỳ $\\pi$',
      'Không có đáp án nào đúng',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 2.1.4 (trang 53 & trang 56 bài giảng)**: Phổ DTFT $X(e^{j\\omega})$ của mọi tín hiệu rời rạc luôn là hàm liên tục **tuần hoàn với chu kỳ $2\\pi$** theo $\\omega$ (do $e^{-j(\\omega + 2\\pi)n} = e^{-j\\omega n}$ với $n \\in \\mathbb{Z}$; quy đổi ra tần số tương tự $F = \\frac{\\omega}{2\\pi}F_s$ sẽ tương ứng chu kỳ $F_s$).',
  },
  {
    id: 'C2-22',
    source: 'Thi cuối kỳ 2023-1 (#ffc532 / #4ffc53)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Định nghĩa DFT',
    question:
      'Phép biến đổi Fourier rời rạc DFT của dãy $x(n)$ có chiều dài $N$ mẫu ($n$ chạy từ $0$ đến $N-1$) được tính theo công thức nào sau đây?',
    options: [
      '$X(k) = \\sum\\limits_{n=0}^{N-1} x(n)\\, e^{j\\frac{2\\pi}{N}nk}$',
      '$X(k) = \\sum\\limits_{n=0}^{N-1} x(n)\\, e^{j\\frac{\\pi}{N}nk}$',
      '$X(k) = \\sum\\limits_{n=0}^{N-1} x(n)\\, e^{-j\\frac{\\pi}{N}nk}$',
      '$X(k) = \\sum\\limits_{n=0}^{N-1} x(n)\\, e^{-j\\frac{2\\pi}{N}nk}$',
    ],
    correct: 3,
    explanation:
      'Theo **Mục 2.1.5 (trang 57 bài giảng)**, phép biến đổi DFT thuận $N$ điểm được định nghĩa bởi: $$X(k) = \\sum_{n=0}^{N-1} x(n)\\, e^{-j\\frac{2\\pi}{N}nk}, \\quad 0 \\le k \\le N-1$$ **Lưu ý:** Phép biến đổi thuận luôn có dấu **trừ** ($-j$) và hệ số $\\frac{2\\pi}{N}$. *(Trên một số ảnh chụp hệ thống thi cũ, dấu chia `/` trong $\\frac{2\\pi}{N}$ bị lỗi hiển thị thành $2\\pi N$.)*',
  },
  {
    id: 'C2-23',
    source: 'Thi cuối kỳ 2023-1 (#4360d2)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Tính chất của DFT',
    question: 'Nếu $x(n)$ là tín hiệu thực và chẵn thì đâu là đáp án đúng về DFT của $x(n)$?',
    options: [
      '$X(k) = \\sum\\limits_{n=0}^{N-1} x(n)\\sin\\left(\\dfrac{2\\pi kn}{N}\\right)$',
      '$X(k) = \\sum\\limits_{n=0}^{N-1} x(n)\\cos\\left(\\dfrac{2\\pi kn}{N}\\right)$',
      'Không có đáp án nào đúng',
      '$X(k) = -j\\sum\\limits_{n=0}^{N-1} x(n)\\sin\\left(\\dfrac{2\\pi kn}{N}\\right)$',
    ],
    correct: 1,
    explanation:
      'Khai triển Euler cho công thức DFT: $$X(k) = \\sum_{n=0}^{N-1} x(n)\\cos\\left(\\frac{2\\pi kn}{N}\\right) - j\\sum_{n=0}^{N-1} x(n)\\sin\\left(\\frac{2\\pi kn}{N}\\right)$$ Khi $x(n)$ là tín hiệu **thực và chẵn** ($x(N-n) = x(n)$), tích $x(n)\\sin\\left(\\frac{2\\pi kn}{N}\\right)$ là hàm lẻ nên tổng phần ảo triệt tiêu bằng $0$, chỉ còn lại phần thực: $$X(k) = \\sum_{n=0}^{N-1} x(n)\\cos\\left(\\frac{2\\pi kn}{N}\\right)$$ *(Lưu ý: Trên ảnh chụp đề gốc bị lỗi gõ thiếu $x(n)$ và dấu chia `/` trong cả 3 công thức, nhưng công thức đúng chuẩn là dạng tổng cos như trên.)*',
  },

  // --- Mục 2.2: Biểu diễn hệ thống rời rạc trên miền tần số (5 câu) ---
  {
    id: 'C2-10',
    source: 'Thi Quá trình (#5dbf88 / #f8810c)',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng tần số',
    question:
      'Thành phần $\\phi(\\omega)$ trong công thức $H(e^{j\\omega}) = |H(e^{j\\omega})| e^{j\\phi(\\omega)}$ biểu diễn đại lượng nào sau đây:',
    options: [
      'Đáp ứng tần số của hệ thống',
      'Pha của tín hiệu',
      'Đáp ứng pha của hệ thống',
      'Đáp ứng biên độ của hệ thống',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 2.2.1 (trang 62–63 bài giảng)**: Trong biểu thức $H(e^{j\\omega}) = |H(e^{j\\omega})| e^{j\\phi(\\omega)}$:<br>• $H(e^{j\\omega})$ là đáp ứng tần số của hệ thống.<br>• $|H(e^{j\\omega})|$ là đáp ứng biên độ của hệ thống.<br>• $\\phi(\\omega)$ là **đáp ứng pha của hệ thống** (không phải pha của tín hiệu).',
  },
  {
    id: 'C2-11',
    source: 'Thi Quá trình (#06403e / #e)',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng tần số từ PTSP',
    question:
      'Một hệ thống TTBB mô tả bởi phương trình sai phân sau: $y(n) = a y(n-1) + b x(n),\\; 0 < a < 1$. Hãy lựa chọn đáp ứng tần số của hệ thống:',
    options: [
      '$H(e^{j\\omega}) = b e^{-j\\omega} / (e^{-j\\omega} + a)$',
      '$H(e^{j\\omega}) = b e^{j\\omega} / (e^{j\\omega} - a)$',
      '$H(e^{j\\omega}) = b e^{-j\\omega} / (e^{-j\\omega} - a)$',
      '$H(e^{j\\omega}) = b e^{j\\omega} / (e^{j\\omega} + a)$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 2.2.2 & Bài tập 1 (trang 64–65 bài giảng)**, lấy biến đổi Fourier hai vế PTSP: $$Y(e^{j\\omega}) = a e^{-j\\omega} Y(e^{j\\omega}) + b X(e^{j\\omega}) \\Rightarrow H(e^{j\\omega}) = \\frac{b}{1 - a e^{-j\\omega}}$$ Nhân cả tử và mẫu với $e^{j\\omega}$: $$H(e^{j\\omega}) = \\frac{b e^{j\\omega}}{e^{j\\omega} - a}$$',
  },
  {
    id: 'C2-12',
    source: 'Mã đề 02 - Câu 23',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng xác lập miền tần số',
    question:
      'Cho đáp ứng xung của một hệ thống TTBB như sau: $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 2$ là:',
    options: [
      '$2 + 2\\sqrt{3}$',
      '$2 - 2\\sqrt{3}$',
      '$(1 + \\sqrt{3})\\cos\\left(-\\dfrac{\\pi}{6}\\right)$',
      '$(1 - \\sqrt{3})\\cos\\left(\\dfrac{\\pi}{6}\\right)$',
    ],
    correct: 0,
    explanation:
      'Đáp ứng tần số (**Mục 2.2.1**): $H(e^{j\\omega}) = (1 + \\sqrt{3}) - e^{-j\\omega} + e^{-j2\\omega}$.<br>Với tín hiệu hằng $x(n) = 2 = 2 e^{j 0 \\cdot n}$ ($\\omega_0 = 0$): $$H(e^{j0}) = (1 + \\sqrt{3}) - 1 + 1 = 1 + \\sqrt{3} \\Rightarrow y(n) = 2 \\cdot H(e^{j0}) = 2 + 2\\sqrt{3}$$',
  },
  {
    id: 'C2-13',
    source: 'Mã đề 02 - Câu 24',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng xác lập miền tần số',
    question:
      'Cho đáp ứng xung của một hệ thống TTBB như sau: $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 3\\cos\\left(\\dfrac{\\pi}{2}n\\right)$ là:',
    options: [
      '$3\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{3}\\right)$',
      '$3\\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{3}\\right)$',
      '$6\\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{6}\\right)$',
      '$6\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right)$',
    ],
    correct: 3,
    explanation:
      'Theo công thức đáp ứng hệ thống thực với hàm lượng giác (**Mục 2.2.1, trang 63–64 bài giảng**): $y(n) = A|H(\\omega_0)|\\cos(\\omega_0 n + \\theta(\\omega_0))$.<br>Tại $\\omega_0 = \\dfrac{\\pi}{2}$ ($e^{-j\\pi/2} = -j$, $e^{-j\\pi} = -1$): $$H(e^{j\\pi/2}) = (1 + \\sqrt{3}) - (-j) + (-1) = \\sqrt{3} + j$$ Suy ra $|H(e^{j\\pi/2})| = \\sqrt{3 + 1} = 2$ và $\\theta(\\pi/2) = \\arctan\\left(\\dfrac{1}{\\sqrt{3}}\\right) = \\dfrac{\\pi}{6}$.<br>Vậy $y(n) = 3 \\cdot 2 \\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right) = 6\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right)$.',
  },
  {
    id: 'C2-14',
    source: 'Mã đề 02 - Câu 25',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng xác lập miền tần số',
    question:
      'Cho đáp ứng xung của một hệ thống TTBB như sau: $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 2\\cos(\\pi n)$ là:',
    options: [
      '$(6 + 2\\sqrt{3})\\cos\\left(\\pi n + \\dfrac{\\pi}{3}\\right)$',
      '$(6 + 2\\sqrt{3})\\cos(\\pi n)$',
      '$(6 - 2\\sqrt{3})\\cos\\left(\\pi n + \\dfrac{2\\pi}{3}\\right)$',
      '$(6 - 2\\sqrt{3})\\cos\\left(\\pi n - \\dfrac{2\\pi}{3}\\right)$',
    ],
    correct: 1,
    explanation:
      'Tính $H(e^{j\\omega}) = (1 + \\sqrt{3}) - e^{-j\\omega} + e^{-j2\\omega}$ tại $\\omega_0 = \\pi$ ($e^{-j\\pi} = -1$, $e^{-j2\\pi} = 1$): $$H(e^{j\\pi}) = (1 + \\sqrt{3}) - (-1) + 1 = 3 + \\sqrt{3}$$ Vì $3 + \\sqrt{3} > 0$ nên $|H(e^{j\\pi})| = 3 + \\sqrt{3}$ và $\\theta(\\pi) = 0$.<br>Vậy $y(n) = 2(3 + \\sqrt{3})\\cos(\\pi n) = (6 + 2\\sqrt{3})\\cos(\\pi n)$.',
  },
  {
    id: 'C2-24',
    source: 'Thi cuối kỳ 2023-1 (#6e48f3)',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng tần số',
    question: 'Ký hiệu $|H(e^{j\\omega})|$ biểu diễn:',
    options: [
      'Đáp ứng tần số của hệ thống',
      'Đáp ứng biên độ của hệ thống',
      'Phổ biên độ của tín hiệu',
      'Phổ của tín hiệu',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 2.2.1 (trang 62–63 bài giảng)**: $H(e^{j\\omega})$ là đáp ứng tần số của hệ thống, còn mô-đun **$|H(e^{j\\omega})|$** là **đáp ứng biên độ của hệ thống** (Magnitude Response). *(Phân biệt với $|X(e^{j\\omega})|$ là phổ biên độ của tín hiệu.)*',
  },
  {
    id: 'C2-25',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 3)',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng với hàm mũ phức',
    question:
      'Cho hệ TTBB nhân quả có $h(n) = (0.5)^n u(n)$. Hãy tính đáp ứng $y(n)$ của hệ với tín hiệu vào $x(n) = A e^{j\\frac{\\pi}{2}n}$:',
    options: [
      '$y(n) = A(0.8 - 0.4j) e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = A(0.8 + 0.4j) e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = 2A e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = \\dfrac{2}{3}A e^{j\\frac{\\pi}{2}n}$',
    ],
    correct: 0,
    explanation:
      'Với $H(e^{j\\omega}) = \\dfrac{1}{1 - 0.5 e^{-j\\omega}}$, tại $\\omega_0 = \\dfrac{\\pi}{2}$ ($e^{-j\\pi/2} = -j$): $$H(e^{j\\pi/2}) = \\frac{1}{1 + 0.5j} = \\frac{1 - 0.5j}{1.25} = 0.8 - 0.4j$$ Suy ra $y(n) = H(e^{j\\pi/2}) x(n) = A(0.8 - 0.4j)e^{j\\frac{\\pi}{2}n}$.',
  },
  {
    id: 'C2-26',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 3)',
    chapter: 2,
    section: '2.2',
    topic: '2.2 Đáp ứng xác lập nhiều thành phần',
    question:
      'Cho hệ TTBB nhân quả có $h(n) = (0.5)^n u(n)$. Hãy tính đáp ứng $y(n)$ của hệ với tín hiệu vào $x(n) = 10 + 5\\sin\\left(\\dfrac{\\pi}{2}n\\right) + 20\\cos(\\pi n)$:',
    options: [
      '$y(n) = 20 + 2\\sqrt{5}\\sin\\left(\\dfrac{\\pi}{2}n - \\arctan(0.5)\\right) + \\dfrac{40}{3}\\cos(\\pi n)$',
      '$y(n) = 20 + 2\\sqrt{5}\\sin\\left(\\dfrac{\\pi}{2}n + \\arctan(0.5)\\right) + \\dfrac{40}{3}\\cos(\\pi n)$',
      '$y(n) = 5 + 2\\sqrt{5}\\sin\\left(\\dfrac{\\pi}{2}n - \\arctan(0.5)\\right) + 40\\cos(\\pi n)$',
      '$y(n) = 20 + 5\\sin\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{4}\\right) + \\dfrac{20}{3}\\cos(\\pi n)$',
    ],
    correct: 0,
    explanation:
      'Với $H(e^{j\\omega}) = \\dfrac{1}{1 - 0.5 e^{-j\\omega}}$:<br>• $\\omega_1 = 0$: $H(e^{j0}) = 2 \\Rightarrow y_1(n) = 20$.<br>• $\\omega_2 = \\frac{\\pi}{2}$: $|H| = \\frac{2}{\\sqrt{5}},\\; \\theta = -\\arctan(0.5) \\Rightarrow y_2(n) = 2\\sqrt{5}\\sin\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right)$.<br>• $\\omega_3 = \\pi$: $H(e^{j\\pi}) = \\frac{2}{3} \\Rightarrow y_3(n) = \\frac{40}{3}\\cos(\\pi n)$.',
  },
  {
    id: 'C2-27',
    source: 'Slide BT XLTHS (Tr. 2)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Đáp ứng tần số từ PTSP & tính chất lọc',
    question:
      'Cho hệ thống TTBB mô tả bởi phương trình sai phân $y(n) - 0.5\\,y(n-1) = x(n) + 2x(n-1) + x(n-2)$. Đáp ứng tần số $H(e^{j\\omega})$ và tính chất lọc của hệ thống là:',
    options: [
      '$H(e^{j\\omega}) = \\dfrac{1 + 2e^{-j\\omega} + e^{-j2\\omega}}{1 - 0.5e^{-j\\omega}}$; hệ thống là bộ lọc thông thấp',
      '$H(e^{j\\omega}) = \\dfrac{1 + 2e^{-j\\omega} + e^{-j2\\omega}}{1 + 0.5e^{-j\\omega}}$; hệ thống là bộ lọc thông cao',
      '$H(e^{j\\omega}) = \\dfrac{1 - 0.5e^{-j\\omega}}{1 + 2e^{-j\\omega} + e^{-j2\\omega}}$; hệ thống là bộ lọc thông dải',
      '$H(e^{j\\omega}) = \\dfrac{1 + 2e^{-j\\omega} + e^{-j2\\omega}}{1 - 0.5e^{-j\\omega}}$; hệ thống là bộ lọc thông cao',
    ],
    correct: 0,
    explanation:
      'Biến đổi Fourier hai vế phương trình sai phân (với $x(n-k) \\leftrightarrow e^{-j\\omega k}X(e^{j\\omega})$): $$H(e^{j\\omega}) = \\frac{Y(e^{j\\omega})}{X(e^{j\\omega})} = \\frac{1 + 2e^{-j\\omega} + e^{-j2\\omega}}{1 - 0.5e^{-j\\omega}}$$ Khảo sát đáp ứng biên độ $|H(e^{j\\omega})|$:<br>• Tại tần số thấp $\\omega = 0$: $H(e^{j0}) = \\frac{1+2+1}{1-0.5} = 8$ (khuếch đại mạnh).<br>• Tại tần số cao $\\omega = \\pi$: $H(e^{j\\pi}) = \\frac{1-2+1}{1+0.5} = 0$ (triệt tiêu hoàn toàn).<br>Do đó hệ thống là **bộ lọc thông thấp**. *(Kiểm tra bằng Octave: <code>b=[1 2 1]; a=[1 -0.5]; freqz(b, a);</code>)*',
  },
  {
    id: 'C2-28',
    source: 'Slide BT XLTHS (Tr. 3)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 PTSP, sơ đồ chuẩn & đáp ứng tần số',
    question:
      'Cho hệ thống TTBB có đáp ứng tần số $H(e^{j\\omega}) = \\dfrac{1 - 0.5e^{-j\\omega} + e^{-j3\\omega}}{1 + 0.5e^{-j\\omega} + 0.75e^{-j2\\omega}}$. Phương trình sai phân, số phần tử trễ dạng chuẩn I/II và tính chất lọc của hệ là:',
    options: [
      '$y(n)+0.5y(n-1)+0.75y(n-2) = x(n)-0.5x(n-1)+x(n-3)$; cần $5$ trễ (dạng I) / $3$ trễ (dạng II); bộ lọc thông dải quanh $\\omega \\approx \\frac{2\\pi}{3}$',
      '$y(n)-0.5y(n-1)+y(n-3) = x(n)+0.5x(n-1)+0.75x(n-2)$; cần $5$ trễ (dạng I) / $3$ trễ (dạng II); bộ lọc thông thấp',
      '$y(n)+0.5y(n-1)+0.75y(n-2) = x(n)-0.5x(n-1)+x(n-3)$; cần $3$ trễ (dạng I) / $2$ trễ (dạng II); bộ lọc thông cao',
      '$y(n)+0.5y(n-1)+0.75y(n-2) = x(n)+0.5x(n-1)+x(n-3)$; cần $5$ trễ (dạng I) / $3$ trễ (dạng II); bộ lọc chắn dải',
    ],
    correct: 0,
    explanation:
      '• **Phương trình sai phân:** Nhân chéo $Y(e^{j\\omega})(1 + 0.5e^{-j\\omega} + 0.75e^{-j2\\omega}) = X(e^{j\\omega})(1 - 0.5e^{-j\\omega} + e^{-j3\\omega})$ rồi biến đổi Fourier ngược: $$y(n) + 0.5y(n-1) + 0.75y(n-2) = x(n) - 0.5x(n-1) + x(n-3)$$• **Sơ đồ chuẩn:** Bậc tiến $M = 3$, bậc hồi tiếp $N = 2 \\Rightarrow$ **Dạng chuẩn I** dùng $3 + 2 = 5$ phần tử trễ; **Dạng chuẩn II** dùng $\\max(3, 2) = 3$ phần tử trễ.<br>• **Tính chất lọc:** $|H(e^{j0})| = \\frac{1.5}{2.25} \\approx 0.67$; $|H(e^{j\\pi})| = \\frac{0.5}{1.25} = 0.40$; còn quanh điểm cực liên hợp có góc pha $\\approx \\pm \\frac{2\\pi}{3}$ ($|H(e^{j2\\pi/3})| = 2\\sqrt{7} \\approx 5.29$) tạo đỉnh cộng hưởng rõ rệt $\\Rightarrow$ **tính chất lọc thông dải**.',
  },
  {
    id: 'C2-29',
    source: 'Slide BT XLTHS (Tr. 4)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Dùng biến đổi Fourier tìm đáp ứng hệ thống',
    question:
      'Dùng phép biến đổi Fourier (DTFT) tìm đáp ứng $y(n)$ của hệ thống có $h(n) = 5\\left(-\\dfrac{1}{2}\\right)^n u(n)$ khi tín hiệu vào là $x(n) = \\left(\\dfrac{1}{3}\\right)^n u(n)$:',
    options: [
      '$y(n) = \\left[3\\left(-\\dfrac{1}{2}\\right)^n + 2\\left(\\dfrac{1}{3}\\right)^n\\right] u(n)$',
      '$y(n) = \\left[2\\left(-\\dfrac{1}{2}\\right)^n + 3\\left(\\dfrac{1}{3}\\right)^n\\right] u(n)$',
      '$y(n) = \\left[3\\left(-\\dfrac{1}{2}\\right)^n - 2\\left(\\dfrac{1}{3}\\right)^n\\right] u(n)$',
      '$y(n) = 5\\left(-\\dfrac{1}{6}\\right)^n u(n)$',
    ],
    correct: 0,
    explanation:
      'Chuyển sang miền tần số:<br>• $H(e^{j\\omega}) = \\dfrac{5}{1 + \\frac{1}{2}e^{-j\\omega}}$ và $X(e^{j\\omega}) = \\dfrac{1}{1 - \\frac{1}{3}e^{-j\\omega}}$.<br>• Suy ra đáp ứng trên miền tần số: $$Y(e^{j\\omega}) = H(e^{j\\omega})X(e^{j\\omega}) = \\frac{5}{\\left(1 + \\frac{1}{2}e^{-j\\omega}\\right)\\left(1 - \\frac{1}{3}e^{-j\\omega}\\right)}$$ Tách phân thức đơn giản: $$Y(e^{j\\omega}) = \\frac{3}{1 + \\frac{1}{2}e^{-j\\omega}} + \\frac{2}{1 - \\frac{1}{3}e^{-j\\omega}}$$ Biến đổi Fourier ngược từng số hạng: $$y(n) = \\left[3\\left(-\\frac{1}{2}\\right)^n + 2\\left(\\frac{1}{3}\\right)^n\\right] u(n)$$',
  },
  {
    id: 'C2-30',
    source: 'Slide BT XLTHS (Tr. 5)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Đáp ứng xác lập với tín hiệu điều hòa',
    question:
      'Tìm đáp ứng $y(n)$ của hệ thống TTBB có $H(e^{j\\omega}) = \\dfrac{1 - e^{-j2\\omega}}{1 + \\frac{1}{2}e^{-j4\\omega}}$ ($\\omega \\in (-\\pi, \\pi]$) với tín hiệu vào $x(n) = \\sin\\left(\\dfrac{\\pi}{4}n\\right)$:',
    options: [
      '$y(n) = 2\\sqrt{2}\\sin\\left(\\dfrac{\\pi}{4}n + \\dfrac{\\pi}{4}\\right)$',
      '$y(n) = 2\\sqrt{2}\\sin\\left(\\dfrac{\\pi}{4}n - \\dfrac{\\pi}{4}\\right)$',
      '$y(n) = \\sqrt{2}\\sin\\left(\\dfrac{\\pi}{4}n + \\dfrac{\\pi}{4}\\right)$',
      '$y(n) = \\dfrac{2\\sqrt{2}}{3}\\sin\\left(\\dfrac{\\pi}{4}n - \\dfrac{\\pi}{4}\\right)$',
    ],
    correct: 0,
    explanation:
      'Tại tần số góc $\\omega_0 = \\dfrac{\\pi}{4}$:<br>• $e^{-j2\\omega_0} = e^{-j\\pi/2} = -j$.<br>• $e^{-j4\\omega_0} = e^{-j\\pi} = -1$.<br>Thay vào biểu thức $H(e^{j\\omega})$: $$H(e^{j\\pi/4}) = \\frac{1 - (-j)}{1 + \\frac{1}{2}(-1)} = \\frac{1 + j}{1/2} = 2(1 + j) = 2\\sqrt{2}\\,e^{j\\pi/4}$$ Suy ra $|H(e^{j\\pi/4})| = 2\\sqrt{2}$ và góc pha $\\theta = +\\dfrac{\\pi}{4}$, do đó: $$y(n) = 2\\sqrt{2}\\sin\\left(\\frac{\\pi}{4}n + \\frac{\\pi}{4}\\right)$$',
  },
  {
    id: 'C2-31',
    source: 'Slide BT XLTHS (Tr. 6)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi Fourier của cửa sổ chữ nhật & Hann',
    question:
      'Cho $r[n] = 1$ với $0 \\le n \\le M$ (bằng $0$ ngoài đoạn này) và $w[n] = \\dfrac{1}{2}\\left[1 - \\cos\\left(\\dfrac{2\\pi n}{M}\\right)\\right]$ với $0 \\le n \\le M$ (bằng $0$ ngoài đoạn này). Biểu diễn biên độ-pha của $R(e^{j\\omega})$ và biểu diễn $W(e^{j\\omega})$ theo $R(e^{j\\omega})$ là:',
    options: [
      '$R(e^{j\\omega}) = e^{-j\\omega M/2}\\dfrac{\\sin\\big(\\omega(M+1)/2\\big)}{\\sin(\\omega/2)}$; $W(e^{j\\omega}) = \\dfrac{1}{2}R(e^{j\\omega}) - \\dfrac{1}{4}R\\!\\left(e^{j(\\omega - 2\\pi/M)}\\right) - \\dfrac{1}{4}R\\!\\left(e^{j(\\omega + 2\\pi/M)}\\right)$',
      '$R(e^{j\\omega}) = e^{-j\\omega (M+1)/2}\\dfrac{\\sin(\\omega M/2)}{\\sin(\\omega/2)}$; $W(e^{j\\omega}) = \\dfrac{1}{2}R(e^{j\\omega}) + \\dfrac{1}{4}R\\!\\left(e^{j(\\omega - 2\\pi/M)}\\right) + \\dfrac{1}{4}R\\!\\left(e^{j(\\omega + 2\\pi/M)}\\right)$',
      '$R(e^{j\\omega}) = e^{-j\\omega M/2}\\dfrac{\\sin\\big(\\omega(M+1)/2\\big)}{\\sin(\\omega/2)}$; $W(e^{j\\omega}) = \\dfrac{1}{2}R(e^{j\\omega}) - \\dfrac{1}{2}R\\!\\left(e^{j(\\omega - 2\\pi/M)}\\right) - \\dfrac{1}{2}R\\!\\left(e^{j(\\omega + 2\\pi/M)}\\right)$',
      '$R(e^{j\\omega}) = \\dfrac{\\sin\\big(\\omega(M+1)/2\\big)}{\\sin(\\omega/2)}$; $W(e^{j\\omega}) = \\dfrac{1}{2}R(e^{j\\omega}) - \\dfrac{1}{4}R\\!\\left(e^{j(\\omega - \\pi/M)}\\right) - \\dfrac{1}{4}R\\!\\left(e^{j(\\omega + \\pi/M)}\\right)$',
    ],
    correct: 0,
    explanation:
      '• **Tính $R(e^{j\\omega})$ dạng biên độ – pha:** $$R(e^{j\\omega}) = \\sum_{n=0}^{M} e^{-j\\omega n} = \\frac{1 - e^{-j\\omega(M+1)}}{1 - e^{-j\\omega}} = \\frac{e^{-j\\omega(M+1)/2}}{e^{-j\\omega/2}}\\cdot\\frac{e^{j\\omega(M+1)/2} - e^{-j\\omega(M+1)/2}}{e^{j\\omega/2} - e^{-j\\omega/2}} = e^{-j\\omega M/2}\\frac{\\sin\\big(\\omega(M+1)/2\\big)}{\\sin(\\omega/2)}$$• **Biểu diễn $W(e^{j\\omega})$ theo $R(e^{j\\omega})$:** Dùng công thức Euler $\\cos\\left(\\frac{2\\pi n}{M}\\right) = \\frac{1}{2}\\left(e^{j\\frac{2\\pi}{M}n} + e^{-j\\frac{2\\pi}{M}n}\\right)$, ta viết được $w[n] = \\frac{1}{2}r[n] - \\frac{1}{4}e^{j\\frac{2\\pi}{M}n}r[n] - \\frac{1}{4}e^{-j\\frac{2\\pi}{M}n}r[n]$. Áp dụng tính chất dịch tần số ($e^{j\\omega_0 n}r[n] \\leftrightarrow R(e^{j(\\omega-\\omega_0)})$): $$W(e^{j\\omega}) = \\frac{1}{2}R(e^{j\\omega}) - \\frac{1}{4}R\\!\\left(e^{j(\\omega - 2\\pi/M)}\\right) - \\frac{1}{4}R\\!\\left(e^{j(\\omega + 2\\pi/M)}\\right)$$',
  },
  {
    id: 'C2-32',
    source: 'Slide BT XLTHS (Tr. 7)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Đọc đáp ứng pha từ đồ thị',
    question:
      'Cho hệ TTBB có $|H(e^{j\\omega})| = 1$ và đồ thị pha $\\arg[H(e^{j\\omega})]$ như hình vẽ. Tìm đáp ứng $y[n]$ khi tín hiệu vào là $x[n] = \\cos\\left(\\dfrac{3\\pi}{2}n + \\dfrac{\\pi}{4}\\right)$:',
    diagram: 'phasePlotSlide2P7',
    options: [
      '$y[n] = \\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{11\\pi}{12}\\right)$ (tương đương $\\cos\\left(\\dfrac{3\\pi}{2}n + \\dfrac{11\\pi}{12}\\right)$)',
      '$y[n] = \\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{5\\pi}{12}\\right)$',
      '$y[n] = \\cos\\left(\\dfrac{3\\pi}{2}n - \\dfrac{11\\pi}{12}\\right)$',
      '$y[n] = \\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{5\\pi}{12}\\right)$',
    ],
    correct: 0,
    explanation:
      '• **Bước 1 — Đưa tần số của $x[n]$ về dải chính $(-\\pi, \\pi]$:** Vì $2\\pi n$ là bội nguyên của $2\\pi$ và $\\cos(-\\alpha) = \\cos(\\alpha)$: $$x[n] = \\cos\\left(\\left(2\\pi - \\frac{\\pi}{2}\\right)n + \\frac{\\pi}{4}\\right) = \\cos\\left(-\\frac{\\pi}{2}n + \\frac{\\pi}{4}\\right) = \\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{4}\\right)$$ Vậy tần số góc chính của tín hiệu là $\\omega_0 = \\dfrac{\\pi}{2} \\in (0, \\pi]$.<br>• **Bước 2 — Đọc giá trị pha từ đồ thị tại $\\omega_0 = \\frac{\\pi}{2}$:** Trên đoạn $(0, \\pi]$, đường pha đi qua $(0, -\\frac{\\pi}{2})$ với độ dốc $-\\frac{1}{3}$: $$\\arg\\left[H(e^{j\\pi/2})\\right] = -\\frac{\\pi}{2} - \\frac{1}{3}\\cdot\\frac{\\pi}{2} = -\\frac{2\\pi}{3}$$• **Bước 3 — Tính đáp ứng $y[n]$:** $$y[n] = 1\\cdot\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{4} - \\frac{2\\pi}{3}\\right) = \\cos\\left(\\frac{\\pi}{2}n - \\frac{11\\pi}{12}\\right) = \\cos\\left(\\frac{3\\pi}{2}n + \\frac{11\\pi}{12}\\right)$$',
  },
  {
    id: 'C2-33',
    source: 'Slide BT XLTHS (Tr. 8)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Đáp ứng xác lập với tín hiệu cosin',
    question:
      'Cho hệ TTBB có đáp ứng tần số $H(e^{j\\omega}) = e^{-j\\left(\\omega - \\frac{\\pi}{4}\\right)}\\left(\\dfrac{1 + e^{-j2\\omega} + 4e^{-j4\\omega}}{1 + \\frac{1}{2}e^{-j2\\omega}}\\right)$ ($-\\pi < \\omega \\le \\pi$). Tìm đáp ứng $y[n]$ khi tín hiệu vào $x[n] = \\cos\\left(\\dfrac{\\pi n}{2}\\right)$:',
    options: [
      '$y[n] = 8\\cos\\left(\\dfrac{\\pi n}{2} - \\dfrac{\\pi}{4}\\right)$',
      '$y[n] = 8\\cos\\left(\\dfrac{\\pi n}{2} + \\dfrac{\\pi}{4}\\right)$',
      '$y[n] = 4\\cos\\left(\\dfrac{\\pi n}{2} - \\dfrac{\\pi}{4}\\right)$',
      '$y[n] = \\dfrac{8}{3}\\cos\\left(\\dfrac{\\pi n}{2} - \\dfrac{\\pi}{4}\\right)$',
    ],
    correct: 0,
    explanation:
      'Tính giá trị $H(e^{j\\omega})$ tại tần số $\\omega_0 = \\dfrac{\\pi}{2}$:<br>• $e^{-j(\\pi/2 - \\pi/4)} = e^{-j\\pi/4}$.<br>• $e^{-j2(\\pi/2)} = e^{-j\\pi} = -1$ và $e^{-j4(\\pi/2)} = e^{-j2\\pi} = 1$.<br>Thay vào biểu thức: $$H(e^{j\\pi/2}) = e^{-j\\pi/4}\\cdot\\frac{1 + (-1) + 4(1)}{1 + \\frac{1}{2}(-1)} = e^{-j\\pi/4}\\cdot\\frac{4}{1/2} = 8\\,e^{-j\\pi/4}$$ Suy ra $|H(e^{j\\pi/2})| = 8,\\; \\theta = -\\dfrac{\\pi}{4}$, nên: $$y[n] = 8\\cos\\left(\\frac{\\pi n}{2} - \\frac{\\pi}{4}\\right)$$',
  },
  {
    id: 'C2-34',
    source: 'Slide BT XLTHS (Tr. 9)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi Fourier ngược & tính chất tích phân',
    question:
      'Cho $X(e^{j\\omega}) = \\dfrac{1 - a^2}{(1 - ae^{-j\\omega})(1 - ae^{j\\omega})}$ với $|a| < 1$. Biến đổi Fourier ngược $x(n)$ và giá trị của $I(n) = \\dfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega n}\\cos(\\omega)\\,d\\omega$ lần lượt là:',
    options: [
      '$x(n) = a^{|n|}$ và $I(n) = \\dfrac{1}{2}\\left(a^{|n+1|} + a^{|n-1|}\\right)$',
      '$x(n) = a^n u(n)$ và $I(n) = \\dfrac{1}{2}\\left(a^{n+1}u(n+1) + a^{n-1}u(n-1)\\right)$',
      '$x(n) = (1-a^2)a^{|n|}$ và $I(n) = \\dfrac{1-a^2}{2}\\left(a^{|n+1|} + a^{|n-1|}\\right)$',
      '$x(n) = a^{|n|}$ và $I(n) = a^{|n|}$',
    ],
    correct: 0,
    explanation:
      '• **Tìm $x(n)$:** Tách phân thức thành tổng hai thành phần nhân quả và phản nhân quả: $$X(e^{j\\omega}) = \\frac{1}{1 - ae^{-j\\omega}} + \\frac{ae^{j\\omega}}{1 - ae^{j\\omega}} = \\sum_{n=0}^{\\infty} a^n e^{-j\\omega n} + \\sum_{m=1}^{\\infty} a^m e^{j\\omega m}$$ Đặt $n = -m$ ở tổng thứ hai, ta thu được với mọi $n \\in \\mathbb{Z}$: $$x(n) = a^{|n|}$$• **Tính tích phân $I(n)$:** Khai triển $\\cos(\\omega) = \\dfrac{e^{j\\omega} + e^{-j\\omega}}{2}$: $$\\begin{aligned} I(n) &= \\frac{1}{2}\\left[\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega(n+1)}\\,d\\omega + \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega(n-1)}\\,d\\omega\\right] \\\\ &= \\frac{1}{2}\\big[x(n+1) + x(n-1)\\big] = \\frac{1}{2}\\left(a^{|n+1|} + a^{|n-1|}\\right) \\end{aligned}$$',
  },
  {
    id: 'C2-35',
    source: 'Slide BT XLTHS (Tr. 10)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Hệ ghép nối tiếp lọc thông thấp & sai phân',
    question:
      'Cho hệ TTBB ghép nối tiếp gồm hệ #1 là lọc thông thấp lý tưởng $H_1(e^{j\\omega}) = 1$ khi $|\\omega| < 0.5\\pi$ (bằng $0$ khi $0.5\\pi \\le |\\omega| \\le \\pi$) và hệ #2 có quan hệ $y[n] = w[n] - w[n-1]$. Tìm đáp ứng $y[n]$ với tín hiệu vào $x[n] = \\cos(0.6\\pi n) + 3\\delta[n-5] + 2$:',
    options: [
      '$y[n] = 3\\,\\dfrac{\\sin\\big(0.5\\pi(n-5)\\big)}{\\pi(n-5)} - 3\\,\\dfrac{\\sin\\big(0.5\\pi(n-6)\\big)}{\\pi(n-6)}$',
      '$y[n] = \\cos(0.6\\pi n) + 3\\,\\dfrac{\\sin\\big(0.5\\pi(n-5)\\big)}{\\pi(n-5)}$',
      '$y[n] = 3\\,\\dfrac{\\sin\\big(0.5\\pi(n-5)\\big)}{\\pi(n-5)} - 3\\,\\dfrac{\\sin\\big(0.5\\pi(n-6)\\big)}{\\pi(n-6)} + 2$',
      '$y[n] = 3\\delta[n-5] - 3\\delta[n-6]$',
    ],
    correct: 0,
    explanation:
      'Áp dụng tính tuyến tính cho $3$ thành phần của $x[n]$:<br>1) Thành phần $\\cos(0.6\\pi n)$ có tần số $0.6\\pi > 0.5\\pi$ nên nằm trong dải chắn của $H_1$ $\\Rightarrow$ bị **triệt tiêu** hoàn toàn ($w_1[n] = 0$).<br>2) Thành phần hằng số $2$ (tần số $\\omega = 0$) đi qua $H_1$ giữ nguyên giá trị $w_3[n] = 2$, nhưng qua $H_2$ cho $y_3[n] = 2 - 2 = 0$ (vì $H_2(e^{j0}) = 1 - e^{-j0} = 0$).<br>3) Thành phần $3\\delta[n-5]$ đi qua $H_1$ có $h_1[n] = \\dfrac{\\sin(0.5\\pi n)}{\\pi n}$ cho $w_2[n] = 3\\,\\dfrac{\\sin(0.5\\pi(n-5))}{\\pi(n-5)}$, rồi đi qua $H_2$ cho: $$y[n] = w_2[n] - w_2[n-1] = 3\\,\\frac{\\sin\\big(0.5\\pi(n-5)\\big)}{\\pi(n-5)} - 3\\,\\frac{\\sin\\big(0.5\\pi(n-6)\\big)}{\\pi(n-6)}$$ *(Quy ước $\\frac{\\sin(0)}{0}$ tại $n=5$ hoặc $n=6$ là giá trị giới hạn $\\frac{0.5\\pi}{\\pi} = 0.5$.)*',
  },
  {
    id: 'C2-36',
    source: 'Slide BT XLTHS (Tr. 11–12)',
    chapter: 2,
    section: '2.1',
    topic: '2.1 Biến đổi tần số & điều chế đáp ứng xung',
    question:
      'Cho bộ lọc thông thấp lý tưởng $H_{lp}(e^{j\\omega}) = 1$ khi $|\\omega| < 0.2\\pi$ (bằng $0$ với $0.2\\pi \\le |\\omega| \\le \\pi$) và đáp ứng xung tương ứng $h_{lp}[n]$. Xác định tính chất lọc của hai hệ $h_1[n] = (-1)^n h_{lp}[n] = e^{j\\pi n} h_{lp}[n]$ và $h_2[n] = 2\\,h_{lp}[n]\\cos(0.5\\pi n)$:',
    options: [
      '$h_1[n]$ là bộ lọc thông cao ($0.8\\pi < |\\omega| \\le \\pi$); $h_2[n]$ là bộ lọc thông dải ($0.3\\pi < |\\omega| < 0.7\\pi$)',
      '$h_1[n]$ là bộ lọc chắn dải; $h_2[n]$ là bộ lọc thông cao ($0.5\\pi < |\\omega| \\le \\pi$)',
      '$h_1[n]$ là bộ lọc thông dải ($0.3\\pi < |\\omega| < 0.7\\pi$); $h_2[n]$ là bộ lọc thông cao ($0.8\\pi < |\\omega| \\le \\pi$)',
      '$h_1[n]$ và $h_2[n]$ đều vẫn là bộ lọc thông thấp có tần số cắt $0.2\\pi$',
    ],
    correct: 0,
    explanation:
      'Áp dụng tính chất dịch tần số $e^{j\\omega_0 n} h_{lp}[n] \\leftrightarrow H_{lp}\\!\\left(e^{j(\\omega - \\omega_0)}\\right)$:<br>• **Với $h_1[n] = e^{j\\pi n} h_{lp}[n]$:** $H_1(e^{j\\omega}) = H_{lp}(e^{j(\\omega - \\pi)})$, tức dịch phổ của $H_{lp}$ sang hai biên $\\pm \\pi$. Trong chu kỳ $(-\\pi, \\pi]$, dải thông là $0.8\\pi < |\\omega| \\le \\pi \\Rightarrow$ **Bộ lọc thông cao** với tần số cắt $\\omega_c = 0.8\\pi$.<br>• **Với $h_2[n] = 2\\,h_{lp}[n]\\cos(0.5\\pi n) = h_{lp}[n]\\left(e^{j0.5\\pi n} + e^{-j0.5\\pi n}\\right)$:** $$H_2(e^{j\\omega}) = H_{lp}(e^{j(\\omega - 0.5\\pi)}) + H_{lp}(e^{j(\\omega + 0.5\\pi)})$$ Hai vùng dải thông rộng $\\pm 0.2\\pi$ được dịch đến tâm $\\pm 0.5\\pi$, tức $0.3\\pi < |\\omega| < 0.7\\pi$ (biên độ bằng $1$) $\\Rightarrow$ **Bộ lọc thông dải**.<br>*(Ghi chú thực hành Octave trang 12: Với $N = 1000$ mẫu, chỉ số $k = 1..500$ của <code>abs(fft(h, 1000))</code> biểu diễn nửa phổ dương $[0, \\pi]$ để quan sát trực quan dải thông $0.2\\pi$, $0.8\\pi.. \\pi$ và $0.3\\pi..0.7\\pi$.)*',
  },
  {
    id: 'C2-37',
    source: 'Đề xuất luyện thi (Thay số từ câu DTFT cơ bản)',
    chapter: 2,
    section: '2.1',
    difficulty: 'easy',
    topic: '2.1 Biến đổi Fourier DTFT',
    question:
      'Biến đổi Fourier (DTFT) của tín hiệu $x(n) = 3\\left(-\\dfrac{1}{4}\\right)^n u(n)$ là:',
    options: [
      '$\\dfrac{3}{1 - \\frac{1}{4}e^{-j\\omega}}$',
      '$\\dfrac{3}{1 + \\frac{1}{4}e^{-j\\omega}}$',
      '$\\dfrac{1}{3 + \\frac{1}{4}e^{-j\\omega}}$',
      '$\\dfrac{3}{1 + 4e^{-j\\omega}}$',
    ],
    correct: 1,
    explanation:
      'Áp dụng cặp biến đổi chuẩn $a^n u(n) \\xleftrightarrow{\\text{DTFT}} \\dfrac{1}{1 - a e^{-j\\omega}}$ (với $|a| < 1$) cho $a = -\\dfrac{1}{4}$ rồi nhân $3$: $$X(e^{j\\omega}) = \\frac{3}{1 - (-\\frac{1}{4})e^{-j\\omega}} = \\frac{3}{1 + \\frac{1}{4}e^{-j\\omega}}$$',
  },
  {
    id: 'C2-38',
    source: 'Đề xuất luyện thi (Thay số từ câu tính chất lọc)',
    chapter: 2,
    section: '2.1',
    difficulty: 'easy',
    topic: '2.1 Đáp ứng tần số & tính chất lọc',
    question:
      'Cho hệ thống TTBB có phương trình sai phân $y(n) + 0.5\\,y(n-1) = x(n) - 2x(n-1) + x(n-2)$. Giá trị $|H(e^{j0})|$, $|H(e^{j\\pi})|$ và tính chất lọc của hệ là:',
    options: [
      '$|H(e^{j0})| = 8,\\; |H(e^{j\\pi})| = 0$; bộ lọc thông thấp',
      '$|H(e^{j0})| = 0,\\; |H(e^{j\\pi})| = 4$; bộ lọc thông cao',
      '$|H(e^{j0})| = 0,\\; |H(e^{j\\pi})| = 8$; bộ lọc thông cao',
      '$|H(e^{j0})| = \\dfrac{8}{3},\\; |H(e^{j\\pi})| = 0$; bộ lọc thông thấp',
    ],
    correct: 2,
    explanation:
      'Từ PTSP suy ra đáp ứng tần số: $$H(e^{j\\omega}) = \\frac{1 - 2e^{-j\\omega} + e^{-j2\\omega}}{1 + 0.5e^{-j\\omega}}$$• Tại $\\omega = 0$ ($e^{-j0} = 1$): $H(e^{j0}) = \\dfrac{1 - 2 + 1}{1 + 0.5} = 0$.<br>• Tại $\\omega = \\pi$ ($e^{-j\\pi} = -1, e^{-j2\\pi} = 1$): $H(e^{j\\pi}) = \\dfrac{1 + 2 + 1}{1 - 0.5} = 8$.<br>Chặn tần số thấp ($\\omega=0$) và cho qua tần số cao ($\\omega=\\pi$) $\\Rightarrow$ **Bộ lọc thông cao**.',
  },
  {
    id: 'C2-39',
    source: 'Đề xuất luyện thi (Thay số từ câu đáp ứng hàm mũ)',
    chapter: 2,
    section: '2.1',
    difficulty: 'medium',
    topic: '2.1 Đáp ứng với hàm mũ phức',
    question:
      'Cho hệ TTBB nhân quả có đáp ứng xung $h(n) = \\left(\\dfrac{1}{3}\\right)^n u(n)$. Tính đáp ứng $y(n)$ của hệ với đầu vào $x(n) = 5\\,e^{j\\frac{\\pi}{2}n}$:',
    options: [
      '$y(n) = (4.5 - 1.5j)e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = (4.5 + 1.5j)e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = (3 - j)e^{j\\frac{\\pi}{2}n}$',
      '$y(n) = 7.5\\,e^{j\\frac{\\pi}{2}n}$',
    ],
    correct: 0,
    explanation:
      'Đáp ứng tần số là $H(e^{j\\omega}) = \\dfrac{1}{1 - \\frac{1}{3}e^{-j\\omega}}$. Tại $\\omega_0 = \\dfrac{\\pi}{2}$ ($e^{-j\\pi/2} = -j$): $$H(e^{j\\pi/2}) = \\frac{1}{1 + \\frac{j}{3}} = \\frac{1 - \\frac{j}{3}}{1 + \\frac{1}{9}} = \\frac{9}{10} - j\\frac{3}{10} = 0.9 - 0.3j$$ Suy ra $y(n) = H(e^{j\\pi/2})x(n) = 5(0.9 - 0.3j)e^{j\\frac{\\pi}{2}n} = (4.5 - 1.5j)e^{j\\frac{\\pi}{2}n}$.',
  },
  {
    id: 'C2-40',
    source: 'Đề xuất luyện thi (Thay số từ câu DFT 4 điểm)',
    chapter: 2,
    section: '2.2',
    difficulty: 'medium',
    topic: '2.2 Phép biến đổi DFT N = 4',
    question:
      'Tính biến đổi Fourier rời rạc $4$ điểm (DFT với $N = 4$) của dãy $x(n) = \\{2,\\, 0,\\, 2,\\, 0\\}$ ($n = 0, 1, 2, 3$):',
    options: [
      '$X(k) = \\{4,\\, 2,\\, 0,\\, 2\\}$',
      '$X(k) = \\{4,\\, 0,\\, 4,\\, 0\\}$',
      '$X(k) = \\{2,\\, 0,\\, 2,\\, 0\\}$',
      '$X(k) = \\{4,\\, -4,\\, 4,\\, -4\\}$',
    ],
    correct: 1,
    explanation:
      'Áp dụng định nghĩa DFT $N = 4$: $$X(k) = \\sum_{n=0}^{3} x(n) e^{-j\\frac{2\\pi}{4}kn} = 2 + 2e^{-j\\pi k} = 2 + 2(-1)^k$$ Thay $k = 0, 1, 2, 3$ thu được: $X(0) = 4,\\; X(1) = 0,\\; X(2) = 4,\\; X(3) = 0$.',
  },
  {
    id: 'C2-41',
    source: 'Đề xuất luyện thi (Thay số từ câu độ phức tạp FFT)',
    chapter: 2,
    section: '2.2',
    difficulty: 'medium',
    topic: '2.2 Độ phức tạp thuật toán FFT',
    question:
      'So sánh số phép nhân phức khi dùng thuật toán FFT cơ số $2$ với tính DFT trực tiếp cho chuỗi dữ liệu dài $N = 1024$ mẫu:',
    options: [
      'FFT: $10\\,240$ phép nhân; DFT trực tiếp: $1\\,048\\,576$ phép nhân',
      'FFT: $5\\,120$ phép nhân; DFT trực tiếp: $524\\,288$ phép nhân',
      'FFT: $5\\,120$ phép nhân; DFT trực tiếp: $1\\,048\\,576$ phép nhân',
      'FFT: $1\\,024$ phép nhân; DFT trực tiếp: $10\\,240$ phép nhân',
    ],
    correct: 2,
    explanation:
      'Với $N = 1024 = 2^{10}$:<br>• **DFT trực tiếp:** cần $N^2 = 1024^2 = 1\\,048\\,576$ phép nhân phức.<br>• **FFT cơ số $2$:** cần $\\dfrac{N}{2}\\log_2 N = 512 \\times 10 = 5\\,120$ phép nhân phức *(nhanh hơn khoảng $204.8$ lần)*.',
  },
  {
    id: 'C2-42',
    source: 'Đề xuất luyện thi (Thay số từ Slide BT XLTHS Tr. 4)',
    chapter: 2,
    section: '2.1',
    difficulty: 'hard',
    topic: '2.1 Dùng biến đổi Fourier tìm đáp ứng hệ thống',
    question:
      'Dùng phép biến đổi Fourier (DTFT) tìm đáp ứng $y(n)$ của hệ có $h(n) = 6\\left(\\dfrac{1}{2}\\right)^n u(n)$ khi tín hiệu vào là $x(n) = \\left(-\\dfrac{1}{4}\\right)^n u(n)$:',
    options: [
      '$y(n) = \\left[2\\left(\\dfrac{1}{2}\\right)^n + 4\\left(-\\dfrac{1}{4}\\right)^n\\right] u(n)$',
      '$y(n) = \\left[4\\left(\\dfrac{1}{2}\\right)^n - 2\\left(-\\dfrac{1}{4}\\right)^n\\right] u(n)$',
      '$y(n) = 6\\left(-\\dfrac{1}{8}\\right)^n u(n)$',
      '$y(n) = \\left[4\\left(\\dfrac{1}{2}\\right)^n + 2\\left(-\\dfrac{1}{4}\\right)^n\\right] u(n)$',
    ],
    correct: 3,
    explanation:
      'Chuyển sang miền tần số: $H(e^{j\\omega}) = \\dfrac{6}{1 - \\frac{1}{2}e^{-j\\omega}}$, $X(e^{j\\omega}) = \\dfrac{1}{1 + \\frac{1}{4}e^{-j\\omega}}$.<br>Suy ra: $$Y(e^{j\\omega}) = \\frac{6}{\\left(1 - \\frac{1}{2}e^{-j\\omega}\\right)\\left(1 + \\frac{1}{4}e^{-j\\omega}\\right)} = \\frac{4}{1 - \\frac{1}{2}e^{-j\\omega}} + \\frac{2}{1 + \\frac{1}{4}e^{-j\\omega}}$$ Lấy biến đổi Fourier ngược: $$y(n) = \\left[4\\left(\\frac{1}{2}\\right)^n + 2\\left(-\\frac{1}{4}\\right)^n\\right] u(n)$$',
  },
  {
    id: 'C2-43',
    source: 'Đề xuất luyện thi (Thay số từ Slide BT XLTHS Tr. 5)',
    chapter: 2,
    section: '2.1',
    difficulty: 'hard',
    topic: '2.1 Đáp ứng xác lập với tín hiệu điều hòa',
    question:
      'Tìm đáp ứng xác lập $y(n)$ của hệ TTBB có $H(e^{j\\omega}) = \\dfrac{1 + e^{-j2\\omega}}{1 - \\frac{1}{2}e^{-j4\\omega}}$ với tín hiệu vào $x(n) = 3\\cos\\left(\\dfrac{\\pi}{4}n\\right)$:',
    options: [
      '$y(n) = 2\\sqrt{2}\\cos\\left(\\dfrac{\\pi}{4}n - \\dfrac{\\pi}{4}\\right)$',
      '$y(n) = 2\\sqrt{2}\\cos\\left(\\dfrac{\\pi}{4}n + \\dfrac{\\pi}{4}\\right)$',
      '$y(n) = 6\\sqrt{2}\\cos\\left(\\dfrac{\\pi}{4}n - \\dfrac{\\pi}{4}\\right)$',
      '$y(n) = \\dfrac{2\\sqrt{2}}{3}\\cos\\left(\\dfrac{\\pi}{4}n - \\dfrac{\\pi}{4}\\right)$',
    ],
    correct: 0,
    explanation:
      'Tại $\\omega_0 = \\dfrac{\\pi}{4}$, ta có $e^{-j2\\omega_0} = e^{-j\\pi/2} = -j$ và $e^{-j4\\omega_0} = e^{-j\\pi} = -1$: $$H(e^{j\\pi/4}) = \\frac{1 - j}{1 - \\frac{1}{2}(-1)} = \\frac{2}{3}(1 - j) = \\frac{2\\sqrt{2}}{3}e^{-j\\pi/4}$$ Nhân với biên độ đầu vào $A = 3$: $$y(n) = 3 \\cdot \\frac{2\\sqrt{2}}{3}\\cos\\left(\\frac{\\pi}{4}n - \\frac{\\pi}{4}\\right) = 2\\sqrt{2}\\cos\\left(\\frac{\\pi}{4}n - \\frac{\\pi}{4}\\right)$$',
  },
  {
    id: 'C2-44',
    source: 'Đề xuất luyện thi (Thay số từ Slide BT XLTHS Tr. 11)',
    chapter: 2,
    section: '2.1',
    difficulty: 'hard',
    topic: '2.1 Biến đổi tần số & điều chế đáp ứng xung',
    question:
      'Cho bộ lọc thông thấp lý tưởng $H_{lp}(e^{j\\omega})$ có tần số cắt $\\omega_c = 0.15\\pi$. Hệ có đáp ứng xung $h_3[n] = 2\\,h_{lp}[n]\\cos(0.4\\pi n)$ là loại bộ lọc nào và có dải thông trên $[0, \\pi]$ là bao nhiêu?',
    options: [
      'Bộ lọc thông cao với tần số cắt $\\omega_c = 0.85\\pi$',
      'Bộ lọc thông dải với dải thông $0.25\\pi < \\omega < 0.55\\pi$',
      'Bộ lọc thông dải với dải thông $0.15\\pi < \\omega < 0.4\\pi$',
      'Bộ lọc chắn dải với dải chắn $0.25\\pi < \\omega < 0.55\\pi$',
    ],
    correct: 1,
    explanation:
      'Viết $h_3[n] = h_{lp}[n]\\left(e^{j0.4\\pi n} + e^{-j0.4\\pi n}\\right)$ và dùng tính chất dịch tần số: $$H_3(e^{j\\omega}) = H_{lp}\\!\\left(e^{j(\\omega - 0.4\\pi)}\\right) + H_{lp}\\!\\left(e^{j(\\omega + 0.4\\pi)}\\right)$$ Dải thông của $H_{lp}$ là $(-0.15\\pi, 0.15\\pi)$ được dịch tâm lên $+0.4\\pi$ và $-0.4\\pi$. Do đó trên $[0, \\pi]$, hệ là **bộ lọc thông dải** với dải thông $0.4\\pi - 0.15\\pi < \\omega < 0.4\\pi + 0.15\\pi$, tức $0.25\\pi < \\omega < 0.55\\pi$.',
  },

  // =========================================================================
  // CHƯƠNG 3: PHÉP BIẾN ĐỔI Z (24 câu)
  // =========================================================================

  // --- Mục 3.1: Phép biến đổi Z, ROC & Tính chất (12 câu) ---
  {
    id: 'C3-01',
    source: 'Thi cuối kỳ 2023-1 (#2206e5)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Định nghĩa biến đổi Z',
    question: 'Chọn đáp án đúng cho biến đổi Z hai phía của tín hiệu $x(n)$ được định nghĩa như sau:',
    options: [
      '$X(z) = \\sum\\limits_{n=-\\infty}^{\\infty} x(n)\\, z^{-n}$',
      '$X(z) = \\sum\\limits_{n=-\\infty}^{\\infty} x(n)\\, z^{n}$',
      '$X(z) = \\sum\\limits_{n=0}^{\\infty} x(n)\\, z^{-n}$',
      '$X(z) = \\sum\\limits_{n=0}^{\\infty} x(n)\\, z^{n}$',
    ],
    correct: 0,
    explanation:
      'Theo **Mục 3.1.1 (trang 66 bài giảng)**, biến đổi Z hai phía lấy tổng trên toàn trục $n \\in (-\\infty, +\\infty)$ với lũy thừa $z^{-n}$: $$X(z) = \\sum_{n=-\\infty}^{\\infty} x(n)\\, z^{-n}$$ *(Lưu ý tổng từ $0$ đến $\\infty$ là biến đổi Z **một phía**.)*',
  },
  {
    id: 'C3-02',
    source: 'Mã đề 02 - Câu 16',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Biến đổi Z dãy hữu hạn',
    question: 'Biến đổi Z của tín hiệu $x(n) = \\{3, 5, 1, 0, 8\\}$ với $x(0) = 1$ là:',
    options: [
      '$3z^2 + 5z + 1 + 8z^{-2}$',
      '$3z^2 + 5z + 8z^{-1}$',
      '$3 + 5z^{-1} + z^{-2} + 8z^{-4}$',
      '$3 + 5z + 1 + 8z^{-2}$',
    ],
    correct: 0,
    explanation:
      'Vì $x(0) = 1$ nên $x(-2)=3,\\; x(-1)=5,\\; x(0)=1,\\; x(1)=0,\\; x(2)=8$.<br>Thay vào định nghĩa $X(z) = \\sum x(n)z^{-n}$: $$X(z) = 3z^2 + 5z + 1 + 0\\cdot z^{-1} + 8z^{-2} = 3z^2 + 5z + 1 + 8z^{-2}$$',
  },
  {
    id: 'C3-03',
    source: 'Thi cuối kỳ 2023-1 (#cbe68b / #84a8f7)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Bảng biến đổi Z cơ bản',
    question: 'Biến đổi z của tín hiệu xung đơn vị $\\delta(n)$ sẽ là:',
    options: [
      '$z^{-1}$',
      '$z$',
      '$-1$',
      '$1$',
    ],
    correct: 3,
    explanation:
      'Theo bảng biến đổi Z thông dụng (**trang 80 bài giảng**): $$\\mathcal{Z}\\{\\delta(n)\\} = \\sum_{n=-\\infty}^{\\infty} \\delta(n) z^{-n} = z^0 = 1$$ (Miền hội tụ ROC là toàn bộ mặt phẳng phức $z$.)',
  },
  {
    id: 'C3-04',
    source: 'Thi cuối kỳ 2023-1 (#177cd9)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Biến đổi Z của xung trễ',
    question: 'Xác định biến đổi Z hai phía của tín hiệu sau: $x(n) = \\delta(n - k)$, với $k > 0$:',
    options: [
      '$X(z) = z^{1-k}$',
      '$X(z) = z^{-k}$',
      '$X(z) = z^{k}$',
      '$X(z) = z^{1+k}$',
    ],
    correct: 1,
    explanation:
      'Xung $\\delta(n-k)$ chỉ bằng $1$ tại $n = k$, nên: $$X(z) = \\sum_{n=-\\infty}^{\\infty} \\delta(n-k)z^{-n} = z^{-k}$$ (ROC: toàn bộ mặt phẳng $z$ trừ $z = 0$.)',
  },
  {
    id: 'C3-05',
    source: 'Thi cuối kỳ 2023-1 (#f08e5a)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Biến đổi Z & ROC',
    question: 'Biến đổi Z của tín hiệu nhảy bậc đơn vị $u(n)$ sẽ là?',
    options: [
      '$ZT[u(n)] = z / (z - 1),\\; |z| > 1$',
      '$ZT[u(n)] = 1 / (z - 1),\\; |z| > 1$',
      '$ZT[u(n)] = z / (z - 1),\\; |z| < 1$',
      '$ZT[u(n)] = 1 / (z - 1),\\; |z| < 1$',
    ],
    correct: 0,
    explanation:
      'Theo **bảng trang 80 bài giảng**: $$ZT[u(n)] = \\sum_{n=0}^{\\infty} z^{-n} = \\frac{1}{1 - z^{-1}} = \\frac{z}{z - 1}$$ Chuỗi hội tụ khi $|z^{-1}| < 1 \\iff |z| > 1$.',
  },
  {
    id: 'C3-06',
    source: 'Thi cuối kỳ 2023-1 (#8806d2)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Biến đổi Z & ROC',
    question: 'Tín hiệu $a^n u(n)$ sẽ có biến đổi Z nào sau đây?',
    options: [
      '$X(z) = z / (z - a),\\; |z| < |a|$',
      '$X(z) = z / (z - a),\\; |z| > |a|$',
      '$X(z) = z / (z + a),\\; |z| < |a|$',
      '$X(z) = z / (z + a),\\; |z| > |a|$',
    ],
    correct: 1,
    explanation:
      'Theo **Ví dụ trang 69 & bảng trang 80 bài giảng**: $$\\mathcal{Z}\\{a^n u(n)\\} = \\sum_{n=0}^{\\infty} (a z^{-1})^n = \\frac{1}{1 - a z^{-1}} = \\frac{z}{z - a}$$ Hội tụ khi $|a z^{-1}| < 1 \\iff |z| > |a|$.',
  },
  {
    id: 'C3-07',
    source: 'Thi cuối kỳ 2023-1 (#09ab9d)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Biến đổi Z & ROC',
    question: 'Tín hiệu $(3/2)^n u(n)$ sẽ có biến đổi z nào sau đây?',
    options: [
      '$X(z) = 1 / (1 + 3z^{-1}/2),\\; |z| > 3/2$',
      '$X(z) = 1 / (1 - 3z^{-1}/2),\\; |z| < 3/2$',
      '$X(z) = z / (z + 3/2),\\; |z| > 3/2$',
      '$X(z) = z / (z - 3/2),\\; |z| > 3/2$',
    ],
    correct: 3,
    explanation:
      'Áp dụng công thức $\\mathcal{Z}\\{a^n u(n)\\} = \\dfrac{z}{z - a},\\; |z| > |a|$ với $a = \\dfrac{3}{2}$: $$X(z) = \\frac{z}{z - 3/2}, \\quad |z| > \\frac{3}{2}$$',
  },
  {
    id: 'C3-08',
    source: 'Thi cuối kỳ 2023-1 (#559f59)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Biến đổi Z & ROC',
    question: 'Tín hiệu $(-2/3)^n u(n)$ sẽ có biến đổi Z hai phía nào sau đây?',
    options: [
      '$X(z) = z / (z - 2/3),\\; |z| < 2/3$',
      '$X(z) = z / (z - 2/3),\\; |z| > 2/3$',
      '$X(z) = z / (z + 2/3),\\; |z| < 2/3$',
      '$X(z) = z / (z + 2/3),\\; |z| > 2/3$',
    ],
    correct: 3,
    explanation:
      'Thay $a = -\\dfrac{2}{3}$ vào cặp chuẩn $a^n u(n) \\xleftrightarrow{\\mathcal{Z}} \\dfrac{z}{z - a},\\; |z| > |a|$: $$X(z) = \\frac{z}{z - (-2/3)} = \\frac{z}{z + 2/3}, \\quad |z| > \\frac{2}{3}$$',
  },
  {
    id: 'C3-09',
    source: 'Thi cuối kỳ 2023-1 (#f44ae3 / #138dc0)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Tính chất dịch thời gian',
    question: 'Tín hiệu $x(n) = a^{n-1} u(n-1)$ sẽ có biến đổi z hai phía nào sau đây?',
    options: [
      '$X(z) = 1 / (z - a),\\; |z| < |a|$',
      '$X(z) = z / (z - a),\\; |z| > |a|$',
      '$X(z) = z / (-a),\\; |z| < |a|$',
      '$X(z) = 1 / (z - a),\\; |z| > |a|$',
    ],
    correct: 3,
    explanation:
      'Áp dụng tính chất dịch thời gian (**Mục 3.1.3 phần 2, trang 75**): $x(n-1) \\xleftrightarrow{\\mathcal{Z}} z^{-1} X(z)$.<br>Vì $a^n u(n) \\xleftrightarrow{\\mathcal{Z}} \\dfrac{z}{z - a},\\; |z| > |a|$, suy ra: $$a^{n-1} u(n-1) \\xleftrightarrow{\\;\\mathcal{Z}\\;} z^{-1} \\cdot \\frac{z}{z - a} = \\frac{1}{z - a}, \\quad |z| > |a|$$',
  },
  {
    id: 'C3-10',
    source: 'Mã đề 02 - Câu 17',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Tính chất dịch thời gian',
    question: 'Tín hiệu $\\left(-\\dfrac{2}{3}\\right)^{n-1} u(n-1)$ sẽ có biến đổi Z hai phía nào sau đây?',
    options: [
      '$X(z) = z / (z - 2/3),\\; |z| > 2/3$',
      '$X(z) = 1 / (z + 2/3),\\; |z| < 2/3$',
      '$X(z) = z / (z - 2/3),\\; |z| < 2/3$',
      '$X(z) = 1 / (z + 2/3),\\; |z| > 2/3$',
    ],
    correct: 3,
    explanation:
      'Thay $a = -\\dfrac{2}{3}$ vào công thức $a^{n-1} u(n-1) \\xleftrightarrow{\\mathcal{Z}} \\dfrac{1}{z - a},\\; |z| > |a|$: $$X(z) = \\frac{1}{z + 2/3}, \\quad |z| > \\frac{2}{3}$$',
  },
  {
    id: 'C3-11',
    source: 'Thi cuối kỳ 2023-1 (#c21ae0)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Tính chất tuyến tính & dịch',
    question: 'Xác định biến đổi z của $x(n) = u(n) - u(n - N)$?',
    options: [
      '$(1 + z^{-N}) / (1 + z^{-1})$',
      '$(1 - z^{-N}) / (1 - z^{-1})$',
      '$(1 + z^{N}) / (1 + z^{-1})$',
      '$(1 - z^{N}) / (1 + z^{-1})$',
    ],
    correct: 1,
    explanation:
      'Theo **Ví dụ trang 75 bài giảng** ($x(n) = \\text{rect}_N(n) = u(n) - u(n-N)$): $$X(z) = \\mathcal{Z}\\{u(n)\\} - z^{-N}\\mathcal{Z}\\{u(n)\\} = \\frac{1}{1 - z^{-1}} - \\frac{z^{-N}}{1 - z^{-1}} = \\frac{1 - z^{-N}}{1 - z^{-1}}$$',
  },
  {
    id: 'C3-12',
    source: 'Thi cuối kỳ 2023-1 (#0bd4)',
    chapter: 3,
    section: '3.1',
    topic: '3.1 Tính chất Scaling trên miền Z',
    question: 'Nếu ROC của $X(z)$ là $r_1 < |z| < r_2$ thì đáp án nào sau đây là đúng về ROC của $X(a^{-1} z)$?',
    options: [
      '$|a| r_1 > |z| < |a| r_2$',
      '$|a| r_1 > |z| > |a| r_2$',
      '$|a| r_1 < |z| > |a| r_2$',
      '$|a| r_1 < |z| < |a| r_2$',
    ],
    correct: 3,
    explanation:
      'Theo **Mục 3.1.3 phần 3 (Scaling trên miền Z, trang 75 bài giảng)**: $$a^n x(n) \\xleftrightarrow{\\;\\mathcal{Z}\\;} X(a^{-1} z)$$ Để $X(a^{-1}z)$ hội tụ cần $r_1 < |a^{-1} z| < r_2 \\iff |a| r_1 < |z| < |a| r_2$. *(Chú ý ảnh chụp đề gốc bị lỗi in dấu `>` thành `r1 > |z| < r2` và tích nhầm phương án A.)*',
  },

  // --- Mục 3.2: Phép biến đổi Z ngược (1 câu) ---
  {
    id: 'C3-13',
    source: 'Mã đề 02 - Câu 20',
    chapter: 3,
    section: '3.2',
    topic: '3.2 Biến đổi Z ngược tìm h(n)',
    question:
      'Hệ TTBB và nhân quả có PTSP $y(n) = \\dfrac{5}{4}y(n-1) - \\dfrac{1}{4}y(n-2) + x(n)$. Tìm $h(n)$?',
    options: [
      '$h(n) = 3\\left(\\dfrac{1}{4}\\right)^n u(n) - \\dfrac{4}{3}u(n)$',
      '$h(n) = 4\\left(\\dfrac{1}{3}\\right)^n u(n) + 3\\left(\\dfrac{1}{4}\\right)^n u(n)$',
      '$h(n) = \\left(\\dfrac{1}{4}\\right)^n u(n) - \\left(\\dfrac{1}{5}\\right)^n u(n)$',
      '$h(n) = \\dfrac{4}{3}u(n) - \\dfrac{1}{3}\\left(\\dfrac{1}{4}\\right)^n u(n)$',
    ],
    correct: 3,
    explanation:
      'Tìm $H(z)$ và khai triển phân thức đơn giản (**Mục 3.2.1**): $$H(z) = \\frac{1}{(1 - z^{-1})\\left(1 - \\frac{1}{4}z^{-1}\\right)} = \\frac{4/3}{1 - z^{-1}} - \\frac{1/3}{1 - \\frac{1}{4}z^{-1}}$$ Vì hệ nhân quả nên biến đổi Z ngược cho: $$h(n) = \\frac{4}{3}u(n) - \\frac{1}{3}\\left(\\frac{1}{4}\\right)^n u(n)$$',
  },

  // --- Mục 3.3: Biểu diễn hệ thống trên miền Z, Hàm truyền đạt & Ổn định (11 câu) ---
  {
    id: 'C3-14',
    source: 'Thi cuối kỳ 2023-1 (#d90b25)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Thực hiện hệ thống trên miền Z',
    question: 'Trong sơ đồ biểu diễn hệ thống TTBB, khối $z^{-1}$ là ký hiệu cho phần tử nào sau đây?',
    options: [
      'Phần tử nghịch đảo',
      'Phần tử trễ',
      'Phần tử tích phân',
      'Phần tử vi phân',
    ],
    correct: 1,
    explanation:
      'Vì $x(n-1) \\xleftrightarrow{\\mathcal{Z}} z^{-1} X(z)$, trong các sơ đồ khối trên miền Z (**Mục 3.3.1 & 3.3.4**), khối $z^{-1}$ (tương đương khối $D$ trên miền thời gian) biểu diễn **phần tử trễ** 1 mẫu.',
  },
  {
    id: 'C3-15',
    source: 'Thi cuối kỳ 2023-1 (#42dfc3)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Hàm truyền đạt H(z)',
    question: 'Trong miền $z$, tín hiệu ra của hệ thống $Y(z)$ sẽ được xác định bằng:',
    options: [
      'Biến đổi z của tín hiệu vào $X(z)$ cộng với hàm truyền đạt $H(z)$ của hệ thống.',
      'Biến đổi z của tín hiệu vào $X(z)$ chia cho hàm truyền đạt $H(z)$ của hệ thống.',
      'Biến đổi z của tín hiệu vào $X(z)$ lấy tích chập với hàm truyền đạt $H(z)$ của hệ thống.',
      'Biến đổi z của tín hiệu vào $X(z)$ nhân với hàm truyền đạt $H(z)$ của hệ thống.',
    ],
    correct: 3,
    explanation:
      'Theo công thức (3.1) **Mục 3.3.1 (trang 82 bài giảng)**: phép tổng chập trên miền thời gian trở thành phép nhân trên miền Z: $$y(n) = x(n) * h(n) \\implies Y(z) = X(z) \\cdot H(z)$$',
  },
  {
    id: 'C3-16',
    source: 'Thi cuối kỳ 2023-1 (#e189d0)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Ghép hệ thống trên miền Z',
    question:
      'Nếu các hệ thống TTBB mắc song song với nhau thì hàm truyền đạt $H(Z)$ của toàn hệ thống sẽ bằng:',
    options: [
      'Tích các hàm truyền đạt của các hệ thống thành phần',
      'Nghịch đảo của tổng các hàm truyền đạt của các hệ thống thành phần',
      'Tổng các hàm truyền đạt của các hệ thống thành phần',
      'Nghịch đảo của tích các hàm truyền đạt của các hệ thống thành phần',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 3.3.1 & 3.3.4 (trang 83 & 100 bài giảng)**: Khi mắc **song song**, $h(n) = h_1(n) + h_2(n) \\implies H(z) = H_1(z) + H_2(z)$ (tổng các hàm truyền đạt thành phần). *(Còn mắc nối tiếp mới là tích $H_1(z)\\cdot H_2(z)$.)*',
  },
  {
    id: 'C3-17',
    source: 'Mã đề 02 - Câu 19',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Hàm truyền đạt từ PTSP',
    question:
      'Cho hệ thống TTBB nhân quả có PTSP: $y(n) = \\dfrac{5}{6}y(n-1) - \\dfrac{1}{6}y(n-2) + x(n)$. Hàm truyền đạt của hệ thống là:',
    options: [
      '$\\dfrac{z^2}{\\left(z - \\frac{1}{2}\\right)\\left(z - \\frac{1}{3}\\right)}$',
      '$\\dfrac{z^2}{\\left(z - \\frac{1}{5}\\right)\\left(z - \\frac{1}{3}\\right)}$',
      '$\\dfrac{z^2}{(z - 1)\\left(z - \\frac{1}{4}\\right)}$',
      '$\\dfrac{z^2}{(z - 1)\\left(z - \\frac{1}{5}\\right)}$',
    ],
    correct: 0,
    explanation:
      'Biến đổi Z hai vế (**Mục 3.3.1, trang 85**): $$H(z) = \\frac{1}{1 - \\frac{5}{6}z^{-1} + \\frac{1}{6}z^{-2}} = \\frac{z^2}{z^2 - \\frac{5}{6}z + \\frac{1}{6}} = \\frac{z^2}{\\left(z - \\frac{1}{2}\\right)\\left(z - \\frac{1}{3}\\right)}$$',
  },
  {
    id: 'C3-18',
    source: 'Thi cuối kỳ 2023-1 (#974c69)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Điểm cực & Điểm không',
    question: 'Điểm cực $z_{pk}$ của hệ thống là giá trị:',
    options: [
      'Làm cho tín hiệu vào hệ thống $X(Z)$ bằng không',
      'Làm cho tín hiệu vào hệ thống $X(Z)$ không xác định',
      'Làm cho hàm truyền đạt $H(z)$ bằng không',
      'Làm cho hàm truyền đạt $H(z)$ không xác định',
    ],
    correct: 3,
    explanation:
      'Theo **Mục 3.1.2 (trang 70) & Mục 3.3.1 (trang 85 bài giảng)**:<br>• Nghiệm của đa thức tử số làm $H(z) = 0$ gọi là **điểm không** ($z_r$).<br>• Nghiệm của đa thức mẫu số làm mẫu bằng $0$ (tức **$H(z)$ không xác định / tiến ra $\\infty$**) gọi là **điểm cực** ($z_{pk}$).',
  },
  {
    id: 'C3-19',
    source: 'Thi cuối kỳ 2023-1 (#e949c8 / #f96d0b)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Khảo sát ổn định trên miền Z',
    question:
      'Hệ thống TTBB nhân quả đặc trưng bởi hàm truyền đạt $H(z)$ sẽ ổn định nếu thỏa mãn điều kiện nào sau đây?',
    options: [
      'Một số các điểm cực $z_{pk}$ nằm trên vòng tròn đơn vị.',
      'Tất cả các điểm cực $z_{pk}$ đều nằm trong vòng tròn đơn vị.',
      'Tất cả các điểm cực $z_{pk}$ đều nằm ngoài vòng tròn đơn vị.',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 3.3.2 phần 4–5 (trang 88–89 bài giảng)**: Hệ thống TTBB nhân quả ổn định BIBO khi và chỉ khi **tất cả các điểm cực $z_{pk}$ của $H(z)$ đều nằm hoàn toàn bên trong vòng tròn đơn vị** ($|z_{pk}| < 1$).',
  },
  {
    id: 'C3-20',
    source: 'Mã đề 02 - Câu 18',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Khảo sát ổn định trên miền Z',
    question:
      'Hệ thống TTBB nhân quả có hàm truyền đạt $H(z) = \\dfrac{z}{(z - 1)\\left(z + \\frac{2}{3}\\right)}$ ổn định — Đúng hay Sai?',
    options: [
      'Đúng',
      'Sai',
    ],
    correct: 1,
    explanation:
      'Hàm truyền đạt có hai điểm cực $p_1 = 1$ và $p_2 = -\\frac{2}{3}$. Vì $|p_1| = 1$ nằm ngay trên đường tròn đơn vị (không nằm hoàn toàn bên trong $|z| < 1$), hệ thống **không ổn định** $\\Rightarrow$ **Sai**.',
  },
  {
    id: 'C3-21',
    source: 'Thi cuối kỳ 2023-1 (#1a / #81a)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Khảo sát ổn định trên miền Z',
    question:
      'Phát biểu: "Hệ thống TTBB nhân quả có hàm truyền đạt $H(z) = \\dfrac{z}{z^2 + 3z + 2}$ cũng là hệ thống ổn định" — Đúng hay Sai?',
    options: [
      'Sai',
      'Đúng',
    ],
    correct: 0,
    explanation:
      'Giải phương trình mẫu số: $z^2 + 3z + 2 = (z + 1)(z + 2) = 0 \\Rightarrow$ các điểm cực là $p_1 = -1$ ($|p_1| = 1$) và $p_2 = -2$ ($|p_2| = 2 > 1$). Cả hai cực không nằm trong đường tròn đơn vị nên hệ **không ổn định** $\\Rightarrow$ **Sai**.',
  },
  {
    id: 'C3-22',
    source: 'Thi cuối kỳ 2023-1 (#4a4f47)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Khảo sát ổn định trên miền Z',
    question:
      'Phát biểu: "Hệ thống TTBB nhân quả có hàm truyền đạt $H(z) = \\dfrac{z - 2}{\\left(z - \\frac{3}{4}\\right)\\left(z + \\frac{1}{2}\\right)}$ cũng là hệ thống ổn định" — Đúng hay Sai?',
    options: [
      'Sai',
      'Đúng',
    ],
    correct: 1,
    explanation:
      'Xét các điểm cực (nghiệm mẫu số): $p_1 = \\frac{3}{4}$ ($|p_1| = 0.75 < 1$) và $p_2 = -\\frac{1}{2}$ ($|p_2| = 0.5 < 1$). Cả hai điểm cực đều nằm hoàn toàn **bên trong** đường tròn đơn vị nên hệ **ổn định** $\\Rightarrow$ **Đúng**. *(Lưu ý: Điểm không $z_0 = 2$ trên tử số không ảnh hưởng đến tính ổn định của hệ!)*',
  },
  {
    id: 'C3-23',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 2)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Hàm truyền đạt từ sơ đồ khối',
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
      'Hai khâu tiến mắc nối tiếp, mỗi khâu có $H_i(z) = 1 - z^{-1} \\Rightarrow H(z) = (1 - z^{-1})^2 = \\dfrac{(z-1)^2}{z^2}$. Hệ chỉ có điểm cực tại $z = 0$ (bên trong đường tròn đơn vị) nên **ổn định**.',
  },
  {
    id: 'C3-24',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 2)',
    chapter: 3,
    section: '3.3',
    topic: '3.3 Hàm truyền đạt từ sơ đồ khối',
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
      '• Tầng 1: $W(z) = (1 - z^{-1})X(z)$.<br>• Tầng 2 (hồi tiếp âm qua $D$ và $-1$): $Y(z) = W(z) - z^{-1}Y(z) \\Rightarrow H(z) = \\dfrac{1 - z^{-1}}{1 + z^{-1}} = \\dfrac{z - 1}{z + 1}$.<br>Điểm cực $p = -1$ nằm trên đường tròn đơn vị ($|p| = 1$) $\\Rightarrow$ **Không ổn định**.',
  },

  // =========================================================================
  // CHƯƠNG 4: BỘ LỌC SỐ (27 câu)
  // =========================================================================

  // --- Mục 4.1: Hệ thống FIR & IIR (3 câu) ---
  {
    id: 'C4-01',
    source: 'Thi Quá trình (#ab0795 / #361d0)',
    chapter: 4,
    section: '4.1',
    topic: '4.1 Đặc điểm bộ lọc FIR',
    question: 'Đặc điểm của bộ lọc FIR là một hệ thống:',
    options: [
      'Có thể ổn định hoặc không ổn định',
      'Luôn ổn định',
      'Không ổn định',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 4.1.1 (trang 103 bài giảng)**: Bộ lọc FIR có đáp ứng xung chiều dài hữu hạn $N$ mẫu với hệ số hữu hạn nên $\\sum_{n=0}^{N-1} |h(n)| < \\infty$ luôn thỏa mãn $\\Rightarrow$ **Luôn ổn định**.',
  },
  {
    id: 'C4-02',
    source: 'Thi cuối kỳ 2023-1 (#678fb4)',
    chapter: 4,
    section: '4.1',
    topic: '4.1 Đặc điểm bộ lọc IIR',
    question: 'Đối với bộ lọc IIR, chiều dài đáp ứng xung $h(n)$ sẽ có tính chất:',
    options: [
      'Chiều dài lớn hơn 0 và hữu hạn',
      'Không có đáp án nào đúng',
      'Chiều dài vô hạn',
      'Chiều dài bằng 0',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 4.1.2 (trang 103 bài giảng)**: IIR là viết tắt của <em>Infinite Impulse Response</em> (hệ thống truy hồi), có đáp ứng xung $h(n)$ **chiều dài vô hạn**.',
  },
  {
    id: 'C4-03',
    source: 'Thi cuối kỳ 2023-1 (#dfe4aa)',
    chapter: 4,
    section: '4.1',
    topic: '4.1 Phân loại FIR / IIR',
    question: 'Bộ lọc có đáp ứng xung $h(n) = \\alpha^n u(n)$ (với $\\alpha \\neq 0$) là:',
    options: [
      'Bộ lọc FIR khi $\\alpha > 1$',
      'Bộ lọc IIR',
      'Bộ lọc FIR khi $\\alpha = 1$',
      'Bộ lọc FIR khi $\\alpha < 1$',
    ],
    correct: 1,
    explanation:
      'Với mọi $\\alpha \\neq 0$, đáp ứng xung $h(n) = \\alpha^n u(n)$ khác $0$ với vô hạn giá trị $n = 0, 1, 2, \\dots$, tức có chiều dài vô hạn $\\Rightarrow$ luôn là **Bộ lọc IIR** (không phụ thuộc $\\alpha$ lớn hay nhỏ hơn $1$).',
  },

  // --- Mục 4.2: Các bộ lọc số lý tưởng (5 câu) ---
  {
    id: 'C4-04',
    source: 'Thi Quá trình (#32579f / #c651ce)',
    chapter: 4,
    section: '4.2',
    topic: '4.2 Bộ lọc số lý tưởng',
    question: 'Đáp ứng xung của bộ lọc số lý tưởng có chiều dài như thế nào?',
    options: [
      'Có thể hữu hạn hoặc vô hạn',
      'Có chiều dài vô hạn',
      'Có chiều dài hữu hạn',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 4.2.4 (trang 107 bài giảng)**: Bộ lọc lý tưởng có đáp ứng xung dạng hàm $\\frac{\\sin(\\omega_c n)}{\\pi n}$ trải dài từ $-\\infty$ đến $+\\infty$, tức **có chiều dài vô hạn** (và không nhân quả).',
  },
  {
    id: 'C4-05',
    source: 'Thi Quá trình (#d3ac1f / #5d74e0)',
    chapter: 4,
    section: '4.2',
    topic: '4.2 Bộ lọc thông thấp lý tưởng',
    question:
      'Bộ lọc **thông thấp** lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{lp}(n)$. Hãy tính $h_{lp}(0)$?',
    options: [
      '$1$',
      '$\\dfrac{1}{3}$',
      '$\\dfrac{2}{3}$',
      '$0$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 4.2.4 phần 1 (trang 107 bài giảng)**: $$h_{lp}(0) = \\frac{\\omega_c}{\\pi} = \\frac{\\pi/3}{\\pi} = \\frac{1}{3}$$',
  },
  {
    id: 'C4-06',
    source: 'Thi Quá trình (#5d6d0f / #b92b8c)',
    chapter: 4,
    section: '4.2',
    topic: '4.2 Bộ lọc thông cao lý tưởng',
    question:
      'Bộ lọc **thông cao** lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{hp}(n)$. Hãy tính $h_{hp}(0)$?',
    options: [
      '$1$',
      '$\\dfrac{1}{3}$',
      '$\\dfrac{2}{3}$',
      '$0$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 4.2.4 phần 2 (trang 108 bài giảng)**: $$h_{hp}(0) = 1 - \\frac{\\omega_c}{\\pi} = 1 - \\frac{1}{3} = \\frac{2}{3}$$',
  },
  {
    id: 'C4-07',
    source: 'Thi Quá trình (#8e3bc6 / #bc68ef)',
    chapter: 4,
    section: '4.2',
    topic: '4.2 Bộ lọc thông dải lý tưởng',
    question:
      'Bộ lọc **thông dải** lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung tương ứng là $h_{bp}(n)$. Hãy tính $h_{bp}(0)$?',
    options: [
      '$\\dfrac{1}{2}$',
      '$\\dfrac{1}{6}$',
      '$\\dfrac{1}{3}$',
      '$0$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 4.2.4 phần 3 (trang 109 bài giảng)**: $$h_{bp}(0) = \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = \\frac{\\frac{\\pi}{2} - \\frac{\\pi}{3}}{\\pi} = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$$',
  },
  {
    id: 'C4-08',
    source: 'Thi Quá trình (#db53d9 / #7d1db5)',
    chapter: 4,
    section: '4.2',
    topic: '4.2 Bộ lọc chắn dải lý tưởng',
    question:
      'Bộ lọc **chắn dải** lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung tương ứng là $h_{bs}(n)$. Hãy tính $h_{bs}(0)$?',
    options: [
      '$1$',
      '$\\dfrac{1}{6}$',
      '$\\dfrac{5}{6}$',
      '$0$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 4.2.4 phần 4 (trang 110 bài giảng)**: $$h_{bs}(0) = 1 + \\frac{\\omega_{c1} - \\omega_{c2}}{\\pi} = 1 - \\frac{1}{6} = \\frac{5}{6}$$',
  },

  // --- Mục 4.3: Bộ lọc số FIR pha tuyến tính & Cửa sổ (15 câu) ---
  {
    id: 'C4-09',
    source: 'Thi cuối kỳ 2023-1 (#c8ab91)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Điều kiện FIR pha tuyến tính',
    question: 'Đặc điểm nào sau đây là đúng đối với bộ lọc FIR loại III, loại IV?',
    options: [
      'Tâm đối xứng của đáp ứng xung $h(n)$ tại $\\alpha = (N-1)/2$ và $h(n) = h(N-n-1)$',
      'Tâm đối xứng của đáp ứng xung $h(n)$ tại $\\alpha = N/2$ và $h(n) = h(N-n-1)$',
      'Tâm đối xứng của đáp ứng xung $h(n)$ tại $\\alpha = (N-1)/2$ và $h(n) = -h(N-n-1)$',
      'Tâm đối xứng của đáp ứng xung $h(n)$ tại $\\alpha = N/2$ và $h(n) = -h(N-n-1)$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 4.3 (trang 115 bài giảng)**: Bộ lọc FIR loại III và loại IV thuộc trường hợp phản đối xứng, thỏa mãn tâm đối xứng $\\alpha = \\dfrac{N-1}{2}$ và **$h(n) = -h(N - 1 - n)$**.',
  },
  {
    id: 'C4-10',
    source: 'Thi cuối kỳ 2023-1 (#317ff5)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Phân loại FIR pha tuyến tính',
    question: 'Bộ lọc số FIR loại II và loại IV là bộ lọc thỏa mãn điều kiện nào sau đây?',
    options: [
      'Bậc $N$ lẻ',
      'Bậc $N < 0$',
      'Bậc $N$ chẵn',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 4.3 (trang 114–115 bài giảng)**:<br>• FIR loại I (đối xứng) & loại III (phản đối xứng): chiều dài **$N$ lẻ**.<br>• FIR loại II (đối xứng) & loại IV (phản đối xứng): chiều dài **$N$ chẵn**.',
  },
  {
    id: 'C4-11',
    source: 'Thi cuối kỳ 2023-1 (#32d650)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Điều kiện pha tuyến tính',
    question: 'Chọn đáp án đúng cho phát biểu sau đây: Bộ lọc FIR có **đáp ứng pha không tuyến tính** nếu:',
    options: [
      'Đáp ứng xung thỏa mãn điều kiện: $h(n) = h(-n)$ với $n$ khác $0$ và $h(n) = 1$ tại $n = 0$',
      'Đáp ứng xung thỏa mãn điều kiện: $h(n) = -h(-n)$ với $n$ khác $0$ và $h(n) = 0$ tại $n = 0$',
      'Đáp ứng xung thỏa mãn điều kiện: $h(n) = h(-n)$ với $n$ khác $0$ và $h(n) = 0$ tại $n = 0$',
      'Đáp ứng xung thỏa mãn điều kiện: $h(n) = -h(-n)$ với $n$ khác $0$ và $h(n) = 1$ tại $n = 0$',
    ],
    correct: 3,
    explanation:
      'Kiểm tra từng trường hợp:<br>• A và C có $h(n) = h(-n)$ (đối xứng chẵn qua $0$) $\\Rightarrow H(e^{j\\omega})$ thuần thực $\\Rightarrow$ **pha tuyến tính**.<br>• B có $h(n) = -h(-n)$ và $h(0) = 0$ (phản đối xứng đúng chuẩn qua $0$) $\\Rightarrow H(e^{j\\omega})$ thuần ảo $\\Rightarrow$ **pha tuyến tính**.<br>• **D** có $h(n) = -h(-n)$ với $n \\neq 0$ nhưng **$h(0) = 1 \\neq 0$** (phá vỡ tính phản đối xứng!) $\\Rightarrow H(e^{j\\omega}) = 1 - 2j\\sum_{n \\ge 1} h(n)\\sin(\\omega n)$ có góc pha $\\arctan\\left(-2\\sum h(n)\\sin(\\omega n)\\right)$ **không tuyến tính**!',
  },
  {
    id: 'C4-12',
    source: 'Thi Quá trình (#cd8185 / #102ffa)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại I',
    question:
      'Cho bộ lọc FIR loại I có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$8$',
      '$6$',
      '$9$',
      '$7$',
    ],
    correct: 2,
    explanation:
      'Tại $\\omega = 0$: $H(e^{j0}) = \\sum h(n) = 1 + 2 + 3 + 2 + 1 = 9 \\Rightarrow |H(0)| = 9$.',
  },
  {
    id: 'C4-13',
    source: 'Thi Quá trình (#2e5535 / #803e30)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại I',
    question:
      'Cho bộ lọc FIR loại I có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$4$',
      '$2$',
      '$3$',
      '$1$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$: $$H(e^{j\\pi}) = 1 - 2 + 3 - 2 + 1 = 1 \\Rightarrow |H(\\pi)| = 1$$',
  },
  {
    id: 'C4-14',
    source: 'Thi Quá trình (#e5e136 / #7b02d5)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại II',
    question:
      'Cho bộ lọc FIR loại II có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$13$',
      '$11$',
      '$12$',
      '$10$',
    ],
    correct: 2,
    explanation:
      'Tại $\\omega = 0$: $H(e^{j0}) = 1 + 2 + 3 + 3 + 2 + 1 = 12 \\Rightarrow |H(0)| = 12$.',
  },
  {
    id: 'C4-15',
    source: 'Thi Quá trình (#d3 / #66aff5)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại II',
    question:
      'Cho bộ lọc FIR loại II có đáp ứng xung: $$h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = \\pi$: $H(e^{j\\pi}) = 1 - 2 + 3 - 3 + 2 - 1 = 0 \\Rightarrow |H(\\pi)| = 0$. *(Đặc trưng FIR loại II luôn có $H(\\pi) = 0$, **Mục 4.3.1 trang 118**.)*',
  },
  {
    id: 'C4-16',
    source: 'Thi Quá trình (#b012bc / #e2)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại III',
    question:
      'Cho bộ lọc FIR loại III có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-3) + 2\\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = 0$: $H(e^{j0}) = -2 - 1 + 0 + 1 + 2 = 0 \\Rightarrow |H(0)| = 0$. *(FIR loại III luôn có $H(0) = H(\\pi) = 0$.)*',
  },
  {
    id: 'C4-17',
    source: 'Thi Quá trình (#0f25d9 / #662cb1)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại III',
    question:
      'Cho bộ lọc FIR loại III có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-3) + 2\\delta(n-4)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = \\pi$ ($h(2) = 0$): $H(e^{j\\pi}) = (-2)(+1) + (-1)(-1) + (1)(-1) + (2)(+1) = -2 + 1 - 1 + 2 = 0 \\Rightarrow |H(\\pi)| = 0$.',
  },
  {
    id: 'C4-18',
    source: 'Thi Quá trình (#f28e04 / #50902d)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại IV',
    question:
      'Cho bộ lọc FIR loại IV có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 3,
    explanation:
      'Tại $\\omega = 0$: $H(e^{j0}) = -2 - 1 + 1 + 2 = 0 \\Rightarrow |H(0)| = 0$. *(FIR loại IV phản đối xứng nên luôn có $H(0) = 0$.)*',
  },
  {
    id: 'C4-19',
    source: 'Thi Quá trình (#71d94a / #2d63e6)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc FIR Loại IV',
    question:
      'Cho bộ lọc FIR loại IV có đáp ứng xung: $$h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$$ Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?',
    options: [
      '$3$',
      '$1$',
      '$2$',
      '$0$',
    ],
    correct: 2,
    explanation:
      'Tại $\\omega = \\pi$ ($h(2)=h(3)=0$, nhân $(-1)^n$): $$H(e^{j\\pi}) = (-2)(1) + (-1)(-1) + (1)(1) + (2)(-1) = -2 + 1 + 1 - 2 = -2$$ Suy ra $|H(\\pi)| = |-2| = 2$.',
  },
  {
    id: 'C4-20',
    source: 'Thi cuối kỳ 2023-1 (Trang 24)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Phương pháp cửa sổ',
    question: 'Chọn phát biểu nào sau đây là đúng: Bề rộng búp trung tâm của đáp ứng biên độ nhỏ thì:',
    options: [
      'Độ gợn sóng dải thông và dải chắn nhỏ',
      'Dải quá độ giữa dải thông và dải chắn của bộ lọc sẽ lớn, nghĩa là tần số $\\omega_p$ và $\\omega_s$ xa nhau',
      'Độ gợn sóng dải thông và dải chắn lớn',
      'Dải quá độ giữa dải thông và dải chắn của bộ lọc sẽ nhỏ, nghĩa là tần số $\\omega_p$ và $\\omega_s$ gần nhau',
    ],
    correct: 3,
    explanation:
      'Theo **Mục 4.3.2 (trang 123 bài giảng)**: <em>"Búp sóng chính tạo ra dải quá độ. Bề rộng búp chính quyết định độ rộng dải quá độ."</em> Do đó bề rộng búp trung tâm nhỏ $\\implies$ **dải quá độ nhỏ** ($\\omega_p$ và $\\omega_s$ gần nhau).',
  },
  {
    id: 'C4-21',
    source: 'Thi cuối kỳ 2023-1 (#6c3e25 / #1259e7)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Phương pháp cửa sổ',
    question:
      'Phát biểu nào sau đây là đúng: Trong đáp ứng biên độ của bộ lọc số, tỷ số biên độ búp thứ cấp thứ nhất và búp trung tâm nhỏ thì:',
    options: [
      'Độ gợn sóng dải thông và dải chắn nhỏ',
      'Dải quá độ giữa dải thông và dải chắn của bộ lọc sẽ lớn, nghĩa là tần số $\\omega_p$ và $\\omega_s$ xa nhau',
      'Độ gợn sóng dải thông và dải chắn lớn',
      'Dải quá độ giữa dải thông và dải chắn của bộ lọc sẽ nhỏ, nghĩa là tần số $\\omega_p$ và $\\omega_s$ gần nhau',
    ],
    correct: 0,
    explanation:
      'Theo **Mục 4.3.2 (trang 123 bài giảng)**: <em>"Các búp phụ tạo ra các gợn sóng có dạng giống nhau trong dải thông và dải chắn."</em> Vì vậy tỷ số biên độ búp phụ thứ nhất trên búp chính càng nhỏ thì **độ gợn sóng dải thông và dải chắn càng nhỏ** (suy giảm dải chắn tốt hơn).',
  },
  {
    id: 'C4-22',
    source: 'Thi cuối kỳ 2023-1 (#bb752b)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Chất lượng hàm cửa sổ',
    question:
      'Chọn phát biểu nào sau đây là đúng: Chất lượng của cửa sổ sẽ tốt khi phổ của cửa sổ thỏa mãn điều kiện nào sau đây?',
    options: [
      'Bề rộng búp chính lớn và tỷ số giữa biên độ búp phụ thứ nhất trên biên độ đỉnh trung tâm nhỏ',
      'Bề rộng búp chính lớn và tỷ số giữa biên độ búp phụ thứ nhất trên biên độ đỉnh trung tâm lớn',
      'Bề rộng búp chính hẹp và tỷ số giữa biên độ búp phụ thứ nhất trên biên độ đỉnh trung tâm lớn',
      'Bề rộng búp chính hẹp và tỷ số giữa biên độ búp phụ thứ nhất trên biên độ đỉnh trung tâm nhỏ',
    ],
    correct: 3,
    explanation:
      'Theo **Mục 4.3.2 (trang 123 & 127 bài giảng)**, một cửa sổ lý tưởng để thiết kế bộ lọc FIR cần:<br>• **Bề rộng búp chính hẹp** (để dải quá độ hẹp, cắt sắc nét).<br>• **Tỷ số biên độ búp phụ thứ nhất trên đỉnh trung tâm nhỏ** (để độ gợn sóng nhỏ và suy giảm dải chắn lớn).',
  },
  {
    id: 'C4-23',
    source: 'Thi cuối kỳ 2023-1 (#bfdab2)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 So sánh cửa sổ Hanning & Hamming',
    question: 'Cửa sổ Hanning có chất lượng kém hơn cửa sổ Hamming vì lý do nào sau đây?',
    options: [
      'Tỷ số giữa biên độ búp phụ thứ nhất trên búp chính của cửa sổ Hanning nhỏ hơn cửa sổ Hamming',
      'Bề rộng đáy của búp chính của cửa sổ Hanning nhỏ hơn cửa sổ Hamming',
      'Tỷ số giữa biên độ búp phụ thứ nhất trên búp chính của cửa sổ Hanning lớn hơn cửa sổ Hamming',
      'Bề rộng đáy của búp chính của cửa sổ Hanning lớn hơn cửa sổ Hamming',
    ],
    correct: 2,
    explanation:
      'Tra **Bảng thông số kỹ thuật các cửa sổ (trang 127 bài giảng)**:<br>• Cửa sổ Hanning: $\\Delta\\Omega = \\frac{8\\pi}{M}$, $\\lambda_R = -32\\text{ dB}$.<br>• Cửa sổ Hamming: $\\Delta\\Omega = \\frac{8\\pi}{M}$, $\\lambda_R = -43\\text{ dB}$.<br>Hai cửa sổ có **cùng bề rộng búp chính**, nhưng tỷ số búp phụ/búp chính của Hanning ($-32\\text{ dB}$) **lớn hơn** của Hamming ($-43\\text{ dB}$), nên Hamming cho độ suy giảm dải chắn tốt hơn.',
  },

  // --- Mục 4.4: Bộ lọc số IIR, Bất biến xung & Lọc nhiễu (4 câu) ---
  {
    id: 'C4-24',
    source: 'Thi cuối kỳ 2023-1 (#615aa8)',
    chapter: 4,
    section: '4.4',
    topic: '4.4 Phương pháp bất biến xung',
    question:
      'Muốn chuyển đổi từ bộ lọc tương tự sang bộ lọc số tương đương nhờ phương pháp bất biến xung, ta phải xác định:',
    options: [
      'Cấu trúc của bộ lọc tương tự',
      'Đáp ứng ra của bộ lọc tương tự',
      'Hàm truyền đạt $H_a(s)$ của bộ lọc tương tự',
      'Hàm truyền đạt tần số của bộ lọc tương tự',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 4.4.4 (trang 132 bài giảng)**: Bước đầu tiên của phương pháp bất biến xung là xác định **hàm truyền đạt $H_a(s)$ của bộ lọc tương tự**, từ đó lấy Laplace ngược tìm $h_a(t)$, lấy mẫu $h(n) = h_a(nT_s)$ rồi biến đổi Z để thu được $H(z)$.',
  },
  {
    id: 'C4-25',
    source: 'Thi cuối kỳ 2023-1 (#f58ac5 / #ba2ff5)',
    chapter: 4,
    section: '4.4',
    topic: '4.4 Phương pháp bất biến xung',
    question:
      'Bộ lọc tương tự có hàm truyền đạt $H_a(s) = \\dfrac{1}{s + 1}$. Hãy xác định bộ lọc số tương đương bằng phương pháp bất biến xung với chu kỳ lấy mẫu $T$:',
    options: [
      '$H(z) = \\dfrac{1}{1 - e^{-T} z^{-1}}$',
      '$H(z) = \\dfrac{1}{1 + e^{-T} z^{-1}}$',
      '$H(z) = \\dfrac{1}{1 + e^{T} z^{-1}}$',
      '$H(z) = \\dfrac{1}{1 - e^{T} z^{-1}}$',
    ],
    correct: 0,
    explanation:
      'Áp dụng công thức phương pháp bất biến xung (**Mục 4.4.4, trang 132–133 bài giảng**): $$H_a(s) = \\frac{1}{s - (-1)} \\implies s_p = -1,\\; A = 1$$ $$\\implies H(z) = \\frac{A}{1 - e^{s_p T} z^{-1}} = \\frac{1}{1 - e^{-T} z^{-1}}$$ *(Lưu ý: Trên bản in đề gốc bị thiếu dấu trừ thành $1/(1 - e^T z^{-1})$ ở 1 phương án, nhưng công thức toán học chuẩn là $1/(1 - e^{-T} z^{-1})$.)*',
  },
  {
    id: 'C4-26',
    source: 'BT Kiểm tra quá trình (Đề 1 - Bài 4)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc triệt nhiễu FIR',
    question:
      'Cho bộ lọc có phương trình sai phân $y(n) = x(n) - x(n-1) + x(n-2)$. Nếu tín hiệu vào có tần số lấy mẫu $F_s = 1000\\text{ Hz}$, hãy xác định tần số của nhiễu băng hẹp sẽ bị lọc (triệt tiêu hoàn toàn) bởi hệ thống này:',
    options: [
      '$166.67\\text{ Hz}$',
      '$250.00\\text{ Hz}$',
      '$333.33\\text{ Hz}$',
      '$125.00\\text{ Hz}$',
    ],
    correct: 0,
    explanation:
      'Đáp ứng tần số: $H(e^{j\\omega}) = 1 - e^{-j\\omega} + e^{-j2\\omega} = e^{-j\\omega}(2\\cos\\omega - 1)$.<br>Triệt tiêu khi $2\\cos\\omega - 1 = 0 \\iff \\omega = \\dfrac{\\pi}{3}$. Quy đổi tần số: $$F = \\frac{\\omega}{2\\pi} F_s = \\frac{\\pi/3}{2\\pi} \\times 1000 \\approx 166.67\\text{ Hz}$$',
  },
  {
    id: 'C4-27',
    source: 'BT Kiểm tra quá trình (Đề 2 - Bài 4)',
    chapter: 4,
    section: '4.3',
    topic: '4.3 Bộ lọc triệt nhiễu FIR',
    question:
      'Cho bộ lọc có phương trình sai phân $y(n) = 2x(n) - x(n-1) + 2x(n-2)$. Nếu tín hiệu vào có tần số lấy mẫu $F_s = 2000\\text{ Hz}$, hãy xác định tần số của nhiễu băng hẹp sẽ bị lọc (triệt tiêu hoàn toàn) bởi hệ thống này:',
    options: [
      '$333.33\\text{ Hz}$',
      '$419.57\\text{ Hz}$',
      '$500.00\\text{ Hz}$',
      '$666.67\\text{ Hz}$',
    ],
    correct: 1,
    explanation:
      'Đáp ứng tần số: $H(e^{j\\omega}) = 2 - e^{-j\\omega} + 2e^{-j2\\omega} = e^{-j\\omega}(4\\cos\\omega - 1)$.<br>Triệt tiêu khi $\\cos\\omega = 0.25 \\iff \\omega = \\arccos(0.25) \\approx 1.3181\\text{ rad}$. Quy đổi tần số: $$F = \\frac{\\arccos(0.25)}{2\\pi} \\times 2000 \\approx 419.57\\text{ Hz}$$',
  },
  {
    id: 'C4-28',
    source: 'Đề xuất luyện thi (Thay số từ câu LPF lý tưởng)',
    chapter: 4,
    section: '4.2',
    difficulty: 'easy',
    topic: '4.2 Bộ lọc thông thấp lý tưởng',
    question:
      'Bộ lọc **thông thấp** lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{4}$ có đáp ứng xung là $h_{lp}(n)$. Giá trị $h_{lp}(0)$ bằng:',
    options: [
      '$\\dfrac{3}{4}$',
      '$\\dfrac{1}{4}$',
      '$\\dfrac{1}{2}$',
      '$0$',
    ],
    correct: 1,
    explanation:
      'Theo **Mục 4.2.4 phần 1 (trang 107 bài giảng)**: $$h_{lp}(0) = \\frac{\\omega_c}{\\pi} = \\frac{\\pi/4}{\\pi} = \\frac{1}{4}$$',
  },
  {
    id: 'C4-29',
    source: 'Đề xuất luyện thi (Thay số từ câu HPF lý tưởng)',
    chapter: 4,
    section: '4.2',
    difficulty: 'easy',
    topic: '4.2 Bộ lọc thông cao lý tưởng',
    question:
      'Bộ lọc **thông cao** lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{5}$ có đáp ứng xung là $h_{hp}(n)$. Giá trị $h_{hp}(0)$ bằng:',
    options: [
      '$\\dfrac{1}{5}$',
      '$\\dfrac{2}{5}$',
      '$\\dfrac{4}{5}$',
      '$1$',
    ],
    correct: 2,
    explanation:
      'Theo **Mục 4.2.4 phần 2 (trang 108 bài giảng)**: $$h_{hp}(0) = 1 - \\frac{\\omega_c}{\\pi} = 1 - \\frac{\\pi/5}{\\pi} = 1 - \\frac{1}{5} = \\frac{4}{5}$$',
  },
  {
    id: 'C4-30',
    source: 'Đề xuất luyện thi (Thay số từ câu BSF lý tưởng)',
    chapter: 4,
    section: '4.2',
    difficulty: 'medium',
    topic: '4.2 Bộ lọc chắn dải lý tưởng',
    question:
      'Bộ lọc **chắn dải** lý tưởng pha không có hai tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{4}$ và $\\omega_{c2} = \\dfrac{3\\pi}{4}$. Giá trị đáp ứng xung tại gốc $h_{bs}(0)$ bằng:',
    options: [
      '$\\dfrac{1}{2}$',
      '$\\dfrac{1}{4}$',
      '$\\dfrac{3}{4}$',
      '$0$',
    ],
    correct: 0,
    explanation:
      'Theo **Mục 4.2.4 phần 4 (trang 110 bài giảng)**: $$h_{bs}(0) = 1 - \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = 1 - \\frac{\\frac{3\\pi}{4} - \\frac{\\pi}{4}}{\\pi} = 1 - \\frac{1}{2} = \\frac{1}{2}$$',
  },
  {
    id: 'C4-31',
    source: 'Đề xuất luyện thi (Thay số từ câu FIR pha tuyến tính)',
    chapter: 4,
    section: '4.3',
    difficulty: 'medium',
    topic: '4.3 Phân loại FIR pha tuyến tính & đáp ứng biên độ',
    question:
      'Cho bộ lọc FIR có đáp ứng xung $h(n) = \\{2,\\, -1,\\, 4,\\, -1,\\, 2\\}$ ($n = 0..4$). Bộ lọc này thuộc loại FIR pha tuyến tính nào và có $|H(e^{j0})|$ bằng bao nhiêu?',
    options: [
      'FIR loại 2 (đối xứng chẵn, $N$ chẵn) và $|H(e^{j0})| = 6$',
      'FIR loại 3 (đối xứng lẻ, $N$ lẻ) và $|H(e^{j0})| = 0$',
      'FIR loại 1 (đối xứng chẵn, $N$ lẻ) và $|H(e^{j0})| = 10$',
      'FIR loại 1 (đối xứng chẵn, $N$ lẻ) và $|H(e^{j0})| = 6$',
    ],
    correct: 3,
    explanation:
      '• Chiều dài $N = 5$ (lẻ) và $h(n) = h(4-n)$ ($2=2,\\; -1=-1$) $\\Rightarrow$ đối xứng chẵn, thuộc **FIR loại 1**.<br>• Tại $\\omega = 0$: $$H(e^{j0}) = \\sum_{n=0}^{4} h(n) = 2 - 1 + 4 - 1 + 2 = 6 \\implies |H(e^{j0})| = 6$$',
  },
  {
    id: 'C4-32',
    source: 'Đề xuất luyện thi (Thay số từ câu tính |H(π)| FIR)',
    chapter: 4,
    section: '4.3',
    difficulty: 'medium',
    topic: '4.3 Đáp ứng biên độ FIR loại 2',
    question:
      'Cho bộ lọc FIR có đáp ứng xung $h(n) = \\{1,\\, 3,\\, -2,\\, -2,\\, 3,\\, 1\\}$ ($n = 0..5$). Giá trị $|H(e^{j\\pi})|$ bằng:',
    options: [
      '$0$',
      '$4$',
      '$8$',
      '$12$',
    ],
    correct: 0,
    explanation:
      'Đây là bộ lọc **FIR loại 2** ($N = 6$ chẵn, đối xứng chẵn), luôn triệt tiêu tại tần số cao nhất $\\omega = \\pi$. Kiểm tra trực tiếp: $$H(e^{j\\pi}) = \\sum_{n=0}^{5} h(n)(-1)^n = 1 - 3 - 2 + 2 + 3 - 1 = 0 \\implies |H(e^{j\\pi})| = 0$$',
  },
  {
    id: 'C4-33',
    source: 'Đề xuất luyện thi (Thay số từ câu tính |H(π/2)| FIR)',
    chapter: 4,
    section: '4.3',
    difficulty: 'hard',
    topic: '4.3 Tính đáp ứng biên độ FIR đối xứng lẻ',
    question:
      'Cho bộ lọc FIR đối xứng lẻ có đáp ứng xung $h(n) = \\{-2,\\, -1,\\, 0,\\, 1,\\, 2\\}$ ($n = 0..4$). Đáp ứng biên độ $|H(e^{j\\pi/2})|$ bằng:',
    options: [
      '$0$',
      '$2$',
      '$4$',
      '$6$',
    ],
    correct: 1,
    explanation:
      'Áp dụng công thức DTFT tại $\\omega = \\dfrac{\\pi}{2}$ ($e^{-jn\\pi/2} = \\{1, -j, -1, j, 1\\}$ với $n = 0..4$): $$H(e^{j\\pi/2}) = -2(1) + (-1)(-j) + 0(-1) + 1(j) + 2(1) = 2j$$ Lấy mô-đun: $|H(e^{j\\pi/2})| = |2j| = 2$.',
  },
  {
    id: 'C4-34',
    source: 'Đề xuất luyện thi (Thay số từ BT lọc nhiễu FIR)',
    chapter: 4,
    section: '4.3',
    difficulty: 'hard',
    topic: '4.3 Bộ lọc triệt nhiễu FIR',
    question:
      'Cho bộ lọc FIR có phương trình sai phân $y(n) = x(n) + x(n-1) + x(n-2)$. Nếu tín hiệu vào có tần số lấy mẫu $F_s = 1200\\text{ Hz}$, tần số nhiễu băng hẹp bị bộ lọc triệt tiêu hoàn toàn là:',
    options: [
      '$200\\text{ Hz}$',
      '$300\\text{ Hz}$',
      '$400\\text{ Hz}$',
      '$600\\text{ Hz}$',
    ],
    correct: 2,
    explanation:
      'Đáp ứng tần số: $H(e^{j\\omega}) = 1 + e^{-j\\omega} + e^{-j2\\omega} = e^{-j\\omega}(2\\cos\\omega + 1)$.<br>Nhiễu bị triệt tiêu hoàn toàn khi $H(e^{j\\omega}) = 0 \\iff \\cos\\omega = -\\dfrac{1}{2} \\iff \\omega = \\dfrac{2\\pi}{3}$ (trên $[0, \\pi]$). Quy đổi tần số thực: $$F = \\frac{\\omega}{2\\pi} F_s = \\frac{2\\pi/3}{2\\pi} \\times 1200 = 400\\text{ Hz}$$',
  },
  {
    id: 'C4-35',
    source: 'Đề xuất luyện thi (Thay số từ câu bất biến xung IIR)',
    chapter: 4,
    section: '4.4',
    difficulty: 'hard',
    topic: '4.4 Thiết kế IIR bằng phương pháp bất biến xung',
    question:
      'Cho bộ lọc tương tự có hàm truyền đạt $H_a(s) = \\dfrac{3}{s + 2}$. Dùng phương pháp bất biến xung với chu kỳ lấy mẫu $T = 0.5\\text{ s}$, hàm truyền đạt $H(z)$ của bộ lọc số tương đương là:',
    options: [
      '$H(z) = \\dfrac{3}{1 + e^{-1} z^{-1}}$',
      '$H(z) = \\dfrac{3}{1 - e^{-2} z^{-1}}$',
      '$H(z) = \\dfrac{1}{1 - 3e^{-1} z^{-1}}$',
      '$H(z) = \\dfrac{3}{1 - e^{-1} z^{-1}}$',
    ],
    correct: 3,
    explanation:
      'Áp dụng công thức phương pháp bất biến xung (**Mục 4.4.4, trang 132–133 bài giảng**): $$H_a(s) = \\frac{3}{s - (-2)} \\implies A = 3,\\; s_p = -2$$ Với $T = 0.5\\text{ s}$, ta có $e^{s_p T} = e^{-2 \\times 0.5} = e^{-1}$, do đó: $$H(z) = \\frac{A}{1 - e^{s_p T} z^{-1}} = \\frac{3}{1 - e^{-1} z^{-1}}$$',
  },
];
