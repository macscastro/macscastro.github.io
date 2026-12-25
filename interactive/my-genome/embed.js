// Turns "image, then a link to /interactive/..." in a post into the interactive figure.
// On a Spanish or Portuguese page the figure is shown in that language.
// Until the figure is ready, or if anything fails, readers see the still image and the link.
(() => {
  const lang = document.documentElement.lang.slice(0, 2);
  const load = (img, link) => {
    const frame = document.createElement('iframe');
    frame.title = img.alt || link.textContent;
    frame.style.cssText = 'display:block;width:100%;height:0;border:0';
    const fit = () => { frame.style.height = Math.ceil(frame.contentDocument.querySelector('main').getBoundingClientRect().height) + 'px'; };
    frame.addEventListener('load', () => {
      let tries = 0;
      const wait = setInterval(() => {
        const page = frame.contentDocument;
        if (page && page.documentElement.dataset.ready) {
          clearInterval(wait);
          img.style.display = 'none';
          fit();
          new ResizeObserver(fit).observe(page.querySelector('main'));
        } else if (++tries > 100) {
          clearInterval(wait);
          frame.remove();
        }
      }, 100);
    });
    frame.src = link.pathname + link.search;
    img.after(frame);
  };
  let image = null;
  for (const el of document.querySelectorAll('.post-content img, .post-content a[href*="/interactive/"]')) {
    if (el.tagName === 'IMG') { image = el; continue; }
    if (lang !== 'en') el.search = '?lang=' + lang;
    if (!image) continue;
    const img = image;
    image = null;
    new IntersectionObserver((entries, watcher) => {
      if (entries.some(e => e.isIntersecting)) { watcher.disconnect(); load(img, el); }
    }, { rootMargin: '600px' }).observe(img);
  }
})();
