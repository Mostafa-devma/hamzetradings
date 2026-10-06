/* =========================================================
   Hamze General Trading: filmed entrance
   A real (AI-filmed) delivery: the branded truck arrives at sunset,
   parks and unloads drums, tires, batteries and filters in the yard,
   then rests on the unloaded yard with labels on the pallets.
   Footage: images/arrival/arrival.mp4, last frame: images/arrival/end.webp
   ========================================================= */
(() => {
  const section = document.querySelector("#arrival");
  const stage = document.querySelector("#arrivalStage");
  const canvas = document.querySelector("#arrivalCanvas");
  const video = document.querySelector("#arrivalVideo");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const range = (v, a, b) => clamp01((v - a) / (b - a));

  // The unloaded yard (the clip's last frame) as a still, for the resting shot
  const endFrame = new Image();
  endFrame.decoding = "async";
  endFrame.onload = () => { dirty = true; };
  endFrame.src = "images/arrival/end.webp";

  /* ---------- labels: anchors in source-frame pixels (1280 wide) ---------- */
  const ANCHORS = { oils: [750, 428], tires: [1188, 366], batteries: [900, 536], filters: [1000, 420] };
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
  };
  const toScreen = ([x, y]) => [view.ox + (x / view.sx) * view.k, view.oy + (y / view.sx) * view.k];

  /* ---------- state ---------- */
  let arrived = reduceMotion;    // clip finished (or skipped)
  let playing = false, dirty = true;
  const setVar = (k, v) => stage.style.setProperty(k, v);
  const bar = document.querySelector("#arrivalBar");

  const finishArrival = () => {
    arrived = true; playing = false;
    if (!video.paused) video.pause();
    dirty = true;
  };
  video.addEventListener("ended", finishArrival);
  video.addEventListener("loadeddata", () => { stage.classList.add("is-ready"); dirty = true; });
  video.addEventListener("error", () => { stage.classList.add("is-fallback"); finishArrival(); });
  endFrame.addEventListener("load", () => { if (arrived) stage.classList.add("is-ready"); });

  const startArrival = () => {
    if (reduceMotion) return finishArrival();
    arrived = false;
    video.currentTime = 0;
    const p = video.play();
    playing = true;
    // Autoplay refused (e.g. low-power mode): show the unloaded yard straight away
    if (p && p.catch) p.catch(finishArrival);
  };

  const update = () => {
    const t = arrived ? 1 : clamp01(video.currentTime / (video.duration || 6.4));

    // Live video while the truck arrives; the still of the unloaded yard once it has
    if (!arrived || dirty) {
      if (arrived && endFrame.complete && endFrame.naturalWidth) drawSource(endFrame, endFrame.naturalWidth, endFrame.naturalHeight);
      else if (video.readyState >= 2) drawSource(video, video.videoWidth, video.videoHeight);
      dirty = false;
    }

    setVar("--landed", range(t, .85, 1).toFixed(3));

    // labels land on the pallets once the unloading is done
    const labelsOn = range(t, .9, 1);
    labels.forEach(({ el, key }) => {
      let [x, y] = toScreen(ANCHORS[key]);
      const half = el.offsetWidth / 2 + 8;   // keep the pill on screen when the shot is cropped
      x = Math.min(stage.clientWidth - half, Math.max(half, x));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      el.style.opacity = labelsOn.toFixed(3);
      el.tabIndex = labelsOn > .5 ? 0 : -1;
      el.style.pointerEvents = labelsOn > .5 ? "auto" : "none";
    });
    bar.style.width = `${(t * 100).toFixed(1)}%`;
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

  startArrival();
  run();
})();
