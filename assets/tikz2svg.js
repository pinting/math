/**
 * High-coverage TikZ-to-SVG + KaTeX-overlay renderer
 * designed for the ELTE university Markdown notes.
 */
(function (global) {
  'use strict';

  const UNIT_PX = 50; // 1 TikZ unit (1cm) = 50px before scale

  function splitBalanced(str, sep) {
    const out = [];
    let cur = '';
    let depthBrace = 0;
    let depthParen = 0;
    let depthBracket = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '{') depthBrace++;
      else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);
      else if (ch === '(') depthParen++;
      else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
      else if (ch === '[') depthBracket++;
      else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
      if (ch === sep && depthBrace === 0 && depthParen === 0 && depthBracket === 0) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim() !== '' || out.length > 0) out.push(cur.trim());
    return out;
  }

  function extractBraced(str, startIdx) {
    if (str[startIdx] !== '{') return null;
    let depth = 0;
    for (let i = startIdx; i < str.length; i++) {
      if (str[i] === '{') depth++;
      else if (str[i] === '}') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(startIdx + 1, i), end: i + 1 };
        }
      }
    }
    return { content: str.slice(startIdx + 1), end: str.length };
  }

  function extractBracketed(str, startIdx) {
    if (str[startIdx] !== '[') return null;
    let depthBrace = 0;
    let depthBrack = 0;
    for (let i = startIdx; i < str.length; i++) {
      const ch = str[i];
      if (ch === '{') depthBrace++;
      else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);
      else if (ch === '[' && depthBrace === 0) depthBrack++;
      else if (ch === ']' && depthBrace === 0) {
        depthBrack--;
        if (depthBrack === 0) {
          return { content: str.slice(startIdx + 1, i), end: i + 1 };
        }
      }
    }
    return { content: str.slice(startIdx + 1), end: str.length };
  }

  function evalMathExpr(expr, vars) {
    if (expr === null || expr === undefined) return NaN;
    let s = String(expr).trim();
    if (!s) return NaN;
    s = s.replace(/(\d|\))\s*cm\b/g, '$1');
    s = s.replace(/(\d|\))\s*mm\b/g, '($1*0.1)');
    s = s.replace(/(\d|\))\s*pt\b/g, '($1*0.03527)');
    if (vars) {
      const keys = Object.keys(vars).sort((a, b) => b.length - a.length);
      for (const k of keys) {
        const escaped = k.replace(/\\/g, '\\\\');
        s = s.replace(new RegExp(escaped + '(?![a-zA-Z])', 'g'), `(${vars[k]})`);
      }
    }
    s = s
      .replace(/\\pi\b/g, 'Math.PI')
      .replace(/\bpi\b/g, 'Math.PI')
      .replace(/\bsin\s*\(/g, 'Math.sin(Math.PI/180*')
      .replace(/\bcos\s*\(/g, 'Math.cos(Math.PI/180*')
      .replace(/\btan\s*\(/g, 'Math.tan(Math.PI/180*')
      .replace(/\bsqrt\s*\(/g, 'Math.sqrt(')
      .replace(/\babs\s*\(/g, 'Math.abs(')
      .replace(/\bpow\s*\(/g, 'Math.pow(')
      .replace(/\bexp\s*\(/g, 'Math.exp(')
      .replace(/\bln\s*\(/g, 'Math.log(')
      .replace(/\^/g, '**');
    try {
      if (!/^[0-9eE+\-*/().,\sMathPISQRTCOANEXPLG_]+$/.test(s.replace(/Math\.\w+/g, ''))) {
        return NaN;
      }
      const val = Function('"use strict";return (' + s + ')')();
      return typeof val === 'number' && isFinite(val) ? val : NaN;
    } catch {
      return NaN;
    }
  }

  function evalPlotExpr(expr, xVal, vars) {
    let s = String(expr).trim();
    if (s.startsWith('{') && s.endsWith('}')) s = s.slice(1, -1);
    s = s.replace(/\\x\b/g, `(${xVal})`);
    if (vars) {
      const keys = Object.keys(vars).sort((a, b) => b.length - a.length);
      for (const k of keys) {
        if (k === '\\x') continue;
        const escaped = k.replace(/\\/g, '\\\\');
        s = s.replace(new RegExp(escaped + '(?![a-zA-Z])', 'g'), `(${vars[k]})`);
      }
    }
    s = s
      .replace(/\\pi\b/g, 'Math.PI')
      .replace(/\bpi\b/g, 'Math.PI')
      .replace(/\bsin\s*\(([^()]*)\s+r\)/g, 'Math.sin($1)')
      .replace(/\bcos\s*\(([^()]*)\s+r\)/g, 'Math.cos($1)')
      .replace(/\bsin\s*\(/g, 'Math.sin(Math.PI/180*')
      .replace(/\bcos\s*\(/g, 'Math.cos(Math.PI/180*')
      .replace(/\bln\s*\(/g, 'Math.log(')
      .replace(/\bexp\s*\(/g, 'Math.exp(')
      .replace(/\bsqrt\s*\(/g, 'Math.sqrt(')
      .replace(/\babs\s*\(/g, 'Math.abs(')
      .replace(/\^/g, '**');
    try {
      const val = Function('"use strict";return (' + s + ')')();
      return typeof val === 'number' && isFinite(val) ? val : NaN;
    } catch {
      return NaN;
    }
  }

  function tikzColorToCss(token) {
    if (!token) return null;
    const baseMap = {
      black: 'var(--tikz-ink, #e6edf3)',
      white: 'var(--tikz-paper, #0d1117)',
      red: '#f87171',
      blue: '#60a5fa',
      green: '#4ade80',
      yellow: '#facc15',
      orange: '#fb923c',
      violet: '#a78bfa',
      purple: '#c084fc',
      teal: '#2dd4bf',
      brown: '#d97706',
      gray: '#94a3b8',
      darkgray: '#cbd5e1',
      lightgray: '#475569',
      cyan: '#22d3ee',
      magenta: '#f472b6'
    };
    const t = token.trim();
    if (baseMap[t]) return baseMap[t];
    if (t.includes('!')) {
      const parts = t.split('!');
      const c1 = baseMap[parts[0]] || 'var(--tikz-ink, #e6edf3)';
      const pct = parseFloat(parts[1]);
      const c2 = parts[2] ? (baseMap[parts[2]] || 'var(--tikz-paper, #0d1117)') : 'var(--tikz-paper, #0d1117)';
      if (!isNaN(pct)) {
        return `color-mix(in srgb, ${c1} ${pct}%, ${c2})`;
      }
      return c1;
    }
    return null;
  }

  function mapAnchorToken(tok) {
    const map = {
      'above': 'above',
      'below': 'below',
      'left': 'left',
      'right': 'right',
      'above left': 'above left',
      'above right': 'above right',
      'below left': 'below left',
      'below right': 'below right',
      'north': 'below',
      'south': 'above',
      'east': 'left',
      'west': 'right',
      'north west': 'below right',
      'north east': 'below left',
      'south west': 'above right',
      'south east': 'above left'
    };
    return map[tok] || null;
  }

  function parseStyleOpts(optStr, stylesMap, defaults) {
    const st = Object.assign({
      stroke: null,
      fill: null,
      strokeWidth: 1.4,
      dash: '',
      arrowStart: false,
      arrowEnd: false,
      shape: null,
      innerSepPt: 2,
      minSizePt: 0,
      roundedCorners: 0,
      anchor: 'center',
      anchorExplicit: false,
      label: null,
      domain: [-2, 2],
      samples: 60,
      bendLeft: null,
      bendRight: null,
      outDeg: null,
      inDeg: null,
      looseness: 1,
      midway: false,
      pos: null,
      opacity: 1,
      fillOpacity: 1,
      stepX: 1,
      stepY: 1,
      fontSizePx: null,
      align: 'center',
      textWidth: null
    }, defaults || {});

    if (!optStr) return st;
    const rawItems = splitBalanced(optStr, ',');
    const items = [];
    for (const item of rawItems) {
      const k = item.trim();
      if (!k) continue;
      if (stylesMap[k]) {
        items.push(...splitBalanced(stylesMap[k], ','));
      } else {
        items.push(k);
      }
    }

    for (const raw of items) {
      const tok = raw.trim();
      if (!tok) continue;
      if (tok === 'thick') st.strokeWidth = 1.9;
      else if (tok === 'very thick') st.strokeWidth = 2.6;
      else if (tok === 'ultra thick') st.strokeWidth = 3.4;
      else if (tok === 'thin') st.strokeWidth = 0.95;
      else if (tok === 'very thin') st.strokeWidth = 0.65;
      else if (tok === 'dashed') st.dash = '5,4';
      else if (tok === 'dotted') st.dash = '1.8,3';
      else if (tok === 'densely dashed') st.dash = '3,2';
      else if (tok === 'circle') st.shape = 'circle';
      else if (tok === 'rectangle') st.shape = 'rect';
      else if (tok === '->' || tok === '-{Stealth}' || /^-.*Stealth/.test(tok)) st.arrowEnd = true;
      else if (tok === '<-') st.arrowStart = true;
      else if (tok === '<->' || tok === '|<->|') { st.arrowStart = true; st.arrowEnd = true; }
      else if (tok === 'midway') st.midway = true;
      else if (tok.startsWith('anchor=')) {
        const a = mapAnchorToken(tok.slice(7).trim());
        if (a) { st.anchor = a; st.anchorExplicit = true; }
      } else if (mapAnchorToken(tok.split('=')[0].trim())) {
        st.anchor = mapAnchorToken(tok.split('=')[0].trim());
        st.anchorExplicit = true;
      } else if (tok.startsWith('draw=')) {
        const c = tikzColorToCss(tok.slice(5));
        if (c) st.stroke = c;
      } else if (tok === 'draw') {
        if (!st.stroke) st.stroke = 'var(--tikz-ink, #e6edf3)';
      } else if (tok.startsWith('fill=')) {
        const v = tok.slice(5).trim();
        st.fill = v === 'none' ? 'none' : (tikzColorToCss(v) || '#334155');
      } else if (tok.startsWith('fill opacity=')) {
        const op = parseFloat(tok.slice(13));
        if (!isNaN(op)) st.fillOpacity = op;
      } else if (tok.startsWith('opacity=')) {
        const op = parseFloat(tok.slice(8));
        if (!isNaN(op)) st.opacity = op;
      } else if (tok.startsWith('line width=')) {
        const w = parseFloat(tok.slice(11));
        if (!isNaN(w)) st.strokeWidth = w * 1.4;
      } else if (tok.startsWith('inner sep=')) {
        const p = parseFloat(tok.slice(10));
        if (!isNaN(p)) st.innerSepPt = p;
      } else if (tok.startsWith('minimum size=')) {
        const p = parseFloat(tok.slice(13));
        if (!isNaN(p)) st.minSizePt = p;
      } else if (tok.startsWith('rounded corners=')) {
        const p = parseFloat(tok.slice(16));
        if (!isNaN(p)) st.roundedCorners = p;
      } else if (tok === 'rounded corners') {
        st.roundedCorners = 5;
      } else if (tok.startsWith('domain=')) {
        const parts = tok.slice(7).split(':');
        const d0 = parseFloat(parts[0]), d1 = parseFloat(parts[1]);
        if (!isNaN(d0) && !isNaN(d1)) st.domain = [d0, d1];
      } else if (tok.startsWith('samples=')) {
        const n = parseInt(tok.slice(8), 10);
        if (!isNaN(n)) st.samples = n;
      } else if (tok.startsWith('step=')) {
        const v = parseFloat(tok.slice(5));
        if (!isNaN(v) && v > 0) { st.stepX = v; st.stepY = v; }
      } else if (tok.startsWith('xstep=')) {
        const v = parseFloat(tok.slice(6));
        if (!isNaN(v) && v > 0) st.stepX = v;
      } else if (tok.startsWith('ystep=')) {
        const v = parseFloat(tok.slice(6));
        if (!isNaN(v) && v > 0) st.stepY = v;
      } else if (tok.startsWith('bend left=')) {
        st.bendLeft = parseFloat(tok.slice(10)) || 25;
      } else if (tok === 'bend left') {
        st.bendLeft = 25;
      } else if (tok.startsWith('bend right=')) {
        st.bendRight = parseFloat(tok.slice(11)) || 25;
      } else if (tok === 'bend right') {
        st.bendRight = 25;
      } else if (tok.startsWith('out=')) {
        st.outDeg = parseFloat(tok.slice(4));
      } else if (tok.startsWith('in=')) {
        st.inDeg = parseFloat(tok.slice(3));
      } else if (tok.startsWith('looseness=')) {
        st.looseness = parseFloat(tok.slice(10)) || 1;
      } else if (tok.startsWith('pos=')) {
        st.pos = parseFloat(tok.slice(4));
      } else if (tok.startsWith('label=')) {
        st.label = tok.slice(6);
      } else if (tok.startsWith('align=')) {
        st.align = tok.slice(6).trim();
      } else if (tok.startsWith('text width=')) {
        const w = evalMathExpr(tok.slice(11), null);
        if (!isNaN(w) && w > 0) st.textWidth = w;
      } else if (tok.startsWith('font=')) {
        const fv = tok.slice(5);
        if (fv.includes('\\tiny')) st.fontSizePx = 9;
        else if (fv.includes('\\scriptsize')) st.fontSizePx = 10;
        else if (fv.includes('\\footnotesize')) st.fontSizePx = 11;
        else if (fv.includes('\\small')) st.fontSizePx = 12;
      } else {
        const c = tikzColorToCss(tok);
        if (c) {
          if (defaults && defaults.isFill) st.fill = c;
          else st.stroke = c;
        }
      }
    }
    return st;
  }

  function parseCoord(token, ctx, basePt) {
    let t = token.trim();
    let isRel = false;
    if (t.startsWith('++')) {
      isRel = true;
      t = t.slice(2).trim();
    } else if (t.startsWith('+')) {
      isRel = true;
      t = t.slice(1).trim();
    }
    if (t.startsWith('(') && t.endsWith(')')) t = t.slice(1, -1).trim();

    if (!isRel && ctx.nodes[t]) {
      return { x: ctx.nodes[t].x, y: ctx.nodes[t].y, named: t };
    }

    let dx = 0, dy = 0;
    if (t.includes(':')) {
      const [angStr, radStr] = t.split(':');
      const ang = evalMathExpr(angStr, ctx.vars) * Math.PI / 180;
      const rad = evalMathExpr(radStr, ctx.vars);
      if (isNaN(ang) || isNaN(rad)) return null;
      dx = rad * Math.cos(ang) * ctx.xscale;
      dy = rad * Math.sin(ang) * ctx.yscale;
    } else {
      const parts = splitBalanced(t, ',');
      if (parts.length < 2) return null;
      const vx = evalMathExpr(parts[0], ctx.vars);
      const vy = evalMathExpr(parts[1], ctx.vars);
      if (isNaN(vx) || isNaN(vy)) return null;
      dx = vx * ctx.xscale;
      dy = vy * ctx.yscale;
    }

    if (isRel && basePt) {
      return { x: basePt.x + dx, y: basePt.y + dy };
    }
    return { x: ctx.xshift + dx, y: ctx.yshift + dy };
  }

  function expandForeach(body) {
    let out = body;
    for (let guard = 0; guard < 500; guard++) {
      const idx = out.indexOf('\\foreach');
      if (idx === -1) break;
      const inIdx = out.indexOf(' in ', idx);
      if (inIdx === -1) break;
      const varSpec = out.slice(idx + 8, inIdx).trim();
      const varNames = varSpec.split('/').map(v => v.trim());
      const braceStart = out.indexOf('{', inIdx);
      if (braceStart === -1) break;
      const listObj = extractBraced(out, braceStart);
      if (!listObj) break;
      let bodyStart = listObj.end;
      while (bodyStart < out.length && /\s/.test(out[bodyStart])) bodyStart++;
      const blockObj = extractBraced(out, bodyStart);
      if (!blockObj) break;

      let rawItems = splitBalanced(listObj.content, ',').map(s => s.trim()).filter(Boolean);
      const dotsIdx = rawItems.indexOf('...');
      if (dotsIdx !== -1 && rawItems.length >= 3) {
        const a0 = parseFloat(rawItems[0]);
        const endVal = parseFloat(rawItems[dotsIdx + 1]);
        const step = dotsIdx >= 2 ? (parseFloat(rawItems[1]) - a0) : 1;
        if (!isNaN(a0) && !isNaN(endVal) && !isNaN(step) && step !== 0) {
          const expanded = [];
          for (let v = a0; step > 0 ? v <= endVal + 1e-9 : v >= endVal - 1e-9; v += step) {
            expanded.push(String(Number(v.toFixed(6))));
          }
          rawItems = expanded;
        }
      }

      let replacement = '';
      for (const item of rawItems) {
        let iterBody = blockObj.content;
        const vals = splitBalanced(item, '/');
        for (let k = 0; k < varNames.length; k++) {
          let vVal = (vals[k] !== undefined ? vals[k] : '').trim();
          if (vVal.startsWith('{') && vVal.endsWith('}')) vVal = vVal.slice(1, -1);
          const vEsc = varNames[k].replace(/\\/g, '\\\\');
          iterBody = iterBody.replace(new RegExp(vEsc + '(?![a-zA-Z])', 'g'), () => vVal);
        }
        replacement += iterBody + '\n';
      }
      out = out.slice(0, idx) + replacement + out.slice(blockObj.end);
    }
    return out;
  }

  function cleanLatexText(txt, defaultFontSize) {
    if (!txt) return { html: '', fontSizePx: defaultFontSize || 12 };
    let s = txt.trim();
    if (s.startsWith('{') && s.endsWith('}')) s = s.slice(1, -1).trim();

    let fontSizePx = defaultFontSize || 12;
    if (s.includes('\\tiny')) fontSizePx = 9;
    else if (s.includes('\\scriptsize')) fontSizePx = 10;
    else if (s.includes('\\footnotesize')) fontSizePx = 11;
    else if (s.includes('\\small')) fontSizePx = 11.5;

    s = s.replace(/\\(footnotesize|scriptsize|tiny|small|normalsize|large)\b/g, '');
    s = s.replace(/\\begin\{tabular\}\{[^}]*\}([\s\S]*?)\\end\{tabular\}/g, (_, inner) => {
      return inner.replace(/\\\\/g, '<br>').trim();
    });
    // Convert remaining \\ line breaks outside math mode
    s = s.replace(/\\\\/g, '<br>');
    s = s.replace(/\\textbf\{([^{}]*)\}/g, '<strong>$1</strong>');
    s = s.replace(/\\emph\{([^{}]*)\}/g, '<em>$1</em>');
    return { html: s.trim(), fontSizePx };
  }

  function renderTikz(tikzSrc, renderMathInEl) {
    const lines = tikzSrc.split('\n').map(l => {
      let idx = -1;
      for (let i = 0; i < l.length; i++) {
        if (l[i] === '%' && (i === 0 || l[i - 1] !== '\\')) { idx = i; break; }
      }
      return idx >= 0 ? l.slice(0, idx) : l;
    });
    const src = lines.join('\n');

    const beginMatch = src.match(/\\begin\{tikzpicture\}/);
    const endMatch = src.lastIndexOf('\\end{tikzpicture}');
    if (!beginMatch || endMatch === -1) return null;

    let cursor = beginMatch.index + beginMatch[0].length;
    while (cursor < endMatch && /\s/.test(src[cursor])) cursor++;
    const stylesMap = {};
    let rootScale = 1, rootXscale = 1, rootYscale = 1;

    if (src[cursor] === '[') {
      const optObj = extractBracketed(src, cursor);
      if (optObj) {
        cursor = optObj.end;
        const optItems = splitBalanced(optObj.content, ',');
        for (const it of optItems) {
          const mStyle = it.match(/^([a-zA-Z0-9_-]+)\/\.style\s*=\s*\{([\s\S]*)\}$/);
          if (mStyle) {
            stylesMap[mStyle[1]] = mStyle[2];
          } else if (/^scale\s*=/.test(it)) {
            rootScale = parseFloat(it.split('=')[1]) || 1;
          } else if (/^xscale\s*=/.test(it)) {
            rootXscale = parseFloat(it.split('=')[1]) || 1;
          } else if (/^yscale\s*=/.test(it)) {
            rootYscale = parseFloat(it.split('=')[1]) || 1;
          }
        }
      }
    }

    const body = src.slice(cursor, endMatch);
    const primitives = [];
    const labels = [];
    const ctx = {
      xshift: 0,
      yshift: 0,
      xscale: rootScale * rootXscale,
      yscale: rootScale * rootYscale,
      nodes: {},
      vars: {},
      clipRect: null
    };

    function addNodeAt(coord, optStr, rawText, curCtx) {
      const st = parseStyleOpts(optStr, stylesMap, { isFill: false });
      let rPx = 0;
      if (st.shape === 'circle' || st.stroke || (st.fill && st.fill !== 'none')) {
        rPx = st.minSizePt ? (st.minSizePt * 0.56) : (st.innerSepPt * 1.45 + (rawText.trim() ? 7 : 1.2));
        rPx = Math.max(2.8, rPx);
        primitives.push({
          type: 'circle',
          cx: coord.x,
          cy: coord.y,
          rPx,
          stroke: st.stroke || (st.fill ? 'none' : 'var(--tikz-ink, #e6edf3)'),
          fill: st.fill || 'none',
          strokeWidth: st.strokeWidth,
          fillOpacity: st.fillOpacity,
          clipRect: curCtx.clipRect
        });
      }
      if (rawText.trim()) {
        const cleaned = cleanLatexText(rawText, st.fontSizePx || 12);
        labels.push({
          x: coord.x,
          y: coord.y,
          anchor: st.shape ? 'center' : st.anchor,
          html: cleaned.html,
          fontSizePx: cleaned.fontSizePx,
          align: st.align,
          maxWidthPx: st.textWidth ? st.textWidth * UNIT_PX * curCtx.xscale : null,
          extraOffsetPx: st.shape ? 0 : rPx
        });
      }
      if (st.label) {
        const colIdx = st.label.indexOf(':');
        if (colIdx !== -1) {
          const lAnchorRaw = st.label.slice(0, colIdx).trim();
          const lAnchor = mapAnchorToken(lAnchorRaw.split('=')[0].trim()) || 'below';
          const cleaned = cleanLatexText(st.label.slice(colIdx + 1), 10.5);
          labels.push({
            x: coord.x,
            y: coord.y,
            anchor: lAnchor,
            html: cleaned.html,
            fontSizePx: cleaned.fontSizePx,
            align: 'center',
            extraOffsetPx: rPx + 2
          });
        }
      }
    }

    function processBlock(blockText, curCtx) {
      let expanded = expandForeach(blockText);
      expanded = expanded.replace(/\\pgfmath(?:set|truncate)macro\s*\{?(\\[a-zA-Z]+)\}?\s*\{([^}]*)\}/g, (_, name, expr) => {
        const v = evalMathExpr(expr, curCtx.vars);
        if (!isNaN(v)) curCtx.vars[name] = name.includes('truncate') ? Math.trunc(v) : v;
        return '';
      });
      expanded = expanded.replace(/\\def\s*(\\[a-zA-Z]+)\s*\{([^}]*)\}/g, (_, name, val) => {
        curCtx.vars[name] = val;
        return '';
      });

      let pos = 0;
      while (pos < expanded.length) {
        const scopeIdx = expanded.indexOf('\\begin{scope}', pos);
        if (scopeIdx === -1) {
          processStatements(expanded.slice(pos), curCtx);
          break;
        }
        if (scopeIdx > pos) {
          processStatements(expanded.slice(pos, scopeIdx), curCtx);
        }
        let sCur = scopeIdx + '\\begin{scope}'.length;
        while (sCur < expanded.length && /\s/.test(expanded[sCur])) sCur++;
        let dx = 0, dy = 0, sc = 1;
        if (expanded[sCur] === '[') {
          const sOpt = extractBracketed(expanded, sCur);
          if (sOpt) {
            sCur = sOpt.end;
            for (const it of splitBalanced(sOpt.content, ',')) {
              if (/^xshift\s*=/.test(it)) dx = evalMathExpr(it.split('=')[1], curCtx.vars) || 0;
              if (/^yshift\s*=/.test(it)) dy = evalMathExpr(it.split('=')[1], curCtx.vars) || 0;
              if (/^scale\s*=/.test(it)) sc = evalMathExpr(it.split('=')[1], curCtx.vars) || 1;
            }
          }
        }
        let depth = 1, scan = sCur, scopeEnd = expanded.length;
        while (scan < expanded.length) {
          const nextB = expanded.indexOf('\\begin{scope}', scan);
          const nextE = expanded.indexOf('\\end{scope}', scan);
          if (nextE === -1) break;
          if (nextB !== -1 && nextB < nextE) { depth++; scan = nextB + 13; }
          else {
            depth--;
            if (depth === 0) { scopeEnd = nextE; break; }
            scan = nextE + 11;
          }
        }
        const childCtx = {
          xshift: curCtx.xshift + dx * curCtx.xscale,
          yshift: curCtx.yshift + dy * curCtx.yscale,
          xscale: curCtx.xscale * sc,
          yscale: curCtx.yscale * sc,
          nodes: curCtx.nodes,
          vars: Object.assign({}, curCtx.vars),
          clipRect: null
        };
        processBlock(expanded.slice(sCur, scopeEnd), childCtx);
        pos = scopeEnd + '\\end{scope}'.length;
      }
    }

    function processStatements(chunk, curCtx) {
      const stmts = splitBalanced(chunk, ';');
      for (const rawStmt of stmts) {
        const stmt = rawStmt.trim();
        if (!stmt) continue;
        if (stmt.startsWith('\\node') || stmt.startsWith('\\coordinate')) {
          handleNodeStmt(stmt, curCtx);
        } else if (stmt.startsWith('\\draw') || stmt.startsWith('\\fill') || stmt.startsWith('\\path')) {
          handleDrawStmt(stmt, curCtx);
        } else if (stmt.startsWith('\\clip')) {
          handleClipStmt(stmt, curCtx);
        }
      }
    }

    function handleClipStmt(stmt, curCtx) {
      const m = stmt.match(/\(([^)]+)\)\s*rectangle\s*\(([^)]+)\)/);
      if (m) {
        const p1 = parseCoord(m[1], curCtx);
        const p2 = parseCoord(m[2], curCtx);
        if (p1 && p2) {
          curCtx.clipRect = {
            xmin: Math.min(p1.x, p2.x),
            xmax: Math.max(p1.x, p2.x),
            ymin: Math.min(p1.y, p2.y),
            ymax: Math.max(p1.y, p2.y)
          };
        }
      }
    }

    function handleNodeStmt(stmt, curCtx) {
      const isCoord = stmt.startsWith('\\coordinate');
      let idx = isCoord ? '\\coordinate'.length : '\\node'.length;
      let optStr = '';
      let name = null;
      let coord = null;
      let text = '';

      while (idx < stmt.length) {
        while (idx < stmt.length && /\s/.test(stmt[idx])) idx++;
        if (idx >= stmt.length) break;
        if (stmt[idx] === '[') {
          const b = extractBracketed(stmt, idx);
          if (b) { optStr += (optStr ? ',' : '') + b.content; idx = b.end; continue; }
        }
        if (stmt[idx] === '(') {
          const close = stmt.indexOf(')', idx);
          if (close !== -1) {
            name = stmt.slice(idx + 1, close).trim();
            idx = close + 1;
            continue;
          }
        }
        if (stmt.slice(idx, idx + 2) === 'at') {
          idx += 2;
          while (idx < stmt.length && /\s/.test(stmt[idx])) idx++;
          if (stmt[idx] === '(') {
            const close = stmt.indexOf(')', idx);
            if (close !== -1) {
              coord = parseCoord(stmt.slice(idx + 1, close), curCtx);
              idx = close + 1;
              continue;
            }
          }
        }
        if (stmt[idx] === '{') {
          const br = extractBraced(stmt, idx);
          if (br) { text = br.content; idx = br.end; continue; }
        }
        idx++;
      }

      if (!coord) return;
      if (name) curCtx.nodes[name] = { x: coord.x, y: coord.y };
      if (!isCoord) addNodeAt(coord, optStr, text, curCtx);
    }

    function handleDrawStmt(stmt, curCtx) {
      const isFill = stmt.startsWith('\\fill');
      const isPath = stmt.startsWith('\\path');
      let idx = isFill ? '\\fill'.length : (isPath ? '\\path'.length : '\\draw'.length);
      let optStr = '';
      while (idx < stmt.length && /\s/.test(stmt[idx])) idx++;
      if (stmt[idx] === '[') {
        const b = extractBracketed(stmt, idx);
        if (b) { optStr = b.content; idx = b.end; }
      }
      const st = parseStyleOpts(optStr, stylesMap, {
        isFill,
        stroke: isFill ? 'none' : (isPath ? 'none' : 'var(--tikz-ink, #e6edf3)'),
        fill: isFill ? 'var(--tikz-ink, #e6edf3)' : 'none'
      });

      const rest = stmt.slice(idx).trim();

      // Plot command
      const plotMatch = rest.match(/plot\s*\(\s*\\x\s*,\s*(\{[\s\S]*\})\s*\)/);
      if (plotMatch) {
        const expr = plotMatch[1];
        const [d0, d1] = st.domain;
        const n = Math.max(20, st.samples);
        const pts = [];
        for (let i = 0; i <= n; i++) {
          const xv = d0 + (d1 - d0) * (i / n);
          const yv = evalPlotExpr(expr, xv, curCtx.vars);
          if (!isNaN(yv)) {
            pts.push({
              x: curCtx.xshift + xv * curCtx.xscale,
              y: curCtx.yshift + yv * curCtx.yscale
            });
          } else if (pts.length > 1) {
            primitives.push({ type: 'polyline', pts: pts.slice(), st, clipRect: curCtx.clipRect });
            pts.length = 0;
          }
        }
        if (pts.length > 1) {
          primitives.push({ type: 'polyline', pts, st, clipRect: curCtx.clipRect });
        }
        return;
      }

      // Grid aligned to integer multiples of stepX / stepY
      const gridMatch = rest.match(/^\(([^)]+)\)\s*grid\s*\(([^)]+)\)/);
      if (gridMatch) {
        const p1 = parseCoord(gridMatch[1], curCtx);
        const p2 = parseCoord(gridMatch[2], curCtx);
        if (p1 && p2) {
          const xMin = Math.min(p1.x, p2.x), xMax = Math.max(p1.x, p2.x);
          const yMin = Math.min(p1.y, p2.y), yMax = Math.max(p1.y, p2.y);
          const sx = st.stepX * curCtx.xscale;
          const sy = st.stepY * curCtx.yscale;
          const startGx = curCtx.xshift + Math.ceil((xMin - curCtx.xshift - 1e-6) / sx) * sx;
          const startGy = curCtx.yshift + Math.ceil((yMin - curCtx.yshift - 1e-6) / sy) * sy;
          for (let gx = startGx; gx <= xMax + 1e-4; gx += sx) {
            primitives.push({ type: 'line', x1: gx, y1: yMin, x2: gx, y2: yMax, st });
          }
          for (let gy = startGy; gy <= yMax + 1e-4; gy += sy) {
            primitives.push({ type: 'line', x1: xMin, y1: gy, x2: xMax, y2: gy, st });
          }
        }
        return;
      }

      // Rectangle
      const rectMatch = rest.match(/^\(([^)]+)\)\s*rectangle\s*\(([^)]+)\)/);
      if (rectMatch) {
        const p1 = parseCoord(rectMatch[1], curCtx);
        const p2 = parseCoord(rectMatch[2], curCtx);
        if (p1 && p2) {
          primitives.push({
            type: 'rect',
            x: Math.min(p1.x, p2.x),
            y: Math.min(p1.y, p2.y),
            w: Math.abs(p2.x - p1.x),
            h: Math.abs(p2.y - p1.y),
            st,
            clipRect: curCtx.clipRect
          });
        }
        return;
      }

      // Ellipse
      const ellMatch = rest.match(/^\(([^)]+)\)\s*ellipse\s*\(([^)]+)\)/);
      if (ellMatch) {
        const c = parseCoord(ellMatch[1], curCtx);
        const parts = ellMatch[2].split(/\band\b/);
        if (c && parts.length === 2) {
          const rx = evalMathExpr(parts[0], curCtx.vars) * curCtx.xscale;
          const ry = evalMathExpr(parts[1], curCtx.vars) * curCtx.yscale;
          if (!isNaN(rx) && !isNaN(ry)) {
            primitives.push({
              type: 'ellipse', cx: c.x, cy: c.y, rx: Math.abs(rx), ry: Math.abs(ry), st, clipRect: curCtx.clipRect
            });
          }
        }
        return;
      }

      // Circle
      const circMatch = rest.match(/^\(([^)]+)\)\s*circle\s*\(([^)]+)\)/);
      if (circMatch) {
        const c = parseCoord(circMatch[1], curCtx);
        const rStr = circMatch[2].trim();
        let rPx = null, rUnits = null;
        if (rStr.endsWith('pt')) rPx = parseFloat(rStr) * 1.15;
        else rUnits = evalMathExpr(rStr, curCtx.vars) * curCtx.xscale;
        if (c) {
          primitives.push({
            type: 'circle', cx: c.x, cy: c.y, r: rUnits, rPx,
            stroke: st.stroke, fill: st.fill, strokeWidth: st.strokeWidth,
            dash: st.dash, fillOpacity: st.fillOpacity, clipRect: curCtx.clipRect
          });
          const nodeTrail = rest.slice(circMatch[0].length).match(/node(?:\[([^\]]*)\])?\s*\{([\s\S]*)\}/);
          if (nodeTrail) {
            const nSt = parseStyleOpts(nodeTrail[1] || '', stylesMap, {});
            const cleaned = cleanLatexText(nodeTrail[2], nSt.fontSizePx || 11);
            labels.push({
              x: c.x, y: c.y,
              anchor: nSt.anchorExplicit ? nSt.anchor : 'above right',
              html: cleaned.html, fontSizePx: cleaned.fontSizePx,
              extraOffsetPx: rPx || 3
            });
          }
        }
        return;
      }

      // Arc
      const arcMatch = rest.match(/^\(([^)]+)\)\s*arc\s*\(([^:]+):([^:]+):([^)]+)\)/);
      if (arcMatch) {
        const startPt = parseCoord(arcMatch[1], curCtx);
        const a1 = evalMathExpr(arcMatch[2], curCtx.vars) * Math.PI / 180;
        const a2 = evalMathExpr(arcMatch[3], curCtx.vars) * Math.PI / 180;
        const r = evalMathExpr(arcMatch[4], curCtx.vars) * curCtx.xscale;
        if (startPt && !isNaN(a1) && !isNaN(a2) && !isNaN(r)) {
          const cx = startPt.x - r * Math.cos(a1);
          const cy = startPt.y - r * Math.sin(a1);
          const steps = 28;
          const pts = [];
          for (let i = 0; i <= steps; i++) {
            const a = a1 + (a2 - a1) * (i / steps);
            pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
          }
          primitives.push({ type: 'polyline', pts, st, clipRect: curCtx.clipRect });
        }
        return;
      }

      // General path including ++(...) and inline named nodes
      const segRegex = /(\.\.\s*controls\s*\([^)]+\)\s*and\s*\([^)]+\)\s*\.\.|\+{1,2}\s*\([^)]+\)|\([^)]+\)|--|\bto\s*(?:\[[^\]]*\])?|\bcycle\b|node\s*(?:\[[^\]]*\])?(?:\s*\([^)]+\))?\s*\{(?:[^{}]|\{[^{}]*\})*\})/g;
      const tokens = [];
      let m;
      while ((m = segRegex.exec(rest)) !== null) {
        tokens.push(m[1]);
      }

      let curPt = null;
      let firstPt = null;
      let pendingOp = null;
      let pendingNodes = [];
      let lastSeg = null;

      for (const tok of tokens) {
        if (tok === '--') {
          pendingOp = { kind: 'line' };
        } else if (tok.startsWith('..')) {
          const cm = tok.match(/\(\s*([^)]+)\s*\)\s*and\s*\(\s*([^)]+)\s*\)/);
          if (cm) {
            pendingOp = {
              kind: 'cubic',
              c1: parseCoord(cm[1], curCtx, curPt),
              c2: parseCoord(cm[2], curCtx, curPt)
            };
          }
        } else if (tok.startsWith('to')) {
          const optB = tok.match(/\[([^\]]*)\]/);
          const bSt = parseStyleOpts(optB ? optB[1] : '', stylesMap, {});
          pendingOp = {
            kind: 'bend',
            bendLeft: bSt.bendLeft,
            bendRight: bSt.bendRight,
            outDeg: bSt.outDeg,
            inDeg: bSt.inDeg,
            looseness: bSt.looseness
          };
        } else if (tok === 'cycle') {
          if (curPt && firstPt) {
            primitives.push({ type: 'line', x1: curPt.x, y1: curPt.y, x2: firstPt.x, y2: firstPt.y, st, clipRect: curCtx.clipRect });
          }
        } else if (tok.startsWith('node')) {
          const nm = tok.match(/^node\s*(?:\[([^\]]*)\])?(?:\s*\(([^)]+)\))?\s*\{([\s\S]*)\}$/);
          if (nm) {
            const nOpt = nm[1] || '';
            const nName = nm[2] ? nm[2].trim() : null;
            const nText = nm[3];
            const nSt = parseStyleOpts(nOpt, stylesMap, {});
            if (pendingOp) {
              const cleaned = cleanLatexText(nText, nSt.fontSizePx || 11);
              pendingNodes.push({ st: nSt, html: cleaned.html, fontSizePx: cleaned.fontSizePx });
            } else if (lastSeg && (nSt.midway || nSt.pos !== null)) {
              const t = nSt.pos !== null ? nSt.pos : 0.5;
              const cleaned = cleanLatexText(nText, nSt.fontSizePx || 11);
              labels.push({
                x: lastSeg.x1 + (lastSeg.x2 - lastSeg.x1) * t,
                y: lastSeg.y1 + (lastSeg.y2 - lastSeg.y1) * t,
                anchor: nSt.anchorExplicit ? nSt.anchor : 'above',
                html: cleaned.html,
                fontSizePx: cleaned.fontSizePx
              });
            } else if (curPt) {
              if (nName) curCtx.nodes[nName] = { x: curPt.x, y: curPt.y };
              if (isPath || nName || nSt.shape) {
                addNodeAt(curPt, nOpt, nText, curCtx);
              } else {
                const cleaned = cleanLatexText(nText, nSt.fontSizePx || 11);
                labels.push({
                  x: curPt.x, y: curPt.y,
                  anchor: nSt.anchorExplicit ? nSt.anchor : 'right',
                  html: cleaned.html, fontSizePx: cleaned.fontSizePx
                });
              }
            }
          }
        } else if (tok.startsWith('(') || tok.startsWith('+')) {
          const pt = parseCoord(tok, curCtx, curPt);
          if (!pt) continue;
          if (!firstPt) firstPt = pt;
          if (curPt && pendingOp) {
            if (pendingOp.kind === 'cubic' && pendingOp.c1 && pendingOp.c2) {
              primitives.push({
                type: 'cubic',
                x1: curPt.x, y1: curPt.y,
                c1x: pendingOp.c1.x, c1y: pendingOp.c1.y,
                c2x: pendingOp.c2.x, c2y: pendingOp.c2.y,
                x2: pt.x, y2: pt.y,
                st, clipRect: curCtx.clipRect
              });
              lastSeg = { x1: curPt.x, y1: curPt.y, x2: pt.x, y2: pt.y };
            } else if (pendingOp.kind === 'bend' && pendingOp.outDeg !== null && pendingOp.inDeg !== null) {
              // Handle out/in angles including self-loops
              const isSelf = Math.hypot(pt.x - curPt.x, pt.y - curPt.y) < 1e-4;
              const dist = isSelf ? (0.09 * pendingOp.looseness * curCtx.xscale) : (Math.hypot(pt.x - curPt.x, pt.y - curPt.y) * 0.42 * pendingOp.looseness);
              const aOut = pendingOp.outDeg * Math.PI / 180;
              const aIn = pendingOp.inDeg * Math.PI / 180;
              const c1x = curPt.x + dist * Math.cos(aOut);
              const c1y = curPt.y + dist * Math.sin(aOut);
              const c2x = pt.x + dist * Math.cos(aIn);
              const c2y = pt.y + dist * Math.sin(aIn);
              primitives.push({
                type: 'cubic', x1: curPt.x, y1: curPt.y, c1x, c1y, c2x, c2y, x2: pt.x, y2: pt.y, st, clipRect: curCtx.clipRect
              });
              lastSeg = { x1: curPt.x, y1: curPt.y, x2: pt.x, y2: pt.y };
            } else if (pendingOp.kind === 'bend' && (pendingOp.bendLeft || pendingOp.bendRight)) {
              const deg = pendingOp.bendLeft ? pendingOp.bendLeft : -pendingOp.bendRight;
              const mx = (curPt.x + pt.x) / 2;
              const my = (curPt.y + pt.y) / 2;
              const dx = pt.x - curPt.x;
              const dy = pt.y - curPt.y;
              const len = Math.hypot(dx, dy) || 1;
              const offset = len * Math.tan((deg * Math.PI / 180) * 0.55);
              const cx = mx - (dy / len) * offset;
              const cy = my + (dx / len) * offset;
              primitives.push({ type: 'quad', x1: curPt.x, y1: curPt.y, cx, cy, x2: pt.x, y2: pt.y, st, clipRect: curCtx.clipRect });
              const midX = 0.25 * curPt.x + 0.5 * cx + 0.25 * pt.x;
              const midY = 0.25 * curPt.y + 0.5 * cy + 0.25 * pt.y;
              for (const pn of pendingNodes) {
                labels.push({
                  x: midX, y: midY,
                  anchor: pn.st.anchorExplicit ? pn.st.anchor : 'center',
                  html: pn.html, fontSizePx: pn.fontSizePx
                });
              }
              lastSeg = { x1: curPt.x, y1: curPt.y, x2: pt.x, y2: pt.y };
            } else {
              primitives.push({ type: 'line', x1: curPt.x, y1: curPt.y, x2: pt.x, y2: pt.y, st, clipRect: curCtx.clipRect });
              lastSeg = { x1: curPt.x, y1: curPt.y, x2: pt.x, y2: pt.y };
              for (const pn of pendingNodes) {
                const t = pn.st.pos !== null ? pn.st.pos : 0.5;
                labels.push({
                  x: curPt.x + (pt.x - curPt.x) * t,
                  y: curPt.y + (pt.y - curPt.y) * t,
                  anchor: pn.st.anchorExplicit ? pn.st.anchor : 'center',
                  html: pn.html, fontSizePx: pn.fontSizePx
                });
              }
            }
            pendingNodes = [];
            pendingOp = null;
          }
          curPt = pt;
        }
      }
    }

    processBlock(body, ctx);
    if (primitives.length === 0 && labels.length === 0) return null;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    function expandBox(x, y) {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }

    for (const p of primitives) {
      if (p.type === 'line') { expandBox(p.x1, p.y1); expandBox(p.x2, p.y2); }
      else if (p.type === 'quad') { expandBox(p.x1, p.y1); expandBox(p.cx, p.cy); expandBox(p.x2, p.y2); }
      else if (p.type === 'cubic') {
        expandBox(p.x1, p.y1); expandBox(p.c1x, p.c1y); expandBox(p.c2x, p.c2y); expandBox(p.x2, p.y2);
      } else if (p.type === 'rect') { expandBox(p.x, p.y); expandBox(p.x + p.w, p.y + p.h); }
      else if (p.type === 'ellipse') { expandBox(p.cx - p.rx, p.cy - p.ry); expandBox(p.cx + p.rx, p.cy + p.ry); }
      else if (p.type === 'circle') {
        const r = p.r || ((p.rPx || 5) / UNIT_PX);
        expandBox(p.cx - r, p.cy - r); expandBox(p.cx + r, p.cy + r);
      } else if (p.type === 'polyline') {
        for (const pt of p.pts) expandBox(pt.x, pt.y);
      }
    }
    for (const l of labels) expandBox(l.x, l.y);
    if (!isFinite(minX)) return null;

    const padX = 1.05;
    const padY = 0.95;
    minX -= padX; maxX += padX;
    minY -= padY; maxY += padY;

    const svgW = Math.max(140, (maxX - minX) * UNIT_PX);
    const svgH = Math.max(90, (maxY - minY) * UNIT_PX);
    const toSx = (x) => (x - minX) * UNIT_PX;
    const toSy = (y) => (maxY - y) * UNIT_PX;

    const wrap = document.createElement('div');
    wrap.className = 'tikz-figure';
    const stage = document.createElement('div');
    stage.className = 'tikz-stage';
    // Keep 1:1 TikZ unit scale so labels never squeeze on wide diagrams
    stage.style.width = svgW.toFixed(1) + 'px';
    stage.style.height = svgH.toFixed(1) + 'px';

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${svgW.toFixed(1)} ${svgH.toFixed(1)}`);
    svg.setAttribute('class', 'tikz-svg');

    const defs = document.createElementNS(ns, 'defs');
    const markerIds = {};
    function getArrowMarker(color, isStart) {
      const key = `${color}_${isStart ? 's' : 'e'}`;
      if (markerIds[key]) return markerIds[key];
      const id = 'tkz_arr_' + Math.random().toString(36).slice(2, 8);
      const m = document.createElementNS(ns, 'marker');
      m.setAttribute('id', id);
      m.setAttribute('markerWidth', '7');
      m.setAttribute('markerHeight', '7');
      m.setAttribute('refX', isStart ? '1.5' : '5.5');
      m.setAttribute('refY', '3.5');
      m.setAttribute('orient', 'auto');
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', isStart ? 'M6,1.2 L1.5,3.5 L6,5.8 z' : 'M1,1.2 L5.5,3.5 L1,5.8 z');
      path.setAttribute('fill', color || 'var(--tikz-ink, #e6edf3)');
      m.appendChild(path);
      defs.appendChild(m);
      markerIds[key] = id;
      return id;
    }

    const clipIds = new WeakMap();
    function getClipId(clipRect) {
      if (!clipRect) return null;
      if (clipIds.has(clipRect)) return clipIds.get(clipRect);
      const id = 'tkz_clip_' + Math.random().toString(36).slice(2, 8);
      const cp = document.createElementNS(ns, 'clipPath');
      cp.setAttribute('id', id);
      const r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', toSx(clipRect.xmin));
      r.setAttribute('y', toSy(clipRect.ymax));
      r.setAttribute('width', (clipRect.xmax - clipRect.xmin) * UNIT_PX);
      r.setAttribute('height', (clipRect.ymax - clipRect.ymin) * UNIT_PX);
      cp.appendChild(r);
      defs.appendChild(cp);
      clipIds.set(clipRect, id);
      return id;
    }

    svg.appendChild(defs);

    function applyStrokeFill(el, st) {
      const strokeCol = st.stroke || 'none';
      const fillCol = st.fill || 'none';
      el.setAttribute('stroke', strokeCol);
      el.setAttribute('fill', fillCol);
      el.setAttribute('stroke-width', st.strokeWidth || 1.4);
      el.setAttribute('stroke-linecap', 'round');
      el.setAttribute('stroke-linejoin', 'round');
      if (st.dash) el.setAttribute('stroke-dasharray', st.dash);
      if (st.opacity < 1) el.setAttribute('opacity', st.opacity);
      if (st.fillOpacity < 1) el.setAttribute('fill-opacity', st.fillOpacity);
      if (st.arrowEnd && strokeCol !== 'none') el.setAttribute('marker-end', `url(#${getArrowMarker(strokeCol, false)})`);
      if (st.arrowStart && strokeCol !== 'none') el.setAttribute('marker-start', `url(#${getArrowMarker(strokeCol, true)})`);
    }

    for (const p of primitives) {
      let el = null;
      if (p.type === 'line') {
        el = document.createElementNS(ns, 'line');
        el.setAttribute('x1', toSx(p.x1).toFixed(2));
        el.setAttribute('y1', toSy(p.y1).toFixed(2));
        el.setAttribute('x2', toSx(p.x2).toFixed(2));
        el.setAttribute('y2', toSy(p.y2).toFixed(2));
        applyStrokeFill(el, p.st);
      } else if (p.type === 'quad') {
        el = document.createElementNS(ns, 'path');
        el.setAttribute('d', `M ${toSx(p.x1).toFixed(2)} ${toSy(p.y1).toFixed(2)} Q ${toSx(p.cx).toFixed(2)} ${toSy(p.cy).toFixed(2)} ${toSx(p.x2).toFixed(2)} ${toSy(p.y2).toFixed(2)}`);
        applyStrokeFill(el, p.st);
      } else if (p.type === 'cubic') {
        el = document.createElementNS(ns, 'path');
        el.setAttribute('d', `M ${toSx(p.x1).toFixed(2)} ${toSy(p.y1).toFixed(2)} C ${toSx(p.c1x).toFixed(2)} ${toSy(p.c1y).toFixed(2)} ${toSx(p.c2x).toFixed(2)} ${toSy(p.c2y).toFixed(2)} ${toSx(p.x2).toFixed(2)} ${toSy(p.y2).toFixed(2)}`);
        applyStrokeFill(el, p.st);
      } else if (p.type === 'rect') {
        el = document.createElementNS(ns, 'rect');
        el.setAttribute('x', toSx(p.x).toFixed(2));
        el.setAttribute('y', toSy(p.y + p.h).toFixed(2));
        el.setAttribute('width', (p.w * UNIT_PX).toFixed(2));
        el.setAttribute('height', (p.h * UNIT_PX).toFixed(2));
        if (p.st.roundedCorners) {
          el.setAttribute('rx', p.st.roundedCorners);
          el.setAttribute('ry', p.st.roundedCorners);
        }
        applyStrokeFill(el, p.st);
      } else if (p.type === 'ellipse') {
        el = document.createElementNS(ns, 'ellipse');
        el.setAttribute('cx', toSx(p.cx).toFixed(2));
        el.setAttribute('cy', toSy(p.cy).toFixed(2));
        el.setAttribute('rx', (p.rx * UNIT_PX).toFixed(2));
        el.setAttribute('ry', (p.ry * UNIT_PX).toFixed(2));
        applyStrokeFill(el, p.st);
      } else if (p.type === 'circle') {
        el = document.createElementNS(ns, 'circle');
        el.setAttribute('cx', toSx(p.cx).toFixed(2));
        el.setAttribute('cy', toSy(p.cy).toFixed(2));
        const rad = p.r ? (p.r * UNIT_PX) : (p.rPx || 5);
        el.setAttribute('r', rad.toFixed(2));
        el.setAttribute('stroke', p.stroke || 'none');
        el.setAttribute('fill', p.fill || 'none');
        el.setAttribute('stroke-width', p.strokeWidth || 1.4);
        if (p.dash) el.setAttribute('stroke-dasharray', p.dash);
        if (p.fillOpacity < 1) el.setAttribute('fill-opacity', p.fillOpacity);
      } else if (p.type === 'polyline') {
        el = document.createElementNS(ns, 'polyline');
        el.setAttribute('points', p.pts.map(pt => `${toSx(pt.x).toFixed(2)},${toSy(pt.y).toFixed(2)}`).join(' '));
        applyStrokeFill(el, p.st);
      }
      if (el) {
        if (p.clipRect) el.setAttribute('clip-path', `url(#${getClipId(p.clipRect)})`);
        svg.appendChild(el);
      }
    }

    stage.appendChild(svg);

    const overlay = document.createElement('div');
    overlay.className = 'tikz-labels';
    for (const l of labels) {
      const pxX = toSx(l.x);
      const pxY = toSy(l.y);
      const span = document.createElement('div');
      const aCls = (l.anchor || 'center').replace(/\s+/g, '-');
      span.className = 'tikz-label tikz-anchor-' + aCls;
      span.style.left = pxX.toFixed(1) + 'px';
      span.style.top = pxY.toFixed(1) + 'px';
      if (l.fontSizePx) span.style.fontSize = l.fontSizePx + 'px';
      if (l.align) span.style.textAlign = l.align;
      if (l.maxWidthPx) {
        span.style.width = l.maxWidthPx.toFixed(1) + 'px';
        span.style.whiteSpace = 'normal';
      }
      if (l.extraOffsetPx) span.style.setProperty('--tkz-pad', (5 + l.extraOffsetPx) + 'px');
      span.innerHTML = l.html;
      if (renderMathInEl) renderMathInEl(span);
      overlay.appendChild(span);
    }
    stage.appendChild(overlay);
    wrap.appendChild(stage);
    return wrap;
  }

  global.Tikz2Svg = { render: renderTikz };
})(window);
