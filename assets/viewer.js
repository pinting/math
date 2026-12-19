(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Configuration & constants
  // ---------------------------------------------------------------------------

  const DEFAULT_DOCUMENT = 'index.md';
  const SITE_TITLE = 'Matematika Jegyzetgyűjtemény';
  const HEADING_SELECTOR = 'h1, h2, h3';
  const MAX_SLUG_LENGTH = 64;
  const SETTLE_GRACE_MS = 400;
  const SETTLE_MAX_MS = 5000;

  const KATEX_MACROS = {
    '\\lnko': '\\operatorname{lnko}',
    '\\lkkt': '\\operatorname{lkkt}',
  };

  const UNICODE_TEX_REPLACEMENTS = [
    [/ℕ/g, '\\mathbb{N}'],
    [/ℤ/g, '\\mathbb{Z}'],
    [/ℚ/g, '\\mathbb{Q}'],
    [/ℝ/g, '\\mathbb{R}'],
    [/ℂ/g, '\\mathbb{C}'],
    [/⟺/g, '\\Longleftrightarrow'],
    [/⟹/g, '\\Longrightarrow'],
    [/⟸/g, '\\Longleftarrow'],
    [/𝜋/g, '\\pi'],
    [/𝜀/g, '\\varepsilon'],
    [/ₙ/g, '_n'],
    [/−/g, '-'],
  ];

  const HTML_SYMBOL_REPLACEMENTS = [
    [/✓/g, '<span class="sym-ok">✓</span>'],
    [/✗/g, '<span class="sym-bad">✗</span>'],
    [/★/g, '<span class="sym-star">★</span>'],
    [/⟺/g, '&#x27FA;'],
    [/ₙ/g, '<sub data-md-atomic="true" data-md-source="ₙ">n</sub>'],
  ];

  const MATH_PATTERN = /(?<!\\)\$\$([\s\S]+?)(?<!\\)\$\$|(?<!\\)\$([^$\n]+?)(?<!\\)\$/g;
  const FENCED_CODE_PATTERN = /```[\s\S]*?```/g;
  const TIKZ_BLOCK_PATTERN =
    /(?:\\begin\{center\}\s*)?(?:\\begin\{adjustbox\}\{[^}]*\}\s*)?(\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\})(?:\s*\\end\{adjustbox\})?(?:\s*\\end\{center\})?/g;
  const SHADED_BLOCK_PATTERN = /^:::\s*(kiegeszites|elmelet)\s*\n([\s\S]*?)^:::\s*$/gm;
  const ALGORITHM_LINK_PATTERN = /(?:^|\/)(algorithms\/[a-z0-9-]+\.html(?:[#?].*)?)$/;
  const ALGORITHM_LABEL_SUFFIX = /Algoritmikus példa:\s*$/;
  const ALGORITHM_LABEL_EXACT = 'Algoritmikus példa:';

  const COMPUTER_ICON_SVG =
    '<svg class="anim-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="2.5" y="1.2" width="11" height="8" rx="1.2"/>' +
    '<rect x="4.3" y="2.8" width="7.4" height="4.8" rx="0.4" stroke-width="1"/>' +
    '<path d="M6.2 9.2v1.4M9.8 9.2v1.4"/>' +
    '<rect x="1.5" y="10.6" width="13" height="4.2" rx="0.8"/>' +
    '<path d="M8.8 12.7h3.6"/>' +
    '<circle cx="3.8" cy="12.7" r="0.65" fill="currentColor" stroke="none"/>' +
    '</svg>';

  const SCROLL_KEYS = new Set([
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Home',
    'End',
    ' ',
  ]);

  // ---------------------------------------------------------------------------
  // Utility helpers
  // ---------------------------------------------------------------------------

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeHtmlAttr(text) {
    return escapeHtml(text)
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/\r/g, '&#13;')
      .replace(/\n/g, '&#10;');
  }

  function annotateRootHtmlTag(html, attributes) {
    const attrPairs = [];
    for (const [name, value] of Object.entries(attributes)) {
      if (value === undefined || value === null) continue;
      attrPairs.push(`${name}="${escapeHtmlAttr(value)}"`);
    }
    if (attrPairs.length === 0) return html;
    const attrString = ` ${attrPairs.join(' ')}`;
    return html.replace(/^(\s*<[a-zA-Z][a-zA-Z0-9-]*)\b/, (match) => `${match}${attrString}`);
  }

  function decodeHtmlEntities(text) {
    return text
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  }

  function safeDecodeURIComponent(value) {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  function encodeRepoPath(filePath) {
    return filePath.split('/').map((segment) => encodeURIComponent(segment)).join('/');
  }

  function resolveRelativePath(baseFile, rawHref) {
    const decoded = safeDecodeURIComponent(rawHref);
    if (!baseFile || !decoded.startsWith('.')) {
      return decoded.replace(/^\.\//, '');
    }

    const parts = baseFile.split('/').slice(0, -1);
    for (const segment of decoded.split('/')) {
      if (segment === '.' || segment === '') continue;
      if (segment === '..') parts.pop();
      else parts.push(segment);
    }
    return parts.join('/');
  }

  function slugify(text) {
    return String(text)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, MAX_SLUG_LENGTH)
      .replace(/-+$/g, '');
  }

  function nextAnimationFrame() {
    return new Promise((resolve) => requestAnimationFrame(resolve));
  }

  // ---------------------------------------------------------------------------
  // Math (KaTeX) rendering
  // ---------------------------------------------------------------------------

  function normalizeTex(tex) {
    let result = tex;
    for (const [pattern, replacement] of UNICODE_TEX_REPLACEMENTS) {
      result = result.replace(pattern, replacement);
    }
    return result;
  }

  function renderKatex(tex, displayMode, rawSource) {
    let html;
    if (!window.katex) {
      html = `<code>${escapeHtml(tex)}</code>`;
    } else {
      try {
        html = window.katex.renderToString(normalizeTex(tex), {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false,
          macros: KATEX_MACROS,
        });
      } catch {
        html = `<code>${escapeHtml(tex)}</code>`;
      }
    }

    if (rawSource === undefined) return html;
    return annotateRootHtmlTag(html, {
      'data-md-atomic': 'true',
      'data-md-display': displayMode ? 'true' : undefined,
      'data-md-source': rawSource,
    });
  }

  function renderInlineMathInElement(element) {
    if (!window.katex) return;
    element.innerHTML = element.innerHTML.replace(MATH_PATTERN, (_, displayTex, inlineTex) => {
      const isDisplay = displayTex !== undefined;
      const rawTex = decodeHtmlEntities(isDisplay ? displayTex : inlineTex);
      return renderKatex(rawTex, isDisplay);
    });
  }

  // ---------------------------------------------------------------------------
  // Markdown preprocessing & rendering
  // ---------------------------------------------------------------------------

  function extractBlocks(source, pattern, tokenPrefix, transformMatch) {
    const items = [];
    const text = source.replace(pattern, (...args) => {
      const index = items.length;
      items.push(transformMatch(...args));
      return `\n\n@@${tokenPrefix}_${index}@@\n\n`;
    });
    return { text, items };
  }

  function renderCodeBlock(block) {
    const fenceMatch = block.match(/^(`{3,})([^\n]*)/);
    const fence = fenceMatch ? fenceMatch[1] : '```';
    const lang = fenceMatch ? fenceMatch[2].trim() : '';
    const rendered = window.marked
      ? window.marked.parse(block, { gfm: true })
      : `<pre><code>${escapeHtml(block)}</code></pre>`;
    return annotateRootHtmlTag(rendered, {
      'data-md-fence': fence,
      'data-md-lang': lang || undefined,
    });
  }

  function parseMarkdownFragment(source, codeBlocks) {
    const mathExpressions = [];
    const protectedSource = source.replace(MATH_PATTERN, (match, displayTex, inlineTex) => {
      const index = mathExpressions.length;
      const isDisplay = displayTex !== undefined;
      mathExpressions.push({
        raw: match,
        tex: isDisplay ? displayTex : inlineTex,
        display: isDisplay,
      });
      return `@@MATH_${index}@@`;
    });

    let html = window.marked
      ? window.marked.parse(protectedSource, { gfm: true, breaks: false })
      : `<pre>${escapeHtml(protectedSource)}</pre>`;

    for (const [pattern, replacement] of HTML_SYMBOL_REPLACEMENTS) {
      html = html.replace(pattern, replacement);
    }

    html = html.replace(
      /(?<![a-zA-Z0-9])([ℕℤℚℝℂ])(?![a-zA-Z0-9])/g,
      (symbol) => renderKatex(symbol, false, symbol)
    );

    html = html.replace(/@@MATH_(\d+)@@/g, (_, index) => {
      const item = mathExpressions[Number(index)];
      return renderKatex(item.tex, item.display, item.raw);
    });

    html = html.replace(/(?:<p>)?@@CODEBLOCK_(\d+)@@(?:<\/p>)?/g, (_, index) => {
      const block = codeBlocks[Number(index)];
      return renderCodeBlock(block);
    });

    return html;
  }

  function compileMarkdown(rawText) {
    const normalized = rawText.replace(/\r\n/g, '\n');

    const codeStage = extractBlocks(normalized, FENCED_CODE_PATTERN, 'CODEBLOCK', (match) => match);
    const tikzStage = extractBlocks(
      codeStage.text,
      TIKZ_BLOCK_PATTERN,
      'TIKZBLOCK',
      (match, core) => ({ core, raw: match })
    );
    const shadedStage = extractBlocks(
      tikzStage.text,
      SHADED_BLOCK_PATTERN,
      'SHADEDDIV',
      (_, variant, inner) => ({ variant, inner })
    );

    let html = parseMarkdownFragment(shadedStage.text, codeStage.items);
    html = html.replace(/(?:<p>)?@@SHADEDDIV_(\d+)@@(?:<\/p>)?/g, (_, index) => {
      const box = shadedStage.items[Number(index)];
      return `<div class="shaded-box ${box.variant}" data-md-box="${escapeHtmlAttr(box.variant)}">${parseMarkdownFragment(box.inner, codeStage.items)}</div>`;
    });

    return { html, tikzBlocks: tikzStage.items };
  }

  // ---------------------------------------------------------------------------
  // TikZ mounting & fitting
  // ---------------------------------------------------------------------------

  function createTikzFallback(tikzSource) {
    const details = document.createElement('details');
    details.className = 'tikz-fallback';
    details.innerHTML = `<summary>TikZ ábra</summary><pre><code>${escapeHtml(tikzSource)}</code></pre>`;
    return details;
  }

  function mountTikzFigures(container, tikzBlocks) {
    if (tikzBlocks.length === 0) return;

    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const placeholderNodes = [];
    let currentNode;
    while ((currentNode = walker.nextNode())) {
      if (currentNode.nodeValue.includes('@@TIKZBLOCK_')) {
        placeholderNodes.push(currentNode);
      }
    }

    for (const textNode of placeholderNodes) {
      const match = textNode.nodeValue.match(/@@TIKZBLOCK_(\d+)@@/);
      if (!match) continue;

      const tikzBlock = tikzBlocks[Number(match[1])];
      let figure = null;
      try {
        if (window.Tikz2Svg) {
          figure = window.Tikz2Svg.render(tikzBlock.core, renderInlineMathInElement);
        }
      } catch (error) {
        console.warn('TikZ render error:', error);
      }

      if (!figure) {
        figure = createTikzFallback(tikzBlock.core);
      }

      figure.dataset.mdAtomic = 'true';
      figure.dataset.mdBlock = 'true';
      figure.dataset.mdSource = tikzBlock.raw;

      const parent = textNode.parentNode;
      if (parent && parent.tagName === 'P' && parent.childNodes.length === 1) {
        parent.replaceWith(figure);
      } else {
        textNode.replaceWith(figure);
      }

      if (window.Tikz2Svg && window.Tikz2Svg.fit && figure.classList.contains('tikz-figure')) {
        window.Tikz2Svg.fit(figure);
      }
    }
  }

  function refitTikzFigures(container) {
    if (!window.Tikz2Svg || typeof window.Tikz2Svg.fit !== 'function') return;
    container.querySelectorAll('.tikz-figure').forEach((figure) => {
      window.Tikz2Svg.fit(figure);
    });
  }

  // ---------------------------------------------------------------------------
  // Heading anchors (H1, H2, H3)
  // ---------------------------------------------------------------------------

  function extractHeadingText(heading) {
    const clone = heading.cloneNode(true);
    clone.querySelectorAll('.katex-mathml, .heading-anchor').forEach((node) => node.remove());
    return clone.textContent || '';
  }

  function makeHeadingClickable(heading, id) {
    if (heading.querySelector('a')) {
      const anchor = document.createElement('a');
      anchor.className = 'heading-anchor';
      anchor.href = `#${id}`;
      anchor.textContent = '#';
      anchor.setAttribute('aria-label', 'Hivatkozás erre a szakaszra');
      anchor.dataset.mdIgnore = 'true';
      heading.appendChild(anchor);
      return;
    }

    const link = document.createElement('a');
    link.className = 'heading-link';
    link.href = `#${id}`;
    link.title = 'Kattints a hivatkozáshoz / könyvjelzőzéshez';
    link.dataset.mdUnwrap = 'true';
    while (heading.firstChild) {
      link.appendChild(heading.firstChild);
    }
    heading.appendChild(link);
  }

  function attachHeadingAnchors(container) {
    const usedIds = new Set();
    const baseCounts = new Map();

    container.querySelectorAll(HEADING_SELECTOR).forEach((heading) => {
      const baseSlug = slugify(extractHeadingText(heading)) || 'section';
      let count = (baseCounts.get(baseSlug) || 0) + 1;
      let id = count === 1 ? baseSlug : `${baseSlug}-${count}`;

      while (usedIds.has(id)) {
        count += 1;
        id = `${baseSlug}-${count}`;
      }

      baseCounts.set(baseSlug, count);
      usedIds.add(id);

      heading.id = id;
      makeHeadingClickable(heading, id);
    });
  }

  // ---------------------------------------------------------------------------
  // Link rewriting & algorithm callouts
  // ---------------------------------------------------------------------------

  function createComputerIcon(originalMarkdown) {
    const span = document.createElement('span');
    span.className = 'anim-icon-wrap';
    span.title = 'Algoritmikus példa';
    span.setAttribute('role', 'img');
    span.setAttribute('aria-label', 'Algoritmikus példa');
    if (originalMarkdown !== undefined) {
      span.dataset.mdAtomic = 'true';
      span.dataset.mdSource = originalMarkdown;
    }
    span.innerHTML = COMPUTER_ICON_SVG;
    return span;
  }

  function replaceAlgorithmLabelWithIcon(linkEl) {
    const prev = linkEl.previousSibling;
    if (!prev) return;

    if (prev.nodeType === Node.TEXT_NODE) {
      const suffixMatch = prev.nodeValue.match(ALGORITHM_LABEL_SUFFIX);
      if (suffixMatch) {
        const remainder = prev.nodeValue.slice(0, suffixMatch.index);
        const icon = createComputerIcon(suffixMatch[0]);
        if (remainder) {
          prev.nodeValue = remainder;
          linkEl.parentNode.insertBefore(icon, linkEl);
        } else {
          prev.replaceWith(icon);
        }
        return;
      }
    }

    if (
      prev.nodeType === Node.TEXT_NODE &&
      /^\s*$/.test(prev.nodeValue) &&
      prev.previousSibling &&
      prev.previousSibling.nodeName === 'STRONG' &&
      prev.previousSibling.textContent.trim() === ALGORITHM_LABEL_EXACT
    ) {
      const strongText = prev.previousSibling.textContent;
      prev.previousSibling.replaceWith(createComputerIcon(`**${strongText}**${prev.nodeValue}`));
      prev.remove();
      return;
    }

    if (prev.nodeName === 'STRONG' && prev.textContent.trim() === ALGORITHM_LABEL_EXACT) {
      prev.replaceWith(createComputerIcon(`**${prev.textContent}**`));
    }
  }

  function rewriteLinks(container, currentFile) {
    container.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || /^[a-zA-Z]+:/.test(href)) return;

      const algorithmMatch = href.match(ALGORITHM_LINK_PATTERN);
      if (algorithmMatch) {
        link.dataset.mdHref = href;
        link.setAttribute('href', algorithmMatch[1]);
        const blockquote = link.closest('blockquote');
        if (blockquote) blockquote.classList.add('anim-callout');
        replaceAlgorithmLabelWithIcon(link);
        return;
      }

      const [pathPart, hashPart] = href.split('#');
      if (pathPart.toLowerCase().endsWith('.md')) {
        const resolved = resolveRelativePath(currentFile, pathPart);
        const hashSuffix = hashPart ? `#${hashPart}` : '';
        link.dataset.mdHref = href;
        link.setAttribute('href', `index.html?uri=${encodeRepoPath(resolved)}${hashSuffix}`);
      } else if (pathPart.startsWith('.')) {
        const resolved = resolveRelativePath(currentFile, pathPart);
        const hashSuffix = hashPart ? `#${hashPart}` : '';
        link.dataset.mdHref = href;
        link.setAttribute('href', `${encodeRepoPath(resolved)}${hashSuffix}`);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Anchor navigation & post-load layout stabilization
  // ---------------------------------------------------------------------------

  function findAnchorTarget(rawHash) {
    if (!rawHash || rawHash === '#') return null;

    const rawId = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
    const decodedId = safeDecodeURIComponent(rawId);

    return (
      document.getElementById(decodedId) ||
      document.getElementById(rawId) ||
      document.getElementById(slugify(decodedId))
    );
  }

  function scrollToElement(element) {
    try {
      element.scrollIntoView({ block: 'start', behavior: 'instant' });
    } catch {
      element.scrollIntoView({ block: 'start' });
    }
  }

  function waitForImages(container) {
    const pendingImages = Array.from(container.querySelectorAll('img')).filter(
      (img) => !img.complete || img.naturalHeight === 0
    );

    if (pendingImages.length === 0) {
      return Promise.resolve();
    }

    return Promise.all(
      pendingImages.map(
        (img) =>
          new Promise((resolve) => {
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            if (typeof img.decode === 'function') {
              img.decode().then(done, done);
            }
          })
      )
    );
  }

  function waitForWindowLoad() {
    if (document.readyState === 'complete') {
      return Promise.resolve();
    }
    return new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
  }

  function waitForFonts() {
    if (document.fonts && document.fonts.ready) {
      return document.fonts.ready.catch(() => {});
    }
    return Promise.resolve();
  }

  function createAnchorNavigator(container) {
    let activeTarget = null;
    let cancelSettlement = null;

    function setActiveTarget(target) {
      if (activeTarget && activeTarget !== target) {
        activeTarget.classList.remove('is-target');
      }
      activeTarget = target || null;
      if (activeTarget) {
        activeTarget.classList.add('is-target');
      }
    }

    function stopSettlement() {
      if (cancelSettlement) {
        cancelSettlement();
        cancelSettlement = null;
      }
    }

    function navigateToCurrentHash() {
      stopSettlement();
      const target = findAnchorTarget(window.location.hash);
      setActiveTarget(target);
      if (target) {
        scrollToElement(target);
      }
    }

    // Handles initial hash jumps after async Markdown fetch, keeping the target
    // aligned while KaTeX fonts, TikZ diagrams, and images finish laying out.
    function settleInitialHash() {
      stopSettlement();

      const target = findAnchorTarget(window.location.hash);
      setActiveTarget(target);
      if (!target) return;

      let active = true;
      let resizeObserver = null;
      let graceTimerId = null;
      let maxTimerId = null;

      const align = () => {
        if (!active || !target.isConnected) return;
        scrollToElement(target);
      };

      const onUserScrollIntent = () => cleanup();
      const onUserKeydown = (event) => {
        if (SCROLL_KEYS.has(event.key)) {
          cleanup();
        }
      };

      const cleanup = () => {
        if (!active) return;
        active = false;
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
        if (graceTimerId !== null) clearTimeout(graceTimerId);
        if (maxTimerId !== null) clearTimeout(maxTimerId);
        window.removeEventListener('wheel', onUserScrollIntent);
        window.removeEventListener('touchstart', onUserScrollIntent);
        window.removeEventListener('pointerdown', onUserScrollIntent);
        window.removeEventListener('keydown', onUserKeydown);
      };

      cancelSettlement = cleanup;

      // Cancel automatic re-alignment the moment the user takes over scrolling.
      window.addEventListener('wheel', onUserScrollIntent, { passive: true });
      window.addEventListener('touchstart', onUserScrollIntent, { passive: true });
      window.addEventListener('pointerdown', onUserScrollIntent, { passive: true });
      window.addEventListener('keydown', onUserKeydown);

      // Jump immediately so the user doesn't wait at the top of the page.
      align();

      if (typeof ResizeObserver === 'function') {
        resizeObserver = new ResizeObserver(() => align());
        resizeObserver.observe(container);
      }

      maxTimerId = setTimeout(cleanup, SETTLE_MAX_MS);

      (async () => {
        // Wait one frame for Tikz2Svg's requestAnimationFrame fit pass.
        await nextAnimationFrame();
        align();

        // Wait for external resources (KaTeX webfonts, images, page load).
        await Promise.all([waitForWindowLoad(), waitForFonts(), waitForImages(container)]);
        if (!active) return;

        // Re-fit TikZ diagrams now that KaTeX fonts have final metrics.
        refitTikzFigures(container);
        await nextAnimationFrame();
        align();

        await nextAnimationFrame();
        align();

        graceTimerId = setTimeout(cleanup, SETTLE_GRACE_MS);
      })();
    }

    window.addEventListener('hashchange', navigateToCurrentHash);

    // Re-scroll when clicking a heading/anchor whose hash is already active.
    container.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === window.location.hash) {
        const target = findAnchorTarget(href);
        if (target) {
          setActiveTarget(target);
          scrollToElement(target);
        }
      }
    });

    return {
      settleInitialHash,
      stopSettlement,
    };
  }

  // ---------------------------------------------------------------------------
  // Document loading & page bootstrap
  // ---------------------------------------------------------------------------

  function updateChrome(crumbEl, filePath) {
    if (filePath && filePath !== DEFAULT_DOCUMENT) {
      crumbEl.hidden = false;
      crumbEl.innerHTML = `<a href="index.html">${DEFAULT_DOCUMENT}</a> / <span>${escapeHtml(filePath)}</span>`;
      const docName = filePath.split('/').pop().replace(/\.md$/i, '');
      document.title = `${docName} — ${SITE_TITLE}`;
    } else {
      crumbEl.hidden = true;
      crumbEl.textContent = '';
      document.title = SITE_TITLE;
    }
  }

  function renderLoadError(statusEl, filePath, errorMessage, onLocalFileLoaded) {
    statusEl.innerHTML = `
      <p>Nem sikerült betölteni: <code>${escapeHtml(filePath)}</code> (${escapeHtml(errorMessage)}).</p>
      <p>Helyi <code>file://</code> megnyitás helyett indíts webszervert (pl. <code>python3 -m http.server</code>), vagy válassz ki egy helyi <code>.md</code> fájlt:
      <input type="file" id="localMdPick" accept=".md,.txt" /></p>
    `;

    const input = document.getElementById('localMdPick');
    if (!input) return;

    input.addEventListener('change', () => {
      const file = input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => onLocalFileLoaded(reader.result, file.name);
      reader.readAsText(file, 'utf-8');
    });
  }

  function normalizeViewerUrl(params) {
    if (typeof history.replaceState !== 'function') return;
    const search = window.location.search;
    if (!/%2f/i.test(search) || !params.has('uri')) return;

    const cleanParts = [];
    for (const [key, value] of params.entries()) {
      if (key === 'uri') {
        cleanParts.push(`uri=${encodeRepoPath(value)}`);
      } else {
        cleanParts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
      }
    }

    const cleanSearch = `?${cleanParts.join('&')}`;
    if (cleanSearch !== search) {
      try {
        history.replaceState(
          history.state,
          '',
          `${window.location.pathname}${cleanSearch}${window.location.hash}`
        );
      } catch {
        // Ignore SecurityError on restricted origins (e.g. file://).
      }
    }
  }

  function init() {
    const crumbEl = document.getElementById('crumb');
    const statusEl = document.getElementById('status');
    const outputEl = document.getElementById('mdOutput');
    if (!crumbEl || !statusEl || !outputEl) return;

    // Prevent the browser's delayed load-time scroll restoration from overriding
    // anchor jumps on asynchronously rendered Markdown content.
    if (window.location.hash && 'scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const anchorNavigator = createAnchorNavigator(outputEl);
    if (window.MarkdownCopy && typeof window.MarkdownCopy.attach === 'function') {
      window.MarkdownCopy.attach(outputEl);
    }

    function renderDocument(markdownText, filePath) {
      const { html, tikzBlocks } = compileMarkdown(markdownText);
      outputEl.innerHTML = html;

      mountTikzFigures(outputEl, tikzBlocks);
      attachHeadingAnchors(outputEl);
      rewriteLinks(outputEl, filePath);

      anchorNavigator.settleInitialHash();
    }

    async function loadDocument(filePath) {
      updateChrome(crumbEl, filePath);
      statusEl.textContent = 'Betöltés…';
      outputEl.innerHTML = '';

      try {
        const response = await fetch(encodeRepoPath(filePath));
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const markdownText = await response.text();
        statusEl.textContent = '';
        renderDocument(markdownText, filePath);
      } catch (error) {
        renderLoadError(statusEl, filePath, error.message, (content, fileName) => {
          statusEl.textContent = '';
          renderDocument(content, fileName);
        });
      }
    }

    const params = new URLSearchParams(window.location.search);
    normalizeViewerUrl(params);
    const currentFile = params.get('uri') || DEFAULT_DOCUMENT;
    loadDocument(currentFile);
  }

  init();
})();
