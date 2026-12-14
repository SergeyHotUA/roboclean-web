export function initCarousels(root = document) {
  root.querySelectorAll("[data-carousel]:not([data-ready])").forEach((carousel) => {
    carousel.dataset.ready = "1";
    const viewport = carousel.querySelector(".carousel__viewport");
    const track = carousel.querySelector(".carousel__track");
    const originals = [...track.children];
    const count = originals.length;
    if (!count || !viewport) return;

    originals.forEach((node) => track.append(node.cloneNode(true)));
    [...originals].reverse().forEach((node) => track.prepend(node.cloneNode(true)));
    const slides = [...track.children];
    let index = count;
    let timer = 0;

    const breakpoints = JSON.parse(carousel.dataset.breakpoints || "{}");
    const fallback = Number(carousel.dataset.fallback || "1");

    function itemsToShow() {
      const width = window.innerWidth;
      const points = Object.keys(breakpoints)
        .map(Number)
        .sort((a, b) => b - a);
      for (const point of points) {
        if (width >= point) return Number(breakpoints[point]);
      }
      return fallback;
    }

    const dots = carousel.querySelector(".carousel__pagination");
    if (dots) {
      originals.forEach((_, dotIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "carousel__pagination-button";
        button.setAttribute("aria-label", `Slide ${dotIndex + 1}`);
        button.addEventListener("click", () => go(count + dotIndex));
        dots.append(button);
      });
    }

    function updateDots() {
      if (!dots) return;
      const real = ((index % count) + count) % count;
      [...dots.children].forEach((dot, dotIndex) => {
        dot.classList.toggle("carousel__pagination-button--active", dotIndex === real);
      });
    }

    function layout(animate) {
      const width = viewport.clientWidth;
      if (!width) return;
      const show = itemsToShow();
      const slideWidth = width / show;
      slides.forEach((slide, slideIndex) => {
        slide.style.width = `${slideWidth}px`;
        slide.classList.toggle("carousel__slide--active", slideIndex === index);
      });
      const x = width / 2 - slideWidth / 2 - index * slideWidth;
      track.style.transition = animate ? "transform 0.45s ease" : "none";
      track.style.transform = `translateX(${x}px)`;
      updateDots();
    }

    function normalize() {
      if (index >= count * 2) {
        index -= count;
        layout(false);
      } else if (index < count) {
        index += count;
        layout(false);
      }
    }

    function go(next, animate = true) {
      index = next;
      layout(animate);
      window.setTimeout(normalize, animate ? 470 : 0);
      restart();
    }

    const host = carousel.closest("[data-carousel-root]") || carousel.parentElement;
    host?.querySelector("[data-carousel-prev]")?.addEventListener("click", () => go(index - 1));
    host?.querySelector("[data-carousel-next]")?.addEventListener("click", () => go(index + 1));

    const autoplay = Number(carousel.dataset.autoplay || "0");
    function restart() {
      if (!autoplay) return;
      window.clearInterval(timer);
      timer = window.setInterval(() => go(index + 1), autoplay);
    }

    layout(false);
    restart();
    window.addEventListener("resize", () => layout(false));
  });
}
