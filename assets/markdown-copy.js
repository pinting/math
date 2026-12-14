/**
 * Selection-to-Markdown copy module for the Markdown viewer.
 *
 * Intercepts browser `copy` events that intersect the rendered document
 * container and writes clean Markdown source (preserving KaTeX math, TikZ
 * blocks, shaded boxes, rewritten links, tables, lists, and inline styles)
 * to `text/plain` instead of rendered HTML.
 */
(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants & DOM classification
  // ---------------------------------------------------------------------------

  const ATTR = Object.freeze({
    SOURCE: 'data-md-source',
    ATOMIC: 'data-md-atomic',
    BLOCK: 'data-md-block',
    DISPLAY: 'data-md-display',
    BOX: 'data-md-box',
    HREF: 'data-md-href',
    FENCE: 'data-md-fence',
    LANG: 'data-md-lang',
    UNWRAP: 'data-md-unwrap',
    IGNORE: 'data-md-ignore',
  });

  const BLOCK_TAGS = new Set([
    'ADDRESS',
    'ARTICLE',
    'ASIDE',
    'BLOCKQUOTE',
    'DETAILS',
    'DIV',
    'DL',
    'FIGURE',
    'H1',
    'H2',
    'H3',
    'H4',
    'H5',
    'H6',
    'HR',
    'LI',
    'MAIN',
    'NAV',
    'OL',
    'P',
    'PRE',
    'SECTION',
    'TABLE',
    'TBODY',
    'TFOOT',
    'THEAD',
    'TR',
    'UL',
  ]);

  const BOUNDARY_PRUNABLE_CONTAINERS = new Set([
    'ARTICLE',
    'BLOCKQUOTE',
    'DIV',
    'OL',
    'SECTION',
    'TABLE',
    'TBODY',
    'TFOOT',
    'THEAD',
    'UL',
  ]);

  const HEADING_LEVELS = Object.freeze({
    H1: 1,
    H2: 2,
    H3: 3,
    H4: 4,
    H5: 5,
    H6: 6,
  });

  const VOID_VISUAL_TAGS = new Set(['BR', 'HR', 'IMG', 'SVG']);

  function isElement(node) {
    return Boolean(node && node.nodeType === Node.ELEMENT_NODE);
  }

  function isIgnoredElement(node) {
    if (!isElement(node)) return false;
    return (
      node.getAttribute(ATTR.IGNORE) === 'true' ||
      node.classList.contains('katex-mathml')
    );
  }

  function isAtomicElement(node) {
    return isElement(node) && node.getAttribute(ATTR.ATOMIC) === 'true';
  }

  function isBlockElement(node) {
    if (!isElement(node)) return false;
    return (
      BLOCK_TAGS.has(node.tagName) ||
      node.getAttribute(ATTR.BLOCK) === 'true' ||
      node.hasAttribute(ATTR.BOX)
    );
  }

  function isEditableTarget(target) {
    const el = isElement(target) ? target : target && target.parentElement;
    if (!isElement(el)) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  }

  function hasMeaningfulNodeContent(node) {
    if (!node) return false;
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.nodeValue || '').trim().length > 0;
    }
    if (node.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
      return Array.from(node.childNodes).some(hasMeaningfulNodeContent);
    }
    if (!isElement(node) || isIgnoredElement(node)) return false;
    if (isAtomicElement(node) || VOID_VISUAL_TAGS.has(node.tagName)) return true;
    return Array.from(node.childNodes).some(hasMeaningfulNodeContent);
  }

  // ---------------------------------------------------------------------------
  // Selection & Range normalization
  // ---------------------------------------------------------------------------

  function hasVisibleRangeContent(range) {
    if (!range || range.collapsed) return false;
    const frag = range.cloneContents();
    frag.querySelectorAll('.katex-mathml, [data-md-ignore="true"]').forEach((el) => {
      el.remove();
    });
    if ((frag.textContent || '').trim().length > 0) return true;
    return Boolean(frag.querySelector('svg, img, hr, [data-md-atomic="true"]'));
  }

  function clampRangeToContainer(rawRange, container) {
    if (!rawRange || rawRange.collapsed || !container) return null;
    if (!rawRange.intersectsNode(container)) return null;

    const containerRange = document.createRange();
    containerRange.selectNodeContents(container);

    const clamped = rawRange.cloneRange();
    if (clamped.compareBoundaryPoints(Range.START_TO_START, containerRange) < 0) {
      clamped.setStart(container, 0);
    }
    if (clamped.compareBoundaryPoints(Range.END_TO_END, containerRange) > 0) {
      clamped.setEnd(container, container.childNodes.length);
    }

    return clamped.collapsed ? null : clamped;
  }

  function findOutermostAtomicAncestor(node, container) {
    let current = isElement(node) ? node : node ? node.parentElement : null;
    let outermost = null;
    while (current && current !== container) {
      if (isAtomicElement(current)) {
        outermost = current;
      }
      current = current.parentElement;
    }
    return outermost;
  }

  function expandRangeForAtomicNodes(range, container) {
    const startAtom = findOutermostAtomicAncestor(range.startContainer, container);
    const endAtom = findOutermostAtomicAncestor(range.endContainer, container);

    if (startAtom && startAtom === endAtom) {
      if (!hasVisibleRangeContent(range)) return null;
      range.setStartBefore(startAtom);
      range.setEndAfter(startAtom);
      return range;
    }

    if (startAtom) {
      const tail = document.createRange();
      tail.setStart(range.startContainer, range.startOffset);
      tail.setEnd(startAtom, startAtom.childNodes.length);
      if (hasVisibleRangeContent(tail)) {
        range.setStartBefore(startAtom);
      } else {
        range.setStartAfter(startAtom);
      }
    }

    if (endAtom) {
      const head = document.createRange();
      head.setStart(endAtom, 0);
      head.setEnd(range.endContainer, range.endOffset);
      if (hasVisibleRangeContent(head)) {
        range.setEndAfter(endAtom);
      } else {
        range.setEndBefore(endAtom);
      }
    }

    return range.collapsed ? null : range;
  }

  function doesRangeCoverElement(range, element) {
    const before = document.createRange();
    before.setStart(element, 0);
    before.setEnd(range.startContainer, range.startOffset);
    if (hasVisibleRangeContent(before)) return false;

    const after = document.createRange();
    after.setStart(range.endContainer, range.endOffset);
    after.setEnd(element, element.childNodes.length);
    if (hasVisibleRangeContent(after)) return false;

    return true;
  }

  function getChildElements(parent, tagName) {
    return Array.from(parent.children).filter((child) => child.tagName === tagName);
  }

  function getTableCells(rowNode) {
    return Array.from(rowNode.children).filter(
      (child) => child.tagName === 'TH' || child.tagName === 'TD'
    );
  }

  function getFirstSelectedListItemIndex(listEl, range) {
    const items = getChildElements(listEl, 'LI');
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (!range.intersectsNode(item)) continue;

      const itemRange = document.createRange();
      itemRange.selectNodeContents(item);

      const overlap = itemRange.cloneRange();
      if (range.compareBoundaryPoints(Range.START_TO_START, itemRange) > 0) {
        overlap.setStart(range.startContainer, range.startOffset);
      }
      if (range.compareBoundaryPoints(Range.END_TO_END, itemRange) < 0) {
        overlap.setEnd(range.endContainer, range.endOffset);
      }

      if (hasVisibleRangeContent(overlap)) {
        return i;
      }
    }
    return 0;
  }

  function pruneBoundarySide(root, side) {
    const getEdge = () => (side === 'start' ? root.firstChild : root.lastChild);
    const getNeighbor = (node) => (side === 'start' ? node.nextSibling : node.previousSibling);

    while (getEdge()) {
      const edge = getEdge();

      if (edge.nodeType === Node.TEXT_NODE) {
        if ((edge.nodeValue || '').trim() === '' && isBlockElement(getNeighbor(edge))) {
          edge.remove();
          continue;
        }
        break;
      }

      if (isIgnoredElement(edge)) {
        edge.remove();
        continue;
      }

      if (isBlockElement(edge) && !hasMeaningfulNodeContent(edge)) {
        edge.remove();
        continue;
      }

      if (
        isElement(edge) &&
        !isAtomicElement(edge) &&
        BOUNDARY_PRUNABLE_CONTAINERS.has(edge.tagName)
      ) {
        pruneBoundarySide(edge, side);
        if (!hasMeaningfulNodeContent(edge)) {
          edge.remove();
          continue;
        }
      }

      break;
    }
  }

  function pruneEmptyBoundaryBlocks(root) {
    pruneBoundarySide(root, 'start');
    pruneBoundarySide(root, 'end');
  }

  // ---------------------------------------------------------------------------
  // Markdown formatting primitives
  // ---------------------------------------------------------------------------

  function wrapEmphasis(text, marker) {
    if (!text || !text.trim()) return text;
    const match = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    return `${match[1]}${marker}${match[2]}${marker}${match[3]}`;
  }

  function formatInlineCode(text) {
    const raw = String(text || '');
    const runs = raw.match(/`+/g);
    const maxRun = runs ? Math.max(...runs.map((run) => run.length)) : 0;
    const fence = '`'.repeat(maxRun + 1);
    const needsPad =
      raw.length > 0 &&
      (raw.startsWith('`') ||
        raw.endsWith('`') ||
        (raw.startsWith(' ') && raw.endsWith(' ') && raw.trim().length > 0));
    const pad = needsPad ? ' ' : '';
    return `${fence}${pad}${raw}${pad}${fence}`;
  }

  function extractCodeLanguage(preEl) {
    const attrLang = preEl.getAttribute(ATTR.LANG);
    if (attrLang) return attrLang;
    const codeEl = preEl.querySelector('code');
    if (!codeEl) return '';
    const match = (codeEl.className || '').match(/(?:^|\s)language-(\S+)/);
    return match ? match[1] : '';
  }

  function formatFencedCodeBlock(preEl, codeOverride) {
    const codeEl = preEl.querySelector('code') || preEl;
    const rawCode = (codeOverride !== undefined ? codeOverride : codeEl.textContent || '')
      .replace(/\r\n/g, '\n')
      .replace(/\n$/, '');

    const lang = extractCodeLanguage(preEl);
    const preferredFence = preEl.getAttribute(ATTR.FENCE) || '```';
    const embeddedFences = rawCode.match(/^`{3,}/gm);
    const minNeeded = embeddedFences
      ? Math.max(...embeddedFences.map((f) => f.length)) + 1
      : 3;
    const fence = '`'.repeat(Math.max(preferredFence.length, minNeeded, 3));

    return `${fence}${lang}\n${rawCode}\n${fence}`;
  }

  function formatLink(label, href, title) {
    if (!href) return label;
    if (title) {
      return `[${label}](${href} "${title.replace(/"/g, '\\"')}")`;
    }
    return `[${label}](${href})`;
  }

  function formatImage(alt, src, title) {
    if (title) {
      return `![${alt}](${src} "${title.replace(/"/g, '\\"')}")`;
    }
    return `![${alt}](${src})`;
  }

  function formatBlockquote(markdown) {
    if (!markdown) return '';
    return markdown
      .split('\n')
      .map((line) => (line === '' ? '>' : `> ${line}`))
      .join('\n');
  }

  function formatShadedBox(variant, markdown) {
    if (!markdown) return '';
    return `::: ${variant}\n${markdown}\n:::`;
  }

  function formatListItem(content, marker) {
    const indent = marker === '- ' ? '  ' : ' '.repeat(marker.length);
    const lines = content.split('\n');
    return lines
      .map((line, index) => {
        if (index === 0) return `${marker}${line}`;
        return line === '' ? '' : `${indent}${line}`;
      })
      .join('\n');
  }

  function getShadedBoxVariant(el) {
    const explicit = el.getAttribute(ATTR.BOX);
    if (explicit) return explicit;
    if (el.classList.contains('elmelet')) return 'elmelet';
    if (el.classList.contains('kiegeszites')) return 'kiegeszites';
    return null;
  }

  // ---------------------------------------------------------------------------
  // DOM-to-Markdown serialization
  // ---------------------------------------------------------------------------

  function serializeInlineNode(node, ctx) {
    if (!node) return '';

    if (node.nodeType === Node.TEXT_NODE) {
      let text = (node.nodeValue || '').replace(/\r\n/g, '\n');
      if (ctx.inTableCell) {
        text = text.replace(/\|/g, '\\|');
      }
      return text;
    }

    if (!isElement(node) || isIgnoredElement(node)) return '';

    if (isAtomicElement(node)) {
      return node.getAttribute(ATTR.SOURCE) ?? node.textContent ?? '';
    }

    if (node.getAttribute(ATTR.UNWRAP) === 'true') {
      return serializeInlineChildren(node, ctx);
    }

    switch (node.tagName) {
      case 'BR':
        return ctx.inTableCell ? ' ' : '  \n';
      case 'STRONG':
      case 'B':
        return wrapEmphasis(serializeInlineChildren(node, ctx), '**');
      case 'EM':
      case 'I':
        return wrapEmphasis(serializeInlineChildren(node, ctx), '*');
      case 'DEL':
      case 'S':
        return wrapEmphasis(serializeInlineChildren(node, ctx), '~~');
      case 'CODE': {
        const codeText = node.textContent || '';
        return codeText ? formatInlineCode(codeText) : '';
      }
      case 'A': {
        const label = serializeInlineChildren(node, ctx);
        if (!label) return '';
        const href = node.getAttribute(ATTR.HREF) ?? node.getAttribute('href') ?? '';
        return formatLink(label, href, node.getAttribute('title'));
      }
      case 'IMG':
        return formatImage(
          node.getAttribute('alt') || '',
          node.getAttribute('src') || '',
          node.getAttribute('title')
        );
      case 'SUB':
      case 'SUP': {
        const inner = serializeInlineChildren(node, ctx);
        if (!inner) return '';
        const tag = node.tagName.toLowerCase();
        return `<${tag}>${inner}</${tag}>`;
      }
      default:
        return serializeInlineChildren(node, ctx);
    }
  }

  function serializeInlineNodes(nodes, ctx) {
    let out = '';
    let prevWasDisplayMath = false;

    for (const child of nodes) {
      if (isIgnoredElement(child)) continue;

      if (
        isElement(child) &&
        isAtomicElement(child) &&
        child.getAttribute(ATTR.DISPLAY) === 'true'
      ) {
        const source = child.getAttribute(ATTR.SOURCE) ?? child.textContent ?? '';
        if (out.length > 0) {
          out = out.replace(/[ \t]+$/, '');
          if (!out.endsWith('\n')) {
            out += '\n';
          }
        }
        out += source;
        prevWasDisplayMath = true;
        continue;
      }

      let piece = serializeInlineNode(child, ctx);
      if (!piece) continue;

      if (prevWasDisplayMath) {
        piece = piece.replace(/^[ \t]+/, '');
        if (piece.length > 0) {
          if (!piece.startsWith('\n')) {
            out += '\n';
          }
          out += piece;
          prevWasDisplayMath = false;
        }
      } else {
        out += piece;
      }
    }

    return out;
  }

  function serializeInlineChildren(parent, ctx) {
    return serializeInlineNodes(Array.from(parent.childNodes), ctx);
  }

  function getTableAlignmentMarker(cell) {
    const align = (
      cell.getAttribute('align') ||
      (cell.style && cell.style.textAlign) ||
      ''
    )
      .trim()
      .toLowerCase();

    if (align === 'center') return ':---:';
    if (align === 'right') return '---:';
    if (align === 'left') return ':---';
    return '---';
  }

  function serializeTableCell(cell) {
    return serializeInlineChildren(cell, { inTableCell: true })
      .replace(/\n+/g, ' ')
      .trim();
  }

  function serializeTableRow(rowNode, columnCount) {
    const cells = getTableCells(rowNode).map(serializeTableCell);

    const targetCols = Math.max(columnCount || 0, cells.length);
    while (cells.length < targetCols) {
      cells.push('');
    }
    return `| ${cells.join(' | ')} |`;
  }

  function serializeTableRows(rows) {
    const validRows = Array.from(rows).filter((row) => getTableCells(row).length > 0);
    if (validRows.length === 0) return '';

    const colCount = Math.max(...validRows.map((row) => getTableCells(row).length));
    return validRows.map((row) => serializeTableRow(row, colCount)).join('\n');
  }

  function serializeTable(tableNode) {
    const headerRows = [];
    const bodyRows = [];

    for (const child of Array.from(tableNode.children)) {
      if (child.tagName === 'THEAD') {
        headerRows.push(...getChildElements(child, 'TR'));
      } else if (child.tagName === 'TBODY' || child.tagName === 'TFOOT') {
        bodyRows.push(...getChildElements(child, 'TR'));
      } else if (child.tagName === 'TR') {
        bodyRows.push(child);
      }
    }

    if (headerRows.length === 0 && bodyRows.length > 0) {
      const firstRowCells = getTableCells(bodyRows[0]);
      if (
        firstRowCells.length > 0 &&
        firstRowCells.every((cell) => cell.tagName === 'TH')
      ) {
        headerRows.push(bodyRows.shift());
      }
    }

    const allRows = [...headerRows, ...bodyRows];
    if (allRows.length === 0) return '';

    const colCount = Math.max(...allRows.map((row) => getTableCells(row).length));

    if (headerRows.length === 0) {
      return bodyRows.map((row) => serializeTableRow(row, colCount)).join('\n');
    }

    const headerCells = getTableCells(headerRows[0]);
    const separators = [];
    for (let i = 0; i < colCount; i += 1) {
      separators.push(headerCells[i] ? getTableAlignmentMarker(headerCells[i]) : '---');
    }

    const lines = [
      ...headerRows.map((row) => serializeTableRow(row, colCount)),
      `| ${separators.join(' | ')} |`,
      ...bodyRows.map((row) => serializeTableRow(row, colCount)),
    ];
    return lines.join('\n');
  }

  function serializeListItemContent(itemNode, ctx) {
    const segments = [];
    let inlineBuffer = [];

    const flushInline = () => {
      if (inlineBuffer.length === 0) return;
      const text = serializeInlineNodes(inlineBuffer, ctx).trim();
      inlineBuffer = [];
      if (text) {
        segments.push({ kind: 'inline', tag: 'INLINE', text });
      }
    };

    for (const child of Array.from(itemNode.childNodes)) {
      if (isIgnoredElement(child)) continue;

      if (isBlockElement(child)) {
        flushInline();
        const blockText = serializeBlockElement(child, ctx);
        if (blockText) {
          segments.push({ kind: 'block', tag: child.tagName, text: blockText });
        }
      } else {
        inlineBuffer.push(child);
      }
    }
    flushInline();

    if (segments.length === 0) return '';

    let result = segments[0].text;
    for (let i = 1; i < segments.length; i += 1) {
      const prev = segments[i - 1];
      const curr = segments[i];
      const isTightNestedList =
        (curr.tag === 'UL' || curr.tag === 'OL') &&
        (prev.kind === 'inline' || prev.tag === 'UL' || prev.tag === 'OL');
      result += (isTightNestedList ? '\n' : '\n\n') + curr.text;
    }
    return result;
  }

  function serializeList(listNode, ctx, options) {
    const isOrdered =
      options && options.isOrdered !== undefined
        ? options.isOrdered
        : listNode.tagName === 'OL';
    const start =
      options && options.start !== undefined
        ? options.start
        : isOrdered
          ? parseInt(listNode.getAttribute('start') || '1', 10) || 1
          : 1;

    const items = getChildElements(listNode, 'LI');
    if (items.length === 0) return '';

    const isLoose = items.some((li) =>
      Array.from(li.children).some((child) => child.tagName === 'P')
    );

    const rendered = items.map((li, index) => {
      const marker = isOrdered ? `${start + index}. ` : '- ';
      const content = serializeListItemContent(li, ctx);
      return formatListItem(content, marker);
    });

    return rendered.join(isLoose ? '\n\n' : '\n');
  }

  function serializeBlockElement(el, ctx) {
    if (!isElement(el) || isIgnoredElement(el)) return '';

    if (isAtomicElement(el)) {
      return el.getAttribute(ATTR.SOURCE) ?? el.textContent ?? '';
    }

    const boxVariant = getShadedBoxVariant(el);
    if (boxVariant) {
      const inner = serializeBlockChildren(el, ctx);
      return inner ? formatShadedBox(boxVariant, inner) : '';
    }

    const headingLevel = HEADING_LEVELS[el.tagName];
    if (headingLevel) {
      const text = serializeInlineChildren(el, ctx).trim();
      return text ? `${'#'.repeat(headingLevel)} ${text}` : '';
    }

    switch (el.tagName) {
      case 'P':
        return serializeInlineChildren(el, ctx).trim();
      case 'HR':
        return '---';
      case 'PRE':
        return formatFencedCodeBlock(el);
      case 'BLOCKQUOTE': {
        const inner = serializeBlockChildren(el, ctx);
        return inner ? formatBlockquote(inner) : '';
      }
      case 'UL':
      case 'OL':
        return serializeList(el, ctx);
      case 'LI':
        return formatListItem(serializeListItemContent(el, ctx), '- ');
      case 'TABLE':
        return serializeTable(el);
      case 'THEAD':
      case 'TBODY':
      case 'TFOOT':
        return serializeTableRows(getChildElements(el, 'TR'));
      case 'TR':
        return serializeTableRow(el);
      default:
        return serializeBlockChildren(el, ctx);
    }
  }

  function serializeBlockChildren(parent, ctx) {
    const blocks = [];
    let inlineBuffer = [];

    const flushInline = () => {
      if (inlineBuffer.length === 0) return;
      const text = serializeInlineNodes(inlineBuffer, ctx).trim();
      inlineBuffer = [];
      if (text) blocks.push(text);
    };

    for (const child of Array.from(parent.childNodes)) {
      if (isIgnoredElement(child)) continue;

      if (isBlockElement(child)) {
        flushInline();
        const blockText = serializeBlockElement(child, ctx);
        if (blockText) blocks.push(blockText);
      } else {
        inlineBuffer.push(child);
      }
    }
    flushInline();

    return blocks.join('\n\n');
  }

  function serializeFragmentContent(fragment, ctx) {
    const hasBlockChild = Array.from(fragment.childNodes).some(isBlockElement);
    if (!hasBlockChild) {
      return serializeInlineChildren(fragment, ctx);
    }
    return serializeBlockChildren(fragment, ctx);
  }

  // ---------------------------------------------------------------------------
  // Ancestor context reconstruction (for selections inside a single element)
  // ---------------------------------------------------------------------------

  function applyCoveringInlineAncestors(markdown, range, startEl, container) {
    let result = markdown;
    let current = startEl;

    while (current && current !== container && !isBlockElement(current)) {
      if (isIgnoredElement(current) || current.getAttribute(ATTR.UNWRAP) === 'true') {
        current = current.parentElement;
        continue;
      }

      if (!doesRangeCoverElement(range, current)) {
        break;
      }

      switch (current.tagName) {
        case 'STRONG':
        case 'B':
          result = wrapEmphasis(result, '**');
          break;
        case 'EM':
        case 'I':
          result = wrapEmphasis(result, '*');
          break;
        case 'DEL':
        case 'S':
          result = wrapEmphasis(result, '~~');
          break;
        case 'CODE':
          if (result) result = formatInlineCode(result);
          break;
        case 'A': {
          if (result) {
            const href = current.getAttribute(ATTR.HREF) ?? current.getAttribute('href') ?? '';
            result = formatLink(result, href, current.getAttribute('title'));
          }
          break;
        }
        case 'SUB':
        case 'SUP': {
          if (result) {
            const tag = current.tagName.toLowerCase();
            result = `<${tag}>${result}</${tag}>`;
          }
          break;
        }
        default:
          break;
      }

      current = current.parentElement;
    }

    return result;
  }

  function getListItemMarker(liEl) {
    const listEl = liEl.parentElement;
    if (!listEl || listEl.tagName !== 'OL') {
      return '- ';
    }
    const baseStart = parseInt(listEl.getAttribute('start') || '1', 10) || 1;
    const items = getChildElements(listEl, 'LI');
    const index = Math.max(0, items.indexOf(liEl));
    return `${baseStart + index}. `;
  }

  function applyCoveringBlockAncestors(markdown, range, startEl, container) {
    let result = markdown;
    let current = startEl;

    while (current && current !== container) {
      if (current.tagName === 'TD' || current.tagName === 'TH') {
        break;
      }

      if (isBlockElement(current)) {
        if (!doesRangeCoverElement(range, current)) {
          break;
        }

        const boxVariant = getShadedBoxVariant(current);
        if (boxVariant) {
          result = formatShadedBox(boxVariant, result);
        } else if (HEADING_LEVELS[current.tagName]) {
          result = `${'#'.repeat(HEADING_LEVELS[current.tagName])} ${result.trim()}`;
        } else if (current.tagName === 'BLOCKQUOTE') {
          result = formatBlockquote(result);
        } else if (current.tagName === 'LI') {
          result = formatListItem(result, getListItemMarker(current));
        }
      }

      current = current.parentElement;
    }

    return result;
  }

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  function serializeRange(rawRange, container) {
    const clamped = clampRangeToContainer(rawRange, container);
    if (!clamped) return null;

    const range = expandRangeForAtomicNodes(clamped, container);
    if (!range) return null;

    const ancestor = range.commonAncestorContainer;
    const ancestorEl = isElement(ancestor) ? ancestor : ancestor.parentElement;

    // Selections strictly inside a <pre> block: plain code for partial
    // excerpts, full fenced block when the entire <pre> is covered.
    const enclosingPre = ancestorEl ? ancestorEl.closest('pre') : null;
    if (enclosingPre && container.contains(enclosingPre)) {
      const selectedCode = (range.toString() || '').replace(/\r\n/g, '\n');
      if (doesRangeCoverElement(range, enclosingPre)) {
        const fenced = formatFencedCodeBlock(enclosingPre, selectedCode);
        return applyCoveringBlockAncestors(
          fenced,
          range,
          enclosingPre.parentElement,
          container
        );
      }
      return selectedCode;
    }

    const fragment = range.cloneContents();
    pruneEmptyBoundaryBlocks(fragment);

    if (!hasMeaningfulNodeContent(fragment)) {
      const rawText = fragment.textContent || '';
      return rawText.length > 0 ? rawText : null;
    }

    const inTableCell = Boolean(ancestorEl && ancestorEl.closest('td, th'));
    const ctx = { inTableCell };

    let markdown;
    let wrapFromEl = ancestorEl;

    if (ancestorEl && ancestorEl !== container) {
      const tag = ancestorEl.tagName;

      if (tag === 'UL' || tag === 'OL') {
        const isOrdered = tag === 'OL';
        const baseStart = isOrdered
          ? parseInt(ancestorEl.getAttribute('start') || '1', 10) || 1
          : 1;
        const firstIdx = isOrdered ? getFirstSelectedListItemIndex(ancestorEl, range) : 0;
        markdown = serializeList(fragment, ctx, {
          isOrdered,
          start: baseStart + firstIdx,
        });
        wrapFromEl = ancestorEl.parentElement;
      } else if (tag === 'LI') {
        markdown = serializeListItemContent(fragment, ctx);
      } else if (tag === 'TABLE') {
        markdown = serializeTable(fragment);
        wrapFromEl = ancestorEl.parentElement;
      } else if (tag === 'THEAD' || tag === 'TBODY' || tag === 'TFOOT') {
        markdown = serializeTableRows(getChildElements(fragment, 'TR'));
        const table = ancestorEl.closest('table');
        wrapFromEl = table ? table.parentElement : ancestorEl.parentElement;
      } else if (tag === 'TR') {
        markdown = serializeTableRow(fragment);
        const table = ancestorEl.closest('table');
        wrapFromEl = table ? table.parentElement : ancestorEl.parentElement;
      } else {
        markdown = serializeFragmentContent(fragment, ctx);
      }
    } else {
      markdown = serializeFragmentContent(fragment, ctx);
    }

    if (wrapFromEl && wrapFromEl !== container && container.contains(wrapFromEl)) {
      markdown = applyCoveringInlineAncestors(markdown, range, wrapFromEl, container);
      markdown = applyCoveringBlockAncestors(markdown, range, wrapFromEl, container);
    }

    return markdown;
  }

  function serializeSelection(selection, container) {
    if (!selection || selection.isCollapsed || selection.rangeCount === 0 || !container) {
      return null;
    }

    const parts = [];
    for (let i = 0; i < selection.rangeCount; i += 1) {
      const serialized = serializeRange(selection.getRangeAt(i), container);
      if (serialized !== null) {
        parts.push(serialized);
      }
    }

    return parts.length > 0 ? parts.join('\n\n') : null;
  }

  function serializeNode(node) {
    if (!node) return '';
    if (node.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
      return serializeFragmentContent(node, { inTableCell: false });
    }
    if (isBlockElement(node)) {
      return serializeBlockElement(node, { inTableCell: false });
    }
    return serializeInlineNode(node, { inTableCell: false });
  }

  function attach(container) {
    if (!container) return () => {};

    const handleCopy = (event) => {
      if (!event.clipboardData || isEditableTarget(event.target)) return;

      const selection = window.getSelection();
      const markdown = serializeSelection(selection, container);
      if (markdown === null) return;

      event.clipboardData.setData('text/plain', markdown);
      event.preventDefault();
    };

    document.addEventListener('copy', handleCopy);
    return () => document.removeEventListener('copy', handleCopy);
  }

  const MarkdownCopy = Object.freeze({
    ATTR,
    attach,
    serializeSelection,
    serializeRange,
    serializeNode,
  });

  global.MarkdownCopy = MarkdownCopy;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MarkdownCopy;
  }
})(typeof window !== 'undefined' ? window : globalThis);
