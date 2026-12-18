// A seekable 2D motion kernel. Seconds in, pose out. No frame state, no DOM, no dependencies.
const Motion = (() => {
  const clamp = (t) => Math.max(0, Math.min(1, t));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => {
    t = clamp(t);
    return t * t * t * (10 + t * (-15 + 6 * t));
  };
  const defaults = Object.freeze({ spring: 0.61, pressure: 0.69, curve: 0.74 });
  function tune(data = {}) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Expected a settings object');
    const result = { ...defaults };
    for (const [name, v] of Object.entries(data)) {
      if (!Object.hasOwn(defaults, name) || !Number.isFinite(v) || v < 0 || v > 1)
        throw new Error(`Invalid setting: ${name}`);
      result[name] = v;
    }
    return result;
  }
  // Analytic damped oscillator. A final C2 envelope guarantees exact docking at duration.
  function spring(age, duration, bounce = defaults.spring) {
    if (!(duration > 0)) throw new RangeError('Spring duration must be positive');
    const u = clamp(age / duration);
    if (u === 0 || u === 1) return u;
    const d = 8 - 3.6 * bounce,
      w = 3.7 + 6.4 * bounce;
    return 1 - Math.exp(-d * u) * (Math.cos(w * u) + (d / w) * Math.sin(w * u)) * (1 - ease((u - 0.68) / 0.32));
  }
  function contact(age, style = defaults) {
    const down = ease((age + 0.094) / 0.094);
    return down * (1 - spring(age, 0.34, style.spring)) * style.pressure;
  }
  // Shared element: move between two live anchors, with optional lift and lateral bow.
  function arc(from, to, phase, bendX = 0, bendY = 0) {
    const p = clamp(phase),
      bend = 4 * p * (1 - p);
    return [lerp(from[0], to[0], p) + bend * bendX, lerp(from[1], to[1], p) + bend * bendY];
  }
  // One continuous pointer. At a contact the tip is locked to the target, not the global viewport.
  function track(t, anchors, style = defaults) {
    if (!anchors.length) return null;
    const first = anchors[0],
      last = anchors.at(-1),
      lead = 0.3,
      tail = 0.28;
    if (t < first.at - lead || t > last.at + tail) return null;
    let left = first,
      right = first;
    for (const a of anchors) {
      right = a;
      if (a.at > t) break;
      left = a;
    }
    let pt = left.xy,
      tilt = 0;
    if (t < first.at) {
      const u = ease((t - first.at + lead) / (lead - 0.045));
      pt = arc([first.xy[0] + 92, first.xy[1] + 138], first.xy, u, 34 * style.curve, -15);
    } else if (left !== right) {
      const span = right.at - left.at,
        hold = Math.min(0.075, span * 0.19);
      const p = ease((t - left.at - hold) / (span - 2 * hold));
      const dx = right.xy[0] - left.xy[0],
        dy = right.xy[1] - left.xy[1];
      const size = Math.min(1, 260 / (Math.hypot(dx, dy) || 1)) * 0.27 * style.curve;
      pt = arc(left.xy, right.xy, p, dy * size, -dx * size);
      tilt = 4 * p * (1 - p);
    }
    let nearest = Math.abs(t - left.at) < Math.abs(t - right.at) ? left : right;
    return {
      xy: pt,
      travel: tilt,
      pressure: contact(t - nearest.at, style),
      alpha: ease((t - first.at + lead) / 0.16) * (1 - ease((t - last.at - 0.025) / 0.24)),
    };
  }
  // Project a local point through the same scale, shear & rotation as a Canvas layer.
  function project([x, y, scale, angle, lean = 0], [u, v], [ox, oy] = [0, 0]) {
    let a = (u - ox) * scale,
      b = (v - oy) * scale;
    const dx = a - b * 0.25 * lean,
      dy = b + a * lean,
      c = Math.cos(angle),
      s = Math.sin(angle);
    return [x + c * dx - s * dy, y + s * dx + c * dy];
  }
  return { defaults, tune, clamp, lerp, ease, spring, contact, arc, track, project };
})();
if (typeof module !== 'undefined') module.exports = Motion;

function makeScene(canvas, I, B, M) {
  const c = canvas.getContext('2d'),
    W = 1920,
    H = 1080,
    K = '#0B1019',
    P = '#f4f3ef',
    WHT = '#ffffff',
    BLUE = '#064cfa',
    AZ = '#64c6ff',
    SKY = '#aedbff',
    SUN = '#ff683c',
    LIME = '#d4fe5c',
    DARK = '#080c14',
    SUB = '#526071',
    GREY = '#bec8d9',
    PI = Math.PI,
    T = PI * 2,
    { clamp: C, ease: E, lerp: L, spring: sp } = M;
  let state = {},
    j = 0,
    t = 0,
    D,
    ph,
    hot,
    hit;
  const { S, Y, A } = B;
  const go = (a, b = 0.74) => E((t - a) / b),
    out = (a, b = 0.64) => 1 - (1 - C((t - a) / b)) ** 5,
    expo = (a, b = 0.6) => (C((t - a) / b) >= 1 ? 1 : 1 - 2 ** (-10 * C((t - a) / b))),
    count = (n, a, b = 1.4) => Math.round(n * (1 - (1 - C((t - a) / b)) ** 3)),
    fmt = (n) => n.toLocaleString('en-US'),
    at = (i, b = 0) => (D.cue[i] ?? D.d * 0.5) + b,
    active = (v, x) => (v == null ? x : v),
    save = (fn) => {
      c.save();
      fn();
      c.restore();
    },
    alpha = (a, fn) => {
      if (a > 0.001)
        save(() => {
          c.globalAlpha *= C(a);
          fn();
        });
    };
  function tr(x, y, s, ang, fn) {
    if (s <= 0.0001) return;
    save(() => {
      c.translate(x, y);
      c.rotate(ang);
      c.scale(s, s);
      fn();
    });
  }
  function path(x, y, w, h, r = 0) {
    c.beginPath();
    if (r) c.roundRect(x, y, Math.max(0.1, w), Math.max(0.1, h), Math.min(r, w / 2, h / 2));
    else c.rect(x, y, w, h);
  }
  function box(x, y, w, h, col, r = 0) {
    if (w <= 0 || h <= 0) return;
    c.fillStyle = col;
    path(x, y, w, h, r);
    c.fill();
  }
  function clip(x, y, w, h, fn, r = 0) {
    if (w < 0.2 || h < 0.2) return;
    save(() => {
      path(x, y, w, h, r);
      c.clip();
      fn();
    });
  }
  function circle(x, y, r, col) {
    if (r <= 0) return;
    c.beginPath();
    c.arc(x, y, r, 0, T);
    c.fillStyle = col;
    c.fill();
  }
  function arc(x, y, r, col, lw = 2, start = 0, end = T) {
    if (r < 0.1) return;
    c.beginPath();
    c.arc(x, y, r, start, end);
    c.strokeStyle = col;
    c.lineWidth = lw;
    c.lineCap = 'round';
    c.stroke();
  }
  function line(pts, col, w = 2) {
    c.beginPath();
    for (let [i, p] of pts.entries()) i ? c.lineTo(...p) : c.moveTo(...p);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.stroke();
  }
  function img(k, x, y, w, h) {
    const a = typeof k === 'string' ? I[k] : k;
    if (!a) return;
    let iw = a.videoWidth || a.width,
      ih = a.videoHeight || a.height;
    if (!iw) return;
    c.drawImage(a, x, y, w, h || (w * ih) / iw);
  }
  function fit(k, x, y, w, h, align = 0.5) {
    let a = I[k];
    if (!a) return;
    let s = Math.min(w / a.width, h / a.height);
    img(k, x + (w - a.width * s) * align, y + (h - a.height * s) * 0.5, a.width * s, a.height * s);
  }
  function grad(x, y, X, Y, stops) {
    let a = c.createLinearGradient(x, y, X, Y);
    for (let [p, z] of stops) a.addColorStop(p, z);
    return a;
  }
  function font(f, w) {
    c.font = `${f}px p${w}`;
    c.textBaseline = 'alphabetic';
  }
  function txt(s, x, y, f, z = K, w = 8, a = 'left', max = 1750) {
    s = String(s);
    font(f, w);
    c.textAlign = a;
    c.fillStyle = z;
    const m = c.measureText(s).width;
    if (m > max) {
      save(() => {
        c.translate(x, y);
        c.scale(max / m, 1);
        c.fillText(s, 0, 0);
      });
    } else c.fillText(s, x, y);
    return Math.min(m, max);
  }
  function rise(s, x, y, f, z, a = 0, max = 1680, w = 9, al = 'left') {
    const v = out(a, 0.79);
    if (v < 0.001) return;
    clip(-200, y - f * 1.04, 2440, f * 1.33, () => txt(s, x, y + f * 1.38 * (1 - v), f, z, w, al, max));
  }
  function tag(s, x, y, fg, bg, sz = 27, pad = 21) {
    font(sz, 7);
    const w = c.measureText(s).width + pad * 2;
    box(x, y, w, sz + 25, bg, 80);
    txt(s, x + w * 0.5, y + sz + 3, sz, fg, 7, 'center');
    return w;
  }
  function tap(x, y, a, z = WHT) {
    let k = C((t - a) / 0.68);
    if (k <= 0 || k >= 1) return;
    alpha(1 - k, () => {
      arc(x, y, 14 + 85 * k, z, 4);
      circle(x, y, 12 * (1 - k), z);
    });
  }
  function halo(x, y, r, col) {
    for (let i = 0; i < 4; i++) {
      let p = (i / 4 + t * 0.085) % 1;
      alpha((1 - p) * 0.5, () => arc(x, y, r + p * 480, col, 2));
    }
  }
  function mark(a, b, f = 9) {
    circle(a, b, f, SUN);
    circle(a + f * 1.55, b, f, BLUE);
    circle(a + f * 0.74, b, f * 0.34, WHT);
  }
  function top(name, sub, dark = false) {
    const ink = dark ? WHT : K;
    img(dark ? 'white' : 'zone', 96, 62, 185);
    box(312, 63, 2, 35, dark ? '#ffffff64' : '#b2b6bd');
    txt(name, 346, 92, 28, ink, 7);
    txt(sub, 1821, 92, 27, dark ? '#e4eaf5' : SUB, 6, 'right', 880);
    box(96, 132, 1728, 2, dark ? '#ffffff3a' : '#12294530');
  }
  function widephoto(k, z = 1.081, anchor = 0.68) {
    box(0, 0, W, H, K);
    const u = z - 0.06 * ph + 0.052 * (1 - out(-0.05, 1.7));
    tr(W * anchor, H * 0.51, u, 0, () => img(k, -W * anchor, -H * 0.51, W, H));
    box(
      0,
      0,
      W,
      H,
      grad(0, 0, W, 0, [
        [0, '#030915d6'],
        [0.34, '#060c1794'],
        [0.68, '#060b160d'],
        [1, '#090c1504'],
      ]),
    );
    box(
      0,
      0,
      W,
      H,
      grad(0, 0, 0, H, [
        [0, '#07101e44'],
        [0.28, '#080b1100'],
        [0.66, '#080b1100'],
        [1, '#060c166e'],
      ]),
    );
    img('white', 98, 70, 218);
    tag('AI 생성 이미지', 1624, 64, WHT, '#070c18b8', 23, 22);
  }
  function eye(s, x = 103, y = 285, z = WHT) {
    box(x, y - 29, 11, 29, SUN, 5);
    txt(s, x + 29, y, 31, z, 7);
  }
  function source(s, d = false, y = 898, x = 102) {
    txt(s, x, y, 25, d ? '#bac9dc' : SUB, 6, 'left', 1700);
  }
  function figure(n, u, x, y, f, z, w = 700) {
    let m = txt(n, x, y, f, z, 9, 'left', w);
    txt(u, x + m + 15, y - 3, f * 0.38, z, 8, 'left', 240);
    return m;
  }
  function phone(k, x, y, w, ang = 0, dy = 0) {
    tr(x, y, w / 450, ang, () => {
      box(-226, -458, 452, 933, '#0609252c', 65);
      box(-225, -470, 450, 935, '#959cab', 58);
      box(-222, -467, 444, 929, '#080c13', 55);
      box(-216, -460, 432, 915, '#181b23', 50);
      clip(
        -209,
        -453,
        418,
        893,
        () => {
          box(-210, -454, 420, 895, '#090c10');
          let h = (I[k].height * 418) / I[k].width;
          img(k, -209, -453 + Math.max(0, (893 - h) / 2) - dy, 418, h);
        },
        44,
      );
      box(-52, 447, 104, 4, '#93979e', 3);
      box(-228, -272, 5, 58, '#8d95a5', 2);
      box(-228, -190, 5, 58, '#8d95a5', 2);
      box(223, -230, 5, 94, '#808da2', 3);
    });
  }
  function pic(k, x, y, w, h, r = 13) {
    box(x + 7, y + 11, w, h, '#00000028', r);
    clip(x, y, w, h, () => img(k, x, y, w, h), r);
  }
  function bg(z) {
    box(0, 0, W, H, z);
  }
  function wave(x, y, w, h, a, col) {
    for (let i = 0; i < B.wave.length; i++) {
      let s = B.wave[i] / 100,
        hh = h * (0.04 + s * (0.32 + 0.68 * Math.abs(Math.sin(0.13 * i - t * 2.4))));
      box(
        x + (i * w) / B.wave.length,
        y - hh / 2,
        (w / B.wave.length) * 0.65,
        hh,
        i / B.wave.length < a ? col : '#8c94ab79',
        2,
      );
    }
  }
  function arrows(x, y, col) {
    line(
      [
        [x - 24, y],
        [x + 24, y],
      ],
      col,
      4,
    );
    line(
      [
        [x - 13, y - 10],
        [x - 24, y],
        [x - 13, y + 10],
      ],
      col,
      4,
    );
    line(
      [
        [x + 13, y - 10],
        [x + 24, y],
        [x + 13, y + 10],
      ],
      col,
      4,
    );
  }
  function pulseBall(x, y, r, co, amp, word) {
    tr(x, y, 1, 0, () => {
      const c2 = co === LIME ? '#45e6af' : '#677aff';
      const glow = c.createRadialGradient(0, 0, 0, 0, 0, r * 1.7);
      glow.addColorStop(0, co + '35');
      glow.addColorStop(1, co + '00');
      circle(0, 0, r * 1.7, glow);
      for (let j = 0; j < 6; j++) {
        const q = (j / 6 + t * 0.19) % 1;
        alpha(0.48 * (1 - q), () => arc(0, 0, r * (1.02 + q * 0.51 + 0.035 * amp), co, 1.8));
      }
      for (let j = 0; j < 48; j++) {
        const pts = [];
        for (let i = 0; i <= 140; i++) {
          let a = (T * i) / 140,
            p = j / 48,
            rad =
              r *
              (0.79 +
                0.09 * Math.sin(3 * a + p * 5 + t * 0.94) +
                (0.056 + 0.06 * amp) * Math.sin(a * 2 - p * 7 - t * 1.7) +
                0.044 * Math.cos(5 * a + t * 1.25 + p));
          pts.push([rad * Math.cos(a), rad * Math.sin(a)]);
        }
        alpha(0.34 + 0.2 * Math.sin(j * 0.15), () =>
          line(
            pts,
            grad(-r, 0, r, 0, [
              [0, c2],
              [1, co],
            ]),
            1.6,
          ),
        );
      }
      circle(0, 0, r * 0.62, '#090e1af0');
      for (let k = 0; k < 13; k++) {
        let dx = k - 6,
          h =
            r *
            (0.02 +
              (0.18 + 0.26 * amp) *
                (0.4 + 0.6 * Math.sin((PI * k) / 12)) *
                (0.38 + 0.62 * Math.abs(Math.sin(k * 0.81 + t * 4.3))));
        box(dx * r * 0.067 - r * 0.016, -h / 2 - 21, r * 0.032, h, co, 7);
      }
      txt(word, 0, r * 0.29, Math.min(34, r * 0.16), WHT, 8, 'center', r * 0.9);
    });
  }
  function voiceLine(n, x, y, w, col, still) {
    let arr = B.lv[n],
      s = arr[Math.floor(t * 20)] || 0;
    for (let i = 0; i < 89; i++) {
      let a = still ? (i * 13 + 11) % 86 : arr[Math.floor(t * 20) - 44 + i] || 0;
      const h = 4 + Math.max(0, Math.sin((Math.PI * i) / 88)) ** 0.5 * a * 0.72;
      box(x + (w * i) / 89, y - h / 2, (w / 89) * 0.57, h, i < 45 ? col : '#627393', 4);
    }
    return s / 100;
  }
  function speak(n) {
    let clip = B.sub[n].filter((a) => a[0] <= t).at(-1);
    return clip ? clip[1] : '';
  }
  function caption(n) {
    if (!state.still && state.turn !== 'reply' && state.sub !== false) {
      let text = speak(n);
      box(94, 933, 1730, 78, '#ffffff10', 16);
      txt(text, 959, 987, 40, '#f9fcff', 7, 'center', 1644);
    }
  }
  // 대화 띠는 진행 바 위에 둔다. 재생이 끝난 뒤에만 국장님 답을 띄운다.
  function turnStrip(slide, turn) {
    const y = 943, h = 78;
    const panel = (x, w, title, line, color, size = 37) => {
      box(x, y, w, h, '#111d34', 16);
      const label = tag(title, x + 14, y + 12, K, color, 29, 19);
      txt(line, x + label + 40, y + 52, size, WHT, 7, 'left', w - label - 66);
    };
    if (turn === 'print' && slide.reply) {
      panel(96, 824, '존투', slide.ask || B.sub[slide.num].at(-1)[1], AZ, 35);
      panel(943, 881, '녹음 후 국장님', slide.reply, LIME, 35);
    } else if (slide.cue) {
      panel(96, 1110, '국장님 · 설명 끝에', slide.cue, LIME);
    } else if (turn === 'reply') {
      panel(96, 1180, '국장님 차례', slide.reply, LIME, 41);
    } else if (turn === 'ask') {
      panel(96, 1180, '존투 질문', slide.ask, AZ, 41);
    }
  }
  function routeRail(y, x, w, p, labels) {
    box(x, y, w, 4, '#ffffff62');
    box(x, y, w * p, 4, '#ffb179');
    for (let [u, a] of [
      [0, 'left'],
      [1, 'right'],
    ]) {
      circle(x + w * u, y + 2, 12, '#ffb179');
      circle(x + w * u, y + 2, 5, '#122236');
      txt(labels[u], x + u * w, y + 65, 32, WHT, 7, a);
    }
    if (p < 1) circle(x + p * w, y + 2, 10, '#fff');
  }
  function floorRail(n) {
    const w = 1712,
      x = 104,
      y = 1045;
    box(x, y, w, 2, '#8d99af49');
    box(x, y, (w * n) / 16, 3, SUN);
    circle(x + (w * n) / 16, y + 1, 5, SUN);
  }
  const scenes = {
    open() {
      widephoto('bus', 1.074, 0.76);
      box(
        0,
        0,
        1280,
        1080,
        grad(0, 0, 1280, 0, [
          [0, '#060c18a0'],
          [1, '#060c1800'],
        ]),
      );
      img('white', 98, 70, 218);
      txt('MBC충북   ×   옥천신문', 365, 106, 30, WHT, 7);
      eye('2026 한국언론진흥재단 성과나눔회', 104, 306);
      rise('옥천에서 청주공항까지,', 92, 457, 92, WHT, 0.02, 1020, 8);
      rise('몇 번 갈아탈까요?', 87, 626, 137, '#ffb682', 0.16, 1075);
      routeRail(752, 105, 834, go(0.39, 1.6), ['옥천터미널', '청주국제공항']);
      alpha(go(0.65, 0.6), () =>
        txt('충북광역버스 도입 계획     /     2026. 12. 01 양사 보도', 105, state.turn ? 907 : 930, 29, '#e6edf7', 6),
      );
    },
    agent() {
      bg('#080e20');
      const still = state.still,
        cues = B.sub[2],
        back = !still && t >= cues.at(-2)[0],
        pod = !still && !back && t >= cues[8][0],
        local = pod && t >= cues[isShort ? 9 : 11][0],
        co = pod ? '#ffad78' : LIME;
      top(
        still ? '존투   ×   오늘의 충북' : pod ? '오늘의 충북    /    팟캐스트' : '존투    /    공론장',
        '크로스뷰     2026. 12. 03         /         아침 방송     12. 08',
        true,
      );
      let amp = voiceLine(2, 102, 803, 877, co, still);
      const lines = still
        ? ['광역버스 두 노선,', '옥천 주민에게는?']
        : back
          ? ['국장님, 바로', '내보내도 될까요?']
          : pod
            ? local
              ? ['옥천에서 한 번 타면', '공항까지 쭉']
              : ['보은과 옥천에서', '공항으로 두 노선']
            : t < cues[2][0]
              ? ['안녕하세요,', '존투입니다.']
              : t < cues[3][0]
                ? ['충북 전체로 보면', '몇 개 노선일까요?']
                : t < cues[6][0]
                  ? ['여행 가방을 들었다면', '갈아타야 할까요?']
                  : ['오늘의 충북,', '두 편집국의 답은?'];
      const label = still
        ? 'AI 에이전트와 아침 방송'
        : !pod
          ? 'AI 에이전트   /   존투'
          : local ? '옥천신문이 본 일상' : 'MBC충북이 본 교통망';
      circle(119, 257, 11, co);
      txt(label, 149, 268, 33, co, 7);
      txt(lines[0], 97, 437, 91, WHT, 8, 'left', 1020);
      txt(lines[1], 92, 594, 117, co, 9, 'left', 1025);
      txt(
        pod
          ? '2027년 7월 도입 예정   ·   12월 8일 방송 요약 (AI 재녹음)'
          : back
            ? '공개 전, 편집국에 묻습니다.'
            : 'MBC충북  ×  옥천신문   /   충북광역버스',
        103,
        688,
        33,
        '#c1cde1',
        6,
      );
      if (pod) {
        halo(1474, 528, 204, '#ff975c');
        phone('ep', 1473, 524, 335, 0.012 * Math.sin(t * 0.54));
        const name = local ? '옥천신문' : 'MBC충북';
        box(1246, 642, 456, 100, '#ffae78', 16);
        txt(name, 1474, 708, 48, K, 9, 'center');
      } else pulseBall(1470, 525, 263, co, amp, '존투');
      if (still) {
        txt('「오늘의 충북」   12월 8일 방송 요약 (AI 재녹음)', 103, 921, 34, GREY, 6);
      } else caption(2);
    },
    show() {
      bg('#0a1021');
      const still = state.still,
        cues = B.sub[10],
        done = !still && t >= cues.at(-1)[0],
        on = !still && !done && t >= cues[1][0],
        col = on ? '#ffab73' : LIME;
      img('white', 98, 72, 191);
      txt('오늘의 존투    /    2026. 12. 06', 326, 102, 29, WHT, 7);
      box(100, 145, 1010, 2, '#ffffff3b');
      let watt = voiceLine(10, 103, 798, 880, col, still);
      let field = on
        ? '오늘의 존투    /    쇼츠 원음'
        : still
          ? '존투   ×   오늘의 존투'
          : 'AI 에이전트   /   존투';
      circle(117, 259, 10, col);
      txt(field, 146, 270, 33, col, 7);
      const a = done
        ? ['한 편', '더요?']
        : !on
          ? ['그럼요!', '중부고속도로 편']
          : t < cues[3][0]
            ? ['중부고속도로', '6차선 확장']
            : t < cues[4][0]
              ? ['공사비 100억 원', '설계비 10억 원']
              : t < cues[6][0]
                ? ['중부고속도로 확장', '공론 온도 55°']
                : t < cues[7][0]
                  ? ['옥천 공고', '12월 7일 마감 2건']
                  : ['지역 이동에', '어떤 변화가 필요할까요?'];
      txt(a[0], 93, 436, 101, WHT, 9, 'left', 1031);
      txt(a[1], 91, 581, 112, col, 9, 'left', 1040);
      txt(
        on && t >= cues[4][0] && t < cues[6][0]
          ? '공론 온도계   ·   12.06  06:30 산출'
          : 'YouTube   /   @zone2official    ·    중부고속도로 편',
        101,
        684,
        32,
        GREY,
        6,
      );
      halo(1525, 512, 277, '#4367d7');
      box(1273, 52, 502, 870, '#848da4', 42);
      box(1275, 54, 498, 866, '#161e33', 40);
      box(1281, 60, 486, 854, '#03060b', 35);
      let display = I.clip && I.clip.readyState >= 2 ? I.clip : I.front;
      img(display, 1290, 71, 468, 832);
      if (still) {
        txt('12월 6일 공개한 쇼츠   ·   약 39초', 103, 920, 32, GREY, 6);
      } else caption(10);
    },
    close() {
      widephoto('land', 1.085, 0.69);
      box(
        0,
        140,
        W,
        940,
        grad(0, 140, 0, H, [
          [0, '#050c1c1c'],
          [1, '#050c1cf0'],
        ]),
      );
      txt('MBC충북   ×   옥천신문', 365, 106, 30, WHT, 7);
      eye('옥천터미널에서 청주공항까지', 103, 286);
      rise('버스 한 번,', 92, 465, 133, WHT, 0.09, 1040);
      rise('환승은 0번.', 88, 644, 153, '#ffbc87', 0.19, 1044);
      txt('2027년 7월 도입 예정인 충북광역버스 계획 기준', 105, 725, 32, WHT, 6);
      txt('두 편집국이 함께 답하는 지역 공론장', 104, state.turn ? 810 : 880, state.turn ? 44 : 52, WHT, 8, 'left', 1040);
      let z = out(0.32, 0.86);
      tr(1501, 496, 0.94 + 0.06 * z, 0, () => {
        box(-251, -251, 502, 502, WHT, 26);
        img('qr', -230, -230, 460, 460);
        txt('mbcok.com', 0, 335, 56, WHT, 9, 'center');
      });
      // 마지막 장은 대화와 출처를 모두 보이게 한다.
      if (state.turn) {
        txt('개발 지원   한국언론진흥재단    /    기술 협력   여명거리 · 무피', 104, 876, 26, '#edf1fb', 6);
        txt('AI 음성 · AI 생성 이미지    /    기사 원문·사진은 각 매체의 저작물입니다.', 1814, 876, 24, '#e3eaf6', 5, 'right');
        return;
      }
      box(102, 932, 1712, 2, '#b8c5db72');
      txt('개발 지원   한국언론진흥재단       /       기술 협력   여명거리 · 무피', 104, 991, 26, '#edf1fb', 6);
      txt(
        'AI 음성 · AI 생성 이미지     /     기사 원문·사진은 각 매체의 저작물입니다.',
        1814,
        991,
        24,
        '#e3eaf6',
        5,
        'right',
        840,
      );
    },
    cross() {
      bg(P);
      const mix =
        state.mix ?? 0.5 + 0.16 * go(0.48, 0.93) - 0.32 * go(at(1, -0.42), 1.12) + 0.16 * go(at(2, -0.4), 0.98);
      let x = 1920 * mix;
      function side(o) {
        const z = o ? SUN : BLUE,
          ink = o ? K : WHT;
        bg(z);
        let w = o ? W - x : x,
          cx = o ? x + w / 2 : w / 2;
        let lim = Math.min(770, w - 100),
          p = E((w - 550) / 390);
        let off = o ? at(1, -0.34) : 0.18;
        let a = t - off;
        txt(o ? '기초     /     옥천신문' : '광역     /     MBC충북', cx, 223, 38, ink, 7, 'center', lim);
        rise(o ? '공항까지' : '충북을 잇는', cx, 350, 71, ink, 0.12 + o * 0.16, lim, 8, 'center');
        rise(o ? '버스 한 번' : '두 개의 노선', cx, 467, 108, ink, 0.26 + o * 0.16, lim, 9, 'center');
        const q = out(0.66 + o * 0.15, 0.85);
        let ww = Math.min(574, lim - 50);
        tr(
          cx,
          687 + 90 * (1 - q) + Math.sin(t * 0.8 + o) * 6,
          0.92 + 0.08 * q + (p - 0.5) * 0.07,
          (o ? 0.02 : -0.02) * (1 - p),
          () => {
            box(-ww / 2 - 17, -144, ww + 34, 292, '#00000024', 12);
            box(-ww / 2 - 18, -158, ww + 36, 290, '#f3f4f6', 12);
            clip(-ww / 2, -145, ww, (o ? 0.262 : 0.445) * ww, () => img(o ? 'near' : 'wide', -ww / 2, -145, ww));
            if (o) {
              box(-ww / 2, 23, ww, 2, '#cbd0d9');
              txt('2026.12.01', -ww / 2, 79, 29, SUB, 6);
              txt('옥천신문', ww / 2, 79, 28, K, 8, 'right');
            }
          },
        );
      }
      clip(0, 0, x, H, () => side(0));
      clip(x, 0, W - x, H, () => side(1));
      box(x - 2, 0, 4, H, P);
      circle(x, 498, 53, P);
      arrows(x, 498, K);
      img('white', 94, 69, 190);
      txt('크로스뷰   /   12.03 공개', 1820, 100, 30, K, 7, 'right');
      txt('MBC충북 보도 요약', x / 2, 892, 26, WHT, 6, 'center');
      txt('옥천신문 보도 요약', x + (W - x) / 2, 892, 26, K, 6, 'center');
      tap(x, 498, at(1, -0.38));
      tap(x, 498, at(2, -0.38));
    },
    format() {
      bg('#0b1432');
      top('한 소식이 독자를 만나는 방법', '2026. 12. 03 ~ 12. 08      /      실제 발행 화면', true);
      let sel = active(
        state.sel,
        t < 2.54 ? 0 : t < 4.58 ? 1 : t < at(1) ? 2 : t < at(1, 2.38) ? 0 : t < at(1, 4.5) ? 1 : 2,
      );
      let q =
        state.focus ??
        go(2.1, 0.8) + go(4.15, 0.8) - 2 * go(at(1, -0.4), 0.85) + go(at(1, 2.04), 0.75) + go(at(1, 4.12), 0.76);
      if (state.sel != null && state.focus == null) q = sel;
      halo(1372, 552, 270, '#6da5ff');
      rise('한 가지 소식,', 94, 305, 92, WHT, 0.02);
      rise('세 가지 형식.', 94, 417, 102, AZ, 0.18);
      const tabs = [
        ['12.03', '크로스뷰', '비교해 읽기'],
        ['12.05', '오늘의 존투', '43초 쇼츠'],
        ['12.08', '오늘의 충북', '아침 브리핑'],
      ];
      for (let i = 0; i < 3; i++) {
        let y = 502 + i * 116,
          p = C(1 - Math.abs(q - i));
        box(96, y, 743, 105, p > 0.5 ? BLUE : '#ffffff0c', 14);
        txt(tabs[i][0], 127, y + 66, 30, p > 0.5 ? WHT : GREY, 6);
        txt(tabs[i][1], 259, y + 69, 44, WHT, 8);
        txt(tabs[i][2], 796, y + 65, 28, p > 0.5 ? WHT : GREY, 6, 'right');
      }
      for (const i of [0, 1, 2].sort((a, b) => Math.abs(b - q) - Math.abs(a - q))) {
        const p = C(1 - Math.abs(q - i)),
          vx = i - q,
          offset = vx * (244 - 50 * Math.abs(vx));
        let u = sp(t - 0.1 - i * 0.1, 1.01, 0.37);
        let x = 1370 + offset + (i - 1) * 132 * (1 - p) + 710 * (1 - u);
        let y = 544 + 80 * (1 - p) + 9 * Math.sin(t * 1.3 + i * 1.4);
        phone(['cv', 'short', 'ep'][i], x, y, 308 + 70 * p, vx * 0.102 - 0.027 * p);
      }
      source('mbcok.com   ·   YouTube @zone2official', true, 897);
    },
    desk() {
      widephoto('desk', 1.095, 0.71);
      eye('두 편집국의 협업', 105, 275);
      rise('수집은 자동으로 하지만', 95, 447, 93, WHT, 0.1, 1070);
      rise('공개는 사람이 합니다.', 95, 598, 105, '#ffb885', 0.43, 1080);
      let a = at(2);
      const rows = [
        ['매시간 수집', '여명거리'],
        ['AI 분석·대본', '여명거리'],
        ['편집 검수', '양사 편집국'],
      ];
      for (let i = 0; i < 3; i++) {
        let s = out(at(i, -0.18), 0.7);
        alpha(s, () => {
          const x = 102 + i * 304;
          box(x, 695, 273 * s, 4, i === 2 ? SUN : WHT);
          txt(rows[i][0], x, 776, 44, WHT, 8);
          txt(rows[i][1], x, 832, 28, '#e4e9f0', 6);
        });
      }
      txt('서비스 화면·사용자 경험    무피', 102, 904, 26, '#dce5ed', 6);
    },
    ops() {
      bg(P);
      top('정식 운영 첫 37일', '여명거리 운영 DB      /      2026. 11. 01 ~ 12. 07');
      rise('첫 37일, 사람이 확인한 52건', 95, 272, 86, K, 0.05);
      const cut = [at(1, -0.18), at(1, 2.6), at(3, -0.05)],
        sel = state.sel ?? (t < cut[1] ? 0 : t < cut[2] ? 1 : 2);
      const rows = [
        ['자료 수집', '1시간마다', 2664, '회'],
        ['온도계 갱신', '15분마다', 3541, '회'],
        ['편집국 검수', '37편 + 15쌍', 52, '건'],
      ];
      for (let i = 0; i < 3; i++) {
        const active = sel === i,
          y = 344 + 185 * i,
          col = active ? WHT : K;
        const x = 96 + (1 - expo(0.2 + i * 0.12, 0.87)) * -850;
        box(x, y, 1014, 170, active ? BLUE : '#e5e7ec', 13);
        txt('0' + (i + 1), x + 33, y + 54, 25, active ? SKY : SUB, 7);
        txt(rows[i][0], x + 116, y + 73, 49, col);
        txt(rows[i][1], x + 118, y + 125, 30, active ? SKY : SUB, 6);
        const n = count(rows[i][2], cut[i], 1.3);
        txt(
          t < cut[i] ? '' : fmt(n) + rows[i][3],
          x + 960,
          y + 111,
          t < cut[i] ? 34 : 71,
          t < cut[i] ? '#7b8699' : col,
          8,
          'right',
        );
        if (t < cut[i]) {
          box(x + 674, y + 30, 320, 105, active ? BLUE : '#e5e7ec');
          for (let j = 0; j < 3; j++)
            circle(x + 862 + j * 24, y + 85, 5 + 2 * Math.sin(t * 3 + j), active ? WHT : '#9faaba');
        }
      }
      const x = 1487;
      box(1140, 344, 686, 540, K, 16);
      if (sel === 2) {
        let q = state.sel != null ? 1 : out(at(3, -0.1), 1);
        alpha(q, () => {
          txt('편집국이 확인한 콘텐츠', x, 451, 37, WHT, 7, 'center');
          txt('37 + 15', x, 621, 119, LIME, 9, 'center');
          txt('팟캐스트 37편  ·  크로스뷰 15쌍', x, 717, 35, WHT, 7, 'center');
          box(1240, 782, 490 * q, 4, LIME);
        });
      } else {
        let start = sel ? cut[1] : cut[0];
        let p = state.sel != null ? 1 : go(start, 1.48);
        arc(x, 591, 163, '#243243', 25);
        if (p > 0) arc(x, 591, 163, sel ? '#ff8568' : AZ, 25, -PI * 0.5, -PI * 0.5 + T * p);
        alpha(0.68 + 0.32 * p, () => txt('100%', x, 626, 94, WHT, 9, 'center'));
        txt(sel ? '갱신 성공률' : '수집 성공률', x, 831, 33, WHT, 7, 'center');
        for (let k = 0; k < 3; k++)
          circle(
            x + Math.sin(t * 1.1 + k * 2.094) * 194,
            591 + Math.cos(t * 1.1 + k * 2.094) * 194,
            5,
            k ? AZ : SUN,
          );
      }
    },
    goals() {
      bg('#e9eeff');
      top('목표와 실적', '시범 운영 평가     /     2026년 11월 공개 회차');
      const z = state.sel ?? (t < at(2, -0.32) ? 0 : 1);
      const p = state.focus ?? (state.sel != null ? z : go(at(2, -0.38), 0.82));
      for (let l = 0; l < 2; l++) {
        let v = l ? p : 1 - p;
        if (v < 0.001) continue;
        clip(l ? 1920 * (1 - p) : 0, 143, l ? 1920 * p : 1920 * (1 - p), 785, () => {
          if (l) box(0, 142, W, 794, '#e9eeff');
          let a = state.sel != null ? -0.7 : l ? at(2, -0.06) : 0.2;
          let fac = l ? 2.5 : 82.4;
          let r = out(a + 0.35, 1.63);
          let sx = 97 + (l ? 95 : -95) * (1 - v);
          txt(l ? '11월 팟캐스트 발행' : '시범 평가   /   기사 매칭', sx, 275, 59, K, 8);
          const val = (Math.round(r * fac * 10) / 10).toFixed(1);
          figure(val, l ? '배' : '%', sx - 8, 566, 231, BLUE, 642);
          txt(l ? '월 12편 목표를 넘어' : '목표 70%를 넘어', sx, 692, 54, K, 8);
          txt(
            l ? '한 달에 30편을 발행했습니다.' : '같은 사안의 보도를 찾았습니다.',
            sx,
            764,
            49,
            K,
            7,
            'left',
            788,
          );
          const X = 944;
          const maxH = 434;
          for (let i = 0; i < 2; i++) {
            let k = go(a + 0.1 + i * 0.35, 1.18),
              h = (l ? [12 / 32, 30 / 32] : [0.7, 0.824])[i] * maxH * k,
              xx = X + 46 + 395 * i;
            box(xx, 752 - h, 345, h, i ? BLUE : '#b5c5ed', 12);
            let val = l ? ['12편', '30편'][i] : ['70%', '82.4%'][i];
            alpha(k, () => txt(val, xx + 172, 718 - h, 65, i ? BLUE : K, 9, 'center'));
            txt(i ? (l ? '11월 실적' : '시범 결과') : '목표', xx + 172, 815, 33, K, 7, 'center');
          }
          box(X + 12, 752, 817, 3, K);
          source(
            l
              ? '2026. 11. 01 ~ 11. 30   ·   「오늘의 충북」 발행 기록'
              : '시범 운영   ·   수동 정답 50쌍 기준 Precision@5',
            false,
            899,
            sx,
          );
        });
      }
    },
    clock() {
      bg('#081125');
      top('오늘의 충북', 'mbcok.com/podcast     /     공개 회차 기록', true);
      let p = go(at(2, -0.42), 0.96);
      halo(1447, 536, 213, '#386cf2');
      for (let i = 0; i < 137; i++) {
        let a = -PI / 2 + (i * T) / 137,
          len = i % 7 === 0 ? 43 : 23;
        let on = i < 137 * go(0.48, 3);
        line(
          [
            [1447 + 300 * Math.cos(a), 530 + 300 * Math.sin(a)],
            [1447 + (300 + len) * Math.cos(a), 530 + (300 + len) * Math.sin(a)],
          ],
          on ? (i % 7 === 0 ? LIME : AZ) : '#28374f',
          5,
        );
      }
      let rot = t * 0.37 - 1.3;
      circle(1447 + 358 * Math.cos(rot), 530 + 358 * Math.sin(rot), 10, LIME);
      phone('ep', 1447, 538 + Math.sin(t * 0.85) * 7, 344, 0.034 * Math.sin(t * 0.7));
      rise('매일 아침 한 편씩', 98, 300, 74, WHT, 0.16);
      let n = state.sel ?? (p > 0.5 ? 1 : 0);
      alpha(n ? 1 : 1, () => {
        figure(
          n ? fmt(137 + count(21, state.sel != null ? -2 : at(2, -0.03), 1.35)) : fmt(count(137, 0.44, 2.4)),
          n ? '편 발행' : '일 연속',
          86,
          580,
          245,
          n ? LIME : AZ,
          580,
        );
        txt(n ? '7월 2일 ~ 12월 16일   ·   누적' : '8월 2일 ~ 12월 16일   ·   연속 발행', 103, 670, 43, WHT, 7);
        wave(104, 775, 829, 114, 0.2 + 0.8 * ph, AZ);
        txt(
          n ? '시범 112편  +  정식 46편' : '누적 158편    ·    11월 30편 발행    /    목표 월 12편',
          105,
          890,
          33,
          '#c2d1ed',
          7,
        );
      });
    },
    days() {
      bg(P);
      top('크로스뷰 발행 기록', '공개일 기준     /     시범 마지막 46일과 정식 첫 46일');
      const q = go(at(3, -0.45), 0.86);
      rise('새 크로스뷰가 나온 날', 93, 270, 83, K, 0.03);
      if (q < 1)
        alpha(1 - q, () => {
          txt('4일', 1380, 275, 101, BLUE, 9, 'right');
          txt('→', 1465, 265, 72, K, 6, 'center');
          txt('10일', 1815, 275, 107, '#df4b25', 9, 'right');
        });
      alpha(q, () => {
        txt('누적 공개', 1436, 262, 42, SUB, 7, 'right');
        txt('190쌍', 1819, 276, 108, BLUE, 9, 'right');
      });
      for (let l = 0; l < 2; l++) {
        const y = 386 + l * 252,
          col = l ? '#db4828' : BLUE,
          st = l ? at(1, 1.77) : 0.65;
        txt(l ? '정식 운영' : '시범 운영', 100, y, 39, col);
        txt(l ? '11.01 ~ 12.16' : '09.16 ~ 10.31', 317, y, 32, SUB, 6);
        txt(l ? '10일    /    25쌍' : '4일    /    16쌍', 1810, y, 36, col, 8, 'right');
        for (let k = 0; k < 46; k++) {
          let id = l * 46 + k,
            d = B.D[id],
            x = 103 + (k % 23) * 74.9,
            yy = y + 24 + Math.floor(k / 23) * 73;
          let u = out(st + k * 0.035, 0.48),
            on = d.c.length > 0;
          const chosen = state.day === id;
          tr(x + 33, yy + 32, u, 0, () => {
            box(-33, -32, 66, 64, chosen ? K : on ? col : '#dfe3e9', 11);
            txt(d.d.slice(-2), 0, 10, 28, chosen || on ? WHT : '#505868', 7, 'center');
            if (on) {
              let p = (t * 0.4 + k * 0.13) % 1;
              alpha(0.65 * (1 - p), () => arc(0, 0, 24 + 18 * p, WHT, 2));
            }
          });
        }
      }
      let chosen = B.D[state.day];
      if (chosen)
        txt(
          chosen.d.replace('-', '.') +
            '     오늘의 충북 1편    ·    크로스뷰 ' +
            chosen.c.length +
            '쌍      /      ' +
            (chosen.c[0] || chosen.p),
          100,
          898,
          30,
          K,
          7,
          'left',
          1690,
        );
      else {
        box(102, 875, 22, 22, BLUE, 4);
        box(132, 875, 22, 22, '#db4828', 4);
        txt('색칠한 날짜는 새 비교 기사를 한 쌍 이상 공개한 날입니다.', 175, 897, 28, SUB, 6);
        txt('2026. 12. 16 기준', 1811, 896, 26, SUB, 6, 'right');
      }
    },
    shorts() {
      bg('#101011');
      top('오늘의 존투', 'YouTube   /   @zone2official     ·     12월 17일 오전 공개 집계', true);
      const q = out(0.15, 1.45);
      rise('쇼츠', 97, 278, 70, WHT, 0.12);
      txt('43편', 312, 284, 99, '#ff7354', 9);
      txt('누적 조회수', 1010, 279, 48, GREY, 7, 'right');
      const n = fmt(4853 + count(230, at(1, -0.86), 1.64));
      if (t < at(1, -0.86)) txt('12.17 기준', 1818, 281, 71, WHT, 8, 'right');
      else txt(n + '회', 1818, 290, 131, WHT, 9, 'right', 760);
      let cw = 1722,
        src = I.cards,
        ratio = src.height / src.width;
      clip(
        101,
        331,
        cw,
        443,
        () => {
          for (let i = 0; i < 5; i++) {
            let p = out(0.35 + i * 0.12, 0.89);
            clip(101 + (i * cw) / 5, 331, cw / 5, 442, () => {
              const zoom = 0.678 + 0.005 * ph;
              let mid = ((i + 0.5) * cw) / 5;
              tr(101 + mid, 549 + 468 * (1 - p), zoom, 0, () => {
                clip(-cw / 10, (-cw * ratio) / 2, cw / 5, cw * ratio, () =>
                  img('cards', -mid, (-cw * ratio) / 2, cw),
                );
              });
            });
          }
        },
        11,
      );
      const idx = state.index ?? Y.findIndex((y) => y.v === 986);
      let Bx = 101,
        Yb = 864,
        step = cw / Y.length;
      for (let [i, z] of Y.entries()) {
        let p = out(1.64 + i * 0.042, 0.73);
        let h = (4 + z.v * 0.074) * p;
        box(Bx + step * i, Yb - h, step - 7, h, i === idx ? '#fd6b50' : i < 6 ? '#9aabee' : '#e5e8ef', 3);
      }
      box(99, Yb + 4, 1727, 2, '#ffffff47');
      if (state.index == null) {
        txt('인기순 화면 발췌    /    아래 막대는 공개일 순', 102, 915, 26, GREY, 6);
        txt('12.06    중부고속도로 확장    /    986회로 43편 중 최다 조회', 1821, 915, 27, '#e5eaf3', 7, 'right');
      } else {
        const a = Y[idx];
        txt(a.d.replace('-', '.') + '     ' + a.t, 102, 912, 30, WHT, 7, 'left', 1390);
        txt(fmt(a.v) + '회', 1818, 915, 35, '#ff816f', 9, 'right');
      }
    },
    rise() {
      bg('#101011');
      top('YouTube Studio   /   채널 분석', '직전 기간 비교    ·    28일씩    /    2026. 12. 17 확인', true);
      const n = B.n;
      rise('썸네일 노출수', 94, 275, 91, WHT, 0.1);
      let p = go(at(2, -0.64), 0.9),
        v = go(at(3, -0.92), 0.8);
      let show = state.sel ?? (t < at(1, -0.46) ? 0 : 1);
      if (state.sel != null) {
        p = v = 1;
      }
      const z1 = '#c17afb',
        z2 = '#50c1dc';
      alpha(1 - v, () => {
        txt('이전 28일과 비교', 1815, 260, 46, GREY, 7, 'right');
      });
      alpha(v, () => {
        txt('+904회', 1323, 251, 44, LIME, 7, 'right');
        txt('+38.1%', 1817, 277, 111, LIME, 9, 'right');
      });
      let k = show ? 'bars' : 'yt';
      let y = 320,
        w = 1728,
        h = 498.6;
      clip(96, y, w, h, () => {
        img(k, 96, y, w);
        if (show && state.sel == null) {
          alpha(0.35 * (1 - p), () => box(96, y + 354, w / 2, 145, '#131313'));
          let boxX = L(960, 96, p);
          box(boxX, y + h - 5, 861, 5, p < 0.5 ? z1 : z2);
        }
      });
      box(96, 319, w, 2, '#363636');
      circle(115, 881, 11, z2);
      txt('11.18 ~ 12.15', 145, 892, 32, WHT, 6);
      txt('3,278회', 431, 897, 45, z2, 9);
      circle(979, 881, 11, z1);
      txt('10.21 ~ 11.17', 1007, 892, 32, WHT, 6);
      txt('2,374회', 1295, 897, 45, z1, 9);
      txt('Studio 원본', 1819, 892, 26, GREY, 6, 'right');
      tap(1631, 776, at(1, 0.36), z1);
      tap(822, 776, at(2, 0.46), z2);
    },
    local() {
      bg('#092fbe');
      top('시범 운영 피드백', 'MBC충북 · 옥천신문       /       서비스 개선 사례', true);
      let p = state.sel ?? go(at(2, -0.81), 1);
      if (p < 1)
        alpha(1 - p, () => {
          rise('화면 개선 의견', 98, 294, 74, WHT, 0.02);
          let v = count(13, at(1, -0.8), 2.82);
          figure('13', '건 접수', 87, 605, 301, WHT, 510);
          rise('13건 모두 반영', 101, 763, 88, LIME, at(1, 0.92));
          txt('시범 운영에서 접수한 화면별 의견 기준', 107, 872, 31, '#cbd8fe', 6);
          for (let i = 0; i < 13; i++) {
            let x = 981 + (i % 5) * 168,
              y = 318 + Math.floor(i / 5) * 179;
            let k = sp(t - 0.52 - i * 0.092, 1, 0.48),
              z = go(at(1, -0.96) + i * 0.19, 0.43);
            tr(x + 68, y + 40, k * (1 + 0.027 * Math.sin(t * 2 + i * 0.5)), 0.015 * Math.sin(t + i), () => {
              circle(0, 0, 69, z > 0.3 ? LIME : '#ffffff22');
              if (z < 0.27) txt(String(i + 1).padStart(2, '0'), 0, 15, 39, WHT, 7, 'center');
              if (z > 0.05) {
                line(
                  [
                    [-28, 1],
                    [-8 * z, 20 * z],
                    [28 * z, -21 * z],
                  ],
                  K,
                  11,
                );
              }
            });
          }
          alpha(go(at(1, 2.2), 0.44), () => txt('13 / 13', 1763, 760, 57, WHT, 8, 'right'));
        });
      if (p > 0.001)
        alpha(p, () => {
          tr(0, 0, 1, 0, () => {
            const x = 99 - 120 * (1 - p);
            txt('옥천신문의 제안', x, 330, 49, SKY, 7);
            txt('군청 공고를', x - 4, 510, 125, WHT, 9);
            txt('마감일 순으로.', x - 5, 656, 131, LIME, 9);
            txt('주민이 필요한 날짜부터 확인할 수 있게', x, 798, 45, WHT, 6);
            halo(1458, 538, 235, '#7ba8ff');
            phone('notice', 1458 + 620 * (1 - p), 541 + 7 * Math.sin(t), 364, 0.026 * Math.sin(t * 0.9));
            source('옥천 공고    /    mbcok.com/notices', true, 899);
          });
        });
    },
    archive() {
      bg(P);
      top('옥천군청 공고', '여명거리 운영 DB     /     2026. 12. 07 누적');
      const k = state.sel ?? 5,
        e = A[k];
      let a = go(0.62, 2.2);
      let b = go(2.56, 2.9);
      txt(e.label, 102, 279, 54, K, 8);
      let countN = state.sel != null ? e.a : Math.round(e.b * a + e.d * b);
      figure(fmt(countN), e.unit, 92, 532, 204, BLUE, 860);
      box(104, 608, 886, 47, '#d8dde6', 10);
      let bar = (886 * e.b) / e.a;
      box(104, 608, bar * a, 47, BLUE, 7);
      box(104 + bar, 608, (886 - bar) * b, 47, SUN, 7);
      circle(118, 731, 12, BLUE);
      txt('10월 말', 149, 742, 35, SUB, 6);
      txt(fmt(e.b) + e.unit, 992, 747, 50, K, 8, 'right');
      circle(118, 821, 12, SUN);
      txt('정식 운영 37일간 추가', 149, 832, 35, SUB, 6);
      txt('+' + fmt(e.d) + e.unit, 992, 837, 50, K, 8, 'right');
      if (k === 5) {
        let p = go(at(1, -0.6), 1.1);
        tr(1460, 540, 1, 0, () => {
          circle(0, 0, 323 + Math.sin(t) * 8, '#ffe4c9');
          phone('notice', -62 * p, 0, 367 + 22 * p, -0.04 + 0.035 * p);
          if (p > 0.04)
            alpha(p, () => {
              for (let [i, s] of ['채용공고', '입법예고'].entries()) {
                let x = -21 + 176 * (1 - sp(t - at(1) - i * 1.4, 0.85));
                let y = -174 + i * 144;
                alpha(go(at(1, i * 1.4), 0.4), () => {
                  box(x, y, 332, 104, i ? BLUE : K, 14);
                  txt(s, x + 166, y + 69, 44, WHT, 8, 'center');
                });
              }
            });
        });
      } else {
        for (let i = 0; i < A.length; i++) {
          let y = 202 + i * 85;
          box(1100, y, 724, 76, i === k ? BLUE : '#dfe3eb', 9);
          txt(A[i].label, 1123, y + 52, 32, i === k ? WHT : K, 7);
          txt(fmt(A[i].a) + A[i].unit, 1786, y + 52, 35, i === k ? WHT : K, 8, 'right');
        }
      }
    },
    plan() {
      bg('#091229');
      top('2년 차 제안', '현재 서비스와 다음 단계', true);
      rise('다시 찾아올 이유를 만듭니다.', 95, 275, 85, WHT, 0.06);
      const d = [
        ['아침', '쇼츠와 팟캐스트', '운영 중', 'short'],
        ['낮', '기사 아래 두 시선', '위젯 확대 계획', 'cv'],
        ['관심 이슈', '온도 변화 알림', '도입 계획', 'heat'],
        ['마감 전', '공고 알림', '도입 계획', 'notice'],
      ];
      const a = [0.27, at(1, 1.92), at(2, -0.38), at(2, 1.62)],
        s =
          state.sel ??
          Math.max(
            0,
            a.findLastIndex((y) => y <= t),
          );
      const tx = state.focus ?? (state.sel != null ? s : go(a[1], 0.68) + go(a[2], 0.68) + go(a[3], 0.68));
      for (let i = 0; i < 4; i++) {
        const y = 345 + 134 * i,
          z = out(0.38 + 0.11 * i, 0.74),
          on = i === s,
          fg = on ? K : WHT;
        alpha(z, () => {
          let x = 97 - 340 * (1 - z);
          box(x, y, 1020, 118, on ? LIME : '#172545', 16);
          txt(d[i][0], x + 32, y + 75, 34, on ? '#314119' : SKY, 7);
          txt(d[i][1], x + 245, y + 78, 46, fg, 8);
          txt(d[i][2], x + 977, y + 72, 27, on ? K : GREY, 7, 'right');
        });
      }
      halo(1494, 575, 238, '#518aff');
      for (let i = 0; i < 4; i++) {
        const k = i - tx,
          z = C(1 - Math.abs(k));
        alpha(z, () =>
          phone(
            d[i][3],
            1485 + 282 * k,
            564 + 28 * (1 - z) + 7 * Math.sin(t * 0.85),
            332 + 27 * z,
            k * 0.12 + 0.025,
          ),
        );
      }
      if (s >= 2) {
        let v = state.sel != null ? 1 : out(a[s] + 0.32, 0.74);
        alpha(v, () => {
          let y = 608 + 85 * (1 - v);
          box(1189, y, 590, 141, '#fafbff', 23);
          txt('2년 차 제안    /    알림 예시', 1220, y + 47, 25, BLUE, 7);
          txt(s === 2 ? '관심 이슈의 온도가 달라졌어요' : '관심 공고 마감이 다가왔어요', 1220, y + 103, 37, K, 8);
        });
      }
    },
  };
  function compose(i, u, a) {
    state = a;
    j = i;
    D = S[j];
    t = Math.max(0, Math.min(u, D.d));
    ph = C(t / D.d);
    scenes[D.id]();
    if (state.turn) turnStrip(info[j], state.turn);
    if (!state.clean) floorRail(j + 1);
  }
  return (j, u, a = {}) => {
    c.globalAlpha = 1;
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = 'high';
    compose(j, u, a);
  };
}
if (typeof module !== 'undefined') module.exports = makeScene;
(() => {
  'use strict';
  if (!isLive) return;
  const edition = isShort ? '짧은판' : '기본판';
  const totalLabel = isShort ? shortTime : liveTime;
  document.title = 'ZONE-2 | 성과나눔회 대화형 v7 · 존투 ' + edition;
  const $ = (k) => document.getElementById(k),
    st = $('stage'),
    view = $('view'),
    dlg = $('dlg'),
    body = $('body'),
    media = { 1: $('pod'), 9: $('short') },
    I = { clip: media[9] },
    ctx = view.getContext('2d'),
    last = document.createElement('canvas');
  $('front').onclick = () => {
    freeze();
    openMode('');
  };
  $('variant').textContent = isShort ? '기본판으로' : '짧은판으로';
  $('variant').onclick = () => {
    freeze();
    openMode(isShort ? 'live' : 'short');
  };
  media[1].src = isShort ? 'media/audio-bus-short-v7.mp3' : 'media/audio-bus-live-v7.mp3';
  media[9].src = 'media/video-shorts-v5.mp4';
  for (const [i, slide] of info.entries()) {
    if (slide.ask) media[i] = new Audio(slide.src);
    if (media[i]) media[i].onended = () => {
      if (q === i && media[i].ended) handOver();
    };
  }
  last.width = 1920;
  last.height = 1080;
  const mm = (s) =>
    String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  let q = -1,
    start = 0,
    gen = 0,
    draw,
    opts = {},
    uiTimer,
    toastTimer,
    drag,
    was = false,
    lastAt = 0,
    handed = false,
    sub = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const name = () => info[q].id,
    snd = () => media[q],
    flip = {
      ops: ['자료 수집', '온도계', '검수'],
      goals: ['시범 매칭', '11월 발행'],
      format: ['크로스뷰', '쇼츠', '아침 방송'],
      clock: ['연속 발행', '누적 발행'],
      cross: ['MBC충북', '나란히', '옥천신문'],
      local: ['의견 반영', '군청 공고'],
      rise: ['일별', '합계'],
      plan: ['아침', '낮', '이슈 알림', '공고 알림'],
    };
  const ex = {
    cross: 'pair',
    format: 'cv',
    clock: 'ep',
    shorts: 'top',
    rise: 'bars',
    archive: 'notice',
    local: 'notice',
    close: 'qr',
  };
  const wake = (ms = 2700) => {
    st.classList.remove('idle');
    clearTimeout(uiTimer);
    uiTimer = setTimeout(() => {
      if (st.contains(document.activeElement) && document.activeElement.tagName === 'BUTTON')
        document.activeElement.blur();
      st.classList.add('idle');
    }, ms);
  };
  function toast(s) {
    $('hint').textContent = s;
    $('hint').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($('hint').hidden = true), 1600);
  }
  function freeze() {
    for (const m of Object.values(media)) {
      m.pause();
      if (m.currentTime) m.currentTime = 0;
    }
    gen++;
    $('blocked').hidden = true;
    $('hint').hidden = true;
  }
  // 녹음이 끝나거나 발표자가 직접 받으면 다음 조작까지 같은 장에 머문다.
  function handOver() {
    gen++;
    snd().pause();
    handed = true;
    $('blocked').hidden = true;
    $('hint').hidden = true;
    bar();
    paint(performance.now());
  }
  function play(reset = false) {
    let m = snd();
    if (!m) return;
    const gid = ++gen;
    if (reset || m.ended || handed) m.currentTime = 0;
    if (handed) {
      handed = false;
      bar();
    }
    $('blocked').hidden = true;
    m.play().catch((error) => {
      // 재생 준비 중 노트나 일시정지로 멈춘 경우에는 음성 차단 안내가 필요 없습니다.
      if (error.name !== 'AbortError' && gid === gen && m === snd()) {
        $('blocked').textContent = '소리 켜고 재생';
        $('blocked').hidden = false;
        wake();
      }
    });
  }
  function toggle() {
    let m = snd();
    if (!m) return;
    if (m.paused) play();
    else {
      m.pause();
      toast('일시정지   /   P 계속 듣기');
    }
    wake(1500);
  }
  function button(s, fn, on = false) {
    let b = document.createElement('button');
    b.textContent = s;
    b.onclick = () => {
      fn();
      b.blur();
    };
    if (on) b.className = 'sel';
    $('modes').appendChild(b);
    return b;
  }
  function bar() {
    const n = name(),
      m = snd();
    $('pos').textContent = String(q + 1).padStart(2, '0') + ' / 16';
    $('prev').disabled = q === 0;
    $('next').disabled = q === 15;
    $('big').hidden = !ex[n];
    $('modes').replaceChildren();
    const slide = info[q];
    st.classList.toggle('dialogue', !!(m || slide.cue));
    $('speaker').textContent = !m ? '국장님 설명' : handed
      ? '국장님 차례 · ' + slide.reply
      : slide.ask ? '존투 질문 · ' + slide.ask : '녹음 재생 · ' + slide.audio + '초 뒤 국장님 차례';
    $('count').textContent = m ? '' : q === 0 ? '존투 ' + edition + ' · ' + totalLabel : '국장님 설명';
    if (m && !handed) {
      button('일시정지', toggle).id = 'hold';
      button('다시 듣기', () => play(true));
      if (!slide.ask) button(sub ? '자막 끄기' : '자막 켜기', () => {
        sub = !sub;
        bar();
      });
      button('바로 답하기', handOver);
      return;
    }
    if (m) {
      button('다시 듣기', () => play(true));
      $('count').textContent = '국장님 차례';
    }
    if (flip[n])
      flip[n].forEach((label, i) =>
        button(
          label,
          () => {
            opts.sel = i;
            if (n === 'cross') opts.mix = [0.68, 0.5, 0.32][i];
            bar();
            paint(performance.now());
            wake();
          },
          i === (opts.sel ?? 1),
        ),
      );
    if (n === 'shorts')
      button('43편 조회수', () =>
        rows(
          '공개 쇼츠 43편 · 12월 17일',
          base.Y.map((v) => [v.d, v.t, v.v + '회']),
        ),
      );
    if (n === 'archive')
      button('운영 기록', () =>
        rows(
          '운영 DB · 12월 7일 누적',
          base.A.map((v) => [v.label, '10월 말 ' + v.b + '  /  이후 +' + v.d, v.a + v.unit]),
        ),
      );
    if (n === 'days')
      button('발행일 보기', () =>
        rows(
          '크로스뷰 발행일',
          base.D.filter((v) => v.c.length).map((v) => [v.d, v.c.join(' · '), v.c.length + '쌍']),
        ),
      );
  }
  function go(i) {
    if (i < 0 || i >= info.length) return;
    let from = q;
    if (from >= 0) last.getContext('2d').drawImage(view, 0, 0);
    was = false;
    if (dlg.open) dlg.close();
    freeze();
    q = i;
    handed = false;
    start = performance.now();
    opts = { sel: base.S[q].sel };
    if (name() === 'cross') {
      opts.mix = 0.5;
      opts.sel = 1;
    }
    view.setAttribute('aria-label', info[q].title);
    bar();
    if (snd()) play(true);
    if (document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
    if (from < 0) wake(5100);
    else {
      clearTimeout(uiTimer);
      st.classList.add('idle');
    }
    paint(start);
  }
  function paint(now) {
    let u = (now - start) / 1000,
      m = snd(),
      b = base.S[q],
      slide = info[q],
      timed = m && !slide.ask,
      t = timed ? (handed ? slide.audio : m.currentTime) : Math.min(b.d - 0.09, u * (b.d / 2.36) + 0.14);
    if (!timed && (reduce || handed)) t = b.d - 0.09;
    if (m && !handed) {
      const l = m.ended ? '다시 듣기' : m.paused ? '계속 듣기' : '일시정지';
      if ($('hold').textContent !== l) $('hold').textContent = l;
      const cc = mm(m.currentTime) + ' / ' + mm(slide.audio);
      if ($('count').textContent !== cc) $('count').textContent = cc;
    }
    const turn = handed ? 'reply' : slide.ask ? 'ask' : slide.cue ? 'cue' : '';
    draw(q, t, { ...opts, sub, turn });
    if (!reduce && q > 0 && u < 0.38) {
      let k = Motion.ease(u / 0.38);
      const w = Math.floor((1 - k) * 1920);
      if (w > 0) {
        ctx.drawImage(last, 1920 - w, 0, w, 1080, 1920 - w, 0, w, 1080);
        ctx.fillStyle = q % 2 ? '#d4fe5c' : '#fc7743';
        ctx.fillRect(1920 - w, 0, 10, 1080);
      }
    }
  }
  function tick(n) {
    if (!dlg.open && n - lastAt > 31) {
      // 노트나 비활성 탭에서 돌아왔을 때도 마지막 전환 프레임을 그린다.
      if ((snd() && !handed) || lastAt < start + 2750 || drag) paint(n);
      lastAt = n;
    }
    requestAnimationFrame(tick);
  }
  function open(title) {
    if (!dlg.open) {
      was = !!snd() && !snd().paused;
      if (was) snd().pause();
    }
    $('title').textContent = title;
    body.replaceChildren();
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  function close() {
    dlg.close();
    if (was) play();
    was = false;
    view.focus({ preventScroll: true });
  }
  function text(el, s, cl = '') {
    let a = document.createElement(el);
    a.textContent = s;
    a.className = cl;
    body.appendChild(a);
    return a;
  }
  function rows(title, arr) {
    open(title);
    const tb = document.createElement('table');
    for (let row of arr) {
      let tr = tb.insertRow();
      for (let str of row) tr.insertCell().textContent = str;
    }
    body.append(tb);
  }
  function toc() {
    open('발표 순서 · 존투 ' + edition + ' / ' + totalLabel);
    const g = document.createElement('div');
    g.id = 'toc';
    for (let [i, a] of info.entries()) {
      const b = document.createElement('button');
      b.innerHTML = '<b>' + String(i + 1).padStart(2, '0') + '</b>';
      b.append(a.title);
      let sm = document.createElement('small');
      sm.textContent =
        a.audio ? '녹음 ' + a.audio + '초 → 국장님 ' + (a.d - a.audio) + '초' : '국장님 ' + a.d + '초';
      b.append(sm);
      b.onclick = () => go(i);
      if (media[i]) b.className = 'hot';
      b.setAttribute('aria-current', String(i === q));
      g.append(b);
    }
    body.append(g);
  }
  function note() {
    let a = info[q];
    open(a.num + '장   /   ' + a.title);
    text('b', mm(a.start) + ' ~ ' + mm(a.start + a.d) + '    ·    ' + a.who);
    if (a.ask) text('p', '존투   “' + a.ask + '”');
    if (a.audio) {
      text('p', '녹음 종료 · 이 장 ' + mm(a.audio) + ' / 발표 ' + mm(a.start + a.audio) + '부터 국장님', 'muted');
      text('p', '국장님 차례   “' + a.reply + '”', 'cue');
      text('p', a.ask ? a.say.slice(a.reply.length).trim() : '답하신 뒤 다음 장으로 넘기세요.');
      if (!a.ask) text('p', '녹음 내용   /   ' + a.say, 'muted');
    } else text('p', a.say);
    if (a.cue) text('p', '설명 끝에   “' + a.cue + '”   →   한 장 넘기기', 'cue');
    else if (a.num === 16) text('p', '이 장에서 인사하고 마칩니다.', 'muted');
    else if (a.ask || info[q + 1]?.ask)
      text('p', '설명을 마친 뒤 한 장 넘기세요.' + (info[q + 1]?.ask ? ' 다음 장은 존투가 먼저 묻습니다.' : ''), 'muted');
  }
  function help() {
    open('대화형 진행 · 존투 ' + edition + ' / ' + totalLabel);
    text('b', '녹음이 끝나고 연두색 ‘국장님 차례’가 뜨면 표시된 첫마디로 답하세요.');
    text('p', '첫 장은 국장님이 시작합니다. 1·9장에서는 설명을 마친 뒤 하단 질문을 읽고 한 장 넘기세요. 5·8·13·16장은 존투가 먼저 묻습니다. 시간은 권장값입니다. 녹음은 마이크를 듣지 않으며, 직접 넘기기 전까지 다음 장으로 넘어가지 않습니다.');
    for (const a of info.filter(s => s.audio)) {
      text('b', a.num + '장   “' + (a.ask || base.sub[a.num].at(-1)[1]) + '”');
      text('p', '이 장 ' + a.audio + '초 후   “' + a.reply + '”  ·  ' + (a.num === 16 ? '마무리' : a.ask ? '이어서 설명' : '답하고 한 장 넘김'));
    }
    text('p', '나머지 장은 바로 설명하세요. ‘바로 답하기’는 녹음만 멈춥니다. 장을 떠나면 소리가 멈추고, 다시 들어가면 처음부터 재생됩니다.\n← →  이전·다음    /    스페이스  다음 장    /    F  전체 화면    /    M  목차    /    N  공개 화면에 대본 표시\nP  일시정지·계속    /    R  다시 듣기    /    C  뉴스·쇼츠 자막    /    Esc  창 닫기', 'muted');
  }
  function zoom() {
    const n = name();
    let k = n === 'format' ? ['cv', 'short', 'ep'][opts.sel] : n === 'rise' ? (opts.sel ? 'bars' : 'yt') : ex[n];
    if (!k) return;
    open(info[q].title + '   /   원본');
    let i = new Image();
    i.src = sources[k];
    i.alt = info[q].title;
    i.onclick = () => i.classList.toggle('big');
    body.append(i);
  }
  function full() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (!document.documentElement.requestFullscreen) toast('가로 모드 또는 브라우저 전체 화면을 사용하세요.');
    else document.documentElement.requestFullscreen().catch(() => toast('브라우저 전체 화면을 사용하세요.'));
  }
  $('exit').onclick = close;
  dlg.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  dlg.onclick = (e) => {
    if (e.target === dlg) close();
  };
  $('blocked').onclick = () => play();
  $('prev').onclick = () => go(q - 1);
  $('next').onclick = () => go(q + 1);
  $('list').onclick = toc;
  $('note').onclick = note;
  $('full').onclick = full;
  $('big').onclick = zoom;
  $('help').onclick = help;
  window.addEventListener('keydown', (e) => {
    if (q < 0 || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    let k = e.key.toLowerCase();
    if (dlg.open) {
      if (k === 'n' || k === 'm') {
        e.preventDefault();
        close();
      }
      return;
    }
    if (e.target.tagName === 'BUTTON' && ['Enter', ' '].includes(e.key)) return;
    let fn = {
      ArrowRight: () => go(q + 1),
      PageDown: () => go(q + 1),
      ArrowDown: () => go(q + 1),
      Space: () => go(q + 1),
      Enter: () => go(q + 1),
      ArrowLeft: () => go(q - 1),
      ArrowUp: () => go(q - 1),
      PageUp: () => go(q - 1),
      Home: () => go(0),
      End: () => go(15),
      KeyN: note,
      KeyF: full,
      KeyM: toc,
      KeyP: toggle,
      KeyR: () => play(true),
      KeyC: () => {
        sub = !sub;
        bar();
        paint(performance.now());
      },
      KeyH: help,
      KeyZ: zoom,
    }[e.code];
    if (fn) {
      e.preventDefault();
      if (!e.repeat) fn();
    }
  });
  const xy = (e) => {
    let b = view.getBoundingClientRect();
    return [(e.clientX - b.x) / b.width, (e.clientY - b.y) / b.height];
  };
  view.onpointerdown = (e) => {
    if (q < 0 || e.button !== 0) return;
    let [x, y] = xy(e);
    drag = { x, y, split: name() === 'cross' && Math.abs(x - opts.mix) < 0.14 };
    view.setPointerCapture(e.pointerId);
  };
  view.onpointermove = (e) => {
    if (!drag) {
      if (xy(e)[1] > 0.83) wake();
      return;
    }
    if (drag.split) {
      opts.mix = Math.max(0.32, Math.min(0.68, xy(e)[0]));
      paint(performance.now());
    }
  };
  view.onpointerup = (e) => {
    if (!drag) return;
    let a = drag;
    drag = null;
    let [x, y] = xy(e);
    if (a.split) return;
    if (y > 0.925 && st.classList.contains('idle')) {
      wake();
      return;
    }
    if (Math.abs(x - a.x) > 0.07) {
      go(q + (x < a.x ? 1 : -1));
      return;
    }
    if (name() === 'shorts' && x > 0.052 && x < 0.95 && y > 0.72 && y < 0.82) {
      opts.index = Math.floor(((x - 0.052) / 0.898) * 43);
      paint(performance.now());
      return;
    }
    if (name() === 'rise' && x > 0.1 && x < 0.9 && y > 0.29 && y < 0.76) {
      zoom();
      return;
    }
    go(q + (x < 0.18 ? -1 : 1));
  };
  view.onpointercancel = () => (drag = null);
  $('reveal').onpointerenter = () => wake();
  st.querySelector('nav').onpointermove = () => wake();
  window.addEventListener('pagehide', freeze);
  (async () => {
    await Promise.all([
      ...Object.entries(sources).map(async ([k, url]) => {
        let i = new Image();
        i.src = url;
        await i.decode();
        I[k] = i;
      }),
      ...[5, 6, 7, 8, 9].map((k) => document.fonts.load('42px p' + k, '존투')),
    ]);
    draw = makeScene(view, I, base, Motion);
    $('loading').hidden = true;
    go(0);
    requestAnimationFrame(tick);
  })().catch((e) => {
    $('loading').textContent = '자료를 불러오지 못했습니다. Chrome으로 다시 열어 주세요.';
    console.error(e);
  });
})();
