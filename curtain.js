/* The opening: a silk curtain is cut from the hem to the top, then falls open to both sides.
   The cloth is simulated in small fixed steps and drawn by the graphics chip, so it stays smooth on phones. */
window.CURTAIN = (done, look = {}) => {
  const D = document, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, soft = t => t * t * t * (t * (t * 6 - 15) + 10);
  const cloth = look.cloth || [.38, .055, .105], sheen = look.sheen || [.78, .27, .3], ink = look.ink || [.86, .65, .34];
  const box = D.createElement('div'); box.id = 'silk';
  box.innerHTML = '<canvas></canvas><div class="sh" aria-hidden="true"></div><button style="color:' + (look.text || '#fbe9d3') + '">Skip</button>';
  const c = box.querySelector('canvas'), S = box.querySelector('.sh');
  /* the shears are painted once onto small canvases and then only moved, which every phone browser handles smoothly */
  const paint = (w, h, x, y, f, z = 3) => { const k = D.createElement('canvas'), g = k.getContext('2d'); k.width = w * z; k.height = h * z; k.style.cssText = `width:${w}px;height:${h}px;left:${-x}px;top:${-y}px;transform-origin:${x}px ${y}px`; g.scale(z, z); g.translate(x, y); f(g); S.append(k); return k };
  const grad = (g, a, b, list) => { const q = g.createLinearGradient(a, 0, b, 0); list.forEach(([o, v]) => q.addColorStop(o, v)); return q };
  const steel = [[0, '#8d9596'], [.3, '#f4f6f5'], [.55, '#b7bebe'], [1, '#6d7576']], black = [[0, '#050606'], [.35, '#4b5252'], [.6, '#15191a'], [1, '#030404']];
  const half = side => g => { const body = new Path2D('M-10 26C-25 6-29-44-27-104L-5-318Q-1-330 3-318L7-140 11 10Z'), arm = new Path2D('M-14 2C-22 34-4 62 16 92 26 110 24 132 20 156L42 162C50 134 50 108 38 84 28 62 14 42 16 4Z'), all = shade => { g.save(); if (shade) { g.shadowColor = '#0007'; g.shadowBlur = 30; g.shadowOffsetX = 24 * side; g.shadowOffsetY = 44 }
      g.fillStyle = grad(g, -29, 11, steel); g.fill(body); if (!shade) { g.globalAlpha = .55; g.fillStyle = '#fff'; g.fill(new Path2D('M3-318 7-140 11 10 7 10 1-140Z')); g.globalAlpha = 1 } g.fillStyle = grad(g, -18, 48, black); g.fill(arm);
      g.translate(46, 214); g.rotate(-.157); g.lineWidth = 21; g.strokeStyle = grad(g, -45, 45, black); g.beginPath(); g.ellipse(0, 0, 35, 62, 0, 0, 7); g.stroke(); g.restore(); if (!shade) { g.lineWidth = 3; g.lineCap = 'round'; g.globalAlpha = .8; g.strokeStyle = '#7d8686'; g.stroke(new Path2D('M16 180C8 210 18 252 34 268')); g.globalAlpha = 1 } }; all(true); all(false) };
  const l = paint(230, 690, 80, 345, half(1)), r = paint(230, 690, 80, 345, half(-1));
  paint(28, 28, 14, 6, g => { const q = g.createLinearGradient(-10, -2, 10, 18); q.addColorStop(0, '#E9CF9F'); q.addColorStop(.5, '#C4A06A'); q.addColorStop(1, '#97713F'); g.fillStyle = q; g.beginPath(); g.arc(0, 8, 10, 0, 7); g.fill(); g.lineWidth = 2.2; g.strokeStyle = '#5d431f'; g.beginPath(); g.moveTo(-6, 8); g.lineTo(6, 8); g.stroke() });
  let gl; try { gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'high-performance' }) } catch { } if (!gl) return false;
  D.body.append(box); let over = 0;
  const end = () => { if (over) return; over = 1; box.remove(); const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); done(true) };
  box.querySelector('button').onclick = end; c.addEventListener('webglcontextlost', end);
  const W = box.clientWidth || innerWidth, H = box.clientHeight || innerHeight, R = Math.min(devicePixelRatio || 1, 2), A = W / H;
  c.width = W * R; c.height = H * R; gl.viewport(0, 0, c.width, c.height);

  const pr = gl.createProgram();
  [[gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec3 n;attribute vec2 t;uniform float A;varying vec3 N;varying vec2 T;varying vec3 P;void main(){N=n;T=t;P=p;float w=1.-p.z*.9;gl_Position=vec4(p.x*2./A,-p.y*2.,-p.z*.5*w,w);}'],
   [gl.FRAGMENT_SHADER, 'precision highp float;uniform sampler2D m;uniform vec3 C,S,G;uniform float t,A,cut;varying vec3 N;varying vec2 T;varying vec3 P;void main(){vec3 n=normalize(N);float back=step(n.z,0.);n*=back>.5?-1.:1.;vec3 L=normalize(vec3(-.35+.35*sin(t*.6),-.55,.8)-P*.5);float d=max(dot(n,L),0.);vec3 h=normalize(L+vec3(0.,0.,1.));float s=pow(max(dot(n,h),0.),22.),rim=pow(1.-n.z,2.2);vec4 g=texture2D(m,T);vec3 c=C*(.24+d)+S*s*.3+S*rim*.22;vec3 gold=G*(.42+.8*d)+vec3(1.,.9,.66)*s*.5;c=mix(c,gold,g.a*(1.-back));c*=1.-.32*back;float e=abs(T.x-.5)*A;c+=S*.35*smoothstep(.0035,.0,e)*step(cut,T.y-.5);c*=1.-.26*pow(length(T-.5)*1.25,2.);gl_FragColor=vec4(c,1.);}']
  ].forEach(([k, s]) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(pr, o) });
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { over = 1; box.remove(); return false } gl.useProgram(pr);
  const U = {}; ['A', 't', 'C', 'S', 'G', 'cut'].forEach(k => U[k] = gl.getUniformLocation(pr, k)); gl.uniform1f(U.A, A); gl.uniform3fv(U.C, cloth); gl.uniform3fv(U.S, sheen); gl.uniform3fv(U.G, ink);

  /* two sheets that share the centre line until the shears pass */
  const NX = A > 1 ? 26 : 14, NY = 30, w1 = NX + 1, count = w1 * (NY + 1), hw = A * .5 + .05, hh = 1.18, rx = hw / NX, ry = hh / NY, top = -.58, idx = [];
  const sides = [-1, 1].map(s => { const P = new Float32Array(count * 3), uv = new Float32Array(count * 2); for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { const i = y * w1 + x, X = s * x * rx, Y = top + y * ry; P.set([X, Y, Math.sin(X * 15) * .011], i * 3); uv.set([X / A + .5, Y + .5], i * 2) } return { s, P, O: P.slice(), V: P.slice(), N: new Float32Array(count * 3), uv } });
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const i = y * w1 + x; idx.push(i, i + 1, i + w1, i + 1, i + w1 + 1, i + w1) }
  const attr = (k, d) => { const b = gl.createBuffer(), a = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(a); return v => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, v, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(a, d, gl.FLOAT, false, 0, 0) } }, bp = attr('p', 3), bn = attr('n', 3), bt = attr('t', 2);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW); gl.enable(gl.DEPTH_TEST);

  const tex = gl.createTexture(), mark = () => {
    const k = D.createElement('canvas'); k.width = Math.min(2048, c.width); k.height = Math.round(k.width / A); const g = k.getContext('2d'), u = Math.min(k.width * .42, k.height * .3), z = u / 490, X = k.width / 2, Y = k.height / 2; g.fillStyle = '#fff';
    g.save(); g.translate(X - 245 * z, Y - 270 * z); g.scale(z, z); ['M0 0 247 248 489 0V397H460V75L247 288 35 75V397H0Z', 'M70 162 225 313H183L105 235V397H70ZM418 162V397H390V235L310 313H265Z'].forEach(d => g.fill(new Path2D(d))); g.restore();
    /* letters are placed one by one, because Safari ignores letter spacing on a canvas */
    g.font = `${u * .15}px "Tenor Sans",serif`; const word = [...'MADAAN'], gap = u * .06, n = word.map(x => g.measureText(x).width); let x = X - (n.reduce((a, b) => a + b, 0) + gap * 5) / 2; word.forEach((q, i) => { g.fillText(q, x, Y + u * .5); x += n[i] + gap });
    const st = k.height / 40, cw = Math.max(2, k.width / W * 2); g.globalAlpha = .7; for (let y = 0; y < k.height; y += st) g.fillRect(X - cw / 2, y, cw, st * .55);
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(q => gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE)); [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(q => gl.texParameteri(gl.TEXTURE_2D, q, gl.LINEAR)) };

  /* 3 seconds in all: a short rest, one gliding cut with four snips, then the cloth falls away */
  const REST = .25, CUT = 1.45, OPEN = 1.5, OV = .2, TOTAL = REST + CUT - OV + OPEN, SNIPS = 4;
  const pose = t => { const q = clamp((t - REST) / CUT), u = q * SNIPS, a = q - Math.sin(u * 6.2832) / 6.2832 / SNIPS * .55, e = mix(a, soft(a), .35); return { edge: .64 - e * 1.34, blade: q < 1 ? 9.5 + 7.5 * Math.cos(u * 6.2832) : 17 - 13 * soft(clamp((t - REST - CUT) / .3)), o: soft(clamp((t - REST - CUT + OV) / OPEN)) } };
  const far = Math.min(.24, A * .16), DT = 1 / 120, row = w1 * 3;
  const pull = (P, a, b, rest) => { const X = P[b] - P[a], Y = P[b + 1] - P[a + 1], Z = P[b + 2] - P[a + 2], L = Math.sqrt(X * X + Y * Y + Z * Z) || 1e-6, k = (L - rest) / L, wa = a < row ? 0 : b < row ? 1 : .5, wb = b < row ? 0 : 1 - wa; P[a] += X * k * wa; P[a + 1] += Y * k * wa; P[a + 2] += Z * k * wa; P[b] -= X * k * wb; P[b + 1] -= Y * k * wb; P[b + 2] -= Z * k * wb };
  const step = t => { const { edge, o } = pose(t), g = DT * DT;
    sides.forEach(({ s, P, O }) => { for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { const j = (y * w1 + x) * 3;
      if (!y) { O[j] = P[j]; O[j + 1] = P[j + 1]; O[j + 2] = P[j + 2]; const X = s * x * rx; P[j] = mix(X, s * (A * .5 + far + x * rx * .2), o); P[j + 2] = mix(Math.sin(X * 15) * .011, Math.sin(x * 2.1) * .045, o); continue }
      for (let k = 0; k < 3; k++) { const v = (P[j + k] - O[j + k]) * .99; O[j + k] = P[j + k]; P[j + k] += v }
      P[j + 1] += 1.7 * g; P[j + 2] += (Math.sin(t * 2.2 + P[j] * 5 + y * .22) * .14 - P[j + 2] * 1.4) * g; P[j] += s * o * (.4 + A * 1.5) * (y / NY) * g;
      if (P[j + 1] > edge) { const n = Math.max(0, 1 - x / 7), m = clamp((P[j + 1] - edge) * 5); P[j] += s * n * m * 1.1 * g; P[j + 2] += n * m * .9 * g } } });
    for (let it = 0; it < 4; it++) { sides.forEach(({ P }) => { for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { const j = (y * w1 + x) * 3; if (x < NX && y) pull(P, j, j + 3, rx); if (y < NY) pull(P, j, j + row, ry) } });
      const a = sides[0].P, b = sides[1].P; for (let y = 1; y <= NY; y++) { if (top + y * ry >= edge) break; const j = y * row, m = [0, (a[j + 1] + b[j + 1]) / 2, (a[j + 2] + b[j + 2]) / 2]; for (let k = 0; k < 3; k++) a[j + k] = b[j + k] = m[k] } } };
  const draw = (t, f) => { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform1f(U.t, t); gl.uniform1f(U.cut, pose(t).edge);
    sides.forEach(({ s, P, O, V, N, uv }) => { for (let i = 0; i < V.length; i++) V[i] = O[i] + (P[i] - O[i]) * f;
      for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) { const i = (y * w1 + x) * 3, a = x ? i - 3 : i, b = x < NX ? i + 3 : i, d = y ? i - row : i, e = y < NY ? i + row : i, ux = V[b] - V[a], uy = V[b + 1] - V[a + 1], uz = V[b + 2] - V[a + 2], vx = V[e] - V[d], vy = V[e + 1] - V[d + 1], vz = V[e + 2] - V[d + 2]; N[i] = (uy * vz - uz * vy) * s; N[i + 1] = (uz * vx - ux * vz) * s; N[i + 2] = (ux * vy - uy * vx) * s }
      bp(V); bn(N); bt(uv); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0) }) };
  const k = clamp(H / 900, .62, 1.15), shears = t => { const q = pose(t); S.style.transform = `translate3d(${W / 2}px,${(q.edge + .5) * H + 112 * k - q.o * H * .75}px,0) scale(${k})`; l.style.transform = `rotate(${-q.blade.toFixed(2)}deg)`; r.style.transform = `rotate(${q.blade.toFixed(2)}deg) scaleX(-1)` };
  let t = 0, sim = 0, last = 0, shown = 0;
  /* a slow frame only pauses the film for a moment, it never makes it jump */
  const frame = now => { if (over) return; t += last ? Math.min(.034, (now - last) / 1000) : 0; last = now; while (sim < t) { step(sim); sim += DT } draw(t, clamp(1 - (sim - t) / DT)); shears(t);
    if (!shown && t > REST + CUT - OV * .5) { shown = 1; box.classList.add('open'); done(false) } if (t >= TOTAL) end(); else requestAnimationFrame(frame) };
  mark(); draw(0, 1); shears(0);
  /* start once the lettering and the first photo are ready, so nothing else is loading during the cut */
  const im = D.querySelector('main img'), wait = ms => new Promise(q => setTimeout(q, ms)), ok = p => Promise.resolve(p).catch(() => { });
  Promise.race([Promise.all([ok(D.fonts && D.fonts.load('20px "Tenor Sans"', 'MADAAN')), ok(im && im.decode && im.decode())]), wait(1400)]).then(() => { if (over) return; mark(); requestAnimationFrame(() => requestAnimationFrame(frame)) });
  return true;
};
