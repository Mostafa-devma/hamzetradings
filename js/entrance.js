/* =========================================================
   Hamze General Trading: filmed entrance
   A real (AI-filmed) delivery: the branded truck arrives at sunset,
   parks and unloads drums, tires, batteries and filters in the yard.
   Scrolling then cranes a drone camera over the yard (scrubbed frames),
   switches to an X-ray blueprint view and hands off to the page.
   Footage: images/arrival/arrival.mp4 + images/arrival/crane/fNNN.webp
   ========================================================= */
(() => {
  const section = document.querySelector("#arrival");
  const stage = document.querySelector("#arrivalStage");
  const canvas = document.querySelector("#arrivalCanvas");
  const video = document.querySelector("#arrivalVideo");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- small helpers ---------- */
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const range = (v, a, b) => clamp01((v - a) / (b - a));

  /* ---------- crane frames (scroll-scrubbed) ---------- */
  const FRAMES = 96;
  const src = (i) => `images/arrival/crane/f${String(i + 1).padStart(3, "0")}.webp`;
  const frames = new Array(FRAMES);
  let started = false;
  const loadFrames = () => {
    if (started) return; started = true;
    // Coarse-to-fine so scrubbing works before everything arrives
    const order = [];
    for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < FRAMES; i += step) if (!order.includes(i)) order.push(i);
    let next = 0;
    const pump = () => {
      if (next >= order.length) return;
      const i = order[next++], img = new Image();
      img.decoding = "async";
      img.onload = () => { frames[i] = img; dirty = true; pump(); };
      img.onerror = pump;
      img.src = src(i);
    };
    for (let k = 0; k < 4; k++) pump();
  };
  const nearest = (i) => {
    let f = frames[i];
    for (let d = 1; !f && d < FRAMES; d++) f = frames[i - d] || frames[i + d];
    return f;
  };

  /* ---------- labels: anchors in source-frame pixels (1280 × 720) ---------- */
  // "unload" = last frame of the arrival clip, "aerial" = last crane frame
  const ANCHORS = {
    unload: { oils: [750, 428], tires: [1188, 366], batteries: [900, 536], filters: [1000, 420] },
    aerial: { oils: [780, 400], tires: [1110, 382], batteries: [900, 528], filters: [930, 418] },
  };
  const labels = [...document.querySelectorAll(".yard-label")].map((el) => ({ el, key: el.dataset.anchor }));

  /* ---------- drawing ---------- */
  // Landscape: "cover". Portrait: the film fills the lower part of the screen (under the copy),
  // cropped toward the truck, and fades into the night sky above it.
  let view = { ox: 0, oy: 0, k: 1, sx: 1 };
  const layout = (cw, ch, iw, ih) => {
    if (cw >= ch) { const k = Math.max(cw / iw, ch / ih); return { k, ox: (cw - iw * k) / 2, oy: (ch - ih * k) / 2, band: false }; }
    const k = Math.max(cw / iw, (ch * .56) / ih);
    return { k, ox: (cw - iw * k) * .7, oy: ch - ih * k, band: true };
  };
  const drawSource = (img, iw, ih) => {
    const cw = canvas.width, ch = canvas.height, L = layout(cw, ch, iw, ih);
    if (L.band) { ctx.fillStyle = "#0B1120"; ctx.fillRect(0, 0, cw, ch); }
    ctx.drawImage(img, L.ox, L.oy, iw * L.k, ih * L.k);
    if (L.band) {
      const g = ctx.createLinearGradient(0, L.oy, 0, L.oy + ih * L.k * .35);
      g.addColorStop(0, "#0B1120"); g.addColorStop(1, "rgba(11, 17, 32, 0)");
      ctx.fillStyle = g; ctx.fillRect(0, L.oy, cw, ih * L.k * .35);
    }
    const dpr = cw / stage.clientWidth || 1;
    view = { ox: L.ox / dpr, oy: L.oy / dpr, k: L.k / dpr, sx: 1280 / iw };
    // keep the X-ray layer framed exactly like the canvas
    setVar("--bw", `${((iw * L.k) / dpr).toFixed(1)}px`);
    setVar("--bx", `${view.ox.toFixed(1)}px`); setVar("--by", `${view.oy.toFixed(1)}px`);
  };
  const toScreen = ([x, y]) => [view.ox + (x / view.sx) * view.k, view.oy + (y / view.sx) * view.k];

  /* ---------- state ---------- */
  let arrived = reduceMotion;    // arrival clip finished (or skipped)
  let playing = false;
  let s = 0, dirty = true, drawnKey = "";
  const scrollProgress = () => {
    const head = document.querySelector("#header")?.offsetHeight || 76;
    return clamp01((window.scrollY + head - section.offsetTop) / (section.offsetHeight - stage.offsetHeight));
  };
  const setVar = (k, v) => stage.style.setProperty(k, v);
  const bar = document.querySelector("#arrivalBar");

  const finishArrival = () => {
    arrived = true; playing = false;
    if (!video.paused) video.pause();
    if (video.duration) video.currentTime = video.duration - .05;   // rest on the unloaded yard
    loadFrames();
    dirty = true;
  };
  video.addEventListener("ended", finishArrival);
  video.addEventListener("loadeddata", () => { stage.classList.add("is-ready"); dirty = true; });
  video.addEventListener("error", () => { stage.classList.add("is-fallback"); finishArrival(); });

  const startArrival = () => {
    if (reduceMotion) return finishArrival();
    arrived = false;
    video.currentTime = 0;
    video.playbackRate = 1;
    const p = video.play();
    playing = true;
    // Autoplay refused (e.g. low-power mode): jump straight to the unloaded yard
    if (p && p.catch) p.catch(finishArrival);
  };

  const update = () => {
    const goal = scrollProgress();
    s = reduceMotion ? goal : s + (goal - s) * .12;
    if (Math.abs(goal - s) < .0002) s = goal;

    // Scrolling early fast-forwards the arrival; scrolling on into the crane skips it
    const crane = smooth(range(s, .04, .3));
    if (!arrived) {
      video.playbackRate = goal > .01 ? 4 : 1;
      if (crane > 0) finishArrival();
    }
    const tArrive = arrived ? 1 : clamp01(video.currentTime / (video.duration || 6.4));

    // Pick the picture: live video while arriving, crane frames after
    const fi = Math.min(FRAMES - 1, Math.round(crane * (FRAMES - 1)));
    const key = arrived ? `c${fi}` : "v";
    if (key === "v" || key !== drawnKey || dirty) {
      const f = arrived ? nearest(fi) : null;   // crane frame 0 is the arrival's last frame
      if (f) drawSource(f, f.naturalWidth, f.naturalHeight);
      else if (video.readyState >= 2) drawSource(video, video.videoWidth, video.videoHeight);
      drawnKey = key; dirty = false;
    }

    // X-ray blueprint pass over the aerial view, then pull away
    const xr = smooth(range(s, .42, .56)) * (1 - smooth(range(s, .72, .82)));
    setVar("--xr", xr.toFixed(3));
    setVar("--away", smooth(range(s, .72, 1)).toFixed(3));

    // overlay copy (same phases as before)
    setVar("--intro", (1 - range(s, .06, .16)).toFixed(3));
    setVar("--yard", (range(s, .2, .28) * (1 - range(s, .38, .44))).toFixed(3));
    setVar("--xray", (range(s, .46, .52) * (1 - range(s, .66, .72))).toFixed(3));
    setVar("--out", range(s, .8, 1).toFixed(3));
    setVar("--landed", range(tArrive, .85, 1).toFixed(3));
    stage.classList.toggle("is-yard", s > .2 && s < .44);

    // labels sit on the pallets at the two resting shots and fade while the camera moves
    const onUnload = range(tArrive, .9, 1) * (1 - range(crane, 0, .06));
    const onAerial = range(crane, .94, 1) * (1 - range(s, .4, .46));
    const shot = crane < .5 ? ANCHORS.unload : ANCHORS.aerial;
    const labelsOn = Math.max(onUnload, onAerial);
    labels.forEach(({ el, key: k }) => {
      let [x, y] = toScreen(shot[k]);
      const half = el.offsetWidth / 2 + 8;   // keep the pill on screen when the shot is cropped
      x = Math.min(stage.clientWidth - half, Math.max(half, x));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      el.style.opacity = labelsOn.toFixed(3);
      el.tabIndex = labelsOn > .5 ? 0 : -1;
      el.style.pointerEvents = labelsOn > .5 ? "auto" : "none";
    });
    bar.style.width = `${(Math.max(tArrive * .25, .25 + s * .75) * 100).toFixed(1)}%`;
  };

  /* ---------- size + loop (only while visible) ---------- */
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(stage.clientWidth * dpr);
    canvas.height = Math.round(stage.clientHeight * dpr);
    dirty = true;
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  let running = false, onScreen = true;
  const loop = () => {
    if (!running) return;
    update();
    requestAnimationFrame(loop);
  };
  const run = () => {
    const should = onScreen && !document.hidden;
    if (should && !running) { running = true; requestAnimationFrame(loop); if (playing && video.paused && !arrived) video.play().catch(finishArrival); }
    if (!should) { running = false; if (!video.paused) video.pause(); }
  };
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(section);
  document.addEventListener("visibilitychange", run);

  document.querySelector("#arrivalReplay").addEventListener("click", () => {
    startArrival();
    window.scrollTo({ top: section.offsetTop - (document.querySelector("#header")?.offsetHeight || 76), behavior: "smooth" });
  });

  // Crane frames load once the arrival is under way, so they never compete with the clip
  setTimeout(loadFrames, 2500);
  startArrival();
  run();
})();
