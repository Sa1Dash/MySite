(() => {
  const canvas = document.createElement('canvas');
  canvas.id = 'keyboard-bg';

  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    display: 'block',
    zIndex: '-1',
    pointerEvents: 'none',
    background: '#07050c',
    filter: 'blur(2px)',
    transform: 'scale(1.02)',
  });

  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');

  // Компактная механическая раскладка (65% — с реальными пропорциями клавиш)
  const ROWS = [
    [
      { label: 'ESC', w: 1, code: 'Escape' },
      { label: '1', sub: '!', w: 1, code: 'Digit1' },
      { label: '2', sub: '@', w: 1, code: 'Digit2' },
      { label: '3', sub: '#', w: 1, code: 'Digit3' },
      { label: '4', sub: '$', w: 1, code: 'Digit4' },
      { label: '5', sub: '%', w: 1, code: 'Digit5' },
      { label: '6', sub: '^', w: 1, code: 'Digit6' },
      { label: '7', sub: '&', w: 1, code: 'Digit7' },
      { label: '8', sub: '*', w: 1, code: 'Digit8' },
      { label: '9', sub: '(', w: 1, code: 'Digit9' },
      { label: '0', sub: ')', w: 1, code: 'Digit0' },
      { label: '-', sub: '_', w: 1, code: 'Minus' },
      { label: '=', sub: '+', w: 1, code: 'Equal' },
      { label: '⌫', w: 2, code: 'Backspace' },
      { label: 'DEL', w: 1, code: 'Delete' },
    ],
    [
      { label: 'TAB', w: 1.5, code: 'Tab' },
      { label: 'Q', sub: 'Й', w: 1, code: 'KeyQ' },
      { label: 'W', sub: 'Ц', w: 1, code: 'KeyW' },
      { label: 'E', sub: 'У', w: 1, code: 'KeyE' },
      { label: 'R', sub: 'К', w: 1, code: 'KeyR' },
      { label: 'T', sub: 'Е', w: 1, code: 'KeyT' },
      { label: 'Y', sub: 'Н', w: 1, code: 'KeyY' },
      { label: 'U', sub: 'Г', w: 1, code: 'KeyU' },
      { label: 'I', sub: 'Ш', w: 1, code: 'KeyI' },
      { label: 'O', sub: 'Щ', w: 1, code: 'KeyO' },
      { label: 'P', sub: 'З', w: 1, code: 'KeyP' },
      { label: '[', sub: 'Х', w: 1, code: 'BracketLeft' },
      { label: ']', sub: 'Ъ', w: 1, code: 'BracketRight' },
      { label: '\\', w: 1.5, code: 'Backslash' },
      { label: 'PGUP', w: 1, code: 'PageUp' },
    ],
    [
      { label: 'CAPS', w: 1.75, code: 'CapsLock' },
      { label: 'A', sub: 'Ф', w: 1, code: 'KeyA' },
      { label: 'S', sub: 'Ы', w: 1, code: 'KeyS' },
      { label: 'D', sub: 'В', w: 1, code: 'KeyD' },
      { label: 'F', sub: 'А', w: 1, code: 'KeyF' },
      { label: 'G', sub: 'П', w: 1, code: 'KeyG' },
      { label: 'H', sub: 'Р', w: 1, code: 'KeyH' },
      { label: 'J', sub: 'О', w: 1, code: 'KeyJ' },
      { label: 'K', sub: 'Л', w: 1, code: 'KeyK' },
      { label: 'L', sub: 'Д', w: 1, code: 'KeyL' },
      { label: ';', sub: 'Ж', w: 1, code: 'Semicolon' },
      { label: "'", sub: 'Э', w: 1, code: 'Quote' },
      { label: 'ENTER', w: 2.25, code: 'Enter' },
      { label: 'PGDN', w: 1, code: 'PageDown' },
    ],
    [
      { label: 'SHIFT', w: 2.25, code: 'ShiftLeft' },
      { label: 'Z', sub: 'Я', w: 1, code: 'KeyZ' },
      { label: 'X', sub: 'Ч', w: 1, code: 'KeyX' },
      { label: 'C', sub: 'С', w: 1, code: 'KeyC' },
      { label: 'V', sub: 'М', w: 1, code: 'KeyV' },
      { label: 'B', sub: 'И', w: 1, code: 'KeyB' },
      { label: 'N', sub: 'Т', w: 1, code: 'KeyN' },
      { label: 'M', sub: 'Ь', w: 1, code: 'KeyM' },
      { label: ',', sub: 'Б', w: 1, code: 'Comma' },
      { label: '.', sub: 'Ю', w: 1, code: 'Period' },
      { label: '/', w: 1, code: 'Slash' },
      { label: 'SHIFT', w: 1.75, code: 'ShiftRight' },
      { label: '▲', w: 1, code: 'ArrowUp' },
      { label: 'END', w: 1, code: 'End' },
    ],
    [
      { label: 'CTRL', w: 1.25, code: 'ControlLeft' },
      { label: 'WIN', w: 1.25, code: 'MetaLeft' },
      { label: 'ALT', w: 1.25, code: 'AltLeft' },
      { label: '', w: 6.25, code: 'Space' },
      { label: 'ALT', w: 1, code: 'AltRight' },
      { label: 'FN', w: 1, code: 'Fn' },
      { label: 'CTRL', w: 1, code: 'ControlRight' },
      { label: '◄', w: 1, code: 'ArrowLeft' },
      { label: '▼', w: 1, code: 'ArrowDown' },
      { label: '►', w: 1, code: 'ArrowRight' },
    ],
  ];

  const TOTAL_UNITS = 16;
  const GAP = 7;
  const KB_BASE_SCALE = 2.0;
  const KB_ANGLE = (20 * Math.PI) / 180;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let mouse = { x: -9999, y: -9999 };
  const pressedKeys = new Set();

  const steamParticles = Array.from({ length: 44 }, (_, i) => ({
    seed: i * 1.73,
    offset: i / 44,
  }));

  function getKbScale() {
    const isPortrait = height > width * 1.15;
    if (width <= 420) return isPortrait ? 0.58 : 0.78;
    if (width <= 640) return isPortrait ? 0.72 : 0.96;
    if (width <= 820) return 1.25;
    if (width <= 1200) return 1.6;
    return KB_BASE_SCALE;
  }

  function syncCanvasBlur() {
    const isCompact = width <= 640;
    canvas.style.filter = isCompact ? 'blur(1px)' : 'blur(2px)';
    canvas.style.transform = isCompact ? 'scale(1.01)' : 'scale(1.02)';
  }

  function resize() {
    const vv = window.visualViewport;
    width = Math.round(vv ? vv.width : window.innerWidth);
    height = Math.round(vv ? vv.height : window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncCanvasBlur();
  }

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
  }
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('keydown', (e) => pressedKeys.add(e.code));
  window.addEventListener('keyup', (e) => pressedKeys.delete(e.code));

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function purpleColor(t, alpha = 1) {
    const hue = 278 + Math.sin(t) * 26;
    return `hsla(${hue}, 88%, 58%, ${alpha})`;
  }

  function getLocalMouse(cx, cy, kbScale) {
    if (mouse.x < -1000) return { x: -9999, y: -9999 };
    const dx = mouse.x - cx;
    const dy = mouse.y - cy;
    const cos = Math.cos(-KB_ANGLE);
    const sin = Math.sin(-KB_ANGLE);
    return {
      x: cx + (dx * cos - dy * sin) / kbScale,
      y: cy + (dx * sin + dy * cos) / kbScale,
    };
  }

  function drawSteamCup(t) {
    const isCompact = width <= 640;
    const cupX = isCompact
      ? Math.min(width - 44, width * 0.86)
      : width - Math.min(width * 0.14, 175);
    const cupY = isCompact
      ? Math.max(76, Math.min(height * 0.13, 130))
      : Math.max(110, Math.min(height * 0.28, height - Math.min(height * 0.7, 800)));

    const rOuter = isCompact
      ? Math.max(30, Math.min(width * 0.095, 48))
      : Math.max(64, Math.min(width, height) * 0.115);
    const rInner = rOuter * 0.78;

    ctx.save();

    // 1. Тень от чашки с пурпурным рефлексом
    ctx.save();
    ctx.translate(cupX + 8, cupY + 14);
    ctx.scale(1.12, 0.74);
    const shadowGrad = ctx.createRadialGradient(0, 0, rOuter * 0.2, 0, 0, rOuter * 1.45);
    shadowGrad.addColorStop(0, 'rgba(5, 3, 10, 0.85)');
    shadowGrad.addColorStop(0.65, 'rgba(82, 18, 138, 0.22)');
    shadowGrad.addColorStop(1, 'rgba(7, 5, 12, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rOuter * 1.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Корпус белой чашки (без ручки)
    ctx.save();
    ctx.translate(cupX, cupY);
    ctx.scale(1.06, 0.92);

    const bodyGrad = ctx.createLinearGradient(-rOuter, -rOuter, rOuter, rOuter);
    bodyGrad.addColorStop(0, '#ffffff');
    bodyGrad.addColorStop(0.55, '#e8e1f5');
    bodyGrad.addColorStop(1, '#9d86b8');

    ctx.beginPath();
    ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(196, 112, 255, 0.45)';
    ctx.stroke();

    // 3. Внутренняя часть и напиток
    ctx.beginPath();
    ctx.arc(0, -rOuter * 0.04, rInner, 0, Math.PI * 2);
    ctx.fillStyle = '#24172b';
    ctx.fill();

    const liquidGrad = ctx.createRadialGradient(
      -rInner * 0.2,
      -rInner * 0.25,
      2,
      0,
      0,
      rInner * 0.95
    );
    liquidGrad.addColorStop(0, '#4c2c38');
    liquidGrad.addColorStop(0.7, '#1b1120');
    liquidGrad.addColorStop(1, '#0d0812');
    ctx.beginPath();
    ctx.arc(0, -rOuter * 0.06, rInner * 0.9, 0, Math.PI * 2);
    ctx.fillStyle = liquidGrad;
    ctx.fill();

    // Блик на ободке
    ctx.beginPath();
    ctx.arc(0, 0, rOuter * 0.91, Math.PI * 1.08, Math.PI * 1.58);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();

    // 4. Объёмный пар по всей поверхности чашки
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const particleCount = isCompact ? 24 : steamParticles.length;
    for (let idx = 0; idx < particleCount; idx++) {
      const p = steamParticles[idx];
      const goldenAngle = idx * 2.3999632;
      const startNormR = Math.sqrt(((idx % 11) + 0.5) / 11) * 0.74;
      const startX = Math.cos(goldenAngle) * rInner * startNormR * 1.06;
      const startY = Math.sin(goldenAngle) * rInner * startNormR * 0.92 - rOuter * 0.05;

      const cycle = (t * 0.2 + p.offset) % 1;
      const rise = cycle * (rOuter * 2.95);

      const fanOut = Math.cos(goldenAngle) * (10 + cycle * rOuter * 0.78);
      const sway =
        Math.sin(t * 1.35 + p.seed + cycle * 3.6) * (7 + cycle * 17) +
        Math.cos(t * 0.8 + p.seed * 0.7) * 5;

      const px = cupX + startX + fanOut + sway;
      const py = cupY + startY - rise;

      const puffProfile = Math.pow(Math.sin(cycle * Math.PI), 0.72);
      const baseR = (11 + cycle * 32) * (rOuter / 64);

      const outerAlpha = puffProfile * (isCompact ? 0.1 : 0.13);
      const coreAlpha = puffProfile * (isCompact ? 0.16 : 0.2);
      if (outerAlpha <= 0.008) continue;

      const puffGrad = ctx.createRadialGradient(
        px - baseR * 0.2,
        py + baseR * 0.22,
        baseR * 0.1,
        px,
        py,
        baseR * 1.35
      );
      puffGrad.addColorStop(0, `rgba(232, 212, 255, ${coreAlpha})`);
      puffGrad.addColorStop(0.5, `rgba(176, 118, 255, ${outerAlpha})`);
      puffGrad.addColorStop(1, 'rgba(110, 45, 190, 0)');

      ctx.fillStyle = puffGrad;
      ctx.beginPath();
      ctx.arc(px, py, baseR * 1.35, 0, Math.PI * 2);
      ctx.fill();

      const highlightGrad = ctx.createRadialGradient(
        px - baseR * 0.32,
        py - baseR * 0.32,
        1,
        px - baseR * 0.15,
        py - baseR * 0.15,
        baseR * 0.75
      );
      highlightGrad.addColorStop(0, `rgba(255, 250, 255, ${puffProfile * 0.23})`);
      highlightGrad.addColorStop(1, 'rgba(255, 250, 255, 0)');

      ctx.fillStyle = highlightGrad;
      ctx.beginPath();
      ctx.arc(px - baseR * 0.15, py - baseR * 0.15, baseR * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }

    const ribbonAngles = isCompact ? [-2.1, -1.57, -0.85] : [-2.35, -1.57, -0.78, -2.85, -0.25];
    for (let s = 0; s < ribbonAngles.length; s++) {
      const ang = ribbonAngles[s];
      const rad = rInner * (0.35 + (s % 2) * 0.25);
      const startX = cupX + Math.cos(ang) * rad * 1.06;
      const startY = cupY + Math.sin(ang) * rad * 0.92 - rOuter * 0.05;
      const phase = t * 1.05 + s * 1.7;

      ctx.beginPath();
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const k = i / steps;
        const y = startY - k * rOuter * 2.6;
        const spread = Math.cos(ang) * k * rOuter * 0.62;
        const wave = Math.sin(k * 5.8 - phase) * (6 + k * 14);
        const x = startX + spread + wave;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const ribbonGrad = ctx.createLinearGradient(startX, startY, startX, startY - rOuter * 2.6);
      ribbonGrad.addColorStop(0, 'rgba(235, 215, 255, 0)');
      ribbonGrad.addColorStop(0.25, 'rgba(225, 195, 255, 0.12)');
      ribbonGrad.addColorStop(0.7, 'rgba(192, 138, 255, 0.06)');
      ribbonGrad.addColorStop(1, 'rgba(192, 138, 255, 0)');

      ctx.strokeStyle = ribbonGrad;
      ctx.lineWidth = rOuter * 0.15;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
  }

  function draw(now) {
    const t = now * 0.001;

    ctx.fillStyle = '#07050c';
    ctx.fillRect(0, 0, width, height);

    const centerX = width * 0.5;
    const centerY = width <= 640 ? height * 0.45 : height * 0.52;

    const bgGlow = ctx.createRadialGradient(
      centerX,
      centerY,
      20,
      centerX,
      centerY,
      Math.max(width, height) * 0.72
    );
    bgGlow.addColorStop(0, 'rgba(148, 38, 224, 0.25)');
    bgGlow.addColorStop(0.55, 'rgba(82, 18, 138, 0.12)');
    bgGlow.addColorStop(1, 'rgba(7, 5, 12, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    const baseKbW = Math.min(width * 0.84, 1080);
    const pad = Math.max(12, baseKbW * 0.018);
    const unit = (baseKbW - pad * 2 - GAP * (TOTAL_UNITS - 1)) / TOTAL_UNITS;
    const keyH = Math.max(30, unit * 0.94);

    const kbW = TOTAL_UNITS * unit + GAP * (TOTAL_UNITS - 1) + pad * 2;
    const kbH = ROWS.length * keyH + GAP * (ROWS.length - 1) + pad * 2;
    const kbX = centerX - kbW * 0.5;
    const kbY = centerY - kbH * 0.5;

    const kbScale = getKbScale();
    const localMouse = getLocalMouse(centerX, centerY, kbScale);

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(KB_ANGLE);
    ctx.scale(kbScale, kbScale);
    ctx.translate(-centerX, -centerY);

    // Underglow
    ctx.save();
    ctx.shadowColor = purpleColor(t * 0.7, 0.65);
    ctx.shadowBlur = 48;
    roundRect(kbX, kbY, kbW, kbH, 16);
    ctx.fillStyle = '#0e0b16';
    ctx.fill();
    ctx.restore();

    // Корпус
    roundRect(kbX, kbY, kbW, kbH, 16);
    const caseGrad = ctx.createLinearGradient(kbX, kbY, kbX, kbY + kbH);
    caseGrad.addColorStop(0, '#191326');
    caseGrad.addColorStop(1, '#0b0812');
    ctx.fillStyle = caseGrad;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(196, 112, 255, 0.28)';
    ctx.stroke();

    // Внутренний плейт
    roundRect(kbX + pad * 0.55, kbY + pad * 0.55, kbW - pad * 1.1, kbH - pad * 1.1, 10);
    ctx.fillStyle = '#08060e';
    ctx.fill();

    // Клавиши
    ROWS.forEach((row, rIdx) => {
      let curX = kbX + pad;
      const y = kbY + pad + rIdx * (keyH + GAP);

      row.forEach((key) => {
        const w = key.w * unit + GAP * (key.w - 1);
        const cx = curX + w * 0.5;
        const cy = y + keyH * 0.5;

        const dist = Math.hypot(cx - localMouse.x, cy - localMouse.y);
        const hover = Math.max(0, 1 - dist / (unit * 2.8));
        const isPressed = pressedKeys.has(key.code);
        const pressOffset = isPressed ? 2.5 : hover * 1.2;

        const wave = t * 1.15 - (curX - kbX) * 0.008 - rIdx * 0.25;
        const ledColor = purpleColor(wave, isPressed ? 1 : 0.72 + hover * 0.28);
        const softGlow = purpleColor(wave, 0.22 + hover * 0.35 + (isPressed ? 0.35 : 0));

        ctx.save();
        roundRect(curX - 1, y - 1, w + 2, keyH + 2, 7);
        ctx.shadowColor = ledColor;
        ctx.shadowBlur = isPressed ? 20 : 10 + hover * 12;
        ctx.fillStyle = softGlow;
        ctx.fill();
        ctx.restore();

        roundRect(curX, y + pressOffset * 0.5, w, keyH - pressOffset * 0.5, 6);
        ctx.fillStyle = '#120d1d';
        ctx.fill();

        const capInset = 3.5;
        roundRect(
          curX + capInset,
          y + 2 + pressOffset,
          w - capInset * 2,
          keyH - 7 - pressOffset * 0.5,
          5
        );
        const capGrad = ctx.createLinearGradient(0, y, 0, y + keyH);
        capGrad.addColorStop(0, isPressed ? '#2a1a42' : '#211932');
        capGrad.addColorStop(1, '#151021');
        ctx.fillStyle = capGrad;
        ctx.fill();

        ctx.lineWidth = 1;
        ctx.strokeStyle = isPressed
          ? 'rgba(235, 168, 255, 0.85)'
          : purpleColor(wave, 0.32 + hover * 0.45);
        ctx.stroke();

        const textAlpha = isPressed ? 1 : 0.72 + hover * 0.28;
        ctx.fillStyle = purpleColor(wave, textAlpha);
        ctx.textAlign = key.sub ? 'left' : 'center';
        ctx.textBaseline = 'middle';

        const fontSize = Math.max(9, Math.min(13, unit * 0.24));
        if (key.label) {
          const isSmallWord = key.label.length > 2;
          ctx.font = `600 ${isSmallWord ? fontSize * 0.76 : fontSize}px "Inter", system-ui, sans-serif`;
          if (key.sub) {
            ctx.fillText(key.label, curX + 9, y + keyH * 0.33 + pressOffset);
            ctx.font = `500 ${fontSize * 0.78}px "Inter", system-ui, sans-serif`;
            ctx.fillStyle = purpleColor(wave, textAlpha * 0.72);
            ctx.fillText(key.sub, curX + w - 16, y + keyH * 0.61 + pressOffset);
          } else {
            ctx.fillText(key.label, curX + w * 0.5, y + keyH * 0.45 + pressOffset);
          }
        } else {
          roundRect(cx - w * 0.16, cy - 1.5 + pressOffset, w * 0.32, 3, 2);
          ctx.fillStyle = purpleColor(wave, 0.65 + hover * 0.35);
          ctx.fill();
        }

        curX += w + GAP;
      });
    });

    ctx.restore();
    drawSteamCup(t);
    requestAnimationFrame(draw);
  }

  resize();
  requestAnimationFrame(draw);
})();
