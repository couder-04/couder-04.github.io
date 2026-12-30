/* Rules for the robot dog game, with no drawing, so they can be tested in Node. Units are art pixels. */
(root => {
  const DOG = { x: 14, left: 4, right: 26, tall: 22, low: 12 };
  const GRAVITY = 300, JUMP = 122, SECOND_JUMP = 92, FULL = 5, BOOST_TIME = 3.2;

  function createRun(width, rand = Math.random) {
    const s = {
      metres: 0, px: 0, speed: 3, y: 0, vy: 0, jumps: 0, ducking: false, charge: 0, batteries: 0,
      boost: 0, safe: 0, over: false, things: [], events: [], next: width + 50, flagAt: 100, width
    };
    const between = (a, b) => a + rand() * (b - a);
    // Narrow screens show less road ahead, so the world scrolls slower there
    const pace = () => {
      const top = Math.max(66, Math.min(150, (s.width - 44) / .8)), slow = Math.min(66, top);
      return (slow + (s.speed - 3) / 4.5 * (top - slow)) * (s.boost > 0 ? 1.6 : 1);
    };
    const obstacle = at => {
      const r = rand();
      if (s.metres > 45 && r < .3) return { kind: 'drone', at, w: 13, h: 7, y: 15 };
      if (s.metres > 110 && r < .5) return { kind: 'stack', at, w: 8, h: 14, y: 0 };
      if (r < .72) return { kind: 'rock', at, w: 10, h: 6, y: 0 };
      const size = Math.round(between(7, 10));
      return { kind: 'crate', at, w: size, h: size, y: 0 };
    };
    const spawn = () => {
      s.things.push(obstacle(s.next));
      const gap = pace() / (s.boost > 0 ? 1.6 : 1) * between(1.35, 2.3) + 30;
      if (rand() < .6) s.things.push({ kind: 'battery', at: s.next + gap / 2, w: 5, h: 7, y: rand() < .5 ? 4 : 27 });
      s.next += gap;
    };

    s.jump = () => {
      if (s.over || s.jumps >= 2) return false;
      s.vy = s.jumps ? SECOND_JUMP : JUMP;
      s.jumps += 1;
      s.events.push('jump');
      return true;
    };
    s.duck = on => { s.ducking = on; };
    s.canBoost = () => s.charge >= FULL && s.boost <= 0 && !s.over;
    s.startBoost = () => {
      if (!s.canBoost()) return false;
      s.charge = 0; s.boost = BOOST_TIME;
      s.events.push('boost');
      return true;
    };
    s.step = dt => {
      if (s.over) return;
      s.speed = Math.min(7.5, s.speed + dt * .07); // the real robot tops out at 7.5 m/s in simulation
      s.metres += s.speed * (s.boost > 0 ? 1.6 : 1) * dt;
      s.px += pace() * dt;
      if (s.boost > 0) { s.boost -= dt; if (s.boost <= 0) s.safe = .9; } else if (s.safe > 0) s.safe -= dt;
      if (s.jumps) {
        s.vy -= GRAVITY * (s.ducking ? 2.6 : 1) * dt;
        s.y += s.vy * dt;
        if (s.y <= 0) { s.y = 0; s.vy = 0; s.jumps = 0; s.events.push('land'); }
      }
      while (s.next < s.px + s.width + 40) spawn();
      if (s.metres >= s.flagAt) {
        s.things.push({ kind: 'flag', at: s.px + s.width + 6, w: 0, h: 0, y: 0, label: s.flagAt });
        s.events.push('flag');
        s.flagAt += 100;
      }
      const low = s.ducking && s.y === 0, tall = low ? DOG.low : DOG.tall;
      s.things = s.things.filter(t => {
        const x = t.at - s.px;
        if (x + t.w < -30) return false;
        if (t.kind === 'flag') return true;
        const slack = t.kind === 'battery' ? -3 : 1;
        const hit = x + slack < DOG.x + DOG.right && x + t.w - slack > DOG.x + DOG.left && s.y < t.y + t.h - slack && s.y + tall > t.y + slack;
        if (!hit) return true;
        if (t.kind === 'battery') { s.batteries += 1; s.charge = Math.min(FULL, s.charge + 1); s.events.push('battery'); return false; }
        if (s.boost > 0) { s.events.push({ smash: x + t.w / 2, y: t.y + t.h / 2 }); return false; }
        if (s.safe > 0) return true;
        s.over = true; s.events.push('crash');
        return true;
      });
    };
    return s;
  }

  const api = { createRun, DOG, FULL, BOOST_TIME };
  if (typeof module !== 'undefined') module.exports = api; else root.DogRun = api;
})(typeof window === 'undefined' ? globalThis : window);
