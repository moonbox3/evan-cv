(() => {
  const canvas = document.querySelector("#knot");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { sin, cos, hypot, PI } = Math;
  const points = [];
  let seed = 82;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  // Sample rings normal to the trefoil's tangent.
  for (let i = 0; i < 540; i++) {
    const t = (2 * PI * i) / 540;
    const x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -sin(3 * t);
    const dx = cos(t) + 4 * cos(2 * t),
      dy = -sin(t) + 4 * sin(2 * t),
      dz = -3 * cos(3 * t);
    const length = hypot(dx, dy, dz),
      planar = hypot(dx, dy);
    for (let j = 0; j < 94; j++) {
      const a = (2 * PI * j) / 94 + t * 3;
      const dust = random() < 0.15;
      const r =
        0.81 + (dust ? (random() - 0.38) * random() * 1.55 : random() * 0.025);
      const u = (r * cos(a)) / planar,
        v = (r * sin(a)) / length;
      points.push([
        x - dy * u - (dx * dz * v) / planar,
        y + dx * u - (dy * dz * v) / planar,
        z + planar * v,
        dust ? random() * 0.8 : 1,
      ]);
    }
  }
  let yaw = 0.24,
    pitch = -0.31,
    frame;
  function draw() {
    frame = null;
    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = getComputedStyle(canvas).color;
    const scale = size / 8.5;
    for (const [x, y, z, weight] of points) {
      const X = x * cos(yaw) + z * sin(yaw),
        Z = z * cos(yaw) - x * sin(yaw);
      const Y = y * cos(pitch) - Z * sin(pitch),
        depth = Z * cos(pitch) + y * sin(pitch);
      const radius = ((1.52 + 0.22 * depth) * size) / 540;
      ctx.globalAlpha = (0.65 + 0.1 * depth) * weight;
      ctx.fillRect(
        size * 0.5 + scale * (X * 0.94 - Y * 0.342),
        size * 0.49 + scale * (Y * 0.94 + X * 0.342),
        radius,
        radius,
      );
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  new ResizeObserver(() => {
    canvas.width = canvas.height = Math.round(
      canvas.clientWidth * Math.min(devicePixelRatio, 2),
    );
    schedule();
  }).observe(canvas);
  new MutationObserver(schedule).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener(
    "change",
    schedule,
  );
  let start;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    start = [e.clientX, e.clientY, yaw, pitch];
  };
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId) || !start) return;
    yaw = start[2] + (e.clientX - start[0]) * 0.009;
    pitch = start[3] - (e.clientY - start[1]) * 0.009;
    schedule();
  };
  canvas.onkeydown = (e) => {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key))
      return;
    e.preventDefault();
    yaw += 0.12 * ((e.key === "ArrowRight") - (e.key === "ArrowLeft"));
    pitch += 0.12 * ((e.key === "ArrowUp") - (e.key === "ArrowDown"));
    schedule();
  };
})();
