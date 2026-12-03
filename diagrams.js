// Crisp SVG diagram generators for IT4172 Signal Processing (Chapters 1 & 2)
window.DIAGRAMS = (function () {
  function renderStemPlot(title, yLabel, samples, xMin = -5, xMax = 5, yMax = 4) {
    const W = 460;
    const H = 225;
    const padL = 52;
    const padR = 22;
    const padT = 28;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toX = (n) => padL + ((n - xMin) / (xMax - xMin)) * plotW;
    const toY = (v) => padT + ((yMax - v) / yMax) * plotH;

    let grid = '';
    for (let n = xMin; n <= xMax; n++) {
      const x = toX(n);
      grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" class="svg-grid"/>`;
      grid += `<text x="${x}" y="${padT + plotH + 16}" text-anchor="middle" class="svg-tick">${n}</text>`;
    }
    for (let v = 0; v <= yMax; v += 1) {
      const y = toY(v);
      grid += `<line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" class="svg-grid"/>`;
      grid += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" class="svg-tick">${v}</text>`;
    }

    let stems = '';
    for (let n = xMin; n <= xMax; n++) {
      const val = samples[n] ?? 0;
      const x = toX(n);
      const y0 = toY(0);
      const y1 = toY(val);
      if (val !== 0) {
        stems += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" class="svg-stem"/>`;
        stems += `<circle cx="${x}" cy="${y1}" r="4.5" class="svg-dot"/>`;
        stems += `<text x="${x}" y="${y1 - 9}" text-anchor="middle" class="svg-val">${val}</text>`;
      }
    }

    return `
      <div class="diagram-card">
        <div class="diagram-caption">${title}</div>
        <svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
          <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" class="svg-frame"/>
          ${grid}
          <line x1="${padL}" y1="${toY(0)}" x2="${padL + plotW}" y2="${toY(0)}" class="svg-axis"/>
          ${stems}
          <text x="${padL + plotW / 2}" y="${H - 5}" text-anchor="middle" class="svg-axis-label">n</text>
          <text x="16" y="${padT + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${padT + plotH / 2})" class="svg-axis-label">${yLabel}</text>
        </svg>
      </div>
    `;
  }

  function continuousSine() {
    const W = 500;
    const H = 240;
    const padL = 58;
    const padR = 20;
    const padT = 20;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toX = (t) => padL + (t / 100) * plotW;
    const toY = (v) => padT + ((1 - v) / 2) * plotH;

    let grid = '';
    for (let t = 0; t <= 100; t += 10) {
      const x = toX(t);
      grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" class="svg-grid"/>`;
      grid += `<text x="${x}" y="${padT + plotH + 16}" text-anchor="middle" class="svg-tick">${t}</text>`;
    }
    const yTicks = [-1, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1];
    for (const v of yTicks) {
      const y = toY(v);
      grid += `<line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" class="${v === 0 ? 'svg-axis' : 'svg-grid'}"/>`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="svg-tick">${v}</text>`;
    }

    const pts = [];
    for (let i = 0; i <= 200; i++) {
      const t = (i / 200) * 100;
      const v = Math.sin((2 * Math.PI * t) / 100);
      pts.push(`${toX(t).toFixed(1)},${toY(v).toFixed(1)}`);
    }

    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          <svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Đồ thị biểu diễn tín hiệu">
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" class="svg-frame"/>
            ${grid}
            <polyline points="${pts.join(' ')}" fill="none" class="svg-curve"/>
            <text x="${padL + plotW / 2}" y="${H - 6}" text-anchor="middle" class="svg-axis-label">Thời gian (s)</text>
            <text x="16" y="${padT + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${padT + plotH / 2})" class="svg-axis-label">Biên độ (V)</text>
          </svg>
        </div>
      </div>
    `;
  }

  function renderSampledSine(captionHtml) {
    const W = 540;
    const H = 250;
    const padL = 56;
    const padR = 20;
    const padT = 20;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toX = (n) => padL + (n / 50) * plotW;
    const toY = (v) => padT + ((100 - v) / 200) * plotH;

    let grid = '';
    for (let n = 0; n <= 50; n += 5) {
      const x = toX(n);
      grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" class="svg-grid"/>`;
      grid += `<text x="${x}" y="${padT + plotH + 16}" text-anchor="middle" class="svg-tick">${n}</text>`;
    }
    for (let v = -100; v <= 100; v += 20) {
      const y = toY(v);
      grid += `<line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" class="${v === 0 ? 'svg-axis' : 'svg-grid'}"/>`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="svg-tick">${v}</text>`;
    }

    let stems = '';
    const y0 = toY(0);
    for (let n = 0; n <= 50; n++) {
      const v = 100 * Math.sin((2 * Math.PI * n) / 20);
      const x = toX(n);
      const y1 = toY(v);
      stems += `<line x1="${x.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y1.toFixed(1)}" class="svg-stem-thin"/>`;
      stems += `<circle cx="${x.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.2" class="svg-dot"/>`;
    }

    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          ${captionHtml ? `<div class="diagram-caption">${captionHtml}</div>` : ''}
          <svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Đồ thị biểu diễn tín hiệu theo mẫu">
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" class="svg-frame"/>
            ${grid}
            ${stems}
            <text x="${padL + plotW / 2}" y="${H - 6}" text-anchor="middle" class="svg-axis-label">Mẫu</text>
            <text x="16" y="${padT + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${padT + plotH / 2})" class="svg-axis-label">Biên độ</text>
          </svg>
        </div>
      </div>
    `;
  }

  function sampledSine50Hz() {
    return renderSampledSine('Biểu diễn tín hiệu sin sau khi lấy mẫu với F<sub>s</sub> = 1 kHz');
  }

  function discreteSineNeutral() {
    return renderSampledSine('');
  }

  function shiftLeftPlots() {
    const xSamples = { '-1': 1, 0: 1, 1: 1, 2: 2, 3: 3 };
    const ySamples = { '-2': 1, '-1': 1, 0: 1, 1: 2, 2: 3 };
    return `
      <div class="diagram-wrap diagram-two-col">
        ${renderStemPlot('Tín hiệu x(n)', 'x(n)', xSamples)}
        ${renderStemPlot('Tín hiệu y(n)', 'y(n)', ySamples)}
      </div>
    `;
  }

  function flipShiftPlots() {
    const xSamples = { '-1': 1, 0: 1, 1: 1, 2: 2, 3: 3 };
    const ySamples = { '-2': 3, '-1': 2, 0: 1, 1: 1, 2: 1 };
    return `
      <div class="diagram-wrap diagram-two-col">
        ${renderStemPlot('Tín hiệu x(n)', 'x(n)', xSamples)}
        ${renderStemPlot('Tín hiệu y(n)', 'y(n)', ySamples)}
      </div>
    `;
  }

  function blockDiagramDe2Q14() {
    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          <div class="diagram-caption">Sơ đồ ghép hệ thống: h₁(n) nối tiếp với cụm song song h₂(n) và h₃(n)</div>
          <svg viewBox="0 0 540 165" class="diagram-svg" role="img" aria-label="Sơ đồ khối hệ thống câu 14">
            <defs>
              <marker id="arr14" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="svg-arrow-head"/>
              </marker>
            </defs>
            <text x="36" y="72" text-anchor="middle" class="svg-block-text">x(n)</text>
            <line x1="18" y1="84" x2="96" y2="84" class="svg-wire" marker-end="url(#arr14)"/>
            <rect x="100" y="62" width="76" height="44" rx="8" class="svg-block"/>
            <text x="138" y="89" text-anchor="middle" class="svg-block-text">h₁(n)</text>
            <line x1="176" y1="84" x2="225" y2="84" class="svg-wire"/>
            <circle cx="225" cy="84" r="3.5" class="svg-junction"/>
            <polyline points="225,84 225,36 276,36" fill="none" class="svg-wire" marker-end="url(#arr14)"/>
            <polyline points="225,84 225,132 276,132" fill="none" class="svg-wire" marker-end="url(#arr14)"/>
            <rect x="280" y="14" width="78" height="44" rx="8" class="svg-block"/>
            <text x="319" y="41" text-anchor="middle" class="svg-block-text">h₂(n)</text>
            <rect x="280" y="110" width="78" height="44" rx="8" class="svg-block"/>
            <text x="319" y="137" text-anchor="middle" class="svg-block-text">h₃(n)</text>
            <polyline points="358,36 420,36 420,64" fill="none" class="svg-wire" marker-end="url(#arr14)"/>
            <polyline points="358,132 420,132 420,104" fill="none" class="svg-wire" marker-end="url(#arr14)"/>
            <circle cx="420" cy="84" r="16" class="svg-sum"/>
            <line x1="412" y1="84" x2="428" y2="84" class="svg-wire"/>
            <line x1="420" y1="76" x2="420" y2="92" class="svg-wire"/>
            <line x1="436" y1="84" x2="514" y2="84" class="svg-wire" marker-end="url(#arr14)"/>
            <text x="488" y="72" text-anchor="middle" class="svg-block-text">y(n)</text>
          </svg>
        </div>
      </div>
    `;
  }

  function blockDiagramDe2Q15() {
    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          <div class="diagram-caption">Sơ đồ hai hệ thống h₁(n) và h₂(n) mắc song song</div>
          <svg viewBox="0 0 460 165" class="diagram-svg" role="img" aria-label="Sơ đồ khối hệ thống câu 15">
            <defs>
              <marker id="arr15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="svg-arrow-head"/>
              </marker>
            </defs>
            <text x="42" y="72" text-anchor="middle" class="svg-block-text">x(n)</text>
            <line x1="20" y1="84" x2="108" y2="84" class="svg-wire" marker-end="url(#arr15)"/>
            <circle cx="112" cy="84" r="3.5" class="svg-junction"/>
            <polyline points="112,84 112,36 168,36" fill="none" class="svg-wire" marker-end="url(#arr15)"/>
            <polyline points="112,84 112,132 168,132" fill="none" class="svg-wire" marker-end="url(#arr15)"/>
            <rect x="172" y="14" width="90" height="44" rx="8" class="svg-block"/>
            <text x="217" y="41" text-anchor="middle" class="svg-block-text">h₁(n)</text>
            <rect x="172" y="110" width="90" height="44" rx="8" class="svg-block"/>
            <text x="217" y="137" text-anchor="middle" class="svg-block-text">h₂(n)</text>
            <polyline points="262,36 334,36 334,64" fill="none" class="svg-wire" marker-end="url(#arr15)"/>
            <polyline points="262,132 334,132 334,104" fill="none" class="svg-wire" marker-end="url(#arr15)"/>
            <circle cx="334" cy="84" r="16" class="svg-sum"/>
            <text x="334" y="90" text-anchor="middle" class="svg-sum-text">+</text>
            <line x1="350" y1="84" x2="432" y2="84" class="svg-wire" marker-end="url(#arr15)"/>
            <text x="404" y="72" text-anchor="middle" class="svg-block-text">y(n)</text>
          </svg>
        </div>
      </div>
    `;
  }

  function blockDiagramFir3Delay() {
    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          <div class="diagram-caption">Sơ đồ khối hệ thống TTBB không truy hồi (D là phần tử trễ 1 mẫu)</div>
          <svg viewBox="0 0 420 260" class="diagram-svg" role="img" aria-label="Sơ đồ khối hệ thống FIR 3 khâu trễ">
            <defs>
              <marker id="arrF3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="svg-arrow-head"/>
              </marker>
            </defs>
            <!-- Top line x(n) -> gain 3 -> sum -> y(n) -->
            <text x="48" y="34" text-anchor="middle" class="svg-block-text">x(n)</text>
            <line x1="22" y1="46" x2="180" y2="46" class="svg-wire" marker-end="url(#arrF3)"/>
            <polygon points="184,36 206,46 184,56" class="svg-block"/>
            <text x="195" y="28" text-anchor="middle" class="svg-block-text">3</text>
            <line x1="206" y1="46" x2="292" y2="46" class="svg-wire" marker-end="url(#arrF3)"/>
            <circle cx="310" cy="46" r="14" class="svg-sum"/>
            <line x1="303" y1="46" x2="317" y2="46" class="svg-wire"/>
            <line x1="310" y1="39" x2="310" y2="53" class="svg-wire"/>
            <line x1="324" y1="46" x2="394" y2="46" class="svg-wire" marker-end="url(#arrF3)"/>
            <text x="372" y="34" text-anchor="middle" class="svg-block-text">y(n)</text>

            <!-- Delay chain (3 D blocks) -->
            <circle cx="100" cy="46" r="3.5" class="svg-junction"/>
            <line x1="100" y1="46" x2="100" y2="66" class="svg-wire" marker-end="url(#arrF3)"/>
            <rect x="82" y="70" width="36" height="32" rx="6" class="svg-block"/>
            <text x="100" y="91" text-anchor="middle" class="svg-block-text">D</text>

            <!-- Tap 1: gain 2 -->
            <line x1="100" y1="102" x2="100" y2="132" class="svg-wire" marker-end="url(#arrF3)"/>
            <circle cx="100" cy="117" r="3.5" class="svg-junction"/>
            <line x1="100" y1="117" x2="180" y2="117" class="svg-wire" marker-end="url(#arrF3)"/>
            <polygon points="184,107 206,117 184,127" class="svg-block"/>
            <text x="195" y="99" text-anchor="middle" class="svg-block-text">2</text>
            <line x1="206" y1="117" x2="292" y2="117" class="svg-wire" marker-end="url(#arrF3)"/>
            <circle cx="310" cy="117" r="14" class="svg-sum"/>
            <line x1="303" y1="117" x2="317" y2="117" class="svg-wire"/>
            <line x1="310" y1="110" x2="310" y2="124" class="svg-wire"/>
            <line x1="310" y1="103" x2="310" y2="64" class="svg-wire" marker-end="url(#arrF3)"/>

            <!-- D block 2 (no tap) -->
            <rect x="82" y="136" width="36" height="32" rx="6" class="svg-block"/>
            <text x="100" y="157" text-anchor="middle" class="svg-block-text">D</text>
            <line x1="100" y1="168" x2="100" y2="188" class="svg-wire" marker-end="url(#arrF3)"/>

            <!-- D block 3 -> tap 3: gain 5 -->
            <rect x="82" y="192" width="36" height="32" rx="6" class="svg-block"/>
            <text x="100" y="213" text-anchor="middle" class="svg-block-text">D</text>
            <polyline points="100,224 100,244 180,244" fill="none" class="svg-wire" marker-end="url(#arrF3)"/>
            <polygon points="184,234 206,244 184,254" class="svg-block"/>
            <text x="195" y="226" text-anchor="middle" class="svg-block-text">5</text>
            <polyline points="206,244 310,244 310,135" fill="none" class="svg-wire" marker-end="url(#arrF3)"/>
          </svg>
        </div>
      </div>
    `;
  }

  function blockDiagramIirDirect1() {
    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          <div class="diagram-caption">Sơ đồ khối hệ thống TTBB truy hồi dạng trực tiếp I (D là phần tử trễ 1 mẫu)</div>
          <svg viewBox="0 0 560 260" class="diagram-svg" role="img" aria-label="Sơ đồ khối hệ thống IIR trực tiếp I">
            <defs>
              <marker id="arrI1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="svg-arrow-head"/>
              </marker>
            </defs>
            <!-- Top line -->
            <text x="42" y="34" text-anchor="middle" class="svg-block-text">x(n)</text>
            <line x1="18" y1="46" x2="174" y2="46" class="svg-wire" marker-end="url(#arrI1)"/>
            <polygon points="178,36 200,46 178,56" class="svg-block"/>
            <text x="189" y="28" text-anchor="middle" class="svg-block-text">3</text>
            <line x1="200" y1="46" x2="274" y2="46" class="svg-wire" marker-end="url(#arrI1)"/>
            <circle cx="292" cy="46" r="14" class="svg-sum"/>
            <line x1="285" y1="46" x2="299" y2="46" class="svg-wire"/>
            <line x1="292" y1="39" x2="292" y2="53" class="svg-wire"/>

            <!-- Connection to second summer -->
            <line x1="306" y1="46" x2="354" y2="46" class="svg-wire" marker-end="url(#arrI1)"/>
            <circle cx="372" cy="46" r="14" class="svg-sum"/>
            <line x1="365" y1="46" x2="379" y2="46" class="svg-wire"/>
            <line x1="372" y1="39" x2="372" y2="53" class="svg-wire"/>

            <!-- Output y(n) -->
            <line x1="386" y1="46" x2="534" y2="46" class="svg-wire" marker-end="url(#arrI1)"/>
            <text x="514" y="34" text-anchor="middle" class="svg-block-text">y(n)</text>

            <!-- Left feedforward delay chain -->
            <circle cx="96" cy="46" r="3.5" class="svg-junction"/>
            <line x1="96" y1="46" x2="96" y2="66" class="svg-wire" marker-end="url(#arrI1)"/>
            <rect x="78" y="70" width="36" height="32" rx="6" class="svg-block"/>
            <text x="96" y="91" text-anchor="middle" class="svg-block-text">D</text>

            <line x1="96" y1="102" x2="96" y2="132" class="svg-wire" marker-end="url(#arrI1)"/>
            <circle cx="96" cy="117" r="3.5" class="svg-junction"/>
            <line x1="96" y1="117" x2="174" y2="117" class="svg-wire" marker-end="url(#arrI1)"/>
            <polygon points="178,107 200,117 178,127" class="svg-block"/>
            <text x="189" y="99" text-anchor="middle" class="svg-block-text">2</text>
            <line x1="200" y1="117" x2="274" y2="117" class="svg-wire" marker-end="url(#arrI1)"/>
            <circle cx="292" cy="117" r="14" class="svg-sum"/>
            <line x1="285" y1="117" x2="299" y2="117" class="svg-wire"/>
            <line x1="292" y1="110" x2="292" y2="124" class="svg-wire"/>
            <line x1="292" y1="103" x2="292" y2="64" class="svg-wire" marker-end="url(#arrI1)"/>

            <rect x="78" y="136" width="36" height="32" rx="6" class="svg-block"/>
            <text x="96" y="157" text-anchor="middle" class="svg-block-text">D</text>
            <line x1="96" y1="168" x2="96" y2="188" class="svg-wire" marker-end="url(#arrI1)"/>

            <rect x="78" y="192" width="36" height="32" rx="6" class="svg-block"/>
            <text x="96" y="213" text-anchor="middle" class="svg-block-text">D</text>
            <polyline points="96,224 96,244 174,244" fill="none" class="svg-wire" marker-end="url(#arrI1)"/>
            <polygon points="178,234 200,244 178,254" class="svg-block"/>
            <text x="189" y="226" text-anchor="middle" class="svg-block-text">5</text>
            <polyline points="200,244 292,244 292,135" fill="none" class="svg-wire" marker-end="url(#arrI1)"/>

            <!-- Right feedback branch: y(n) -> D -> gain 4 (left) -> second summer -->
            <circle cx="478" cy="46" r="3.5" class="svg-junction"/>
            <line x1="478" y1="46" x2="478" y2="66" class="svg-wire" marker-end="url(#arrI1)"/>
            <rect x="460" y="70" width="36" height="32" rx="6" class="svg-block"/>
            <text x="478" y="91" text-anchor="middle" class="svg-block-text">D</text>
            <polyline points="478,102 478,120 442,120" fill="none" class="svg-wire" marker-end="url(#arrI1)"/>
            <polygon points="438,110 416,120 438,130" class="svg-block"/>
            <text x="427" y="102" text-anchor="middle" class="svg-block-text">4</text>
            <polyline points="416,120 372,120 372,64" fill="none" class="svg-wire" marker-end="url(#arrI1)"/>
          </svg>
        </div>
      </div>
    `;
  }

  function blockDiagramBtkt1() {
    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          <div class="diagram-caption">Sơ đồ hệ thống nhân quả (khối D là phần tử trễ 1 mẫu z⁻¹)</div>
          <svg viewBox="0 0 560 190" class="diagram-svg" role="img" aria-label="Sơ đồ khối hai khâu trễ nối tiếp">
            <defs>
              <marker id="arrB1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="svg-arrow-head"/>
              </marker>
            </defs>
            <text x="36" y="34" text-anchor="middle" class="svg-block-text">x(n)</text>
            <line x1="18" y1="46" x2="206" y2="46" class="svg-wire" marker-end="url(#arrB1)"/>
            <circle cx="224" cy="46" r="16" class="svg-sum"/>
            <text x="224" y="52" text-anchor="middle" class="svg-sum-text">+</text>

            <line x1="240" y1="46" x2="416" y2="46" class="svg-wire" marker-end="url(#arrB1)"/>
            <circle cx="434" cy="46" r="16" class="svg-sum"/>
            <text x="434" y="52" text-anchor="middle" class="svg-sum-text">+</text>

            <line x1="450" y1="46" x2="538" y2="46" class="svg-wire" marker-end="url(#arrB1)"/>
            <text x="512" y="34" text-anchor="middle" class="svg-block-text">y(n)</text>

            <circle cx="76" cy="46" r="3.5" class="svg-junction"/>
            <polyline points="76,46 76,154 128,154" fill="none" class="svg-wire" marker-end="url(#arrB1)"/>
            <rect x="132" y="136" width="44" height="36" rx="6" class="svg-block-accent"/>
            <text x="154" y="159" text-anchor="middle" class="svg-block-accent-text">D</text>
            <polyline points="176,154 224,154 224,124" fill="none" class="svg-wire" marker-end="url(#arrB1)"/>
            <polygon points="224,88 202,122 246,122" class="svg-block-accent"/>
            <text x="224" y="116" text-anchor="middle" class="svg-block-accent-text">-1</text>
            <line x1="224" y1="88" x2="224" y2="66" class="svg-wire" marker-end="url(#arrB1)"/>

            <circle cx="294" cy="46" r="3.5" class="svg-junction"/>
            <polyline points="294,46 294,154 338,154" fill="none" class="svg-wire" marker-end="url(#arrB1)"/>
            <rect x="342" y="136" width="44" height="36" rx="6" class="svg-block-accent"/>
            <text x="364" y="159" text-anchor="middle" class="svg-block-accent-text">D</text>
            <polyline points="386,154 434,154 434,124" fill="none" class="svg-wire" marker-end="url(#arrB1)"/>
            <polygon points="434,88 412,122 456,122" class="svg-block-accent"/>
            <text x="434" y="116" text-anchor="middle" class="svg-block-accent-text">-1</text>
            <line x1="434" y1="88" x2="434" y2="66" class="svg-wire" marker-end="url(#arrB1)"/>
          </svg>
        </div>
      </div>
    `;
  }

  function blockDiagramBtkt2() {
    return `
      <div class="diagram-wrap">
        <div class="diagram-card">
          <div class="diagram-caption">Sơ đồ hệ thống nhân quả có nhánh tiến và nhánh hồi tiếp (D là trễ z⁻¹)</div>
          <svg viewBox="0 0 560 190" class="diagram-svg" role="img" aria-label="Sơ đồ khối có hồi tiếp">
            <defs>
              <marker id="arrB2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" class="svg-arrow-head"/>
              </marker>
            </defs>
            <text x="36" y="34" text-anchor="middle" class="svg-block-text">x(n)</text>
            <line x1="18" y1="46" x2="206" y2="46" class="svg-wire" marker-end="url(#arrB2)"/>
            <circle cx="224" cy="46" r="16" class="svg-sum"/>
            <text x="224" y="52" text-anchor="middle" class="svg-sum-text">+</text>

            <line x1="240" y1="46" x2="296" y2="46" class="svg-wire" marker-end="url(#arrB2)"/>
            <circle cx="314" cy="46" r="16" class="svg-sum"/>
            <text x="314" y="52" text-anchor="middle" class="svg-sum-text">+</text>

            <line x1="330" y1="46" x2="538" y2="46" class="svg-wire" marker-end="url(#arrB2)"/>
            <text x="512" y="34" text-anchor="middle" class="svg-block-text">y(n)</text>

            <circle cx="76" cy="46" r="3.5" class="svg-junction"/>
            <polyline points="76,46 76,154 128,154" fill="none" class="svg-wire" marker-end="url(#arrB2)"/>
            <rect x="132" y="136" width="44" height="36" rx="6" class="svg-block-accent"/>
            <text x="154" y="159" text-anchor="middle" class="svg-block-accent-text">D</text>
            <polyline points="176,154 224,154 224,124" fill="none" class="svg-wire" marker-end="url(#arrB2)"/>
            <polygon points="224,88 202,122 246,122" class="svg-block-accent"/>
            <text x="224" y="116" text-anchor="middle" class="svg-block-accent-text">-1</text>
            <line x1="224" y1="88" x2="224" y2="66" class="svg-wire" marker-end="url(#arrB2)"/>

            <circle cx="446" cy="46" r="3.5" class="svg-junction"/>
            <line x1="446" y1="46" x2="446" y2="84" class="svg-wire" marker-end="url(#arrB2)"/>
            <polygon points="446,122 424,88 468,88" class="svg-block-accent"/>
            <text x="446" y="105" text-anchor="middle" class="svg-block-accent-text">-1</text>
            <polyline points="446,122 446,154 398,154" fill="none" class="svg-wire" marker-end="url(#arrB2)"/>
            <rect x="350" y="136" width="44" height="36" rx="6" class="svg-block-accent"/>
            <text x="372" y="159" text-anchor="middle" class="svg-block-accent-text">D</text>
            <polyline points="350,154 314,154 314,66" fill="none" class="svg-wire" marker-end="url(#arrB2)"/>
          </svg>
        </div>
      </div>
    `;
  }

  return {
    continuousSine,
    discreteSineNeutral,
    sampledSine50Hz,
    shiftLeftPlots,
    flipShiftPlots,
    blockDiagramDe2Q14,
    blockDiagramDe2Q15,
    blockDiagramFir3Delay,
    blockDiagramIirDirect1,
    blockDiagramBtkt1,
    blockDiagramBtkt2,
  };
})();
