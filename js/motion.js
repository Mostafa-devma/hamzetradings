/* =========================================================
   Hamze General Trading: motion layer (Anime.js v4, js/vendor/anime.umd.min.js)
   1. Section titles: letters rise out of a mask on scroll (splitText)
   2. Category tiles: spring in one after another (stagger + spring)
   3. How to order: a delivery route draws itself between the steps and a
      truck drives it, scrubbed by scroll (createDrawable + createMotionPath + onScroll)
   4. Add to cart: the product flies into the cart, the badge springs (createTimeline)
   ========================================================= */
(() => {
  if (!window.anime || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { animate, createTimeline, stagger, onScroll, splitText, createDrawable, createMotionPath, spring } = anime;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // Take elements away from the CSS scroll-reveal so Anime.js owns their entrance
  const claim = (els) => els.forEach((el) => {
    el.classList.remove("reveal");
    el.style.transitionDelay = "";
    el.style.transition = "none";   // CSS transform transitions would lag behind every frame
    el.style.opacity = "0";
  });
  // Once an entrance finishes, hand the element back to its stylesheet (hover effects etc.)
  const release = (els) => els.forEach((el) => { el.style.transition = ""; el.style.opacity = ""; el.style.transform = ""; });

  /* ---------- 1. Section titles ---------- */
  $$(".section__title").forEach((title) => {
    const { chars } = splitText(title, { words: { wrap: "clip" }, chars: true });
    animate(chars, {
      y: ["110%", "0%"],
      rotate: [8, 0],
      duration: 900,
      delay: stagger(16),
      ease: "outExpo",
      autoplay: onScroll({ target: title, enter: "bottom-=60 top" }),
    });
  });

  /* ---------- 2. Category tiles ---------- */
  const tiles = $$(".cat-tile");
  if (tiles.length) {
    claim(tiles);
    animate(tiles, {
      opacity: [0, 1],
      y: [60, 0],
      scale: [.88, 1],
      rotateX: [18, 0],
      delay: stagger(85),
      ease: spring({ stiffness: 110, damping: 13 }),
      autoplay: onScroll({ target: ".cat-tiles", enter: "bottom-=80 top" }),
      onComplete: () => release(tiles),
    });
  }

  /* ---------- 3. How to order: delivery route ---------- */
  const steps = $(".steps");
  if (steps) {
    const cards = $$(".step", steps);
    const icons = $$(".step__icon", steps);
    claim(cards);
    let route = null;   // { svg, truck, tl } while the desktop route exists

    // Cards spring in as a group (all layouts)
    animate(cards, {
      opacity: [0, 1],
      y: [50, 0],
      delay: stagger(110),
      ease: spring({ stiffness: 120, damping: 14 }),
      autoplay: onScroll({ target: steps, enter: "bottom-=80 top" }),
      onComplete: () => release(cards),
    });

    const build = () => {
      if (route) { route.tl.revert(); route.svg.remove(); route.truck.remove(); route = null; }
      icons.forEach((ic) => { ic.style.transform = ""; });
      // Only when the four steps sit in one row: the route runs icon to icon under the step numbers
      const box = steps.getBoundingClientRect();
      const pts = icons.map((ic) => { const r = ic.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
      if (pts.length < 2 || pts.some(([, y]) => Math.abs(y - pts[0][1]) > 4)) return;

      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("class", "steps__route");
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      svg.setAttribute("aria-hidden", "true");
      // one gentle hill per leg, from the edge of one stop's icon to the next (the truck passes behind each stop)
      const gap = icons[0].offsetWidth / 2 + 8;
      let d = "";
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2;
        d += `M ${x0 + gap} ${y0} Q ${mx} ${y0 - 44} ${x1 - gap} ${y1} `;
      }
      const road = document.createElementNS(ns, "path");
      road.setAttribute("d", d); road.setAttribute("class", "steps__road");
      const line = document.createElementNS(ns, "path");
      line.setAttribute("d", d); line.setAttribute("class", "steps__line");
      svg.append(road, line);
      steps.prepend(svg);

      const truck = document.createElement("span");
      truck.className = "steps__truck";
      truck.setAttribute("aria-hidden", "true");
      truck.innerHTML = '<svg class="icon"><use href="#i-truck"/></svg>';
      steps.append(truck);

      // Scroll-scrubbed: the route draws, the truck drives it, each stop lights up as it passes
      const tl = createTimeline({
        defaults: { ease: "linear" },
        autoplay: onScroll({ target: steps, enter: "bottom-=120 top", leave: "center+=60 bottom", sync: .35 }),
      });
      tl.add(createDrawable(line), { draw: ["0 0", "0 1"], duration: 1000 }, 0)
        .add(truck, { ...createMotionPath(line), duration: 1000 }, 0)
        .add(truck, { opacity: [0, 1], duration: 60 }, 0);
      icons.forEach((ic, i) => {
        tl.add(ic, { scale: [1, 1.28, 1], rotate: [0, -10, 0], duration: 160, ease: "outQuad" }, Math.max(0, (i / (icons.length - 1)) * 1000 - 80));
      });
      route = { svg, truck, tl };
    };

    let t;
    const rebuild = () => { clearTimeout(t); t = setTimeout(build, 150); };
    window.addEventListener("resize", rebuild);
    // fonts change card heights, so measure once everything has settled
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
  }

  /* ---------- 4. Add to cart: fly into the cart ---------- */
  const cartBtn = $("#cartOpen");
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".product__cta, .sheet__add");
    if (!btn || !cartBtn) return;
    const img = btn.closest(".product, .sheet, .finder__item")?.querySelector("img");
    const from = (img || btn).getBoundingClientRect();
    const to = cartBtn.getBoundingClientRect();
    const size = 72;

    const ghost = document.createElement("span");
    ghost.className = "cart-fly";
    ghost.setAttribute("aria-hidden", "true");
    if (img) ghost.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    ghost.style.left = `${from.left + from.width / 2 - size / 2}px`;
    ghost.style.top = `${from.top + from.height / 2 - size / 2}px`;
    document.body.append(ghost);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    createTimeline({ onComplete: () => ghost.remove() })
      .add(ghost, { scale: [0, 1], duration: 220, ease: "outBack" }, 0)
      .add(ghost, { x: dx, duration: 760, ease: "inOutSine" }, 120)
      .add(ghost, { y: dy, duration: 760, ease: "inBack(2.2)" }, 120)   // dips first, then arcs up to the header
      .add(ghost, { scale: .2, opacity: [1, .6], duration: 760, ease: "inQuad" }, 120)
      .add("#cartOpen .icon", { rotate: [0, -16, 12, -6, 0], duration: 520, ease: "outQuad" }, 840)
      .add("#cartCount", { scale: [1.9, 1], ease: spring({ stiffness: 420, damping: 11 }) }, 840);
  });
})();
