/* The therapist's office: one scene for every game. Original pixel art, drawn with rectangles on a small canvas. No image files.
   Modes never draw here. They tell the scene what happened and put their own text under it.

   OFFICE.PATIENTS          { id: { name, job, beast } }     OFFICE.order = their ids, in the order they come in
   OFFICE.RAGE              ["Calm", "Uneasy", "Annoyed", "Furious", "Berserk"]: a patient's temper is 0-4, and 4 is the attack
   OFFICE.create(host, o)   builds the picture inside `host`.   o: { w, h (384x212; wider than 500 for a wide one), patient, rage, reduced: () => bool, onEvent(name) }
     scene.calm({ rage, cured, next, nextRage })   a right answer: the temper drops to `rage`. cured: the patient leaves happy, then
                                         `next` comes in with temper nextRage (0-2)
     scene.anger({ rage })               a wrong answer. rage 4 = goes berserk and attacks. The office then stays wrecked until recover()
     scene.recover({ next })             a tidy office again, a bandaged therapist and patient `next` (or the same one), calm
     scene.reset({ patient, rage, hurt })   no animation          scene.say(who, text)   "patient" or "you"
     scene.finish()                      jumps to the end of what is playing       scene.busy, scene.patient, scene.rage
     scene.stop()                        call it when the mode closes
     Events: "growl" "roar" "leap" "smash" "breathe" "bye" "enter". Play sounds there.
   OFFICE.portrait(canvas, id, rage)     just the face, for small cards */
(function () {
  "use strict";
  const RAGE = ["Calm", "Uneasy", "Annoyed", "Furious", "Berserk"];
  const INK = "#0a0f1c";

  // ---------- colours ----------
  const hex = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16));
  function mix(a, b, t) {
    const x = hex(a), y = hex(b);
    return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }
  const tones = (c, d) => [mix(c, "#10122a", d || 0.38), c, mix(c, "#ffffff", 0.3)];      // dark, middle, light
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const ramp = (v, a, b) => clamp((v - a) / (b - a), 0, 1);

  // ---------- pixel brushes: whole pixels only, so nothing is ever blurred ----------
  function brush(g) {
    const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
    function disc(x, y, rx, ry, c) {
      g.fillStyle = c;
      const top = Math.round(y - ry), bot = Math.round(y + ry);
      for (let j = top; j < bot; j++) {
        const d = (j + 0.5 - y) / ry, w = rx * Math.sqrt(Math.max(0, 1 - d * d)), l = Math.round(x - w), r = Math.round(x + w);
        if (r > l) g.fillRect(l, j, r - l, 1);
      }
    }
    function poly(pts, c) {
      g.fillStyle = c;
      const ys = pts.map(p => p[1]), top = Math.round(Math.min(...ys)), bot = Math.round(Math.max(...ys));
      for (let j = top; j < bot; j++) {
        const y = j + 0.5, xs = [];
        pts.forEach((p, i) => {
          const q = pts[(i + 1) % pts.length];
          if ((p[1] <= y) !== (q[1] <= y)) xs.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0]));
        });
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) { const l = Math.round(xs[i]), r = Math.round(xs[i + 1]); if (r > l) g.fillRect(l, j, r - l, 1); }
      }
    }
    function bar(x1, y1, x2, y2, w1, w2, c) {           // a limb: round ends, w1 and w2 are half widths
      const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a);
      poly([[x1 + nx * w1, y1 + ny * w1], [x2 + nx * w2, y2 + ny * w2], [x2 - nx * w2, y2 - ny * w2], [x1 - nx * w1, y1 - ny * w1]], c);
      disc(x1, y1, w1, w1, c); disc(x2, y2, w2, w2, c);
    }
    const ball = (x, y, rx, ry, p) => { disc(x, y, rx, ry, p[0]); disc(x - rx * 0.1, y - ry * 0.1, rx * 0.86, ry * 0.86, p[1]); if (rx > 3) disc(x - rx * 0.32, y - ry * 0.36, rx * 0.36, ry * 0.3, p[2]); };
    const limb = (x1, y1, x2, y2, w1, w2, p) => {
      bar(x1, y1, x2, y2, w1, w2, p[0]);
      bar(x1 - w1 * 0.16, y1 - w1 * 0.1, x2 - w2 * 0.16, y2 - w2 * 0.1, w1 * 0.76, w2 * 0.76, p[1]);
      if (w1 > 4) bar(x1 - w1 * 0.4, y1, x2 - w2 * 0.4, y2 - w2 * 0.3, w1 * 0.16, w2 * 0.16, p[2]);
    };
    function line(x1, y1, x2, y2, c) {
      g.fillStyle = c;
      const n = Math.max(1, Math.round(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))));
      for (let i = 0; i <= n; i++) g.fillRect(Math.round(x1 + (x2 - x1) * i / n), Math.round(y1 + (y2 - y1) * i / n), 1, 1);
    }
    return { g, rect, disc, poly, bar, ball, limb, line };
  }
  function sheet(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; return { c, g, b: brush(g), w, h }; }

  // ---------- the patients. Calm they are people; the angrier they get, the more of the beast shows ----------
  const P = {
    gus: { name: "Gus", job: "librarian", beast: "swamp ogre", skin: "#e8b48c", rageSkin: "#58b046", hair: "#6b4226", rageHair: "#2c6b34", top: "#e9ddc3", legs: "#4a6c9c", glow: "#fff27a", style: "ogre",
      room: { wall: "#7f9c8c", low: "#5c776b", trim: "#dfe6cf", floor: "#8a5f3e", floor2: "#7a5235", rug: "#b5533f", rug2: "#d98a4e", sofa: "#b0704a", sky: "day" } },
    val: { name: "Val", job: "barista", beast: "lava giant", skin: "#c98a63", rageSkin: "#d8442c", hair: "#8c2f22", rageHair: "#ff9b2e", top: "#f2efe9", legs: "#39424f", glow: "#fff3a0", style: "fire",
      room: { wall: "#b98b6f", low: "#94644e", trim: "#f2dcc0", floor: "#6d4a3a", floor2: "#5e3f32", rug: "#3f7d86", rug2: "#79b8b4", sofa: "#4f8a8f", sky: "sunset" } },
    otto: { name: "Otto", job: "mail carrier", beast: "frost yeti", skin: "#f0c8ac", rageSkin: "#9fd4ee", hair: "#c98b3c", rageHair: "#f2fbff", top: "#5b7fb0", legs: "#3a4866", glow: "#ffffff", style: "ice",
      room: { wall: "#8aa0c0", low: "#667a9c", trim: "#eef4ff", floor: "#7c6a5c", floor2: "#6d5c50", rug: "#8d5aa0", rug2: "#c08fd0", sofa: "#7f86b8", sky: "snow" } },
    zoe: { name: "Zoe", job: "DJ", beast: "storm titan", skin: "#8d5a3f", rageSkin: "#7a4fd0", hair: "#2a2036", rageHair: "#ffe95e", top: "#f07fb0", legs: "#2f2f4a", glow: "#fff89a", style: "bolt",
      room: { wall: "#6f6a98", low: "#524d78", trim: "#d9d2f5", floor: "#5f4a5c", floor2: "#524050", rug: "#c98a3c", rug2: "#efc069", sofa: "#a35b86", sky: "storm" } },
    rex: { name: "Coach Rex", job: "gym teacher", beast: "dinosaur", skin: "#d9a074", rageSkin: "#e08a2c", hair: "#4a3a30", rageHair: "#7c2f1c", top: "#d9e6ea", legs: "#8c3a3a", glow: "#ff5a3c", style: "dino",
      room: { wall: "#9aa46c", low: "#747d4c", trim: "#f1efcf", floor: "#8c6a4a", floor2: "#7b5c40", rug: "#446a9c", rug2: "#7fa6d4", sofa: "#6f8a4a", sky: "day" } }
  };
  const ORDER = ["gus", "val", "otto", "zoe", "rex"];

  const LINES = {
    patient: [
      ["I feel okay today.", "This couch is nice.", "Thanks for seeing me.", "Deep breaths. Got it."],
      ["Hmm. Are you sure?", "That's not it.", "Is it warm in here?", "My eye is twitching."],
      ["You're not LISTENING.", "That makes NO sense!", "I said I'm FINE.", "Don't write that down!"],
      ["GRRRR!", "WRONG! AGAIN!", "My shirt! MY SHIRT!", "One more. I DARE you."],
      ["RAAAARGH!"]
    ],
    good: ["Good. Breathe with me.", "Exactly. Let that go.", "And how does that feel?", "Great progress today.", "Yes. Stay with that.", "That was a real insight."],
    bad: ["Oh. Wrong page.", "Let me rephrase that...", "Uh, scratch that.", "Easy now. My mistake.", "That came out wrong."],
    scared: ["Nice patient. Niiice.", "Is the door locked?", "I need a raise."],
    bye: ["I feel so much better!", "Best session ever!", "Thanks, doc. See you!", "I'm calm! I'm really calm!"],
    hi: ["Hi. Is this seat free?", "Rough week, doc.", "My boss sent me here.", "I don't have a temper."],
    sorry: ["Sorry about that...", "I'll pay for the chair.", "That wasn't me, doc."]
  };

  // ---------- a patient ----------
  // s: x (hips), G (floor), r (temper 0-4), sit 0-1, lift (px off the floor), swing (walking), roar 0-1, arms 0-1 (raised to smash), t (seconds), joy 0-1
  function patient(b, p, s) {
    const k = clamp(s.r / 4, 0, 1), kq = Math.round(k * 8) / 8, t = s.t, G = s.G - (s.lift || 0), x = s.x;
    const skin = tones(mix(p.skin, p.rageSkin, clamp(kq * 1.25, 0, 1))), hair = tones(mix(p.hair, p.rageHair, clamp(kq * 1.3, 0, 1)), 0.45), top = tones(p.top, 0.3), legs = tones(p.legs, 0.4);
    const breath = Math.sin(t * lerp(1.8, 6, k)) * lerp(0.5, 1.6, k), tremble = k > 0.4 ? Math.round(Math.sin(t * 47) * (k - 0.35) * 1.8) : 0;
    const R = lerp(11, 15, k), shW = lerp(12, 36, k), waW = lerp(9.5, 20, k), toH = lerp(25, 47, k), arm = lerp(4, 12.5, k), fist = lerp(4.2, 13, k), legW = lerp(5, 11, k);
    const legL = lerp(27, 33, k), sit = s.sit, hipY = lerp(G - legL, G - 25, sit), hx = x + tremble;
    const shY = hipY - toH - breath, headX = hx - lerp(1, 7, k), headY = shY - lerp(R + 2, R * 0.62, k) + breath * 0.4 - (s.joy || 0) * 1;
    const swing = (s.swing || 0);

    if (p.style === "dino" && k > 0.3) {                 // tail, behind everything
      const L = lerp(0, 92, ramp(k, 0.3, 0.8)), w = Math.sin(t * 4) * 5 * k;
      const at = u => [hx + 8 + u * L, hipY + 4 - Math.sin(u * 2.6) * 16 * k + w * u, lerp(11, 1.5, u) * k + 0.5];
      for (let i = 0; i < 8; i++) { const m = at(i / 8), n = at((i + 1) / 8); b.limb(m[0], m[1], n[0], n[1], m[2], n[2], skin); }
    }
    // legs
    [1, -1].forEach(d => {
      const hX = hx + d * lerp(4.5, 11, k), kneeX = lerp(hX + d * 2 - lerp(0, 3, k), hX - 9 + d * 2, sit) + swing * d * 4, footX = lerp(hX + d * lerp(1, 6, k), hX - 10 + d * 2, sit) + swing * d * 8;
      const kneeY = lerp(hipY + legL * 0.5, hipY + 2, sit), fy = G - 3;
      b.limb(kneeX, kneeY, footX, fy - 3, legW * 0.85, legW * 0.72, k > 0.6 ? skin : legs);
      b.limb(hX, hipY, kneeX, kneeY, legW * 1.05, legW * 0.95, legs);
      if (k > 0.6) for (let i = -1; i < 2; i++) b.poly([[kneeX + i * 6 - 4, kneeY + legW * 0.5], [kneeX + i * 6 + 4, kneeY + legW * 0.5], [kneeX + i * 6, kneeY + legW * 0.5 + 6]], legs[1]);   // torn shorts
      if (k > 0.6) { b.ball(footX - 4, G - 4, legW * 1.05, 5, skin); b.rect(footX - 12, G - 3, 2, 2, "#f3ead2"); b.rect(footX - 8, G - 2, 2, 2, "#f3ead2"); } else b.poly([[footX - 9, G], [footX - 8, G - 5], [footX + 4, G - 7], [footX + 4, G]], "#2a2f40");
    });
    // the arm on the far side
    const up = s.arms || 0, armL = lerp(22, 50, k);
    const oneArm = d => {
      const sx = hx + d * shW * 0.92, sy = shY + lerp(5, 11, k);
      const idle = Math.sin(t * (k > 0.6 ? 5 : 1.5) + d) * lerp(0.5, 2.5, k) + swing * d * -4;
      let ex = sx + d * lerp(3, 12, k) + idle * 0.4, ey = sy + armL * 0.46, fx = lerp(sx - lerp(4, 2, k) + d * lerp(0, 8, k), hx - 9 + d * 8, sit * (1 - ramp(k, 0.3, 0.7))) + idle, fy = lerp(sy + armL, hipY + 1, sit * (1 - ramp(k, 0.3, 0.7)));
      if (s.joy) { ex = lerp(ex, sx + d * 8, s.joy); ey = lerp(ey, sy - 4, s.joy); fx = lerp(fx, sx + d * 9 + Math.sin(t * 14) * 3, s.joy); fy = lerp(fy, sy - 18, s.joy); }
      ex = lerp(ex, sx + d * 14, up); ey = lerp(ey, sy - armL * 0.35, up); fx = lerp(fx, sx + d * 2 - 6, up); fy = lerp(fy, sy - armL * 0.95, up);
      const sleeve = k < 0.62;
      b.limb(sx, sy, ex, ey, arm * 1.12, arm * 0.95, sleeve ? top : skin);
      b.limb(ex, ey, fx, fy, arm * 0.92, arm * lerp(0.75, 1.05, k), sleeve && k < 0.35 ? top : skin);
      if (k > 0.5) b.ball(sx, sy, arm * 1.35, arm * 1.2, skin);
      b.ball(fx, fy, fist, fist * 0.95, skin);
      if (k > 0.45) for (let i = -1; i < 2; i++) b.rect(fx - 1 + i * fist * 0.5, fy + fist * 0.15, 1, fist * 0.55, skin[0]);      // knuckles
      if (p.style === "ice" && k > 0.55) for (let i = 0; i < 4; i++) b.poly([[ex + d * 3 - 6 + i * 4, ey + 2], [ex + d * 3 - 2 + i * 4, ey + 2], [ex + d * 3 - 4 + i * 4, ey + 9]], hair[2]);
    };
    oneArm(1);
    // back spikes
    if ((p.style === "dino" || p.style === "ice" || p.style === "ogre") && k > 0.45) {
      const n = 4, u = ramp(k, 0.45, 1), c = p.style === "ice" ? "#e6f8ff" : p.style === "ogre" ? "#d9cfa0" : "#7c2f1c";
      for (let i = 0; i < n; i++) { const px = hx + lerp(4, shW * 0.95, i / (n - 1)), py = shY + lerp(2, 10, i / (n - 1)); b.poly([[px - 5, py + 4], [px + 4, py + 5], [px + 4 * u, py - 13 * u]], c); }
    }
    // body
    const bodyPts = (g) => [[hx - shW - g, shY + lerp(6, 10, k)], [hx - shW * 0.6, shY - lerp(0, 4, k) - g], [hx + shW * 0.6, shY - lerp(0, 4, k) - g], [hx + shW + g, shY + lerp(6, 10, k)], [hx + waW + g, hipY + 3], [hx - waW - g, hipY + 3]];
    const bare = k > 0.62, cloth = bare ? skin : top;
    b.poly(bodyPts(0), cloth[0]);
    b.poly(bodyPts(0).map(q => [lerp(q[0], hx - 1, 0.13), lerp(q[1], hipY - toH * 0.5, 0.06)]), cloth[1]);
    if (bare) {
      [-1, 1].forEach(d => b.ball(hx - 2 + d * shW * 0.4, shY + toH * 0.3, shW * 0.4, toH * 0.19, skin));
      for (let i = 0; i < 3; i++) { b.rect(hx - waW * 0.6, shY + toH * (0.55 + i * 0.14), waW * 1.1, 1, skin[0]); }
      b.rect(hx - 2, shY + toH * 0.48, 1, toH * 0.42, skin[0]);
      // what is left of the shirt
      b.poly([[hx + shW * 0.35, shY - 3], [hx + shW * 0.85, shY + 3], [hx + shW * 0.7, shY + toH * 0.5], [hx + shW * 0.55, shY + toH * 0.34], [hx + shW * 0.42, shY + toH * 0.62], [hx + shW * 0.28, shY + toH * 0.3]], top[1]);
      b.poly([[hx - waW - 1, hipY - 7], [hx - waW * 0.4, hipY - 3], [hx, hipY - 10], [hx + waW * 0.5, hipY - 4], [hx + waW + 1, hipY - 12], [hx + waW + 1, hipY + 1], [hx - waW - 1, hipY + 1]], top[1]);
    } else {
      b.rect(hx - 1, shY + 2, 1, toH - 2, top[0]);
      for (let i = 0; i < 3; i++) b.rect(hx + 1, shY + 6 + i * 6, 1, 1, top[2]);
      if (k > 0.3) [[-0.6, 0.3], [0.45, 0.5], [-0.3, 0.7]].forEach(([u, v], i) => b.poly([[hx + u * shW, shY + v * toH], [hx + u * shW + 5, shY + v * toH + 2], [hx + u * shW + 1, shY + v * toH + 6 + i]], skin[1]));   // seams give
      if (p.style === "dino") { b.line(hx - 6, shY + 1, hx - 2, shY + 12, "#30343f"); b.line(hx + 3, shY + 1, hx - 1, shY + 12, "#30343f"); b.rect(hx - 4, shY + 12, 4, 3, "#ffd76a"); }      // the whistle
      if (p.style === "fire") { b.rect(hx - 8, shY + 10, 15, toH - 8, "#3f7d5c"); b.rect(hx - 4, shY + 2, 1, 9, "#3f7d5c"); b.rect(hx + 3, shY + 2, 1, 9, "#3f7d5c"); }                     // the apron
    }
    b.rect(hx - waW - 1, hipY - 1, waW * 2 + 2, 5, legs[1]); b.rect(hx - waW - 1, hipY + 3, waW * 2 + 2, 1, legs[0]);
    if (p.style === "fire" && k > 0.5) {                 // glowing cracks
      const c = Math.sin(t * 6) > 0 ? "#ffd76a" : "#ffb03a";
      [[-0.5, 0.2, -0.2, 0.42], [-0.2, 0.42, -0.35, 0.62], [0.1, 0.5, 0.25, 0.8], [-0.1, 0.1, 0.15, 0.3]].forEach(q => { b.line(hx + q[0] * shW, shY + q[1] * toH, hx + q[2] * shW, shY + q[3] * toH, c); b.line(hx + q[0] * shW + 1, shY + q[1] * toH, hx + q[2] * shW + 1, shY + q[3] * toH, c); });
    }
    // head
    b.limb(hx - 2, shY + 3, headX, headY + R * 0.5, lerp(4, 12, k), lerp(4, 10, k), skin);
    face(b, p, { x: headX, y: headY, R, k, r: s.r, t, roar: s.roar || 0, joy: s.joy || 0, skin, hair, blink: s.blink });
    oneArm(-1);
    return { headX, headY, R, k };
  }

  function face(b, p, f) {
    const { x, y, R, k, t, skin, hair } = f, roar = f.roar, lv = f.r;
    const beast = ramp(k, 0.4, 0.9);
    // behind the head
    if (p.style === "fire") {
      if (beast > 0) for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.33, w = 8 + Math.sin(t * 9 + i * 2) * 4, L = (R + 3 + w) * lerp(0.9, 1.3, beast); b.poly([[x + Math.cos(a - 0.25) * R * 0.9, y + Math.sin(a - 0.25) * R * 0.9], [x + Math.cos(a + 0.25) * R * 0.9, y + Math.sin(a + 0.25) * R * 0.9], [x + Math.cos(a) * L + 2, y + Math.sin(a) * L]], i % 2 ? "#ff9b2e" : "#ffd76a"); }
      else { b.ball(x + 4, y - R * 0.95, 6, 5, hair); b.disc(x + 1, y - 2, R + 1.5, R + 0.5, hair[0]); }
    }
    if (p.style === "bolt") {
      if (beast > 0) for (let i = 0; i < 7; i++) { const a = -2.75 + i * 0.38, L = R + lerp(4, 16, beast) + (Math.floor(t * 12 + i) % 3) * 2, m = R + 4; const ax = x + Math.cos(a) * R * 0.8, ay = y + Math.sin(a) * R * 0.8, mx = x + Math.cos(a + 0.16) * m, my = y + Math.sin(a + 0.16) * m; b.bar(ax, ay, mx, my, 2.5, 1.8, "#ffe95e"); b.bar(mx, my, x + Math.cos(a) * L, y + Math.sin(a) * L, 1.8, 0.8, "#fff9c0"); }
      else b.disc(x + 1, y - 1, R + 4, R + 4, hair[0]);
    }
    if (p.style === "ice" && beast > 0) for (let i = 0; i < 10; i++) { const a = 0.5 + i * 0.47; b.poly([[x + Math.cos(a - 0.3) * R, y + Math.sin(a - 0.3) * R], [x + Math.cos(a + 0.3) * R, y + Math.sin(a + 0.3) * R], [x + Math.cos(a) * (R + 8 * beast), y + Math.sin(a) * (R + 8 * beast)]], i % 2 ? "#f2fbff" : "#cfeaf7"); }
    if (p.style === "ogre" && beast > 0) [-1, 1].forEach(d => b.poly([[x + d * R * 0.85, y - 4], [x + d * (R + 9 * beast), y - 7], [x + d * R * 0.9, y + 3]], skin[1]));         // ears
    else if (p.style !== "dino" || beast < 0.3) b.ball(x + R * 0.95, y + 1, 2.6, 3.2, skin);

    b.ball(x, y, R, R * 1.04, skin);
    b.disc(x - 1, y + R * 0.5, R * lerp(0.72, 0.95, k), R * lerp(0.5, 0.62, k), skin[1]);      // the jaw gets wider

    // hair
    if (p.style === "ogre") {
      if (beast < 0.3) { for (let i = 0; i < 6; i++) b.ball(x - 9 + i * 3.8, y - R * 0.8 + Math.abs(i - 2.5) * 1.4, 4.2, 3.8, hair); }
      else { for (let i = 0; i < 7; i++) b.poly([[x - 11 + i * 3.4, y - R * 0.55], [x - 5 + i * 3.4, y - R * 0.6], [x - 9 + i * 4 , y - R - 3 - beast * (i % 2 ? 8 : 4)]], hair[i % 2 ? 1 : 2]); [-1, 1].forEach(d => b.poly([[x + d * 7 - 3, y - R * 0.7], [x + d * 7 + 3, y - R * 0.7], [x + d * 12, y - R - 9 * beast]], "#efe4bd")); }
    } else if (p.style === "fire" && beast <= 0) { b.poly([[x - R, y - 3], [x - R * 0.8, y - R], [x + 3, y - R - 2], [x + R, y - 4], [x + R, y + 2], [x + 4, y - R * 0.5], [x - 4, y - R * 0.35]], hair[1]); }
    else if (p.style === "fire") b.poly([[x - R, y - 5], [x - 4, y - R - 5 - Math.sin(t * 8) * 2], [x, y - R * 0.6], [x + 6, y - R - 6 + Math.sin(t * 11) * 2], [x + R, y - 3], [x, y - R * 0.45]], "#ffd76a");
    else if (p.style === "ice") {
      if (beast < 0.5) { b.poly([[x - R - 1, y - R * 0.3], [x - R * 0.8, y - R], [x - 3, y - R - 5], [x + 5, y - R - 4], [x + R * 0.9, y - R * 0.9], [x + R + 1, y - R * 0.3]], "#c23b3b"); b.rect(x - R - 1, y - R * 0.45, R * 2 + 2, 4, "#f2efe9"); b.ball(x + 1, y - R - 5, 3, 3, tones("#f2efe9")); }
      else { b.poly([[x - R, y - 3], [x - R, y - R], [x - 5, y - R - 7], [x - 3, y - R - 1], [x + 2, y - R - 10], [x + 4, y - R - 1], [x + 9, y - R - 7], [x + R, y - 3], [x + 4, y - R * 0.6], [x - 4, y - R * 0.5]], "#f2fbff"); }
      b.poly([[x - R, y + 3], [x - R * 0.5, y + R * 0.45], [x + R * 0.4, y + R * 0.45], [x + R, y + 1], [x + R * 0.8, y + R * 1.1], [x + 2, y + R * lerp(1.3, 1.75, k)], [x - R * 0.7, y + R * 1.15]], hair[1]);      // the beard
    } else if (p.style === "bolt" && beast <= 0) { b.poly([[x - R - 2, y + 2], [x - R - 2, y - R * 0.6], [x - 4, y - R - 4], [x + 6, y - R - 4], [x + R + 3, y - 4], [x + R + 3, y + 6], [x + R - 2, y + 2], [x + R * 0.5, y - R * 0.5], [x - R * 0.6, y - R * 0.4]], hair[1]); b.rect(x - 2, y - R - 5, 4, 3, "#4de3ff"); b.ball(x + R + 1, y + 2, 4, 5, tones("#4de3ff")); }
    else if (p.style === "dino") {
      if (beast < 0.3) { b.poly([[x - R * 0.95, y - R * 0.4], [x - R * 0.7, y - R * 1.05], [x + R * 0.7, y - R * 1.05], [x + R, y - R * 0.35]], "#c23b3b"); b.rect(x - R - 8, y - R * 0.45, 15, 3, "#8c2626"); b.rect(x - 9, y + 4, 11, 3, hair[1]); }
      else { const s = beast * 12; b.poly([[x - R * 0.2, y + 1], [x - R - s, y + 2], [x - R - s - 2, y + R * 0.55], [x - R * 0.2, y + R * 0.75]], skin[1]); b.rect(x - R - s + 1, y + 3, 2, 2, INK); for (let i = 0; i < 4; i++) b.poly([[x - 5 + i * 5, y - R * 0.85 + i * 1.5], [x + 1 + i * 5, y - R * 0.8 + i * 2], [x + i * 6, y - R - 8 * beast + i * 2]], "#7c2f1c"); }
    }

    // eyes look at the therapist, on the left
    const ex = x - R * 0.28, ey = y - R * 0.08, gap = R * 0.42, glow = lv > 2.6;
    [-1, 1].forEach(d => {
      const cx = ex + d * gap;
      if (f.joy > 0.5) { b.line(cx - 2, ey + 1, cx, ey - 1, INK); b.line(cx, ey - 1, cx + 2, ey + 1, INK); return; }
      if (f.blink) { b.rect(cx - 2, ey, 4, 1, skin[0]); return; }
      const h = glow ? 4 : lv > 1.5 ? 3 : 4;
      b.rect(cx - 2, ey - 2, glow ? 5 : 4, h, glow ? p.glow : "#ffffff");
      if (!glow) b.rect(cx - 2, ey - 1, 2, Math.min(3, h), INK);
      const w = lerp(0, 3, ramp(lv, 0.4, 3));                                    // brows come down in the middle
      b.bar(cx + d * 4, ey - 4 - w * 0.6, cx - d * 2, ey - 4 + w, lerp(0.5, 1.5, k), lerp(0.5, 1.6, k), p.style === "bolt" || p.style === "fire" || p.style === "ice" ? mix(p.hair, p.rageHair, k) : hair[0]);
    });
    if (p.style === "ogre" && lv < 2.4) { [-1, 1].forEach(d => { const cx = ex + d * gap; b.rect(cx - 4, ey - 4, 7, 1, "#3a2c28"); b.rect(cx - 4, ey + 3, 7, 1, "#3a2c28"); b.rect(cx - 4, ey - 4, 1, 8, "#3a2c28"); b.rect(cx + 3, ey - 4, 1, 8, "#3a2c28"); }); }      // Gus loses his glasses
    if (p.style !== "dino" || beast < 0.3) b.rect(ex - 1, ey + 4, 2, 2, skin[0]);

    // mouth
    const mx = x - R * 0.28 - (p.style === "dino" ? beast * 11 : 0), my = y + R * 0.5, open = Math.max(roar, ramp(lv, 2.7, 3.6) * (0.35 + 0.15 * Math.sin(t * 5)));
    if (f.joy > 0.5) { b.poly([[mx - 5, my - 1], [mx + 5, my - 1], [mx + 2, my + 4], [mx - 2, my + 4]], "#7a1f2b"); b.rect(mx - 4, my - 1, 8, 1, "#ffffff"); }
    else if (open > 0.05) {
      const w = lerp(5, 9.5, k), h = lerp(3, 12, open);
      b.poly([[mx - w, my - 2], [mx + w, my - 2], [mx + w * 0.75, my - 2 + h], [mx - w * 0.75, my - 2 + h]], "#4a0f1c");
      if (h > 7) b.disc(mx, my - 3 + h, w * 0.5, 2, "#d84a5c");
      for (let i = -2; i <= 2; i++) { b.poly([[mx + i * w * 0.4 - 2, my - 2], [mx + i * w * 0.4 + 2, my - 2], [mx + i * w * 0.4, my + 1.5]], "#fff8e6"); }
      [-1, 1].forEach(d => b.poly([[mx + d * w * 0.62 - 2, my - 1 + h], [mx + d * w * 0.62 + 2, my - 1 + h], [mx + d * w * 0.62, my - 6 + h * 0.8]], "#fff8e6"));
    } else if (lv > 1.6) { b.rect(mx - 5, my - 1, 10, 4, "#ffffff"); b.rect(mx - 5, my + 1, 10, 1, INK); for (let i = -2; i < 3; i++) b.rect(mx + i * 2, my - 1, 1, 4, "#8a8fa0"); }
    else if (lv > 0.6) { b.line(mx - 4, my + 2, mx - 1, my, INK); b.line(mx - 1, my, mx + 3, my + 2, INK); }
    else { b.line(mx - 4, my, mx - 2, my + 2, INK); b.line(mx - 2, my + 2, mx + 2, my + 2, INK); b.line(mx + 2, my + 2, mx + 4, my, INK); }
    if (p.style === "ogre" && beast > 0.2) [-1, 1].forEach(d => b.poly([[mx + d * 6 - 2, my + 3], [mx + d * 6 + 2, my + 3], [mx + d * 7, my + 3 - 8 * beast]], "#fff8e6"));       // tusks
    // a throbbing vein
    if (lv > 1.4) { const v = Math.sin(t * 8) > 0 ? 1 : 0, vx = x + R * 0.5, vy = y - R * 0.55, c = lv > 2.6 ? "#ffffff" : "#c8303c"; b.rect(vx - 3 - v, vy, 3, 1, c); b.rect(vx + 2 + v, vy, 3, 1, c); b.rect(vx, vy - 3 - v, 1, 3, c); b.rect(vx, vy + 2 + v, 1, 3, c); }
  }

  // ---------- the therapist (you) ----------
  // s: x, G, nerve 0-1, t, nod 0-1, hurt, hide 0-1, talk
  function therapist(b, s) {
    const { x, G, t } = s, shake = s.nerve > 0.5 ? Math.round(Math.sin(t * 38) * s.nerve) : 0, skin = tones("#b9794f"), coat = tones("#2f8f8a"), hair = tones("#33222a", 0.5), slack = tones("#3a3550");
    const hipY = G - 24, lean = lerp(0, -5, s.nerve), hx = x + shake, shY = hipY - 25 + Math.sin(t * 1.7) * 0.6, headX = hx + 2 + lean, headY = shY - 12 + (s.nod || 0) * 3;
    chair(b, x, G, 0);
    // legs, one crossed over the other
    b.limb(hx + 2, hipY, hx + 17, hipY + 1, 5.5, 5, slack); b.limb(hx + 17, hipY + 1, hx + 17, G - 4, 4.6, 3.8, slack); b.poly([[hx + 13, G], [hx + 13, G - 6], [hx + 20, G - 6], [hx + 26, G]], "#6b2f3a");
    const kick = Math.sin(t * lerp(2, 9, s.nerve)) * 2;
    b.limb(hx + 1, hipY - 3, hx + 19, hipY - 6, 5.5, 5, slack); b.limb(hx + 19, hipY - 6, hx + 25 + kick, hipY + 9, 4.4, 3.6, slack); b.poly([[hx + 22 + kick, hipY + 14], [hx + 22 + kick, hipY + 8], [hx + 29 + kick, hipY + 8], [hx + 34 + kick, hipY + 13]], "#6b2f3a");
    // body
    b.poly([[hx - 11 + lean * 0.6, shY + 5], [hx - 5 + lean * 0.6, shY], [hx + 8 + lean * 0.6, shY], [hx + 12 + lean * 0.6, shY + 6], [hx + 10, hipY + 2], [hx - 10, hipY + 2]], coat[0]);
    b.poly([[hx - 10 + lean * 0.6, shY + 5], [hx - 5 + lean * 0.6, shY + 1], [hx + 6 + lean * 0.6, shY + 1], [hx + 8 + lean * 0.6, shY + 6], [hx + 6, hipY + 1], [hx - 9, hipY + 1]], coat[1]);
    b.poly([[hx + 2 + lean * 0.6, shY], [hx + 9 + lean * 0.6, shY], [hx + 8, shY + 14]], "#f6efe0");
    // head
    b.limb(hx + 2 + lean * 0.6, shY + 2, headX, headY + 6, 3.5, 3.5, skin);
    b.ball(headX - 8, headY - 7, 6, 6, hair);                                    // bun
    b.disc(headX - 2, headY - 1, 11.5, 11.5, hair[0]);
    b.ball(headX + 1, headY + 1, 9.5, 10.5, skin);
    b.poly([[headX - 10, headY + 5], [headX - 11, headY - 5], [headX - 4, headY - 11], [headX + 6, headY - 10], [headX + 10, headY - 4], [headX + 3, headY - 5], [headX - 4, headY - 2], [headX - 6, headY + 4]], hair[1]);
    b.line(headX - 5, headY - 9, headX + 3, headY - 9, hair[2]);
    const ey = headY + 1, wide = s.nerve > 0.6;
    [0, 7].forEach(d => {                                                        // round glasses
      const cx = headX + 1 + d;
      b.rect(cx - 2, ey - 3, 5, 6, "#eaf6ff"); b.rect(cx - 2, ey - 4, 5, 1, "#e8b23a"); b.rect(cx - 2, ey + 3, 5, 1, "#e8b23a"); b.rect(cx - 3, ey - 3, 1, 6, "#e8b23a"); b.rect(cx + 3, ey - 3, 1, 6, "#e8b23a");
      if (s.blink && !wide) b.rect(cx - 1, ey, 3, 1, INK); else b.rect(cx + (wide ? 0 : 1), ey - 1, wide ? 2 : 2, wide ? 2 : 3, INK);
    });
    if (wide) { b.rect(headX + 3, headY + 7, 4, 3, "#5a1a24"); } else if (s.talk) b.rect(headX + 3, headY + 7, 4, 1 + Math.round(Math.abs(Math.sin(t * 11)) * 2), "#5a1a24"); else { b.rect(headX + 3, headY + 7, 4, 1, skin[0]); b.rect(headX + 7, headY + 6, 1, 1, skin[0]); }
    if (s.hurt) { b.poly([[headX - 10, headY - 4], [headX + 8, headY - 10], [headX + 9, headY - 7], [headX - 10, headY - 1]], "#f4f1e6"); b.rect(headX - 1, headY - 7, 4, 2, "#d84a5c"); }
    if (s.nerve > 0.3) { const d = (t * 14) % 12; b.rect(headX + 11, headY - 6 + d, 2, 3, "#8fdcff"); if (s.nerve > 0.7) b.rect(headX - 12, headY - 9 + (d + 6) % 12, 2, 3, "#8fdcff"); }
    // clipboard: writes when calm, hides behind it when not
    const up = s.hide || 0, cbx = lerp(hx + 14, headX + 13, up), cby = lerp(hipY - 13, headY + 2, up), pen = up < 0.3 ? Math.sin(t * 9) * 2 * (1 - s.nerve) : 0;
    b.limb(hx - 4 + lean * 0.6, shY + 7, hx + 2, shY + 17, 4.2, 3.8, coat);
    b.limb(hx + 2, shY + 17, cbx - 3, cby + 3, 3.6, 3, coat);
    b.poly([[cbx - 6, cby - 8], [cbx + 6, cby - 10], [cbx + 8, cby + 7], [cbx - 4, cby + 9]], "#8a5a34");
    b.poly([[cbx - 4, cby - 6], [cbx + 5, cby - 8], [cbx + 6, cby + 5], [cbx - 3, cby + 7]], "#fdf9ea");
    for (let i = 0; i < 3; i++) b.line(cbx - 2, cby - 3 + i * 3, cbx + 3, cby - 4 + i * 3, "#9aa4b8");
    b.ball(cbx - 4, cby + 4, 3, 3, skin); b.ball(cbx + 4 + pen, cby + 2, 2.8, 2.8, skin); if (up < 0.3) b.line(cbx + 4 + pen, cby + 1, cbx + 8 + pen, cby - 6, "#ffd76a");
  }
  function chair(b, x, G, broken) {
    const c = tones("#8c3f4a", 0.4), wood = "#5a3a28";
    if (broken) {
      b.poly([[x - 26, G], [x - 30, G - 16], [x - 8, G - 22], [x - 2, G - 6], [x - 8, G]], c[1]); b.poly([[x + 4, G], [x + 2, G - 10], [x + 24, G - 12], [x + 28, G]], c[0]);
      b.bar(x - 34, G - 3, x - 22, G - 8, 1.6, 1.6, wood); b.bar(x + 12, G - 14, x + 20, G - 26, 1.6, 1.6, wood); b.line(x - 14, G - 20, x - 10, G - 27, "#cfd6e0"); b.line(x - 10, G - 27, x - 14, G - 31, "#cfd6e0"); return;
    }
    b.rect(x - 15, G - 8, 3, 8, wood); b.rect(x + 11, G - 8, 3, 8, wood);
    b.poly([[x - 21, G - 18], [x - 24, G - 64], [x - 18, G - 71], [x - 4, G - 69], [x - 2, G - 20]], c[0]);
    b.poly([[x - 20, G - 20], [x - 22, G - 62], [x - 17, G - 68], [x - 7, G - 66], [x - 5, G - 20]], c[1]);
    for (let i = 0; i < 3; i++) b.rect(x - 16 + (i % 2) * 5, G - 58 + i * 11, 2, 2, c[2]);
    b.poly([[x - 20, G - 22], [x + 16, G - 22], [x + 17, G - 7], [x - 20, G - 7]], c[0]); b.poly([[x - 19, G - 22], [x + 14, G - 22], [x + 14, G - 13], [x - 19, G - 13]], c[1]);
  }
  function dizzy(b, x, G, t, hurt) {                     // upside down on the floor after the smash
    const coat = tones("#2f8f8a"), skin = tones("#b9794f"), slack = tones("#3a3550"), k = Math.sin(t * 3) * 1.5;
    b.limb(x - 6, G - 14, x + 4, G - 36 + k, 5, 4.4, slack); b.poly([[x + 1, G - 45 + k], [x + 12, G - 42 + k], [x + 9, G - 36 + k], [x + 1, G - 36 + k]], "#6b2f3a");
    b.limb(x - 10, G - 14, x - 14, G - 34 - k, 5, 4.4, slack); b.poly([[x - 22, G - 40 - k], [x - 11, G - 42 - k], [x - 10, G - 34 - k], [x - 18, G - 34 - k]], "#6b2f3a");
    b.poly([[x - 18, G - 16], [x + 2, G - 18], [x + 12, G - 4], [x + 8, G], [x - 12, G]], coat[1]); b.limb(x + 4, G - 8, x + 20, G - 3, 4, 3, coat); b.ball(x + 22, G - 4, 3, 3, skin);
    b.disc(x + 10, G - 9, 10, 8, "#33222a"); b.ball(x + 12, G - 8, 8.5, 7.5, skin);
    [9, 15].forEach(d => { b.line(x + d - 1, G - 11, x + d + 2, G - 8, INK); b.line(x + d + 2, G - 11, x + d - 1, G - 8, INK); }); b.rect(x + 11, G - 5, 4, 2, "#5a1a24");
    for (let i = 0; i < 4; i++) { const a = t * 4 + i * 1.57, sx = x + 12 + Math.cos(a) * 16, sy = G - 22 + Math.sin(a) * 4; b.rect(sx - 2, sy, 5, 1, "#ffd76a"); b.rect(sx, sy - 2, 1, 5, "#ffd76a"); }
  }

  // ---------- the room ----------
  function room(b, p, W, H, G, mood) {
    const R = p.room, wallH = G - 12, night = { day: ["#8cc8f0", "#bfe3f7", "#ffffff"], sunset: ["#f0875c", "#ffc27a", "#ffe9b0"], snow: ["#a9c3dc", "#d5e4f0", "#ffffff"], storm: ["#3a3f66", "#565c8c", "#8a90bc"] }[R.sky];
    b.rect(0, 0, W, H, R.wall);
    for (let x = 6; x < W; x += 22) b.rect(x, 0, 8, wallH - 34, mix(R.wall, "#ffffff", 0.07));      // wallpaper
    b.rect(0, wallH - 36, W, 3, R.trim); b.rect(0, wallH - 33, W, 1, mix(R.low, INK, 0.4)); b.rect(0, wallH - 32, W, 32, R.low);
    for (let x = 4; x < W; x += 34) { b.rect(x, wallH - 27, 28, 21, mix(R.low, INK, 0.16)); b.rect(x + 1, wallH - 26, 27, 20, mix(R.low, "#ffffff", 0.06)); }
    b.rect(0, wallH - 2, W, 4, R.trim);
    b.rect(0, wallH + 2, W, H - wallH, R.floor);
    for (let j = 0, y = wallH + 2; y < H; j++, y += 7) { b.rect(0, y, W, 1, R.floor2); for (let x = (j * 37) % 60; x < W; x += 60) b.rect(x, y, 1, 7, R.floor2); }
    // window, at the back in the middle
    const wx = W * 0.455 - 34, wy = 24, ww = 68, wh = Math.min(62, wallH - 78);
    b.rect(wx - 5, wy - 5, ww + 10, wh + 10, mix(R.trim, INK, 0.35)); b.rect(wx - 4, wy - 4, ww + 8, wh + 7, R.trim); b.rect(wx, wy, ww, wh, night[0]); b.rect(wx, wy + wh * 0.55, ww, wh * 0.45, night[1]);
    if (R.sky === "day") { b.disc(wx + 52, wy + 13, 7, 7, "#fff1b0"); b.disc(wx + 18, wy + 18, 9, 4, night[2]); b.disc(wx + 27, wy + 16, 7, 5, night[2]); }
    if (R.sky === "sunset") { b.disc(wx + 40, wy + wh * 0.66, 11, 11, night[2]); b.rect(wx, wy + 14, 26, 2, "#ffb27a"); b.rect(wx + 40, wy + 9, 22, 2, "#ffb27a"); }
    if (R.sky === "storm") { b.disc(wx + 20, wy + 12, 16, 7, "#2b2f50"); b.disc(wx + 46, wy + 10, 18, 8, "#2b2f50"); }
    for (let i = 0; i < 6; i++) { const h = [14, 24, 18, 30, 20, 12][i], bx = wx + i * 12 - 2; b.rect(Math.max(wx, bx), wy + wh - h, 11, h, mix(night[0], INK, 0.45)); for (let j = 4; j < h - 3; j += 5) if ((i * 7 + j) % 3) b.rect(Math.max(wx, bx) + 3 + (j % 2) * 3, wy + wh - h + j, 2, 2, "#ffe08a"); }
    b.rect(wx + ww / 2 - 1, wy, 3, wh, R.trim); b.rect(wx, wy + wh / 2 - 1, ww, 3, R.trim); b.rect(wx - 8, wy + wh + 3, ww + 16, 4, R.trim); b.rect(wx - 8, wy + wh + 7, ww + 16, 1, mix(R.trim, INK, 0.5));
    const cur = tones(mix(R.rug, "#ffffff", 0.12), 0.3); [[wx - 13, 1], [wx + ww - 1, -1]].forEach(([cx, d]) => { b.rect(cx, wy - 8, 14, wh + 13, cur[1]); for (let i = 0; i < 3; i++) b.rect(cx + 2 + i * 4, wy - 6, 1, wh + 10, cur[0]); }); b.rect(wx - 17, wy - 11, ww + 34, 3, "#5a3a28");
    // bookshelf on the far left
    const bx = W * 0.03, by = wallH - 92, bw = W > 500 ? 62 : 44; b.rect(bx, by, bw, 92, "#4a2f22"); b.rect(bx + 2, by + 2, bw - 4, 88, "#33201a");
    for (let r = 0; r < 4; r++) { b.rect(bx + 2, by + 21 + r * 22, bw - 4, 3, "#6b4632"); let x = bx + 3, i = r * 3; while (x < bx + bw - 7) { const w = 3 + (i * 5) % 4, h = 12 + (i * 7) % 7; if ((i + r) % 7 !== 5) { b.rect(x, by + 21 + r * 22 - h, w, h, ["#c2554a", "#d9a441", "#4f8a8f", "#7a5aa0", "#dfe6cf", "#4a6c9c"][i % 6]); b.rect(x, by + 23 + r * 22 - h, w, 1, "#fff3c4"); } x += w + 1; i++; } }
    // couch
    const cx = couchX(W), s = tones(R.sofa, 0.36);
    b.disc(cx - 6, G + 5, 92, 9, mix(R.floor, INK, 0.2)); b.disc((cx + chairX(W)) / 2, G + 8, (cx - chairX(W)) * 0.72, 13, R.rug); b.disc((cx + chairX(W)) / 2, G + 8, (cx - chairX(W)) * 0.64, 10, R.rug2); b.disc((cx + chairX(W)) / 2, G + 8, (cx - chairX(W)) * 0.6, 9, R.rug);
    b.rect(cx - 46, G - 6, 4, 8, "#4a2f22"); b.rect(cx + 44, G - 6, 4, 8, "#4a2f22");
    b.disc(cx + 1, G - 46, 52, 16, s[0]); b.rect(cx - 50, G - 46, 102, 32, s[0]); b.disc(cx, G - 47, 50, 14, s[1]); b.rect(cx - 49, G - 46, 99, 26, s[1]); b.rect(cx, G - 58, 1, 38, s[0]);
    [-25, 25].forEach(d => { b.rect(cx + d - 1, G - 45, 2, 2, s[2]); });
    b.rect(cx - 46, G - 25, 94, 12, s[2]); b.rect(cx - 46, G - 22, 94, 12, s[1]); b.rect(cx - 46, G - 11, 94, 7, s[0]); b.rect(cx, G - 24, 1, 13, s[0]);
    [-1, 1].forEach(d => { b.ball(cx + d * 51, G - 30, 9, 8, s); b.rect(cx + d * 51 - 8, G - 30, 16, 26, s[0]); b.rect(cx + d * 51 - 7, G - 30, 13, 24, s[1]); });
  }
  const couchX = W => Math.round(W * (W > 500 ? 0.66 : 0.71)), chairX = W => Math.round(W * (W > 500 ? 0.3 : 0.25));

  // things that react to the mood: pictures tilt, the lamp swings, cracks spread
  function props(b, p, W, H, G, r, t, wreck) {
    const wallH = G - 12, cx = couchX(W), chx = chairX(W), jig = r > 2.4 ? Math.round(Math.sin(t * 31)) : 0, tilt = wreck ? 1 : ramp(r, 0.8, 3.6);
    const frame = (x, y, w, h, d, art) => {
      const a = tilt * d, q = (u, v) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)];
      b.line(x, y - h / 2 - 5, ...q(-w / 2 + 3, -h / 2), "#3a2c28"); b.line(x, y - h / 2 - 5, ...q(w / 2 - 3, -h / 2), "#3a2c28");
      b.poly([q(-w / 2, -h / 2), q(w / 2, -h / 2), q(w / 2, h / 2), q(-w / 2, h / 2)], "#6b4632"); b.poly([q(-w / 2 + 2, -h / 2 + 2), q(w / 2 - 2, -h / 2 + 2), q(w / 2 - 2, h / 2 - 2), q(-w / 2 + 2, h / 2 - 2)], "#fdf9ea"); art(q);
    };
    frame(chx + 6, 40, 34, 25, -0.28, q => { for (let i = 0; i < 3; i++) b.line(...q(-11, -6 + i * 4), ...q(i === 2 ? 4 : 11, -6 + i * 4), "#8a8fa0"); b.disc(...q(9, 6), 3, 3, "#d84a5c"); });       // the diploma
    frame(cx + (W > 500 ? 30 : 8), 36, 46, 30, 0.34, q => { b.poly([q(-20, -12), q(20, -12), q(20, 12), q(-20, 12)], "#8cc8f0"); b.poly([q(-20, 3), q(20, 3), q(20, 12), q(-20, 12)], "#3f8fb0"); b.poly([q(-20, 8), q(8, 8), q(16, 12), q(-20, 12)], "#f0dca0"); b.disc(...q(12, -6), 4, 4, "#fff1b0"); });   // a calm beach
    // floor lamp, right of the couch
    const lx = Math.min(W - 22, cx + 78), sw = r > 1.5 ? Math.sin(t * 5) * (r - 1.2) * 1.6 : 0, on = !wreck && (r < 2.6 || Math.sin(t * 23) + Math.sin(t * 7) > -0.6);
    if (wreck) { b.bar(lx - 6, G - 2, lx + 16, G - 20, 1, 1, "#3a3550"); b.poly([[lx + 8, G - 12], [lx + 20, G - 30], [lx + 28, G - 18]], "#b8a878"); } else { b.rect(lx - 7, G - 3, 15, 3, "#3a3550"); b.bar(lx, G - 4, lx + sw, G - 78, 1, 1, "#3a3550"); b.poly([[lx + sw - 7, G - 96], [lx + sw + 7, G - 96], [lx + sw + 13, G - 76], [lx + sw - 13, G - 76]], on ? "#ffe9a8" : "#b8a878"); if (on) b.poly([[lx + sw - 5, G - 94], [lx + sw + 3, G - 94], [lx + sw + 5, G - 80], [lx + sw - 8, G - 80]], "#fff8d8"); }
    // plant by the bookshelf
    const px = W * 0.03 + (W > 500 ? 78 : 22), pg = W > 500 ? G - 2 : G + 16, wilt = ramp(r, 1, 4);
    b.poly([[px - 8, pg - 14], [px + 8, pg - 14], [px + 6, pg], [px - 6, pg]], "#c2664a"); b.rect(px - 9, pg - 16, 18, 4, "#d98060");
    for (let i = 0; i < 7; i++) { const a = -2.7 + i * 0.38, L = 20 + (i % 3) * 5, ex = px + Math.cos(a) * L, ey = pg - 16 + Math.sin(a) * L * lerp(1, 0.25, wilt) + wilt * 6; b.bar(px, pg - 16, lerp(px, ex, 0.55), lerp(pg - 16, ey, 0.75) - 2, 1.4, 2.2, "#3f7d4a"); b.bar(lerp(px, ex, 0.55), lerp(pg - 16, ey, 0.75) - 2, ex, ey, 2.2, 0.8, i % 2 ? "#5fae6b" : "#4c9658"); }
    // side table with water and tissues
    const tx = (cx + chx) / 2 + (W > 500 ? 4 : 2), ty = G + 2;
    if (wreck) { b.bar(tx - 16, ty + 1, tx + 2, ty - 8, 1.4, 1.4, "#5a3a28"); b.poly([[tx - 10, ty - 4], [tx + 18, ty - 10], [tx + 20, ty - 6], [tx - 8, ty]], "#7a5235"); b.disc(tx + 4, ty + 4, 14, 2, "#8fdcff"); }
    else { b.rect(tx - 12, ty - 18, 2, 18, "#5a3a28"); b.rect(tx + 11, ty - 18, 2, 18, "#5a3a28"); b.rect(tx - 16, ty - 22, 33, 4, "#7a5235"); b.rect(tx - 16, ty - 22, 33, 1, "#a37450"); b.rect(tx - 11, ty - 29 + jig, 12, 7, "#79b8b4"); b.poly([[tx - 8, ty - 29 + jig], [tx - 5, ty - 35 + jig], [tx - 2, ty - 29 + jig]], "#ffffff"); b.rect(tx + 6, ty - 31 - jig, 6, 9, "#cfeeff"); b.rect(tx + 7, ty - 27 - jig, 4, 5, "#8fdcff"); }
    // cracks
    const crack = (x, y, pts, c) => { let a = [x, y]; pts.forEach(q => { const n = [x + q[0], y + q[1]]; b.line(...a, ...n, c); b.line(a[0] + 1, a[1], n[0] + 1, n[1], c); a = n; }); };
    const ck = mix(p.room.wall, INK, 0.55);
    if (r > 2.5 || wreck) { crack(cx + 64, 0, [[-5, 9], [3, 18], [-7, 30], [0, 41]], ck); crack(cx - 58, wallH - 40, [[-6, -10], [2, -19], [-5, -31]], ck); }
    if (r > 3.3 || wreck) { crack(chx + 44, 0, [[6, 8], [-2, 17], [8, 29], [3, 37], [11, 50]], ck); crack(cx - 10, G + 14, [[-18, 4], [-34, 1], [-52, 8], [-70, 4]], mix(p.room.floor, INK, 0.5)); }
    if (wreck) { b.disc(chx + 2, G + 3, 46, 8, mix(p.room.floor, INK, 0.45)); [[-40, 3], [-22, 8], [30, 9], [48, 2], [14, 11]].forEach(([u, v], i) => crack(chx + 2, G + 3, [[u * 0.6, v * 0.5], [u * 1.2, v]], mix(p.room.floor, INK, 0.6))); }
  }

  // ---------- styles for the speech bubbles and the temper bar ----------
  const CSS = `
.of { position: relative; container-type: inline-size; background: var(--bg); border: var(--line, 2px) solid var(--accent); box-shadow: var(--shadow, 4px 4px 0 #050a14); }
.of-view { position: relative; overflow: hidden; }
.of canvas { display: block; width: 100%; height: auto; image-rendering: pixelated; image-rendering: crisp-edges; image-rendering: pixelated; }
.of-say { position: absolute; max-width: 44%; padding: 3px 9px 4px; background: #fffdf2; color: #141a2c; border: 2px solid #0a0f1c; box-shadow: 3px 3px 0 rgba(5, 10, 20, .55); font-family: var(--pixel, monospace); font-size: clamp(14px, 3.1cqw, 22px); line-height: 1.05; letter-spacing: .5px; transform: translateY(-100%); pointer-events: none; }
.of-say[hidden] { display: none; }
.of-say::after { content: ""; position: absolute; top: 100%; width: 8px; height: 8px; background: #fffdf2; border: solid #0a0f1c; border-width: 0 2px 2px 0; }
.of-say.you { left: 3%; } .of-say.you::after { left: 38%; }
.of-say.patient { right: 3%; } .of-say.patient::after { right: 46%; }
.of-say.hot { background: #ffe3dc; color: #a3121f; font-size: clamp(17px, 4vw, 30px); font-size: clamp(16px, 4cqw, 30px); }
.of-say.hot::after { background: #ffe3dc; }
.of-bar { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 14px; padding: 7px 10px; border-top: var(--line, 2px) solid var(--accent); background: var(--panel); font-family: var(--pixel, monospace); font-size: 18px; line-height: 1; letter-spacing: 1px; text-transform: uppercase; color: var(--muted); }
.of-who b { font-weight: 400; color: var(--text); }
.of-temper { display: flex; align-items: center; gap: 8px; flex: 1 1 210px; }
.of-cells { display: flex; gap: 3px; flex: 1; max-width: 230px; }
.of-cells i { flex: 1; height: 14px; background: var(--bg); border: 2px solid var(--panel-2); }
.of-cells i.on { background: var(--c); border-color: var(--c); }
.of-mood { min-width: 76px; color: var(--c); }
.of-note { color: var(--accent-2); margin-left: auto; }
.of.r3 .of-cells i.on { animation: of-blink .5s steps(2) infinite; }
@keyframes of-blink { 50% { opacity: .45; } }
.of .of-view.shake canvas { animation: of-shake .4s steps(6); }
.of .of-view.quake canvas { animation: of-quake .6s steps(8); }
@keyframes of-shake { 20% { transform: translate(-3px, 1px); } 45% { transform: translate(3px, -1px); } 70% { transform: translate(-2px, 0); } }
@keyframes of-quake { 10% { transform: translate(-9px, 6px); } 25% { transform: translate(8px, -7px); } 45% { transform: translate(-7px, 4px); } 65% { transform: translate(5px, -3px); } 85% { transform: translate(-2px, 1px); } }
@media (prefers-reduced-motion: reduce) { .of.r3 .of-cells i.on, .of .of-view.shake canvas, .of .of-view.quake canvas { animation: none; } }`;
  const MOOD_COLOR = ["#6ee7a0", "#d7e36a", "#ffb84d", "#ff7a3c", "#ff3d4d"];
  let styled = false;

  // ---------- one scene ----------
  function create(host, o) {
    if (!styled) { const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); styled = true; }
    const W = o.w || 384, H = o.h || 212, G = H - 28, reduced = o.reduced || (() => false), emit = n => { if (quiet) return; try { o.onEvent && o.onEvent(n); } catch (e) { console.error(e); } };
    const el = document.createElement("div");
    el.className = "of";
    el.innerHTML = `<div class="of-view"><canvas width="${W}" height="${H}" role="img"></canvas><div class="of-say you" hidden></div><div class="of-say patient" hidden></div></div>
      <div class="of-bar"><span class="of-who"></span><span class="of-temper"><span>Temper</span><span class="of-cells">${"<i></i>".repeat(4)}</span><span class="of-mood" role="status"></span></span><span class="of-note"></span></div>`;
    host.appendChild(el);
    const canvas = el.querySelector("canvas"), view = el.querySelector(".of-view"), out = canvas.getContext("2d"), sayEl = { you: el.querySelector(".of-say.you"), patient: el.querySelector(".of-say.patient") };
    out.imageSmoothingEnabled = false;
    const back = sheet(W, H), fig = sheet(W, H), ink = sheet(W, H), screen = brush(out);

    const S = {
      id: ORDER.includes(o.patient) ? o.patient : ORDER[0], r: 0, rage: 0, x: 0, sit: 1, lift: 0, swing: 0, roar: 0, arms: 0, joy: 0, gone: false, front: false,
      nod: 0, hurt: false, wreck: false, fly: null, talk: 0, bits: [], flash: 0, t: 0, blink: 0, pblink: 0
    };
    const home = () => couchX(W) - 2;
    let steps = [], step = null, quiet = false, stopped = false, raf = 0, last = 0, roomFor = "", sayT = { you: 0, patient: 0 }, seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const any = a => a[Math.floor(Math.random() * a.length)];

    // ---- text over the picture ----
    function say(who, text, ms, hot) {
      const e = sayEl[who];
      clearTimeout(sayT[who]);
      if (!text) { e.hidden = true; return; }
      e.textContent = text; e.hidden = false; e.classList.toggle("hot", !!hot);
      place(who);
      sayT[who] = setTimeout(() => { e.hidden = true; }, ms || 2600);
    }
    function place(who) {
      const k = clamp(S.r / 4, 0, 1), top = who === "you" ? G - 76 : lerp(G - 78, G - 112, S.r > 2.4 ? 1 : k);
      sayEl[who].style.top = clamp(top / H * 100, 17, 90) + "%";
    }
    function bar() {
      const lv = clamp(Math.round(S.rage), 0, 4), p = P[S.id];
      el.style.setProperty("--c", MOOD_COLOR[lv]);
      el.classList.toggle("r3", lv === 3);
      el.querySelector(".of-who").innerHTML = `<b>${p.name}</b>, ${lv >= 3 ? p.beast : p.job}`;
      el.querySelectorAll(".of-cells i").forEach((c, i) => c.classList.toggle("on", i < lv));
      el.querySelector(".of-mood").textContent = RAGE[lv];
      canvas.setAttribute("aria-label", S.wreck ? `The office is wrecked. ${p.name} attacked the therapist.` : `A therapist in a chair across from ${p.name}, who is ${RAGE[lv].toLowerCase()}.`);
    }
    function jolt(cls) { if (quiet || reduced()) return; view.classList.remove("shake", "quake"); void view.offsetWidth; view.classList.add(cls); }

    // ---- particles ----
    const puff = (x, y, o2) => { if (!reduced()) S.bits.push(Object.assign({ x, y, vx: 0, vy: -10, life: 1, age: 0, kind: "steam" }, o2)); };
    function burst(x, y, n, colors, v) { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, s = v * (0.4 + rnd()); puff(x, y, { vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * 0.5, g: 190, kind: "chip", c: colors[i % colors.length], size: 2 + Math.floor(rnd() * 4), life: 0.9 + rnd() * 0.6 }); } }
    function drawBits(b) {
      S.bits.forEach(q => {
        const u = q.age / q.life;
        if (q.kind === "steam") { const r = 2 + u * 5; b.disc(q.x, q.y, r, r, u < 0.5 ? "#ffffff" : "#cfd8e6"); }
        else if (q.kind === "heart") { const x = Math.round(q.x + Math.sin(q.age * 5) * 3), y = q.y; b.rect(x - 3, y - 2, 3, 3, "#ff5d8f"); b.rect(x + 1, y - 2, 3, 3, "#ff5d8f"); b.rect(x - 3, y, 7, 2, "#ff5d8f"); b.rect(x - 2, y + 2, 5, 1, "#ff5d8f"); b.rect(x - 1, y + 3, 3, 1, "#ff5d8f"); b.rect(x, y + 4, 1, 1, "#ff5d8f"); b.rect(x - 2, y - 1, 1, 1, "#ffd0de"); }
        else if (q.kind === "ring") { const r = u * 74; for (let i = 0; i < 30; i++) { const a = i * 0.21; b.rect(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r * 0.75, 2, 2, u < 0.6 ? "#c8f5ff" : "#8fdcff"); } }
        else if (q.kind === "mark") { const s = u < 0.2 ? u * 5 : 1; b.bar(q.x, q.y - 9 * s, q.x, q.y - 2, 2, 1, "#ff3d4d"); b.rect(q.x - 1, q.y + 1, 3, 3, "#ff3d4d"); }
        else b.rect(q.x, q.y, q.size, q.size, q.c);
      });
    }

    // ---- the script: small timed steps, played one after another ----
    // { ms, at(u) while it runs, end() once, on: [[u, fn]] once each }
    function play(list) { finish(); steps = list; nextStep(); }
    function nextStep() { step = steps.shift() || null; if (step) { step.age = 0; step.marks = (step.on || []).slice(); if (reduced()) step.ms = Math.min(step.ms, step.slow || 60); if (step.start) step.start(); } }
    function advance(dt) {
      if (!step) return;
      step.age += dt * 1000;
      const u = clamp(step.age / step.ms, 0, 1);
      if (step.at) step.at(u);
      while (step && step.marks.length && u >= step.marks[0][0]) step.marks.shift()[1]();
      if (step && u >= 1) { const e = step.end; step = null; if (e) e(); nextStep(); }
    }
    function finish() { let n = 0; quiet = true; while (step && n++ < 40) advance(60); quiet = false; S.bits = []; S.flash = 0; }      // without its sounds

    // temper moves smoothly from where it is to r
    const toRage = (r, ms, more) => { let from = 0; return Object.assign({ ms, start() { from = S.r; S.rage = r; bar(); }, at(u) { S.r = lerp(from, r, ease(u)); S.sit = posture(); } }, more); };
    const posture = () => 1 - ramp(S.r, 2.35, 2.85);
    function settle() { Object.assign(S, { r: S.rage, x: home(), sit: 1 - ramp(S.rage, 2.35, 2.85), lift: 0, swing: 0, roar: 0, arms: 0, joy: 0, gone: false, front: false, fly: null, nod: 0 }); }

    const leave = () => {
      let x0 = 0;
      return [
        { ms: 750, start() { S.joy = 1; say("patient", any(LINES.bye), 1900); emit("bye"); }, at(u) { S.sit = 1 - ease(ramp(u, 0, 0.35)); S.lift = Math.abs(Math.sin(u * 9.4)) * 8 * ramp(u, 0.3, 0.5); if (rnd() < 0.2) puff(S.x - 12 + rnd() * 24, G - 70, { kind: "heart", vy: -22, life: 1.1 }); } },
        { ms: 950, start() { x0 = S.x; S.lift = 0; }, at(u) { S.joy = 1 - u; S.x = lerp(x0, W + 40, u); S.swing = Math.sin(u * 22); }, end() { S.gone = true; S.joy = 0; S.swing = 0; } }
      ];
    };
    const arrive = (id, line, r) => [                     // r: the temper they walk in with
      { ms: 950, start() { S.id = id; S.rage = S.r = r || 0; S.gone = false; S.joy = 0; S.sit = 0; S.lift = 0; S.x = W + 40; bar(); emit("enter"); }, at(u) { S.x = lerp(W + 40, home(), ease(u)); S.swing = Math.sin(u * 20) * (1 - u * 0.5); } },
      { ms: 300, start() { S.swing = 0; say("patient", line || any(r ? LINES.patient[r] : LINES.hi), 2600); }, at(u) { S.sit = ease(u); }, end() { settle(); } }
    ];

    const scene = {
      el, w: W, h: H,
      get busy() { return !!step; }, get patient() { return S.id; }, get rage() { return S.rage; },
      calm(a) {
        const r = clamp(a.rage || 0, 0, 3);
        const list = [toRage(r, 800, {
          start: null, on: [[0, () => { emit("breathe"); say("you", any(LINES.good), 2300); say("patient", ""); S.talk = 1.3; puff(S.x - 4, G - 48, { kind: "ring", vy: 0, life: 0.8 }); }], [0.6, () => { if (!a.cured) { puff(S.x - 18, G - 56, { vx: -26, vy: -4, life: 0.8 }); puff(S.x - 16, G - 52, { vx: -20, vy: 0, life: 0.7 }); } }]]
        })];
        const st = toRage(r, 800); list[0].start = st.start; const base = st.at; list[0].at = u => { base(u); S.nod = Math.max(0, Math.sin(u * 9.4)); };
        if (a.cured) { list.push(...leave()); if (a.next) list.push(...arrive(a.next, "", clamp(a.nextRage || 0, 0, 2))); }
        play(list.concat({ ms: 1, end() { settleIf(a); if (a.done) a.done(); } }));
      },
      anger(a) {
        const r = clamp(a.rage, 0, 4), p = () => P[S.id];
        if (r < 4) {
          play([toRage(r, 750, { on: [[0.05, () => { emit("growl"); jolt("shake"); say("you", any(r >= 3 ? LINES.scared : LINES.bad), 2400); say("patient", any(LINES.patient[Math.round(r)]), 2800, r >= 3); puff(S.x + 6, G - 108, { kind: "mark", vy: -6, life: 0.9 }); for (let i = 0; i < 2 + r * 2; i++) puff(S.x + (i % 2 ? 14 : -20), G - 84 - r * 4, { vx: (i % 2 ? 1 : -1) * (14 + rnd() * 18), vy: -14 - rnd() * 12, life: 0.7 + rnd() * 0.4 }); }]] }),
            { ms: 1, end() { settle(); if (a.done) a.done(); } }]);
          return;
        }
        let x0 = 0;
        const hit = chairX(W) + 6;
        play([
          toRage(4, 600, { slow: 60, on: [[0, () => { emit("growl"); jolt("shake"); say("you", "Uh oh.", 1200); }]] }),
          { ms: 900, slow: 500, start() { emit("roar"); jolt("quake"); say("patient", any(LINES.patient[4]), 1500, true); burst(S.x, G - 80, 10, [P[S.id].top, "#ffffff"], 90); }, at(u) { S.roar = Math.sin(u * Math.PI) * 0.4 + 0.6; S.arms = ease(ramp(u, 0.55, 1)); if (rnd() < 0.25) puff(S.x - 20 + rnd() * 40, G - 120, { vy: -40, life: 0.6 }); } },
          { ms: 420, start() { x0 = S.x; S.front = true; emit("leap"); say("you", "AAAH!", 900, true); }, at(u) { S.x = lerp(x0, hit + 26, u); S.lift = Math.sin(u * Math.PI) * 58; S.arms = 1; S.roar = 1; } },
          { ms: 900, slow: 60, start() { emit("smash"); jolt("quake"); S.wreck = true; S.flash = reduced() ? 0 : 1; S.lift = 0; S.arms = 0; S.fly = { x: chairX(W), y: G - 40, a: 0 }; burst(hit, G - 20, 34, ["#8c3f4a", "#5a3a28", "#fdf9ea", "#7a5235", "#ffd76a"], 170); bar(); },
            at(u) { S.roar = 1 - u * 0.5; const f = S.fly; f.x = lerp(chairX(W) - 6, 30, u); f.y = G - 34 - Math.sin(u * Math.PI) * 100 - (u > 0.8 ? 0 : 0); f.a = Math.floor(u * 9); } },
          { ms: 500, slow: 60, start() { S.fly = { down: true, x: 34 }; burst(34, G - 6, 8, ["#ffffff", "#cfd8e6"], 60); jolt("shake"); } , at() { S.roar = 0.4; } },
          { ms: 1, end() { S.r = S.rage = 4; S.sit = 0; S.arms = 0; S.roar = 0.35; S.wreck = true; bar(); if (a.done) a.done(); } }
        ]);
      },
      recover(a) {
        a = a || {};
        const id = a.next || S.id, same = id === S.id;
        finish(); S.wreck = false; S.roar = 0; S.arms = 0; S.front = false; S.hurt = true; S.fly = null; S.bits = []; S.gone = true; S.flash = 0; S.r = 0; S.rage = 0; S.id = id; say("you", ""); say("patient", ""); bar();
        play(arrive(id, same ? any(LINES.sorry) : "").concat({ ms: 1, end() { settle(); if (a.done) a.done(); } }));
      },
      reset(a) {
        a = a || {};
        steps = []; step = null; S.bits = []; S.flash = 0; S.wreck = false; S.fly = null; S.talk = 0;
        if (a.patient && P[a.patient]) S.id = a.patient;
        if (typeof a.hurt === "boolean") S.hurt = a.hurt;
        S.rage = clamp(a.rage || 0, 0, 3); say("you", ""); say("patient", ""); settle(); bar(); draw();
      },
      wrecked() { scene.reset({}); Object.assign(S, { r: 4, rage: 4, sit: 0, roar: 0.35, wreck: true, front: true, x: chairX(W) + 32, fly: { down: true, x: 34 } }); bar(); draw(); },
      note(html) { el.querySelector(".of-note").innerHTML = html; },
      say: (who, text, ms) => say(who, text, ms, who === "patient" && S.rage >= 3),
      finish, stop() { stopped = true; cancelAnimationFrame(raf); clearTimeout(sayT.you); clearTimeout(sayT.patient); }
    };
    function settleIf(a) { if (a.cured && !a.next) { S.gone = true; return; } settle(); }

    // ---- drawing ----
    function stamp(paint) {                              // a figure with a dark outline all around
      fig.g.clearRect(0, 0, W, H); paint(fig.b);
      ink.g.globalCompositeOperation = "source-over"; ink.g.clearRect(0, 0, W, H); ink.g.drawImage(fig.c, 0, 0); ink.g.globalCompositeOperation = "source-in"; ink.g.fillStyle = INK; ink.g.fillRect(0, 0, W, H);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => out.drawImage(ink.c, d[0], d[1]));
      out.drawImage(fig.c, 0, 0);
    }
    function draw() {
      const p = P[S.id], t = S.t, k = clamp(S.r / 4, 0, 1);
      if (roomFor !== S.id) { room(back.b, p, W, H, G); roomFor = S.id; }
      out.drawImage(back.c, 0, 0);
      props(screen, p, W, H, G, S.r, t, S.wreck);
      const drawP = () => { if (!S.gone) { screen.disc(S.x - 2, G + 1, lerp(16, 46, k) * (1 - S.lift / 160), 4, "rgba(5,10,20,.35)"); stamp(b => patient(b, p, { x: S.x, G: G + (S.sit < 0.5 ? 2 : 0), r: S.r, sit: S.sit, lift: S.lift, swing: S.swing, roar: S.roar, arms: S.arms, joy: S.joy, t, blink: S.pblink > 0 })); } };
      const drawT = () => {
        const cx = chairX(W);
        if (S.wreck) stamp(b => chair(b, cx, G + 2, 1));
        if (!S.fly) { screen.disc(cx + 2, G + 2, 30, 4, "rgba(5,10,20,.35)"); stamp(b => therapist(b, { x: cx, G: G + 2, t, nerve: ramp(S.r, 1.2, 3.2), hide: ramp(S.r, 2.5, 3.1), nod: S.nod, hurt: S.hurt, talk: S.talk > 0, blink: S.blink > 0 })); }
        else if (S.fly.down) stamp(b => dizzy(b, S.fly.x, G + 8, t));
        else { const f = S.fly; stamp(b => { const a = f.a * 0.8, q = (u, v) => [f.x + u * Math.cos(a) - v * Math.sin(a), f.y + u * Math.sin(a) + v * Math.cos(a)]; const coat = tones("#2f8f8a"), sk = tones("#b9794f"), sl = tones("#3a3550"); b.limb(...q(0, 8), ...q(-8, 24), 5, 4, sl); b.limb(...q(2, 8), ...q(12, 22), 5, 4, sl); b.limb(...q(0, -6), ...q(0, 9), 9, 8, coat); b.limb(...q(-6, -4), ...q(-20, -12), 4, 3, coat); b.limb(...q(6, -4), ...q(20, -14), 4, 3, coat); b.disc(...q(-2, -18), 10, 10, "#33222a"); b.ball(...q(1, -17), 8.5, 8.5, sk); b.rect(q(-3, -18)[0], q(-3, -18)[1], 2, 2, INK); b.rect(q(4, -18)[0], q(4, -18)[1], 2, 2, INK); b.disc(...q(1, -12), 2, 2, "#5a1a24"); }); }
      };
      if (S.front) { drawT(); drawP(); } else { drawP(); drawT(); }
      drawBits(screen);
      if (S.r > 2.7 && !S.gone) aura(p, t);
      if (S.flash > 0) { out.fillStyle = `rgba(255,255,255,${Math.round(S.flash * 4) / 5})`; out.fillRect(0, 0, W, H); }
    }
    function aura(p, t) {                                // sparks around a furious patient
      const b = screen, n = S.r > 3.5 ? 9 : 5;
      for (let i = 0; i < n; i++) {
        const u = (t * 0.9 + i * 0.37) % 1, a = i * 2.4, x = S.x + Math.cos(a) * (48 + i * 3), y = G - 20 - S.lift - u * 90;
        if (p.style === "fire") { b.rect(x, y, 3, 3, u < 0.5 ? "#ffd76a" : "#ff7a3c"); b.rect(x + 1, y - 3, 1, 2, "#ff7a3c"); }
        else if (p.style === "ice") { b.rect(x - 2, y, 5, 1, "#e6f8ff"); b.rect(x, y - 2, 1, 5, "#e6f8ff"); }
        else if (p.style === "bolt") { if (Math.floor(t * 10 + i) % 3 === 0) { b.line(x, y, x + 4, y + 7, "#fff89a"); b.line(x + 4, y + 7, x, y + 9, "#fff89a"); b.line(x, y + 9, x + 5, y + 17, "#ffe95e"); } }
        else if (p.style === "ogre") b.rect(x, y, 2, 2, u < 0.5 ? "#a8e07a" : "#58b046");
        else b.rect(x, y, 3, 2, u < 0.5 ? "#ffd08a" : "#b5772c");
      }
    }
    function tick(now) {
      if (stopped) return;
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000 || 0);
      if (now - last < (reduced() && !step ? 400 : 30)) return;        // about 30 pictures a second are enough
      last = now;
      S.t += reduced() ? 0 : dt;
      advance(dt);
      S.talk = Math.max(0, S.talk - dt); S.flash = Math.max(0, S.flash - dt * 4);
      S.blink -= dt; if (S.blink < -3 - (seed % 5) * 0.5) { S.blink = 0.14; rnd(); }
      S.pblink -= dt; if (S.pblink < -2.4 - (seed % 7) * 0.4) { S.pblink = 0.14; rnd(); }
      if (!reduced() && !step && !S.wreck && S.r > 1.5 && rnd() < dt * S.r * 0.9) { const d = rnd() < 0.5 ? -1 : 1; puff(S.x - 6 + d * 16, G - lerp(80, 104, S.r / 4), { vx: d * 16, vy: -16, life: 0.8 }); }
      S.bits.forEach(q => { q.age += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.g) { q.vy += q.g * dt; if (q.y > G + 8) { q.y = G + 8; q.vy *= -0.35; q.vx *= 0.6; } } });
      S.bits = S.bits.filter(q => q.age < q.life);
      draw();
    }
    scene.reset({ patient: S.id, rage: o.rage || 0 });
    last = performance.now();
    raf = requestAnimationFrame(tick);
    return scene;
  }

  // ---------- a small portrait ----------
  const faces = {};
  function portrait(canvas, id, rage) {
    const p = P[id] || P.gus, r = clamp(rage, 0, 4), w = canvas.width, h = canvas.height, key = [id, r, w, h].join();
    if (!faces[key]) {
      const f = sheet(w, h), g2 = sheet(w, h), k = r / 4, R = lerp(11, 15, k);
      f.b.rect(0, 0, w, h, mix(p.room.wall, MOOD_COLOR[Math.round(r)], 0.25 + 0.1 * r));
      const headUp = 25 + lerp(25, 47, k) + lerp(R + 2, R * 0.62, k);           // from the floor to the middle of the head, sitting
      patient(g2.b, p, { x: w / 2 + lerp(1, 7, k), G: h * 0.56 + headUp, r, sit: 1, t: 1.3, roar: r >= 4 ? 1 : 0 });
      f.g.drawImage(g2.c, 0, 0); faces[key] = f.c;
    }
    const g = canvas.getContext("2d"); g.imageSmoothingEnabled = false; g.clearRect(0, 0, w, h); g.drawImage(faces[key], 0, 0);
  }

  const PATIENTS = {};
  ORDER.forEach(id => { PATIENTS[id] = { name: P[id].name, job: P[id].job, beast: P[id].beast }; });
  window.OFFICE = { PATIENTS, order: ORDER.slice(), RAGE, MOOD_COLOR, create, portrait };
})();
