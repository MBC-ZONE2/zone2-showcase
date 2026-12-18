// 05의 영상 재생용 장면과 내레이션. 현장 진행은 app.js의 v5를 사용합니다.
(() => {
  if (isLive) return;
  const files = { ...sources, run: 'media/img-run.jpg' };
  const data = {
    ...base,
    total: 233.7,
    S: [
      {
        id: 'land',
        title: '두 언론이 만난 곳',
        talk: 30,
        start: 13.166666666666666,
        first: 395,
        frames: 284,
        d: 9.466666666666667,
        lead: 0.65,
        cue: [0.65, 4.17],
        caps: [
          { a: 0.65, b: 4.09, s: '같은 뉴스도, 어디에서 보느냐에 따라 달라집니다.' },
          { a: 4.17, b: 6.25, s: 'MBC충북과 옥천신문이 함께 만든' },
          { a: 6.25, b: 8.81, s: '지역 공론장, ZONE-2입니다.' },
        ],
        voice: 8.16,
      },
      {
        id: 'bus',
        title: '공항까지 버스 한 번에',
        talk: 30,
        start: 22.633333333333333,
        first: 679,
        frames: 361,
        d: 12.033333333333333,
        lead: 0.65,
        cue: [0.65, 4.8100000000000005, 8.73],
        caps: [
          { a: 0.65, b: 4.73, s: '옥천에서 청주공항까지, 버스 한 번으로 갈 수 있을까요?' },
          { a: 4.8100000000000005, b: 8.65, s: '2027년 7월 도입 예정인 충북광역버스.' },
          { a: 8.73, b: 11.370000000000001, s: '두 편집국이 같은 날 전한 소식입니다.' },
        ],
        voice: 10.72,
      },
      {
        id: 'cross',
        title: '두 시선으로 읽는 크로스뷰',
        talk: 45,
        start: 34.666666666666664,
        first: 1040,
        frames: 505,
        d: 16.833333333333332,
        lead: 0.65,
        cue: [0.65, 6.010000000000001, 12.41],
        caps: [
          { a: 0.65, b: 3.13, s: 'MBC충북은 옥천과 보은에서 공항을' },
          { a: 3.13, b: 5.8500000000000005, s: '잇는 두 개 노선에 주목했습니다.' },
          { a: 6.010000000000001, b: 8.65, s: '옥천신문의 관심은 조금 달랐습니다.' },
          { a: 8.65, b: 12.33, s: '옥천에서 버스를 타면 공항까지 한 번에 간다는 겁니다.' },
          { a: 12.41, b: 16.169999999999998, s: '이 두 기사를 나란히 볼 수 있는 곳이 바로 크로스뷰입니다.' },
        ],
        voice: 15.52,
      },
      {
        id: 'format',
        title: '하나의 소식, 세 가지 형식',
        talk: 40,
        start: 51.5,
        first: 1545,
        frames: 419,
        d: 13.966666666666667,
        lead: 0.65,
        cue: [0.65, 6.8100000000000005],
        caps: [
          { a: 0.65, b: 2.9699999999999998, s: '독자는 이 소식을 글로 읽고,' },
          { a: 2.9699999999999998, b: 6.73, s: '짧은 영상으로 보고, 출근길에는 귀로 듣습니다.' },
          { a: 6.8100000000000005, b: 9.21, s: '광역버스 소식은 크로스뷰에 이어' },
          { a: 9.21, b: 13.290000000000001, s: '43초짜리 쇼츠와 아침 뉴스로도 나왔습니다.' },
        ],
        voice: 12.64,
      },
      {
        id: 'desk',
        title: '편집국이 결정하는 공개',
        talk: 45,
        start: 65.46666666666667,
        first: 1964,
        frames: 371,
        d: 12.366666666666667,
        lead: 0.65,
        cue: [0.65, 4.65, 8.57],
        caps: [
          { a: 0.65, b: 4.57, s: '한 시간마다, 뉴스와 영상, 그리고 댓글을 모읍니다.' },
          { a: 4.65, b: 8.49, s: '인공지능이 두 보도를 연결하고 아침 뉴스 대본을 쓰면,' },
          { a: 8.57, b: 11.69, s: '편집국이 내용을 확인하고 공개를 결정합니다.' },
        ],
        voice: 11.04,
      },
      {
        id: 'ops',
        title: '첫 37일의 운영 기록',
        talk: 45,
        start: 77.83333333333333,
        first: 2335,
        frames: 543,
        d: 18.1,
        lead: 0.65,
        cue: [0.65, 2.89, 8.57, 11.85],
        caps: [
          { a: 0.65, b: 2.81, s: '정식 운영 첫 37일.' },
          { a: 2.89, b: 8.49, s: '자료 수집 2,664회, 공론 온도계 갱신 3,541회.' },
          { a: 8.57, b: 11.77, s: '두 작업 모두 성공률 100%를 기록했습니다.' },
          { a: 11.85, b: 14.65, s: '팟캐스트 37편과 크로스뷰 15쌍은' },
          { a: 14.65, b: 17.45, s: '모두 사람의 검수를 거쳤습니다.' },
        ],
        voice: 16.8,
      },
      {
        id: 'goals',
        title: '시범 검증과 발행 성과',
        talk: 40,
        start: 95.93333333333334,
        first: 2878,
        frames: 392,
        d: 13.066666666666666,
        lead: 0.65,
        cue: [0.65, 4.8100000000000005, 7.29],
        caps: [
          { a: 0.65, b: 4.73, s: '시범 운영에서 보도 매칭 정확도는 82.4%로,' },
          { a: 4.8100000000000005, b: 7.21, s: '목표인 70%를 넘어섰습니다.' },
          { a: 7.29, b: 9.610000000000001, s: '월 12편이 목표였던 팟캐스트는' },
          { a: 9.610000000000001, b: 12.41, s: '11월 한 달에 30편을 발행했습니다.' },
        ],
        voice: 11.76,
      },
      {
        id: 'clock',
        title: '오늘의 충북, 137일 연속',
        talk: 45,
        start: 109,
        first: 3270,
        frames: 440,
        d: 14.666666666666666,
        lead: 0.65,
        cue: [0.65, 3.9299999999999997, 9.85],
        caps: [
          { a: 0.65, b: 3.85, s: '아침마다 한 편씩, 137일 연속.' },
          { a: 3.9299999999999997, b: 6.57, s: '8월 2일부터 12월 16일까지,' },
          { a: 6.57, b: 9.77, s: '매일 아침 충북과 옥천의 소식을 전했습니다.' },
          { a: 9.85, b: 14.01, s: '시범 운영부터 공개한 팟캐스트는 모두 158편입니다.' },
        ],
        voice: 13.36,
      },
      {
        id: 'days',
        title: '두 번의 46일, 달라진 발행 빈도',
        talk: 40,
        start: 123.66666666666667,
        first: 3710,
        frames: 488,
        d: 16.266666666666666,
        lead: 0.65,
        cue: [0.65, 3.4099999999999997, 7.8100000000000005, 11.69],
        caps: [
          { a: 0.65, b: 3.29, s: '두 기사를 짝지어 보여 주는 크로스뷰.' },
          { a: 3.4099999999999997, b: 7.69, s: '정식 운영 전후, 각각 46일간의 기록을 비교했습니다.' },
          {
            a: 7.8100000000000005,
            b: 11.610000000000001,
            s: '새 비교 기사가 나온 날이 4일에서 10일로 늘었습니다.',
          },
          { a: 11.69, b: 13.290000000000001, s: '12월 16일까지 공개한' },
          { a: 13.290000000000001, b: 15.610000000000001, s: '두 매체의 기사 조합은 190쌍입니다.' },
        ],
        voice: 14.96,
      },
      {
        id: 'shorts',
        title: '오늘의 존투, 쇼츠 43편',
        talk: 35,
        start: 139.93333333333334,
        first: 4198,
        frames: 333,
        d: 11.1,
        lead: 0.45,
        cue: [0.45, 4.37],
        caps: [
          { a: 0.45, b: 4.29, s: '두 번째 해에 계획한 쇼츠도 올해 먼저 시작했습니다.' },
          { a: 4.37, b: 10.45, s: '〈오늘의 존투〉 43편의 누적 조회수는 5,083회입니다.' },
        ],
        voice: 10,
      },
      {
        id: 'rise',
        title: '유튜브에서 확인한 변화',
        talk: 35,
        start: 151.03333333333333,
        first: 4531,
        frames: 510,
        d: 17,
        lead: 0.65,
        cue: [0.65, 4.17, 7.61, 12.97],
        caps: [
          { a: 0.65, b: 4.09, s: '유튜브 스튜디오에서 확인한 썸네일 노출수입니다.' },
          { a: 4.17, b: 7.53, s: '이전 28일간은 2,374회.' },
          { a: 7.61, b: 12.89, s: '12월 15일까지 최근 28일간은 3,278회입니다.' },
          { a: 12.97, b: 16.33, s: '직전 기간보다 38.1% 늘었습니다.' },
        ],
        voice: 15.68,
      },
      {
        id: 'local',
        title: '주민 의견이 바꾼 화면',
        talk: 45,
        start: 168.03333333333333,
        first: 5041,
        frames: 445,
        d: 14.833333333333334,
        lead: 0.65,
        cue: [0.65, 4.01, 9.13],
        caps: [
          { a: 0.65, b: 3.9299999999999997, s: '이용자의 한마디가 실제 서비스도 바꿨습니다.' },
          { a: 4.01, b: 6.49, s: '시범 운영에서 접수한 화면 개선 의견' },
          { a: 6.49, b: 8.97, s: '13건을 모두 반영했습니다.' },
          { a: 9.13, b: 10.97, s: '옥천신문의 제안으로 군청 공고를' },
          { a: 10.97, b: 14.17, s: '마감일 순으로 모아 보는 기능도 생겼습니다.' },
        ],
        voice: 13.52,
      },
      {
        id: 'archive',
        title: '함께 쌓은 지역의 기록',
        talk: 30,
        start: 182.86666666666667,
        first: 5486,
        frames: 366,
        d: 12.2,
        lead: 0.65,
        cue: [0.65, 6.010000000000001],
        caps: [
          { a: 0.65, b: 2.73, s: '12월 7일까지 한곳에 모인' },
          { a: 2.73, b: 5.930000000000001, s: '옥천군청 공고가 1,059건입니다.' },
          { a: 6.010000000000001, b: 8.81, s: '독자는 채용 공고부터 입법 예고까지,' },
          { a: 8.81, b: 11.530000000000001, s: '필요한 정보를 한 화면에서 찾을 수 있습니다.' },
        ],
        voice: 10.88,
      },
      {
        id: 'plan',
        title: '2년 차, 다시 찾는 이유',
        talk: 45,
        start: 195.06666666666666,
        first: 5852,
        frames: 414,
        d: 13.8,
        lead: 0.65,
        cue: [0.65, 3.69, 8.17],
        caps: [
          { a: 0.65, b: 3.61, s: '두 번째 해에는 독자의 하루를 따라갑니다.' },
          { a: 3.69, b: 8.09, s: '아침엔 쇼츠와 팟캐스트로, 낮엔 기사 아래 두 시선으로.' },
          { a: 8.17, b: 9.85, s: '관심 있는 소식이 달라지거나' },
          { a: 9.85, b: 13.13, s: '공고 마감이 다가오면 알림으로 이어갈 계획입니다.' },
        ],
        voice: 12.48,
      },
      {
        id: 'run',
        title: '함께 오래 달리는 속도',
        talk: 30,
        start: 208.86666666666667,
        first: 6266,
        frames: 339,
        d: 11.3,
        lead: 0.65,
        cue: [0.65, 5.890000000000001],
        caps: [
          { a: 0.65, b: 3.37, s: 'ZONE-2라는 이름은 옆 사람과 대화하며' },
          { a: 3.37, b: 5.7700000000000005, s: '오래 달릴 수 있는 속도에서 왔습니다.' },
          { a: 5.890000000000001, b: 7.37, s: '첫해에는 두 편집국이 함께' },
          { a: 7.37, b: 10.65, s: '매일 뉴스를 전할 수 있음을 증명했습니다.' },
        ],
        voice: 10,
      },
      {
        id: 'end',
        title: '일상이 되는 지역 뉴스',
        talk: 20,
        start: 220.16666666666666,
        first: 6605,
        frames: 406,
        d: 13.533333333333333,
        lead: 0.7,
        cue: [0.7, 4.38],
        caps: [
          { a: 0.7, b: 4.22, s: '이제는 독자가 매일 찾아오는 습관을 만들겠습니다.' },
          { a: 4.38, b: 7.0200000000000005, s: 'MBC충북과 옥천신문이 함께 만드는' },
          { a: 7.0200000000000005, b: 9.18, s: '지역 공론장, ZONE-2입니다.' },
        ],
        voice: 8.48,
      },
    ],
  };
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
    const scenes = {
      land() {
        widephoto('land', 1.095, 0.65);
        publishers(box, fit, 362, 48);
        eye('2026 한국언론진흥재단 성과나눔회', 101, 319);
        rise('같은 뉴스,', 89, 512, 156, WHT, 0.04);
        rise('두 개의 거리.', 87, 694, 167, '#ffac7c', 0.27);
        const u = out(at(1, -0.5), 1.05);
        alpha(u, () => {
          box(101, 765, 682 * u, 3, '#ffffff96');
          txt('광역 방송과 기초 신문이 함께 만든 지역 공론장', 103, 839, 36, WHT, 6);
        });
      },
      bus() {
        widephoto('bus', 1.075, 0.79);
        eye('2026. 12. 01     /     두 편집국의 보도', 102, 287);
        rise('옥천에서 청주공항까지', 96, 431, 101, WHT, 0.08, 982);
        rise('버스 한 번에?', 90, 615, 154, '#ffad72', 0.4, 1002);
        const v = go(at(1, -0.28), 0.8);
        alpha(v, () => {
          tag('2027년 7월 도입 예정', 100, 702, K, '#ffbc8b', 35, 28);
          txt('충북광역버스', 101, 853, 48, WHT, 7);
          alpha(go(at(2, -0.3), 0.68), () => {
            txt('옥천 · 보은   →   청주국제공항', 478, 850, 32, WHT, 7, 'left', 470);
          });
        });
        let len = 924 * go(0.48, 2.6);
        box(100, 662, len, 4, '#ffffff5c');
        circle(100 + len, 664, 9, SUN);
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
          txt(o ? '기초' : '광역', cx - 145, 219, 36, ink, 7, 'center');
          box(cx - 76, 161, 256, 88, WHT, 12);
          fit(o ? 'okinews' : 'mbccb', cx - 54, 171, 212, 68);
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
                fit('okinews', ww / 2 - 150, 36, 148, 60, 1);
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
        rise('수집은 자동으로,', 95, 447, 112, WHT, 0.1, 990);
        rise('공개는 사람이.', 95, 598, 134, '#ffb885', 0.43, 990);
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
        rise('매일 돌아간 두 편집국의 뉴스룸', 95, 272, 86, K, 0.05);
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
            txt(l ? '11월 팟캐스트 발행' : '시범 크로스뷰 매칭', sx, 275, 59, K, 8);
            const val = (Math.round(r * fac * 10) / 10).toFixed(1);
            figure(val, l ? '배' : '%', sx - 8, 566, 231, BLUE, 642);
            txt(l ? '월 12편 목표를 넘어' : '목표 70%를 넘어', sx, 692, 54, K, 8);
            txt(l ? '한 달에 30편을 발행했습니다.' : '두 보도의 짝을 찾았습니다.', sx, 764, 49, K, 7, 'left', 788);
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
            n ? '시범 112편  +  정식 46편' : '「오늘의 충북」   /   ZONE-2 아침 브리핑',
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
          txt(
            '12.08 기준   41편  4,853회     →     12.17 기준   43편  5,083회',
            1821,
            915,
            27,
            '#e5eaf3',
            7,
            'right',
          );
        } else {
          const a = Y[idx];
          txt(a.d.replace('-', '.') + '     ' + a.t, 102, 912, 30, WHT, 7, 'left', 1390);
          txt(fmt(a.v) + '회', 1818, 915, 35, '#ff816f', 9, 'right');
        }
      },
      rise() {
        bg('#101011');
        top('YouTube Studio   /   채널 분석', '동일 기간 비교    ·    28일씩    /    2026. 12. 17 확인', true);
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
        top('시범 운영 피드백', '서비스 개선 사례', true);
        publishers(box, fit, 1075, 36);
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
        rise('독자의 하루를 따라갑니다.', 95, 275, 85, WHT, 0.06);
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
            txt(
              s === 2 ? '관심 이슈의 온도가 달라졌어요' : '관심 공고 마감이 다가왔어요',
              1220,
              y + 103,
              37,
              K,
              8,
            );
          });
        }
      },
      run() {
        widephoto('run', 1.113, 0.7);
        eye('ZONE 2    /    이름에 담은 약속', 102, 280);
        rise('나란히,', 91, 470, 151, WHT, 0.08);
        rise('오래 달리는 속도.', 93, 614, 113, '#ffb980', 0.33, 1049);
        const q = go(at(1, -0.5), 0.82);
        alpha(q, () => {
          box(102, 697, 731 * q, 3, '#ffffffaa');
          txt('1년 차', 103, 797, 43, '#ffb980', 8);
          txt('함께 발행하는 힘을 증명했습니다.', 269, 797, 43, WHT, 7, 'left', 723);
        });
      },
      end() {
        bg('#0b0d12');
        let v = go(5.36, 1.1),
          p = go(0.36, 1.42);
        if (I.film) {
          save(() => {
            c.globalAlpha = 0.87 * (1 - v);
            img(I.film, -236, 46, 1700, 956);
          });
        }
        alpha(v, () => {
          box(65, 283, 1038, 423, '#0b0d12');
          img('white', 182, 436, 868);
        });
        txt('2026 디지털 미디어 서비스 개발 지원사업', 100, 108, 29, '#d6ddea', 6);
        txt('성과나눔회   /   2026. 12. 22', 1818, 108, 29, '#d6ddea', 6, 'right');
        box(98, 154, 1720, 2, '#ffffff43');
        rise('매일 다시 찾는 지역 뉴스로.', 97, 303, 78, WHT, 0.18, 1085);
        publishers(box, fit, 100, 658);
        txt('기술 협력    여명거리 · 무피', 604, 713, 28, GREY, 6);
        supporters(box, fit, 100, 766);
        let q = sp(t - 1.58, 1.15, 0.28);
        tr(1507, 524, 0.84 + 0.16 * q, 0, () => {
          alpha(q, () => {
            box(-252, -251, 504, 502, WHT, 29);
            img('qr', -226, -226, 452, 452);
            txt('mbcok.com', 0, 330, 57, AZ, 9, 'center');
          });
        });
        box(98, 900, 1720, 2, '#ffffff35');
        alpha(go(9.54, 0.55), () => {
          txt('기사 원문과 사진은 각 매체의 저작물입니다.', 99, 981, 26, GREY, 5);
          txt('AI 음성  ·  ElevenLabs     /     AI 생성 이미지 사용', 1820, 981, 25, GREY, 5, 'right');
        });
        let r = (t * 0.13) % 1;
        box(0, 1064, W, H, BLUE);
        box(0, 1064, W * ph, 16, SUN);
      },
    };
    function compose(i, u, a) {
      state = a;
      j = i;
      D = S[j];
      t = Math.max(0, Math.min(u, D.d));
      ph = C(t / D.d);
      scenes[D.id]();
    }
    function draw(i, u, a = {}) {
      c.globalAlpha = 1;
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'medium';
      let v = C(u / 0.59);
      compose(i, u, a);
      if (v < 1 && !a.noWipe) {
        let k = E(v),
          style = i % 4,
          prev = a.from ?? i - 1;
        const prevFrame = () => {
          if (prev < 0) bg('#f7f8fb');
          else compose(prev, S[prev].d - 0.05, {});
        };
        if (style === 2 || style === 3) {
          save(() => {
            c.beginPath();
            c.rect(0, 0, W, H);
            c.arc(style === 2 ? 960 : 1440, 540, k * (style === 2 ? 1120 : 1560) + 0.1, 0, T);
            c.clip('evenodd');
            prevFrame();
          });
          if (v > 0.04 && v < 0.96)
            arc(
              style === 2 ? 960 : 1440,
              540,
              k * (style === 2 ? 1120 : 1560),
              i % 2 ? SUN : BLUE,
              13 * Math.sin(v * PI),
            );
        } else {
          const x = W * k;
          clip(x, 0, W - x, H, prevFrame);
          box(x - 15, 0, 22, H, i % 2 ? SUN : BLUE);
        }
        state = a;
        j = i;
        D = S[i];
        t = u;
        ph = C(t / D.d);
      }
      if (a.captions && i !== 15) {
        let b = (1920 * u) / S[i].d;
        box(0, 1072, 1920, 8, '#59667925');
        box(0, 1072, b, 8, [1, 4, 6, 8, 12].includes(i) ? BLUE : SUN);
        circle(b, 1076, 4, WHT);
      }
      if (a.captions) {
        const q = S[i].caps.find((m) => u + 0.011 >= m.a && u < m.b);
        if (q) {
          font(42, 7);
          let w = Math.min(1720, c.measureText(q.s).width) + 82;
          const y = 944;
          box((W - w) / 2, y, w, 78, '#030811ed', 15);
          txt(q.s, 960, y + 54, 42, WHT, 7, 'center', 1716);
        }
      }
    }
    return draw;
  }

  (() => {
    'use strict';
    const $ = (id) => document.getElementById(id),
      C = $('view'),
      S = data.S,
      st = $('stage'),
      speech = $('speech'),
      intro = $('intro'),
      brand = $('brand'),
      seek = $('seek'),
      popup = $('popup'),
      panel = $('panel'),
      content = $('content'),
      I = {},
      first = S[0].start,
      last = S.at(-1).start,
      clock = (t) =>
        String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(Math.floor(t % 60)).padStart(2, '0');
    let pos = 0,
      j = 0,
      mode = 'start',
      draw = null,
      caps = true,
      prev = 0,
      refocus = null,
      closeTimer,
      uiTimer,
      ready = false;
    function badge(s) {
      $('msg').textContent = s;
      $('msg').hidden = false;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => ($('msg').hidden = true), 2200);
    }
    function wake() {
      st.classList.remove('clean');
      clearTimeout(uiTimer);
      if (mode === 'film' && !speech.paused)
        uiTimer = setTimeout(() => {
          if (mode === 'film' && !speech.paused && popup.hidden) st.classList.add('clean');
        }, 1750);
    }
    function status() {
      let q = S[j];
      $('counter').textContent = j < 0 ? '인트로' : String(j + 1).padStart(2, '0') + ' / 16';
      $('prev').disabled = j <= -1;
      $('next').disabled = j === 15;
      $('label').textContent = clock(pos) + ' / 03:54';
      $('play').textContent = mode === 'film' && !speech.paused ? 'Ⅱ' : '▶';
      $('status').textContent = q?.title || '인트로';
      C.setAttribute('aria-label', q?.title || '인트로');
      $('cc').setAttribute('aria-pressed', String(caps));
      st.classList.toggle('film', mode === 'film');
      $('start').hidden = mode !== 'start';
      $('tools').hidden = mode === 'start';
      seek.value = pos;
    }
    function stop() {
      $('msg').hidden = true;
      C.style.cursor = '';
      speech.pause();
      intro.pause();
      brand.pause();
      wake();
    }
    function syncVid(v, d, playing) {
      if (!v.readyState) return;
      if (Math.abs(v.currentTime - d) > 0.14 && !v.seeking)
        v.currentTime = Math.min(v.duration - 0.035, Math.max(0, d));
      if (playing && v.paused && d < v.duration - 0.04) v.play().catch(() => {});
      else if (!playing && !v.paused) v.pause();
    }
    function filmFrame(force = false) {
      const newJ = S.findLastIndex((q) => q.start <= pos + 0.00001);
      if (newJ !== j || force) {
        j = newJ;
        status();
      }
      intro.hidden = j !== -1;
      let playing = !speech.paused;
      if (j === -1) syncVid(intro, pos, playing);
      else {
        if (!intro.paused) intro.pause();
        let age = pos - S[j].start;
        if (j === 15 && age < 7.99) {
          syncVid(brand, age, playing);
        } else if (!brand.paused) brand.pause();
        draw(j, age, { captions: caps });
      }
      seek.value = pos;
      let label = clock(pos) + ' / 03:54';
      if ($('label').textContent !== label) $('label').textContent = label;
    }
    function seekTo(n, play = true) {
      stop();
      mode = 'film';
      pos = Math.max(0, Math.min(data.total - 0.01, n));
      speech.currentTime = pos;
      filmFrame(true);
      if (play) {
        if (pos < first) {
          intro.currentTime = pos;
          intro.play().catch(() => {});
        }
        if (pos >= last && pos < last + 7.9) {
          brand.currentTime = pos - last;
          brand.play().catch(() => {});
        }
        speech
          .play()
          .then(() => {
            wake();
            status();
          })
          .catch(() => badge('재생 버튼을 한 번 더 눌러 주세요.'));
      } else status();
    }
    function toggle() {
      if (mode === 'start') return seekTo(0);
      if (!speech.paused) {
        stop();
        status();
      } else seekTo(pos >= data.total - 0.1 ? 0 : pos);
    }
    function loop(now) {
      if (!ready) return;
      requestAnimationFrame(loop);
      if (now - prev < 1000 / 50) return;
      prev = now;
      if (mode === 'film') {
        if (!speech.paused || speech.seeking) {
          pos = speech.currentTime;
          filmFrame();
        } else if (j < 0 && !intro.paused) intro.pause();
      }
    }
    function modal() {
      refocus = document.activeElement;
      stop();
      status();
      popup.hidden = false;
      panel.classList.remove('full');
      panel.scrollTop = 0;
      content.replaceChildren();
      $('close').focus();
    }
    function close() {
      popup.hidden = true;
      refocus?.focus?.({ preventScroll: true });
      wake();
    }
    const toTable = (head, rows) =>
      '<table><thead><tr>' +
      head.map((t) => '<th>' + t + '</th>').join('') +
      '</tr></thead><tbody>' +
      rows.map((r) => '<tr>' + r.map((v) => '<td>' + v + '</td>').join('') + '</tr>').join('') +
      '</tbody></table>';
    function show(type) {
      modal();
      const q = S[j];
      let html = '';
      if (type === 'toc') {
        html =
          '<p class="tag">영상으로 보기 · 03:54</p><h2>영상 순서</h2><div id="toc">' +
          S.map(
            (s, i) =>
              `<button data-go="${i}" class="${i === j ? 'cur' : ''}"><b>${String(i + 1).padStart(2, '0')}</b>${s.title}<i>${clock(s.start)}</i></button>`,
          ).join('') +
          '</div><p>← → 장 이동　·　스페이스 재생　·　N 영상 대사　·　F 전체 화면　·　Esc 닫기</p>';
      } else if (type === 'note') {
        html = `<p class="tag">${j < 0 ? '인트로' : j + 1 + ' / 16'}　·　${clock(q?.start || 0)}</p><h2>${q?.title || '인트로'}</h2><p class="talk">${q ? q.caps.map((c) => c.s).join(' ') : 'ZONE-2 소개 영상'}</p>`;
      } else html = refsHtml();
      content.innerHTML = html;
      content.querySelectorAll('[data-go]').forEach(
        (b) =>
          (b.onclick = () => {
            close();
            seekTo(S[+b.dataset.go].start);
          }),
      );
    }
    function refsHtml() {
      return (
        `<p class="tag">발표자용 · 2026. 12. 17 오전 확인</p><h2>숫자를 읽는 기준</h2><h3>공개 콘텐츠 · 12월 16일까지</h3><p>한국 시각 공개일 기준. 시범 7.02~10.31, 정식 11.01~12.16. 팟캐스트는 시범 112편과 정식 46편을 합쳐 158편, 8.02~12.16 매일 발행 137일입니다. 전체 재생 길이의 합은 22시간 49분 25초입니다.</p><p>크로스뷰는 시범 165쌍과 정식 25쌍을 합쳐 190쌍. 시범 마지막 46일과 정식 첫 46일 중 새 기사를 한 쌍 이상 공개한 날짜는 4일과 10일입니다.</p><h3>유튜브 · 공개 누적과 기간 실적</h3><p>12.08 오전 41편 4,853회 → 12.17 오전 43편 5,083회. 동일 41편 조회 118회 증가, 새 2편 112회 추가. 총 230회 증가한 수치는 서로 다른 두 시점의 공개 영상별 누적 조회 합계입니다.</p>` +
        toTable(
          ['YouTube Studio · 28일 비교', '10.21~11.17', '11.18~12.15'],
          [
            ['썸네일 노출수', '2,374회', '3,278회'],
            ['기간 조회수', '2,829회', '2,370회'],
          ],
        ) +
        `<p>썸네일 노출수 증가율은 (3,278−2,374) ÷ 2,374 = 38.1%입니다. 이전 기간 초반 5일은 10.26 첫 게시 전입니다. 노출과 조회는 별개 지표입니다.</p><h3>운영 체계 · 여명거리 12.08 공유본</h3><p>11.01~12.07 첫 37일. 수집 2,664회, 온도 갱신 3,541회가 각각 성공률 100%를 기록했습니다. 검수 승인 52건은 팟캐스트 37편, 크로스뷰 15쌍입니다. 매칭 정확도 82.4%는 시범 운영의 수동 정답 50쌍, Precision@5 기준입니다. 두 평가자 공통 정답만 적용 시 73.1%입니다.</p><p>국장님 발표 v3에서 수집 성공률까지 포함해 시범 평가 6항목 중 5항목이 목표에 도달했습니다. 별도 지표인 재방문율은 시범 11.0%, 정식 첫 37일 5.1%이며 목표는 30%입니다. 방송 QR·위젯 확대·맞춤 알림은 2차년도 계획입니다.</p><h3>자료와 저작권</h3><p>MBC충북·옥천신문 성과나눔회 발표 v3(12.09) 및 중간발표, 여명거리 성과지표(12.08), 공식 웹 인트로·브랜드 영상, 공개 서비스와 YouTube Studio 화면. 기사 원문과 사진은 각 매체의 저작물입니다. 실사풍 배경 4컷은 AI 생성 이미지, 내레이션은 ElevenLabs Jaewon AI 음성입니다.</p><p><a href="https://mbcok.com/" target="_blank" rel="noreferrer">ZONE-2</a>　<a href="https://mbcok.com/crossview/2ecd66f7-c847-4831-8729-61126903c0a2" target="_blank" rel="noreferrer">광역버스 크로스뷰</a>　<a href="https://mbcok.com/podcast/5b737c7e-ea9b-4f74-85c5-3ca3a2df1e53" target="_blank" rel="noreferrer">12.08 방송</a>　<a href="https://www.youtube.com/@zone2official/shorts" target="_blank" rel="noreferrer">공식 쇼츠</a></p><h3>모션 설계 참고</h3><p><a href="https://bizfair2026.kakao.com/" target="_blank" rel="noreferrer">카카오 비즈니스 페어</a> · <a href="https://github.com/codrops/MotionRevealSlideshow" target="_blank" rel="noreferrer">MotionRevealSlideshow</a> · <a href="https://github.com/reactvideoeditor/remotion-templates" target="_blank" rel="noreferrer">Remotion Templates</a> · <a href="https://github.com/Curvable/motion" target="_blank" rel="noreferrer">Curvable Motion</a> · <a href="https://github.com/GovinduSasanka/opus-motion-library" target="_blank" rel="noreferrer">Opus Motion Library</a></p>`
      );
    }
    function start() {
      stop();
      j = 0;
      pos = 0;
      mode = 'start';
      intro.hidden = true;
      status();
      window.makeScene(C, I, base, Motion)(0, base.S[0].d, { clean: true, cover: true });
      C.setAttribute('aria-label', 'ZONE-2 최종 발표 15장 · MBC충북과 옥천신문');
    }
    function move(n) {
      if (mode === 'start') {
        live();
        return;
      }
      const v = Math.max(0, Math.min(S.length - 1, j + n));
      if (mode === 'film' && j === 0 && n < 0) return seekTo(0, !speech.paused);
      seekTo(S[v].start, !speech.paused);
    }
    function full() {
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => badge('브라우저의 전체 화면 기능을 사용하세요.'));
    }
    speech.addEventListener('timeupdate', () => {
      if (mode === 'film' && !speech.paused && Math.abs(pos - speech.currentTime) > 0.14) {
        pos = speech.currentTime;
        filmFrame();
      }
    });
    C.onclick = () => {
      if (mode === 'film') toggle();
    };
    window.addEventListener('pagehide', stop);
    $('launch').onclick = () => seekTo(0);
    $('live').onclick = live;
    $('talk').onclick = live;
    $('back').onclick = start;
    $('menu').onclick = () => show('toc');
    $('memo').onclick = () => show('note');
    $('refs').onclick = () => show('refs');
    $('close').onclick = close;
    popup.onclick = (e) => {
      if (e.target === popup) close();
    };
    $('prev').onclick = () => move(-1);
    $('next').onclick = () => move(1);
    $('full').onclick = full;
    $('play').onclick = toggle;
    $('cc').onclick = () => {
      caps = !caps;
      status();
      if (mode === 'film') filmFrame();
    };
    let wasPlaying = false;
    seek.onpointerdown = () => {
      wasPlaying = !speech.paused;
      stop();
    };
    seek.oninput = () => {
      let n = +seek.value;
      seekTo(n, false);
    };
    seek.onchange = () => {
      if (wasPlaying) seekTo(+seek.value);
      wasPlaying = false;
    };
    speech.onended = () => {
      pos = data.total - 0.01;
      filmFrame();
      stop();
      status();
    };
    st.onpointermove = wake;
    st.onpointerdown = wake;
    st.onfocusin = wake;
    window.addEventListener('keydown', (e) => {
      if (!ready) return;
      let k = e.key.toLowerCase();
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (!popup.hidden) {
        if (k === 'escape') {
          close();
          return;
        }
        if (k === 'tab') {
          const buttons = [...panel.querySelectorAll('button,a')],
            i = buttons.indexOf(document.activeElement);
          buttons[(i + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
          e.preventDefault();
        }
        return;
      }
      if (e.target === seek && k.startsWith('arrow')) return;
      if ((k === 'enter' || k === ' ') && e.target.tagName === 'BUTTON') return;
      const commands = {
        arrowright: () => move(1),
        pagedown: () => move(1),
        arrowleft: () => move(-1),
        pageup: () => move(-1),
        home: start,
        end: () => seekTo(last, mode === 'film' && !speech.paused),
        ' ': toggle,
        enter: toggle,
        m: () => show('toc'),
        n: () => show('note'),
        s: () => show('refs'),
        f: full,
        p: live,
        c: () => $('cc').click(),
        escape: () => {
          if (mode === 'film' && !speech.paused) toggle();
          else if (!document.fullscreenElement) start();
        },
      };
      if (commands[k]) {
        e.preventDefault();
        commands[k]();
        wake();
      }
    });
    function live() {
      stop();
      openMode('live');
    }
    $('brief').onclick = () => {
      stop();
      openMode('short');
    };
    $('liveTime').textContent = info.length + '장 · 기본판';
    $('briefTime').textContent = '2장 음성 31초';
    async function init() {
      await Promise.all([
        ...Object.entries(files).map(async ([k, v]) => {
          let i = new Image();
          i.src = v;
          await i.decode();
          I[k] = i;
        }),
        ...[5, 6, 7, 8, 9].map((n) => document.fonts.load('40px p' + n, 'ZONE-2 성과나눔회')),
      ]);
      I.film = brand;
      draw = makeScene(C, I, data, Motion);
      ready = true;
      start();
      $('startup').hidden = true;
      requestAnimationFrame(loop);
    }
    init().catch((e) => {
      $('startup').textContent = '자료를 여는 중 오류가 발생했습니다. Chrome으로 열어 주세요.';
      console.error(e.message);
    });
  })();
})();
