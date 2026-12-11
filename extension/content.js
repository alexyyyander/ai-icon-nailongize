(() => {
  const host = location.hostname;
  const SITE = host.includes('claude.ai')
    ? 'claude'
    : host.includes('chatgpt.com') || host.includes('openai.com')
      ? 'chatgpt'
      : host.includes('antigravity')
        ? 'antigravity'
        : null;
  if (!SITE) return;

  const ICON_FILE = {
    claude: 'icons/nailong-claude.svg',
    chatgpt: 'icons/nailong-chatgpt.svg',
    antigravity: 'icons/nailong-antigravity.svg'
  }[SITE];

  const settings = { favicon: true, logos: true };
  let iconUrl = null;
  const replaced = [];
  const originalFavicons = [];
  let observer = null;

  const BRAND = /(chatgpt|openai|claude|anthropic|antigravity)/i;

  function svgToDataUri(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  async function loadIcon() {
    try {
      const res = await fetch(chrome.runtime.getURL(ICON_FILE));
      iconUrl = svgToDataUri(await res.text());
      applyFavicon();
      applyLogos();
    } catch (err) {
      console.warn('[nailonglize] failed to load icon', err);
    }
  }

  function faviconLinks() {
    return Array.from(
      document.querySelectorAll(
        'link[rel~="icon" i], link[rel="shortcut icon" i], link[rel="apple-touch-icon" i]'
      )
    );
  }

  function applyFavicon() {
    if (!settings.favicon || !iconUrl || !document.head) return;
    const links = faviconLinks();
    if (!links.length) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      link.href = iconUrl;
      link.dataset.nailongized = '1';
      document.head.appendChild(link);
      originalFavicons.push({ link, href: null });
      return;
    }
    for (const link of links) {
      if (link.dataset.nailongized) continue;
      originalFavicons.push({ link, href: link.getAttribute('href') });
      link.type = 'image/svg+xml';
      link.href = iconUrl;
      link.dataset.nailongized = '1';
    }
  }

  function revertFavicon() {
    for (const { link, href } of originalFavicons.splice(0)) {
      if (href === null) {
        link.remove();
      } else {
        link.setAttribute('href', href);
        delete link.dataset.nailongized;
      }
    }
  }

  function looksLikeBrand(node, value) {
    if (!value) return false;
    if (BRAND.test(value)) return true;
    const rect = node.getBoundingClientRect();
    return /logo|wordmark|brand/i.test(value) && rect.width >= 24;
  }

  function swapIn(node, alt) {
    if (!iconUrl || !node.isConnected) return;
    const rect = node.getBoundingClientRect();
    if (rect.width < 12 || rect.height < 12) return;

    const img = document.createElement('img');
    img.src = iconUrl;
    img.alt = alt || 'Nailong';
    img.dataset.nailongized = '1';
    img.style.cssText = `width:${Math.round(rect.width)}px;height:${Math.round(rect.height)}px;object-fit:contain;display:inline-block;`;

    const previousDisplay = node.style.display;
    node.style.display = 'none';
    node.dataset.nailongHidden = '1';
    node.parentNode.insertBefore(img, node);
    replaced.push({ img, node, previousDisplay });
  }

  function restoreLogos() {
    for (const { img, node, previousDisplay } of replaced.splice(0)) {
      img.remove();
      node.style.display = previousDisplay;
      delete node.dataset.nailongHidden;
    }
  }

  function applyLogos() {
    if (!settings.logos || !iconUrl) return;

    for (const img of document.querySelectorAll('img')) {
      if (img.dataset.nailongized || img.closest('[data-nailong-hidden]')) continue;
      const signature = `${img.alt || ''} ${img.currentSrc || img.src || ''}`;
      if (looksLikeBrand(img, signature)) swapIn(img, img.alt);
    }

    for (const svg of document.querySelectorAll('svg')) {
      if (svg.closest('[data-nailong-hidden]')) continue;
      const label = `${svg.getAttribute('aria-label') || ''} ${
        svg.querySelector('title')?.textContent || ''
      }`;
      const link = svg.closest('a');
      const href = link ? link.getAttribute('href') || '' : '';
      if (looksLikeBrand(svg, label) || (link && (href === '/' || BRAND.test(href)))) {
        swapIn(svg, label.trim());
      }
    }
  }

  function watch() {
    if (observer) return;
    observer = new MutationObserver(() => {
      applyFavicon();
      clearTimeout(watch.timer);
      watch.timer = setTimeout(applyLogos, 350);
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href', 'src', 'alt']
    });
  }

  chrome.storage?.sync.get(
    { favicon: true, logos: true },
    (stored) => {
      Object.assign(settings, stored);
      loadIcon();
      watch();
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyLogos, { once: true });
      }
    }
  );

  chrome.runtime?.onMessage.addListener((message) => {
    if (message?.type !== 'nailong:settings') return;
    Object.assign(settings, message.settings);
    if (!settings.favicon) revertFavicon();
    else applyFavicon();
    if (!settings.logos) restoreLogos();
    else applyLogos();
  });
})();
