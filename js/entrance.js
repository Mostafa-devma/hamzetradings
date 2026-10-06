/* =========================================================
   Hamze General Trading: entrance
   The branded truck parked in the yard at sunset, doors open, with
   drums, tires, batteries and filters unloaded on pallets. Labels are
   pinned to the pallets and follow the picture's framing.
   Picture: images/arrival/yard-1920.webp / yard-3840.webp (4K), end.webp = quick placeholder
   ========================================================= */
(() => {
  const stage = document.querySelector("#arrivalStage");
  const canvas = document.querySelector("#arrivalCanvas");
  const ctx = canvas.getContext("2d");

  // Same picture at three sizes: a small one shows instantly, then the sharpest one the screen needs
  // (1920 px for phones and ordinary screens, 4K for large or high-density ones)
  const SIZES = [{ w: 1920, src: "images/arrival/yard-1920.webp" }, { w: 3840, src: "images/arrival/yard-3840.webp" }];
  let yard = new Image(), loadingW = 0;
  yard.decoding = "async";
  yard.src = "images/arrival/end.webp";
  const upgrade = (needW) => {
    const pick = SIZES.find((s) => s.w >= needW * .9) || SIZES[SIZES.length - 1];
    if (pick.w <= Math.max(loadingW, yard.naturalWidth >= 1900 ? yard.naturalWidth : 0)) return;
    loadingW = pick.w;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => { if (img.naturalWidth > yard.naturalWidth) { yard = img; draw(); } };
    img.src = pick.src;
  };

  /* ---------- labels: anchors in picture pixels (1280 wide) ---------- */
  const ANCHORS = { oils: [750, 428], tires: [1188, 366], batteries: [900, 536], filters: [1000, 420] };
  const labels = [...document.querySelectorAll(".yard-label")].map((el) => ({ el, key: el.dataset.anchor }));

  /* ---------- framing ---------- */
  // Landscape: "cover". Portrait: the picture fills the lower part of the screen (under the copy),
  // cropped toward the truck, and fades into the night sky above it.
  const layout = (cw, ch, iw, ih) => {
    if (cw >= ch) { const k = Math.max(cw / iw, ch / ih); return { k, ox: (cw - iw * k) / 2, oy: (ch - ih * k) / 2, band: false }; }
    const k = Math.max(cw / iw, (ch * .56) / ih);
    return { k, ox: (cw - iw * k) * .7, oy: ch - ih * k, band: true };
  };

  const draw = () => {
    if (!yard.naturalWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = stage.clientWidth, h = stage.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const cw = canvas.width, ch = canvas.height, iw = yard.naturalWidth, ih = yard.naturalHeight;
    const L = layout(cw, ch, iw, ih);
    if (L.band) { ctx.fillStyle = "#0B1120"; ctx.fillRect(0, 0, cw, ch); }
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(yard, L.ox, L.oy, iw * L.k, ih * L.k);
    upgrade(iw * L.k);   // device pixels the picture is drawn across
    if (L.band) {
      const g = ctx.createLinearGradient(0, L.oy, 0, L.oy + ih * L.k * .35);
      g.addColorStop(0, "#0B1120"); g.addColorStop(1, "rgba(11, 17, 32, 0)");
      ctx.fillStyle = g; ctx.fillRect(0, L.oy, cw, ih * L.k * .35);
    }

    // pin the labels to the pallets
    const k = L.k / dpr, sx = 1280 / iw;
    labels.forEach(({ el, key }) => {
      const [ax, ay] = ANCHORS[key];
      let x = L.ox / dpr + (ax / sx) * k;
      const y = L.oy / dpr + (ay / sx) * k;
      const half = el.offsetWidth / 2 + 8;   // keep the pill on screen when the picture is cropped
      x = Math.min(w - half, Math.max(half, x));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      el.tabIndex = 0;
    });
    stage.classList.add("is-ready");
  };

  yard.addEventListener("load", draw);
  new ResizeObserver(draw).observe(stage);
  if (document.fonts) document.fonts.ready.then(draw);   // label widths change once the font loads
})();
