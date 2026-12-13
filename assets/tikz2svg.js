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

  function extractParen(str, startIdx) {
    if (str[startIdx] !== '(') return null;
    let depthParen = 0;
    let depthBrace = 0;
    for (let i = startIdx; i < str.length; i++) {
      const ch = str[i];
      if (ch === '{') depthBrace++;
      else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);
      else if (ch === '(' && depthBrace === 0) depthParen++;
      else if (ch === ')' && depthBrace === 0) {
        depthParen--;
        if (depthParen === 0) {
          return { content: str.slice(startIdx + 1, i), end: i + 1 };
        }
      }
    }
    return { content: str.slice(startIdx + 1), end: str.length };
  }

  function stripOuterBraces(s) {
    let t = String(s || '').trim();
    while (t.startsWith('{') && t.endsWith('}')) {
      const b = extractBraced(t, 0);
      if (b && b.end === t.length) t = b.content.trim();
      else break;
    }
    return t;
  }

  function evalMathExpr(expr, vars) {
    if (expr === null || expr === undefined) return NaN;
    let s = String(expr).trim();
    if (!s) return NaN;
    if (vars) {
      const keys = Object.keys(vars).sort((a, b) => b.length - a.length);
      for (const k of keys) {
        const escaped = k.replace(/\\/g, '\\\\');
        s = s.replace(new RegExp(escaped + '(?![a-zA-Z])', 'g'), `(${vars[k]})`);
      }
    }
    // Convert TikZ grouping braces {expr} into parentheses
    s = s.replace(/\{/g, '(').replace(/\}/g, ')');
    s = s.replace(/(\d|\))\s*cm\b/g, '$1');
    s = s.replace(/(\d|\))\s*mm\b/g, '($1*0.1)');
    s = s.replace(/(\d|\))\s*pt\b/g, '($1*0.03527)');
    s = s
      .replace(/\\pi\b/g, 'Math.PI')
      .replace(/\bpi\b/g, 'Math.PI')
      .replace(/\bsin\s*\(/g, '__sin(')
      .replace(/\bcos\s*\(/g, '__cos(')
      .replace(/\btan\s*\(/g, '__tan(')
      .replace(/\bsqrt\s*\(/g, 'Math.sqrt(')
      .replace(/\babs\s*\(/g, 'Math.abs(')
      .replace(/\bpow\s*\(/g, 'Math.pow(')
      .replace(/\bexp\s*\(/g, 'Math.exp(')
      .replace(/\bln\s*\(/g, 'Math.log(')
      .replace(/\^/g, '**');
    try {
      if (!/^[0-9eE+\-*/().,\s]+$/.test(s.replace(/(?:Math\.\w+|__sin|__cos|__tan)/g, ''))) {
        return NaN;
      }
      const val = Function('"use strict";const __sin=x=>Math.sin(x*Math.PI/180),__cos=x=>Math.cos(x*Math.PI/180),__tan=x=>Math.tan(x*Math.PI/180);return (' + s + ')')();
      return typeof val === 'number' && isFinite(val) ? val : NaN;
    } catch {
      return NaN;
    }
  }

  function evalPlotExpr(expr, xVal, vars) {
    let s = String(expr).trim();
    s = stripOuterBraces(s);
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
      if (!baseMap[parts[0]]) return null;
      const c1 = baseMap[parts[0]];
      const pct = parseFloat(parts[1]);
      if (isNaN(pct)) return c1;
      // In dark mode, mixing a bright color with "black" (which is light ink) would brighten it;
      // mixing with white (dark paper) dims it naturally. Keep semantic contrast high for ink/paper.
      let c2;
      if (!parts[2]) {
        c2 = 'var(--tikz-paper, #0d1117)';
      } else if (parts[2] === 'black' && parts[0] !== 'black' && parts[0] !== 'white') {
        // e.g. red!80!black -> keep vibrant color slightly deeper/richer on dark background
        return c1;
      } else {
        c2 = baseMap[parts[2]] || 'var(--tikz-paper, #0d1117)';
      }
      return `color-mix(in srgb, ${c1} ${pct}%, ${c2})`;
    }
    return null;
  }

  function mapDirectionalAnchor(tok) {
    const map = {
      'above': 'above',
      'below': 'below',
      'left': 'left',
      'right': 'right',
      'above left': 'above left',
      'above right': 'above right',
      'below left': 'below left',
      'below right': 'below right'
    };
    return map[tok] || null;
  }

  function mapExactAnchor(tok) {
    const map = {
      'north': 'exact-north',
      'south': 'exact-south',
      'east': 'exact-east',
      'west': 'exact-west',
      'north west': 'exact-north-west',
      'north east': 'exact-north-east',
      'south west': 'exact-south-west',
      'south east': 'exact-south-east',
      'center': 'center'
    };
    return map[tok] || null;
  }

  function parseLenToPx(str) {
    if (!str) return null;
    const s = str.trim();
    const m = s.match(/^([+-]?\d*\.?\d+)\s*(pt|mm|cm|em|px)?$/);
    if (!m) return null;
    const v = parseFloat(m[1]);
    const u = m[2] || 'cm';
    if (u === 'pt') return v * 1.25;
    if (u === 'mm') return v * 0.1 * UNIT_PX;
    if (u === 'cm') return v * UNIT_PX;
    if (u === 'em') return v * 12;
    return v;
  }

  function parseStyleOpts(optStr, stylesMap, defaults) {
    const st = Object.assign({
      stroke: null,
      fill: null,
      textColor: null,
      hasDraw: false,
      hasFill: false,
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
      anchorDistPx: null,
      posOf: null,
      xshift: 0,
      yshift: 0,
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
      sloped: false,
      opacity: 1,
      fillOpacity: 1,
      stepX: 1,
      stepY: 1,
      fontSizePx: null,
      bold: false,
      align: 'center',
      textWidth: null
    }, defaults || {});

    if (!optStr) return st;

    function expandStyles(str, depth) {
      if (depth > 5) return [];
      const out = [];
      for (const raw of splitBalanced(str, ',')) {
        const k = raw.trim();
        if (!k) continue;
        if (stylesMap[k]) out.push(...expandStyles(stylesMap[k], depth + 1));
        else out.push(k);
      }
      return out;
    }

    const items = expandStyles(optStr, 0);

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
      else if (tok === 'sloped') st.sloped = true;
      else if (tok.startsWith('anchor=')) {
        const val = tok.slice(7).trim();
        const ex = mapExactAnchor(val);
        if (ex) { st.anchor = ex; st.anchorExplicit = true; }
        else {
          const dir = mapDirectionalAnchor(val);
          if (dir) { st.anchor = dir; st.anchorExplicit = true; }
        }
      } else if (/^(above left|above right|below left|below right|above|below|left|right)\s*=/.test(tok)) {
        const mPosOf = tok.match(/^(above left|above right|below left|below right|above|below|left|right)\s*=\s*(?:([^,]+?)\s+)?of\s+([a-zA-Z0-9_-]+)$/);
        if (mPosOf) {
          const dir = mPosOf[1];
          const distCm = mPosOf[2] ? evalMathExpr(mPosOf[2], null) : 0.25;
          st.posOf = { dir, distCm: isNaN(distCm) ? 0.25 : distCm, refNode: mPosOf[3] };
          const dirToExact = {
            'above': 'exact-south',
            'below': 'exact-north',
            'left': 'exact-east',
            'right': 'exact-west',
            'above left': 'exact-south-east',
            'above right': 'exact-south-west',
            'below left': 'exact-north-east',
            'below right': 'exact-north-west'
          };
          st.anchor = dirToExact[dir] || dir;
          st.anchorExplicit = true;
        } else {
          const eqIdx = tok.indexOf('=');
          const dir = tok.slice(0, eqIdx).trim();
          const distStr = tok.slice(eqIdx + 1).trim();
          const d = mapDirectionalAnchor(dir);
          if (d) {
            st.anchor = d;
            st.anchorExplicit = true;
            const px = parseLenToPx(distStr);
            if (px !== null) st.anchorDistPx = px;
          }
        }
      } else if (mapDirectionalAnchor(tok)) {
        st.anchor = mapDirectionalAnchor(tok);
        st.anchorExplicit = true;
      } else if (tok.startsWith('xshift=')) {
        const v = evalMathExpr(tok.slice(7), null);
        if (!isNaN(v)) st.xshift = v;
      } else if (tok.startsWith('yshift=')) {
        const v = evalMathExpr(tok.slice(7), null);
        if (!isNaN(v)) st.yshift = v;
      } else if (tok.startsWith('draw=')) {
        const v = tok.slice(5).trim();
        if (v === 'none') {
          st.hasDraw = false;
          st.stroke = 'none';
        } else {
          const c = tikzColorToCss(v);
          if (c) { st.stroke = c; st.hasDraw = true; }
        }
      } else if (tok === 'draw') {
        st.hasDraw = true;
        if (!st.stroke || st.stroke === 'none') st.stroke = 'var(--tikz-ink, #e6edf3)';
      } else if (tok.startsWith('fill=')) {
        const v = tok.slice(5).trim();
        if (v === 'none') {
          st.fill = 'none';
          st.hasFill = false;
        } else {
          st.fill = tikzColorToCss(v) || '#334155';
          st.hasFill = true;
        }
      } else if (tok.startsWith('text=')) {
        const c = tikzColorToCss(tok.slice(5));
        if (c) st.textColor = c;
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
        if (fv.includes('\\tiny')) st.fontSizePx = 9.5;
        else if (fv.includes('\\scriptsize')) st.fontSizePx = 10.5;
        else if (fv.includes('\\footnotesize')) st.fontSizePx = 11.5;
        else if (fv.includes('\\small')) st.fontSizePx = 12;
        if (fv.includes('\\bfseries')) st.bold = true;
      } else {
        const c = tikzColorToCss(tok);
        if (c) {
          if (defaults && defaults.isFill) {
            st.fill = c;
            st.hasFill = true;
          } else if (defaults && defaults.isNode) {
            st.textColor = c;
          } else {
            st.stroke = c;
          }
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

    if (!isRel) {
      if (ctx.nodes[t]) {
        return { x: ctx.nodes[t].x, y: ctx.nodes[t].y, named: t };
      }
      // Support (nodeName.center) / (nodeName.north) etc.
      const mAnchor = t.match(/^([a-zA-Z0-9_-]+)\.(center|north|south|east|west|north east|north west|south east|south west)$/);
      if (mAnchor && ctx.nodes[mAnchor[1]]) {
        const baseName = mAnchor[1];
        const subAnchor = mAnchor[2];
        const n = ctx.nodes[baseName];
        const off = (n.rPx || 0) / UNIT_PX;
        let ox = 0, oy = 0;
        if (subAnchor.includes('north')) oy = off;
        if (subAnchor.includes('south')) oy = -off;
        if (subAnchor.includes('east')) ox = off;
        if (subAnchor.includes('west')) ox = -off;
        return { x: n.x + ox, y: n.y + oy, named: subAnchor === 'center' ? null : baseName };
      }
    }

    let dx = 0, dy = 0;
    const colonParts = splitBalanced(t, ':');
    if (colonParts.length === 2) {
      const ang = evalMathExpr(colonParts[0], ctx.vars) * Math.PI / 180;
      const rad = evalMathExpr(colonParts[1], ctx.vars);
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

  function replaceBalancedMacro(str, cmdName, openTag, closeTag) {
    let out = str;
    const needle = '\\' + cmdName + '{';
    for (let guard = 0; guard < 100; guard++) {
      const idx = out.indexOf(needle);
      if (idx === -1) break;
      const br = extractBraced(out, idx + needle.length - 1);
      if (!br) break;
      out = out.slice(0, idx) + openTag + br.content + closeTag + out.slice(br.end);
    }
    return out;
  }

  function cleanLatexText(txt, defaultFontSize, defaultBold) {
    if (!txt) return { html: '', fontSizePx: defaultFontSize || 12, bold: !!defaultBold };
    let s = stripOuterBraces(txt);

    let fontSizePx = defaultFontSize || 12;
    let bold = !!defaultBold;
    if (s.includes('\\tiny')) fontSizePx = 9.5;
    else if (s.includes('\\scriptsize')) fontSizePx = 10.5;
    else if (s.includes('\\footnotesize')) fontSizePx = 11.5;
    else if (s.includes('\\small')) fontSizePx = 12;
    if (s.includes('\\bfseries')) bold = true;

    s = s.replace(/\\(footnotesize|scriptsize|tiny|small|normalsize|large|bfseries)\b/g, '');
    s = s.replace(/\\begin\{tabular\}\{[^}]*\}([\s\S]*?)\\end\{tabular\}/g, (_, inner) => {
      return inner.replace(/\\\\(?:\s*\[[^\]]*\])?/g, '<br>').trim();
    });
    // Convert remaining \\ or \\[-2pt] line breaks
    s = s.replace(/\\\\(?:\s*\[[^\]]*\])?/g, '<br>');
    s = replaceBalancedMacro(s, 'textbf', '<strong>', '</strong>');
    s = replaceBalancedMacro(s, 'emph', '<em>', '</em>');
    return { html: s.trim(), fontSizePx, bold };
  }

  function parseLabelSpec(rawLabel, vars) {
    let s = stripOuterBraces(rawLabel);
    let distPx = 0;
    if (s.startsWith('[')) {
      const optB = extractBracketed(s, 0);
      if (optB) {
        const mDist = optB.content.match(/label\s+distance\s*=\s*([^,\]]+)/);
        if (mDist) {
          const px = parseLenToPx(mDist[1]);
          if (px !== null) distPx = px;
        }
        s = s.slice(optB.end).trim();
      }
    }
    // Find first top-level colon
    let colIdx = -1;
    let dB = 0, dP = 0, dK = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '{') dB++;
      else if (ch === '}') dB = Math.max(0, dB - 1);
      else if (ch === '(') dP++;
      else if (ch === ')') dP = Math.max(0, dP - 1);
      else if (ch === '[') dK++;
      else if (ch === ']') dK = Math.max(0, dK - 1);
      else if (ch === ':' && dB === 0 && dP === 0 && dK === 0) {
        colIdx = i;
        break;
      }
    }
    if (colIdx === -1) return null;
    const anchorPart = s.slice(0, colIdx).trim();
    const textPart = stripOuterBraces(s.slice(colIdx + 1));

    // Check if anchorPart is a numeric angle (e.g. 90, -54, 162)
    const angVal = evalMathExpr(anchorPart, vars);
    if (!isNaN(angVal)) {
      return { angleDeg: angVal, anchor: 'center', text: textPart, distPx };
    }
    const dir = mapDirectionalAnchor(anchorPart.split('=')[0].trim()) || 'below';
    return { angleDeg: null, anchor: dir, text: textPart, distPx };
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
    const drawPrimitives = [];
    const nodePrimitives = [];
    const labels = [];
    let shapeSeq = 0;

    const ctx = {
      xshift: 0,
      yshift: 0,
      xscale: rootScale * rootXscale,
      yscale: rootScale * rootYscale,
      nodes: {},
      vars: {},
      clipRect: null
    };

    function addNodeAt(coord, optStr, rawText, curCtx, nodeName) {
      const st = parseStyleOpts(optStr, stylesMap, { isFill: false, isNode: true });
      const hasText = rawText.trim().length > 0;
      const drawNodeShape = (st.shape === 'circle' || st.shape === 'rect' || st.hasDraw);
      let rPx = 0;
      let shapeId = null;

      if (drawNodeShape) {
        shapeId = 'tkz_ns_' + (++shapeSeq);
        const padPx = Math.max(1.5, st.innerSepPt * 1.25);
        if (st.shape === 'rect') {
          const wPx = Math.max(st.minSizePt ? st.minSizePt * 1.2 : 16, hasText ? 26 : 14);
          const hPx = Math.max(st.minSizePt ? st.minSizePt * 1.2 : 14, hasText ? 18 : 14);
          rPx = Math.max(wPx, hPx) * 0.5;
          nodePrimitives.push({
            type: 'node_rect',
            shapeId,
            cx: coord.x,
            cy: coord.y,
            wPx,
            hPx,
            padPx,
            roundedCorners: st.roundedCorners || 0,
            stroke: st.stroke || 'var(--tikz-ink, #e6edf3)',
            fill: (st.fill && st.fill !== 'none') ? st.fill : 'var(--tikz-paper, #0d1117)',
            strokeWidth: st.strokeWidth,
            fillOpacity: st.fillOpacity,
            clipRect: curCtx.clipRect
          });
        } else {
          rPx = st.minSizePt ? (st.minSizePt * 0.56) : (st.innerSepPt * 1.35 + (hasText ? 7.5 : 1.5));
          rPx = Math.max(3.0, rPx);
          const circleFill = (st.fill && st.fill !== 'none')
            ? st.fill
            : (hasText ? 'var(--tikz-paper, #0d1117)' : 'var(--tikz-paper, #0d1117)');
          nodePrimitives.push({
            type: 'node_circle',
            shapeId,
            cx: coord.x,
            cy: coord.y,
            rPx,
            padPx,
            minRPx: rPx,
            stroke: st.stroke || (st.hasFill ? 'none' : 'var(--tikz-ink, #e6edf3)'),
            fill: circleFill,
            strokeWidth: st.strokeWidth,
            fillOpacity: st.fillOpacity,
            clipRect: curCtx.clipRect
          });
        }
      }

      if (nodeName) {
        curCtx.nodes[nodeName] = {
          x: coord.x,
          y: coord.y,
          rPx: drawNodeShape ? rPx : (hasText ? 9 : 0),
          hasShape: drawNodeShape,
          isTextLeaf: !drawNodeShape && hasText
        };
      }

      if (hasText) {
        const cleaned = cleanLatexText(rawText, st.fontSizePx || 12, st.bold);
        const bgColor = (!drawNodeShape && st.hasFill && st.fill && st.fill !== 'none') ? st.fill : null;
        labels.push({
          x: coord.x,
          y: coord.y,
          anchor: drawNodeShape ? 'center' : st.anchor,
          html: cleaned.html,
          fontSizePx: cleaned.fontSizePx,
          bold: cleaned.bold,
          color: st.textColor,
          bgColor,
          align: st.align,
          maxWidthPx: st.textWidth ? st.textWidth * UNIT_PX * curCtx.xscale : null,
          extraOffsetPx: drawNodeShape ? 0 : (st.anchorDistPx !== null ? st.anchorDistPx : rPx),
          shapeId: drawNodeShape ? shapeId : null
        });
      }

      if (st.label) {
        const parsed = parseLabelSpec(st.label, curCtx.vars);
        if (parsed && parsed.text) {
          const cleaned = cleanLatexText(parsed.text, 10.5, false);
          if (parsed.angleDeg !== null) {
            const rad = parsed.angleDeg * Math.PI / 180;
            const offPx = rPx + parsed.distPx + 11;
            labels.push({
              x: coord.x + (offPx * Math.cos(rad)) / UNIT_PX,
              y: coord.y + (offPx * Math.sin(rad)) / UNIT_PX,
              anchor: 'center',
              html: cleaned.html,
              fontSizePx: cleaned.fontSizePx,
              bold: cleaned.bold,
              align: 'center',
              extraOffsetPx: 0
            });
          } else {
            labels.push({
              x: coord.x,
              y: coord.y,
              anchor: parsed.anchor,
              html: cleaned.html,
              fontSizePx: cleaned.fontSizePx,
              bold: cleaned.bold,
              align: 'center',
              extraOffsetPx: rPx + parsed.distPx + 2
            });
          }
        }
      }
    }

    function expandForeachItems(rawListStr, curCtx) {
      let rawItems = splitBalanced(rawListStr, ',').map(s => s.trim()).filter(Boolean);
      const dotsIdx = rawItems.indexOf('...');
      if (dotsIdx !== -1 && rawItems.length >= 3) {
        const a0 = evalMathExpr(rawItems[0], curCtx.vars);
        const endVal = evalMathExpr(rawItems[dotsIdx + 1], curCtx.vars);
        const step = dotsIdx >= 2 ? (evalMathExpr(rawItems[1], curCtx.vars) - a0) : 1;
        if (!isNaN(a0) && !isNaN(endVal) && !isNaN(step) && step !== 0) {
          const expanded = [];
          for (let v = a0; step > 0 ? v <= endVal + 1e-9 : v >= endVal - 1e-9; v += step) {
            expanded.push(String(Number(v.toFixed(6))));
          }
          return expanded;
        }
      }
      return rawItems;
    }

    function processBlock(blockText, curCtx) {
      let pos = 0;
      const len = blockText.length;

      while (pos < len) {
        while (pos < len && /\s/.test(blockText[pos])) pos++;
        if (pos >= len) break;

        // 1. \begin{scope}
        if (blockText.startsWith('\\begin{scope}', pos)) {
          let sCur = pos + '\\begin{scope}'.length;
          while (sCur < len && /\s/.test(blockText[sCur])) sCur++;
          let dx = 0, dy = 0, sc = 1, xsc = 1, ysc = 1;
          if (blockText[sCur] === '[') {
            const sOpt = extractBracketed(blockText, sCur);
            if (sOpt) {
              sCur = sOpt.end;
              for (const it of splitBalanced(sOpt.content, ',')) {
                if (/^xshift\s*=/.test(it)) dx = evalMathExpr(it.split('=')[1], curCtx.vars) || 0;
                if (/^yshift\s*=/.test(it)) dy = evalMathExpr(it.split('=')[1], curCtx.vars) || 0;
                if (/^shift\s*=/.test(it)) {
                  const sv = stripOuterBraces(it.slice(it.indexOf('=') + 1)).trim();
                  const inner = (sv.startsWith('(') && sv.endsWith(')')) ? sv.slice(1, -1) : sv;
                  const sp = splitBalanced(inner, ',');
                  if (sp.length >= 2) {
                    dx += evalMathExpr(sp[0], curCtx.vars) || 0;
                    dy += evalMathExpr(sp[1], curCtx.vars) || 0;
                  }
                }
                if (/^scale\s*=/.test(it)) sc = evalMathExpr(it.split('=')[1], curCtx.vars) || 1;
                if (/^xscale\s*=/.test(it)) xsc = evalMathExpr(it.split('=')[1], curCtx.vars) || 1;
                if (/^yscale\s*=/.test(it)) ysc = evalMathExpr(it.split('=')[1], curCtx.vars) || 1;
              }
            }
          }
          let depth = 1, scan = sCur, scopeEnd = len;
          while (scan < len) {
            const nextB = blockText.indexOf('\\begin{scope}', scan);
            const nextE = blockText.indexOf('\\end{scope}', scan);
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
            xscale: curCtx.xscale * sc * xsc,
            yscale: curCtx.yscale * sc * ysc,
            nodes: curCtx.nodes,
            vars: Object.assign({}, curCtx.vars),
            clipRect: curCtx.clipRect
          };
          processBlock(blockText.slice(sCur, scopeEnd), childCtx);
          pos = scopeEnd + '\\end{scope}'.length;
          continue;
        }

        // 2. \foreach
        if (blockText.startsWith('\\foreach', pos) && !/[a-zA-Z]/.test(blockText[pos + 8] || '')) {
          const inMatch = blockText.slice(pos + 8).match(/\bin\b/);
          if (!inMatch) { pos += 8; continue; }
          const inIdx = pos + 8 + inMatch.index;
          const varSpec = blockText.slice(pos + 8, inIdx).trim();
          const varNames = varSpec.split('/').map(v => v.trim()).filter(Boolean);
          let scan = inIdx + 2;
          while (scan < len && /\s/.test(blockText[scan])) scan++;
          if (blockText[scan] !== '{') { pos = scan + 1; continue; }
          const listObj = extractBraced(blockText, scan);
          if (!listObj) { pos = scan + 1; continue; }
          let bodyStart = listObj.end;
          while (bodyStart < len && /\s/.test(blockText[bodyStart])) bodyStart++;
          if (blockText[bodyStart] !== '{') { pos = bodyStart + 1; continue; }
          const blockObj = extractBraced(blockText, bodyStart);
          if (!blockObj) { pos = bodyStart + 1; continue; }

          const rawItems = expandForeachItems(listObj.content, curCtx);
          for (const item of rawItems) {
            let iterBody = blockObj.content;
            const vals = splitBalanced(item, '/');
            for (let k = 0; k < varNames.length; k++) {
              let vVal = stripOuterBraces(vals[k] !== undefined ? vals[k] : '');
              const vEsc = varNames[k].replace(/\\/g, '\\\\');
              iterBody = iterBody.replace(new RegExp(vEsc + '(?![a-zA-Z])', 'g'), () => vVal);
            }
            processBlock(iterBody, curCtx);
          }
          pos = blockObj.end;
          continue;
        }

        // 3. \pgfmathsetmacro / \pgfmathtruncatemacro
        if (blockText.startsWith('\\pgfmathsetmacro', pos) || blockText.startsWith('\\pgfmathtruncatemacro', pos)) {
          const isTrunc = blockText.startsWith('\\pgfmathtruncatemacro', pos);
          let scan = pos + (isTrunc ? '\\pgfmathtruncatemacro'.length : '\\pgfmathsetmacro'.length);
          while (scan < len && /\s/.test(blockText[scan])) scan++;
          let varName = '';
          if (blockText[scan] === '{') {
            const b1 = extractBraced(blockText, scan);
            varName = b1.content.trim();
            scan = b1.end;
          } else if (blockText[scan] === '\\') {
            const mVar = blockText.slice(scan).match(/^\\[a-zA-Z]+/);
            if (mVar) { varName = mVar[0]; scan += varName.length; }
          }
          while (scan < len && /\s/.test(blockText[scan])) scan++;
          if (blockText[scan] === '{') {
            const b2 = extractBraced(blockText, scan);
            const v = evalMathExpr(b2.content, curCtx.vars);
            if (!isNaN(v) && varName) {
              curCtx.vars[varName] = isTrunc ? Math.trunc(v) : v;
            }
            pos = b2.end;
            if (blockText[pos] === ';') pos++;
            continue;
          }
          pos = scan + 1;
          continue;
        }

        // 4. \def\name{val}
        if (blockText.startsWith('\\def', pos) && !/[a-zA-Z]/.test(blockText[pos + 4] || '')) {
          let scan = pos + 4;
          while (scan < len && /\s/.test(blockText[scan])) scan++;
          const mVar = blockText.slice(scan).match(/^\\[a-zA-Z]+/);
          if (mVar) {
            const varName = mVar[0];
            scan += varName.length;
            while (scan < len && /\s/.test(blockText[scan])) scan++;
            if (blockText[scan] === '{') {
              const b = extractBraced(blockText, scan);
              curCtx.vars[varName] = b.content;
              pos = b.end;
              continue;
            }
          }
          pos = scan + 1;
          continue;
        }

        // 5. Regular ;-terminated TikZ statement
        let scan = pos;
        let dBrace = 0, dParen = 0, dBrack = 0;
        let foundSemi = -1;
        while (scan < len) {
          const ch = blockText[scan];
          if (ch === '{') dBrace++;
          else if (ch === '}') dBrace = Math.max(0, dBrace - 1);
          else if (ch === '(') dParen++;
          else if (ch === ')') dParen = Math.max(0, dParen - 1);
          else if (ch === '[') dBrack++;
          else if (ch === ']') dBrack = Math.max(0, dBrack - 1);
          else if (ch === ';' && dBrace === 0 && dParen === 0 && dBrack === 0) {
            foundSemi = scan;
            break;
          }
          scan++;
        }
        if (foundSemi === -1) {
          const rem = blockText.slice(pos).trim();
          if (rem) handleStatement(rem, curCtx);
          break;
        }
        const stmt = blockText.slice(pos, foundSemi).trim();
        if (stmt) handleStatement(stmt, curCtx);
        pos = foundSemi + 1;
      }
    }

    function handleStatement(stmt, curCtx) {
      if (stmt.startsWith('\\node') || stmt.startsWith('\\coordinate')) {
        handleNodeStmt(stmt, curCtx);
      } else if (stmt.startsWith('\\draw') || stmt.startsWith('\\fill') || stmt.startsWith('\\path')) {
        handleDrawStmt(stmt, curCtx);
      } else if (stmt.startsWith('\\clip')) {
        handleClipStmt(stmt, curCtx);
      }
    }

    function handleClipStmt(stmt, curCtx) {
      let idx = stmt.indexOf('(');
      if (idx === -1) return;
      const p1Obj = extractParen(stmt, idx);
      if (!p1Obj) return;
      const rest = stmt.slice(p1Obj.end);
      const rIdx = rest.indexOf('rectangle');
      if (rIdx === -1) return;
      const p2Start = rest.indexOf('(', rIdx);
      if (p2Start === -1) return;
      const p2Obj = extractParen(rest, p2Start);
      if (!p2Obj) return;
      const p1 = parseCoord(p1Obj.content, curCtx);
      const p2 = parseCoord(p2Obj.content, curCtx);
      if (p1 && p2) {
        curCtx.clipRect = {
          xmin: Math.min(p1.x, p2.x),
          xmax: Math.max(p1.x, p2.x),
          ymin: Math.min(p1.y, p2.y),
          ymax: Math.max(p1.y, p2.y)
        };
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
          const p = extractParen(stmt, idx);
          if (p) {
            name = p.content.trim();
            idx = p.end;
            continue;
          }
        }
        if (stmt.slice(idx, idx + 2) === 'at' && (idx + 2 >= stmt.length || /[\s(]/.test(stmt[idx + 2]))) {
          idx += 2;
          while (idx < stmt.length && /\s/.test(stmt[idx])) idx++;
          if (stmt[idx] === '(') {
            const p = extractParen(stmt, idx);
            if (p) {
              coord = parseCoord(p.content, curCtx);
              idx = p.end;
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

      const preSt = parseStyleOpts(optStr, stylesMap, { isFill: false, isNode: true });
      if (!coord && preSt.posOf && curCtx.nodes[preSt.posOf.refNode]) {
        const ref = curCtx.nodes[preSt.posOf.refNode];
        const d = preSt.posOf.distCm * Math.max(curCtx.xscale, curCtx.yscale) + (ref.rPx || 0) / UNIT_PX;
        let dx = 0, dy = 0;
        const dir = preSt.posOf.dir;
        if (dir.includes('right')) dx = d;
        if (dir.includes('left')) dx = -d;
        if (dir.includes('above')) dy = d;
        if (dir.includes('below')) dy = -d;
        coord = { x: ref.x + dx, y: ref.y + dy };
      }

      if (!coord) return;
      if (preSt.xshift) coord = { x: coord.x + preSt.xshift * curCtx.xscale, y: coord.y };
      if (preSt.yshift) coord = { x: coord.x, y: coord.y + preSt.yshift * curCtx.yscale };

      if (isCoord) {
        if (name) curCtx.nodes[name] = { x: coord.x, y: coord.y, rPx: 0, hasShape: false, isTextLeaf: false };
      } else {
        addNodeAt(coord, optStr, text, curCtx, name);
      }
    }

    function trimEndpoint(pA, pB, rPx) {
      if (!rPx || rPx <= 0) return pA;
      const dx = pB.x - pA.x;
      const dy = pB.y - pA.y;
      const lenUnits = Math.hypot(dx, dy);
      const rUnits = rPx / UNIT_PX;
      if (lenUnits <= rUnits + 0.02) return pA;
      return {
        x: pA.x + (dx / lenUnits) * rUnits,
        y: pA.y + (dy / lenUnits) * rUnits
      };
    }

    function tokenizeDrawPath(rest) {
      const tokens = [];
      let i = 0;
      const n = rest.length;
      while (i < n) {
        while (i < n && /\s/.test(rest[i])) i++;
        if (i >= n) break;

        // .. controls (...) and (...) ..
        if (rest.startsWith('..', i)) {
          const mCtrl = rest.slice(i).match(/^\.\.\s*controls\s*/);
          if (mCtrl) {
            let s = i + mCtrl[0].length;
            const p1 = extractParen(rest, s);
            if (p1) {
              s = p1.end;
              const mAnd = rest.slice(s).match(/^\s*and\s*/);
              if (mAnd) {
                s += mAnd[0].length;
                const p2 = extractParen(rest, s);
                if (p2) {
                  s = p2.end;
                  const mEnd = rest.slice(s).match(/^\s*\.\./);
                  if (mEnd) {
                    tokens.push({ kind: 'controls', c1: p1.content, c2: p2.content });
                    i = s + mEnd[0].length;
                    continue;
                  }
                }
              }
            }
          }
        }

        if (rest.startsWith('--', i)) {
          tokens.push({ kind: '--' });
          i += 2;
          continue;
        }

        if (rest.startsWith('to', i) && (i + 2 >= n || /[\s[(]/.test(rest[i + 2]))) {
          let s = i + 2;
          while (s < n && /\s/.test(rest[s])) s++;
          let opt = '';
          if (rest[s] === '[') {
            const b = extractBracketed(rest, s);
            if (b) { opt = b.content; s = b.end; }
          }
          tokens.push({ kind: 'to', opt });
          i = s;
          continue;
        }

        if (rest.startsWith('cycle', i) && (i + 5 >= n || !/[a-zA-Z]/.test(rest[i + 5]))) {
          tokens.push({ kind: 'cycle' });
          i += 5;
          continue;
        }

        if (rest.startsWith('node', i) && (i + 4 >= n || /[\s[({]/.test(rest[i + 4]))) {
          let s = i + 4;
          let opt = '', name = null, text = '';
          while (s < n) {
            while (s < n && /\s/.test(rest[s])) s++;
            if (rest[s] === '[') {
              const b = extractBracketed(rest, s);
              if (b) { opt += (opt ? ',' : '') + b.content; s = b.end; continue; }
            }
            if (rest[s] === '(') {
              const p = extractParen(rest, s);
              if (p) { name = p.content.trim(); s = p.end; continue; }
            }
            if (rest[s] === '{') {
              const br = extractBraced(rest, s);
              if (br) { text = br.content; s = br.end; break; }
            }
            break;
          }
          tokens.push({ kind: 'node', opt, name, text });
          i = s;
          continue;
        }

        if (rest[i] === '+' || rest[i] === '(') {
          let prefix = '';
          let s = i;
          if (rest.startsWith('++', s)) { prefix = '++'; s += 2; }
          else if (rest[s] === '+') { prefix = '+'; s += 1; }
          while (s < n && /\s/.test(rest[s])) s++;
          if (rest[s] === '(') {
            const p = extractParen(rest, s);
            if (p) {
              tokens.push({ kind: 'coord', raw: prefix + '(' + p.content + ')' });
              i = p.end;
              continue;
            }
          }
        }

        i++;
      }
      return tokens;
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
            drawPrimitives.push({ type: 'polyline', pts: pts.slice(), st, clipRect: curCtx.clipRect });
            pts.length = 0;
          }
        }
        if (pts.length > 1) {
          drawPrimitives.push({ type: 'polyline', pts, st, clipRect: curCtx.clipRect });
        }
        return;
      }

      // Check shapes starting with a single coordinate (...)
      if (rest.startsWith('(')) {
        const p1Obj = extractParen(rest, 0);
        if (p1Obj) {
          const after1 = rest.slice(p1Obj.end).trim();

          // Grid
          if (after1.startsWith('grid')) {
            const p2Start = after1.indexOf('(');
            const p2Obj = p2Start !== -1 ? extractParen(after1, p2Start) : null;
            if (p2Obj) {
              const p1 = parseCoord(p1Obj.content, curCtx);
              const p2 = parseCoord(p2Obj.content, curCtx);
              if (p1 && p2) {
                const xMin = Math.min(p1.x, p2.x), xMax = Math.max(p1.x, p2.x);
                const yMin = Math.min(p1.y, p2.y), yMax = Math.max(p1.y, p2.y);
                const sx = st.stepX * curCtx.xscale;
                const sy = st.stepY * curCtx.yscale;
                const startGx = curCtx.xshift + Math.ceil((xMin - curCtx.xshift - 1e-6) / sx) * sx;
                const startGy = curCtx.yshift + Math.ceil((yMin - curCtx.yshift - 1e-6) / sy) * sy;
                for (let gx = startGx; gx <= xMax + 1e-4; gx += sx) {
                  drawPrimitives.push({ type: 'line', x1: gx, y1: yMin, x2: gx, y2: yMax, st });
                }
                for (let gy = startGy; gy <= yMax + 1e-4; gy += sy) {
                  drawPrimitives.push({ type: 'line', x1: xMin, y1: gy, x2: xMax, y2: gy, st });
                }
              }
              return;
            }
          }

          // Rectangle
          if (after1.startsWith('rectangle')) {
            const afterRect = after1.slice('rectangle'.length).trim();
            let relPrefix = '';
            let p2Idx = 0;
            if (afterRect.startsWith('++')) { relPrefix = '++'; p2Idx = 2; }
            else if (afterRect.startsWith('+')) { relPrefix = '+'; p2Idx = 1; }
            while (p2Idx < afterRect.length && /\s/.test(afterRect[p2Idx])) p2Idx++;
            const p2Obj = afterRect[p2Idx] === '(' ? extractParen(afterRect, p2Idx) : null;
            if (p2Obj) {
              const p1 = parseCoord(p1Obj.content, curCtx);
              const p2 = parseCoord(relPrefix + '(' + p2Obj.content + ')', curCtx, p1);
              if (p1 && p2) {
                drawPrimitives.push({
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
          }

          // Ellipse
          if (after1.startsWith('ellipse')) {
            const p2Start = after1.indexOf('(');
            const p2Obj = p2Start !== -1 ? extractParen(after1, p2Start) : null;
            if (p2Obj) {
              const c = parseCoord(p1Obj.content, curCtx);
              const parts = p2Obj.content.split(/\band\b/);
              if (c && parts.length === 2) {
                const rx = evalMathExpr(parts[0], curCtx.vars) * curCtx.xscale;
                const ry = evalMathExpr(parts[1], curCtx.vars) * curCtx.yscale;
                if (!isNaN(rx) && !isNaN(ry)) {
                  drawPrimitives.push({
                    type: 'ellipse', cx: c.x, cy: c.y, rx: Math.abs(rx), ry: Math.abs(ry), st, clipRect: curCtx.clipRect
                  });
                }
              }
              return;
            }
          }

          // Circle
          if (after1.startsWith('circle')) {
            const p2Start = after1.indexOf('(');
            const p2Obj = p2Start !== -1 ? extractParen(after1, p2Start) : null;
            if (p2Obj) {
              const c = parseCoord(p1Obj.content, curCtx);
              const rStr = p2Obj.content.trim();
              let rPx = null, rUnits = null;
              if (rStr.endsWith('pt')) rPx = parseFloat(rStr) * 1.15;
              else rUnits = evalMathExpr(rStr, curCtx.vars) * curCtx.xscale;
              if (c) {
                drawPrimitives.push({
                  type: 'circle', cx: c.x, cy: c.y, r: rUnits, rPx,
                  stroke: st.stroke, fill: st.fill, strokeWidth: st.strokeWidth,
                  dash: st.dash, fillOpacity: st.fillOpacity, clipRect: curCtx.clipRect
                });
                const trail = after1.slice(p2Obj.end).trim();
                if (trail.startsWith('node')) {
                  const nTokens = tokenizeDrawPath(trail);
                  if (nTokens[0] && nTokens[0].kind === 'node') {
                    const nSt = parseStyleOpts(nTokens[0].opt, stylesMap, { isNode: true });
                    const cleaned = cleanLatexText(nTokens[0].text, nSt.fontSizePx || 11, nSt.bold);
                    labels.push({
                      x: c.x, y: c.y,
                      anchor: nSt.anchorExplicit ? nSt.anchor : 'above right',
                      html: cleaned.html, fontSizePx: cleaned.fontSizePx, bold: cleaned.bold,
                      color: nSt.textColor,
                      extraOffsetPx: (nSt.anchorDistPx !== null ? nSt.anchorDistPx : (rPx || 3))
                    });
                  }
                }
              }
              return;
            }
          }

          // Arc
          if (after1.startsWith('arc')) {
            const p2Start = after1.indexOf('(');
            const p2Obj = p2Start !== -1 ? extractParen(after1, p2Start) : null;
            if (p2Obj) {
              const parts = splitBalanced(p2Obj.content, ':');
              if (parts.length === 3) {
                const startPt = parseCoord(p1Obj.content, curCtx);
                const a1 = evalMathExpr(parts[0], curCtx.vars) * Math.PI / 180;
                const a2 = evalMathExpr(parts[1], curCtx.vars) * Math.PI / 180;
                const r = evalMathExpr(parts[2], curCtx.vars) * curCtx.xscale;
                if (startPt && !isNaN(a1) && !isNaN(a2) && !isNaN(r)) {
                  const cx = startPt.x - r * Math.cos(a1);
                  const cy = startPt.y - r * Math.sin(a1);
                  const steps = 32;
                  const pts = [];
                  for (let i = 0; i <= steps; i++) {
                    const a = a1 + (a2 - a1) * (i / steps);
                    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
                  }
                  drawPrimitives.push({ type: 'polyline', pts, st, clipRect: curCtx.clipRect });
                }
                return;
              }
            }
          }
        }
      }

      // General path
      const tokens = tokenizeDrawPath(rest);
      const hasCycleOrFill = (st.fill && st.fill !== 'none') || tokens.some(t => t.kind === 'cycle');
      const segs = [];

      let curPt = null;
      let firstPt = null;
      let pendingOp = null;
      let pendingNodes = [];
      let lastSeg = null;
      let closed = false;

      for (const tok of tokens) {
        if (tok.kind === '--') {
          pendingOp = { kind: 'line' };
        } else if (tok.kind === 'controls') {
          pendingOp = {
            kind: 'cubic',
            c1: parseCoord(tok.c1, curCtx, curPt),
            c2: parseCoord(tok.c2, curCtx, curPt)
          };
        } else if (tok.kind === 'to') {
          const bSt = parseStyleOpts(tok.opt, stylesMap, {});
          pendingOp = {
            kind: 'bend',
            bendLeft: bSt.bendLeft,
            bendRight: bSt.bendRight,
            outDeg: bSt.outDeg,
            inDeg: bSt.inDeg,
            looseness: bSt.looseness
          };
        } else if (tok.kind === 'cycle') {
          closed = true;
          if (curPt && firstPt) {
            segs.push({ type: 'line', x1: curPt.x, y1: curPt.y, x2: firstPt.x, y2: firstPt.y });
          }
        } else if (tok.kind === 'node') {
          const nSt = parseStyleOpts(tok.opt, stylesMap, { isNode: true });
          const cleaned = cleanLatexText(tok.text, nSt.fontSizePx || 11, nSt.bold);
          const bgColor = (!nSt.shape && !nSt.hasDraw && nSt.hasFill && nSt.fill && nSt.fill !== 'none') ? nSt.fill : null;
          if (pendingOp) {
            pendingNodes.push({ st: nSt, html: cleaned.html, fontSizePx: cleaned.fontSizePx, bold: cleaned.bold, bgColor });
          } else if (lastSeg && (nSt.midway || nSt.pos !== null)) {
            const t = nSt.pos !== null ? nSt.pos : 0.5;
            let rotateDeg = null;
            if (nSt.sloped) {
              rotateDeg = -Math.atan2(lastSeg.y2 - lastSeg.y1, lastSeg.x2 - lastSeg.x1) * 180 / Math.PI;
              if (rotateDeg > 90) rotateDeg -= 180;
              if (rotateDeg < -90) rotateDeg += 180;
            }
            labels.push({
              x: lastSeg.x1 + (lastSeg.x2 - lastSeg.x1) * t,
              y: lastSeg.y1 + (lastSeg.y2 - lastSeg.y1) * t,
              anchor: nSt.anchorExplicit ? nSt.anchor : (bgColor ? 'center' : 'above'),
              html: cleaned.html,
              fontSizePx: cleaned.fontSizePx,
              bold: cleaned.bold,
              color: nSt.textColor,
              bgColor,
              rotateDeg,
              extraOffsetPx: nSt.anchorDistPx !== null ? nSt.anchorDistPx : 0
            });
          } else if (curPt) {
            if (isPath || tok.name || nSt.shape || nSt.hasDraw) {
              addNodeAt(curPt, tok.opt, tok.text, curCtx, tok.name);
            } else {
              labels.push({
                x: curPt.x, y: curPt.y,
                anchor: nSt.anchorExplicit ? nSt.anchor : 'right',
                html: cleaned.html, fontSizePx: cleaned.fontSizePx, bold: cleaned.bold,
                color: nSt.textColor, bgColor,
                extraOffsetPx: nSt.anchorDistPx !== null ? nSt.anchorDistPx : 0
              });
            }
          }
        } else if (tok.kind === 'coord') {
          const pt = parseCoord(tok.raw, curCtx, curPt);
          if (!pt) continue;
          if (!firstPt) firstPt = pt;
          if (curPt && pendingOp) {
            // Trim endpoints when connecting to text-only leaf nodes or when arrowheads target named nodes
            let pStart = curPt;
            let pEnd = pt;
            const nStart = curPt.named ? curCtx.nodes[curPt.named] : null;
            const nEnd = pt.named ? curCtx.nodes[pt.named] : null;

            if (pendingOp.kind === 'cubic' && pendingOp.c1 && pendingOp.c2) {
              segs.push({
                type: 'cubic',
                x1: pStart.x, y1: pStart.y,
                c1x: pendingOp.c1.x, c1y: pendingOp.c1.y,
                c2x: pendingOp.c2.x, c2y: pendingOp.c2.y,
                x2: pEnd.x, y2: pEnd.y
              });
              lastSeg = { x1: pStart.x, y1: pStart.y, x2: pEnd.x, y2: pEnd.y };
            } else if (pendingOp.kind === 'bend' && pendingOp.outDeg !== null && pendingOp.inDeg !== null) {
              const isSelf = Math.hypot(pEnd.x - pStart.x, pEnd.y - pStart.y) < 1e-4;
              const aOut = pendingOp.outDeg * Math.PI / 180;
              const aIn = pendingOp.inDeg * Math.PI / 180;
              if (isSelf) {
                const rOff = ((nStart && nStart.rPx) ? nStart.rPx : 8) / UNIT_PX;
                const sx1 = pStart.x + rOff * Math.cos(aOut);
                const sy1 = pStart.y + rOff * Math.sin(aOut);
                const sx2 = pEnd.x + rOff * Math.cos(aIn);
                const sy2 = pEnd.y + rOff * Math.sin(aIn);
                const dist = 0.11 * pendingOp.looseness * curCtx.xscale;
                segs.push({
                  type: 'cubic',
                  x1: sx1, y1: sy1,
                  c1x: sx1 + dist * Math.cos(aOut), c1y: sy1 + dist * Math.sin(aOut),
                  c2x: sx2 + dist * Math.cos(aIn), c2y: sy2 + dist * Math.sin(aIn),
                  x2: sx2, y2: sy2
                });
              } else {
                const dist = Math.hypot(pEnd.x - pStart.x, pEnd.y - pStart.y) * 0.42 * pendingOp.looseness;
                segs.push({
                  type: 'cubic',
                  x1: pStart.x, y1: pStart.y,
                  c1x: pStart.x + dist * Math.cos(aOut), c1y: pStart.y + dist * Math.sin(aOut),
                  c2x: pEnd.x + dist * Math.cos(aIn), c2y: pEnd.y + dist * Math.sin(aIn),
                  x2: pEnd.x, y2: pEnd.y
                });
              }
              lastSeg = { x1: pStart.x, y1: pStart.y, x2: pEnd.x, y2: pEnd.y };
            } else if (pendingOp.kind === 'bend' && (pendingOp.bendLeft || pendingOp.bendRight)) {
              const deg = pendingOp.bendLeft ? pendingOp.bendLeft : -pendingOp.bendRight;
              const mx = (pStart.x + pEnd.x) / 2;
              const my = (pStart.y + pEnd.y) / 2;
              const dx = pEnd.x - pStart.x;
              const dy = pEnd.y - pStart.y;
              const len = Math.hypot(dx, dy) || 1;
              const offset = len * Math.tan((deg * Math.PI / 180) * 0.52);
              const cx = mx - (dy / len) * offset;
              const cy = my + (dx / len) * offset;
              if (st.arrowStart && nStart && nStart.rPx) pStart = trimEndpoint(pStart, { x: cx, y: cy }, nStart.rPx + 2);
              if (st.arrowEnd && nEnd && nEnd.rPx) pEnd = trimEndpoint(pEnd, { x: cx, y: cy }, nEnd.rPx + 2);
              segs.push({ type: 'quad', x1: pStart.x, y1: pStart.y, cx, cy, x2: pEnd.x, y2: pEnd.y });
              const midX = 0.25 * pStart.x + 0.5 * cx + 0.25 * pEnd.x;
              const midY = 0.25 * pStart.y + 0.5 * cy + 0.25 * pEnd.y;
              for (const pn of pendingNodes) {
                labels.push({
                  x: midX, y: midY,
                  anchor: pn.st.anchorExplicit ? pn.st.anchor : 'center',
                  html: pn.html, fontSizePx: pn.fontSizePx, bold: pn.bold,
                  color: pn.st.textColor, bgColor: pn.bgColor,
                  extraOffsetPx: pn.st.anchorDistPx !== null ? pn.st.anchorDistPx : 0
                });
              }
              lastSeg = { x1: pStart.x, y1: pStart.y, x2: pEnd.x, y2: pEnd.y };
            } else {
              if (nStart && (nStart.isTextLeaf || (st.arrowStart && nStart.rPx))) {
                pStart = trimEndpoint(pStart, pEnd, nStart.rPx + (st.arrowStart ? 2 : 1));
              }
              if (nEnd && (nEnd.isTextLeaf || (st.arrowEnd && nEnd.rPx))) {
                pEnd = trimEndpoint(pEnd, pStart, nEnd.rPx + (st.arrowEnd ? 2 : 1));
              }
              segs.push({ type: 'line', x1: pStart.x, y1: pStart.y, x2: pEnd.x, y2: pEnd.y });
              lastSeg = { x1: pStart.x, y1: pStart.y, x2: pEnd.x, y2: pEnd.y };
              for (const pn of pendingNodes) {
                const t = pn.st.pos !== null ? pn.st.pos : 0.5;
                let rotateDeg = null;
                if (pn.st.sloped) {
                  rotateDeg = -Math.atan2(pEnd.y - pStart.y, pEnd.x - pStart.x) * 180 / Math.PI;
                  if (rotateDeg > 90) rotateDeg -= 180;
                  if (rotateDeg < -90) rotateDeg += 180;
                }
                labels.push({
                  x: pStart.x + (pEnd.x - pStart.x) * t,
                  y: pStart.y + (pEnd.y - pStart.y) * t,
                  anchor: pn.st.anchorExplicit ? pn.st.anchor : 'center',
                  html: pn.html, fontSizePx: pn.fontSizePx, bold: pn.bold,
                  color: pn.st.textColor, bgColor: pn.bgColor,
                  rotateDeg,
                  extraOffsetPx: pn.st.anchorDistPx !== null ? pn.st.anchorDistPx : 0
                });
              }
            }
            pendingNodes = [];
            pendingOp = null;
          }
          curPt = pt;
        }
      }

      if (segs.length > 0) {
        if (hasCycleOrFill) {
          drawPrimitives.push({ type: 'compound_path', segs, closed, st, clipRect: curCtx.clipRect });
        } else {
          for (const sg of segs) {
            drawPrimitives.push(Object.assign({}, sg, { st, clipRect: curCtx.clipRect }));
          }
        }
      }
    }

    processBlock(body, ctx);
    const allPrimitives = drawPrimitives.concat(nodePrimitives);
    if (allPrimitives.length === 0 && labels.length === 0) return null;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    function expandBox(x, y) {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }

    function expandSeg(p) {
      if (p.type === 'line') { expandBox(p.x1, p.y1); expandBox(p.x2, p.y2); }
      else if (p.type === 'quad') { expandBox(p.x1, p.y1); expandBox(p.cx, p.cy); expandBox(p.x2, p.y2); }
      else if (p.type === 'cubic') {
        expandBox(p.x1, p.y1); expandBox(p.c1x, p.c1y); expandBox(p.c2x, p.c2y); expandBox(p.x2, p.y2);
      }
    }

    for (const p of allPrimitives) {
      if (p.type === 'line' || p.type === 'quad' || p.type === 'cubic') expandSeg(p);
      else if (p.type === 'compound_path') { for (const sg of p.segs) expandSeg(sg); }
      else if (p.type === 'rect') { expandBox(p.x, p.y); expandBox(p.x + p.w, p.y + p.h); }
      else if (p.type === 'ellipse') { expandBox(p.cx - p.rx, p.cy - p.ry); expandBox(p.cx + p.rx, p.cy + p.ry); }
      else if (p.type === 'circle' || p.type === 'node_circle') {
        const r = p.r || ((p.rPx || 5) / UNIT_PX);
        expandBox(p.cx - r, p.cy - r); expandBox(p.cx + r, p.cy + r);
      } else if (p.type === 'node_rect') {
        const hw = (p.wPx || 20) / (2 * UNIT_PX);
        const hh = (p.hPx || 16) / (2 * UNIT_PX);
        expandBox(p.cx - hw, p.cy - hh); expandBox(p.cx + hw, p.cy + hh);
      } else if (p.type === 'polyline') {
        for (const pt of p.pts) expandBox(pt.x, pt.y);
      }
    }
    for (const l of labels) expandBox(l.x, l.y);
    if (!isFinite(minX)) return null;

    const padX = 0.85;
    const padY = 0.75;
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
    stage.style.width = svgW.toFixed(1) + 'px';
    stage.style.height = svgH.toFixed(1) + 'px';
    stage.dataset.vbX = '0';
    stage.dataset.vbY = '0';
    stage.dataset.vbW = svgW.toFixed(2);
    stage.dataset.vbH = svgH.toFixed(2);

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${svgW.toFixed(2)} ${svgH.toFixed(2)}`);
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

    function buildSvgEl(p) {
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
      } else if (p.type === 'compound_path') {
        el = document.createElementNS(ns, 'path');
        let d = '';
        p.segs.forEach((sg, idx) => {
          if (idx === 0) d += `M ${toSx(sg.x1).toFixed(2)} ${toSy(sg.y1).toFixed(2)}`;
          if (sg.type === 'line') {
            d += ` L ${toSx(sg.x2).toFixed(2)} ${toSy(sg.y2).toFixed(2)}`;
          } else if (sg.type === 'quad') {
            d += ` Q ${toSx(sg.cx).toFixed(2)} ${toSy(sg.cy).toFixed(2)} ${toSx(sg.x2).toFixed(2)} ${toSy(sg.y2).toFixed(2)}`;
          } else if (sg.type === 'cubic') {
            d += ` C ${toSx(sg.c1x).toFixed(2)} ${toSy(sg.c1y).toFixed(2)} ${toSx(sg.c2x).toFixed(2)} ${toSy(sg.c2y).toFixed(2)} ${toSx(sg.x2).toFixed(2)} ${toSy(sg.y2).toFixed(2)}`;
          }
        });
        if (p.closed) d += ' Z';
        el.setAttribute('d', d);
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
      } else if (p.type === 'circle' || p.type === 'node_circle') {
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
        if (p.shapeId) {
          el.setAttribute('data-shape-id', p.shapeId);
          el.setAttribute('data-pad-px', String(p.padPx || 2));
          el.setAttribute('data-min-r', String(p.minRPx || rad));
        }
      } else if (p.type === 'node_rect') {
        el = document.createElementNS(ns, 'rect');
        const cx = toSx(p.cx), cy = toSy(p.cy);
        el.setAttribute('x', (cx - p.wPx / 2).toFixed(2));
        el.setAttribute('y', (cy - p.hPx / 2).toFixed(2));
        el.setAttribute('width', p.wPx.toFixed(2));
        el.setAttribute('height', p.hPx.toFixed(2));
        if (p.roundedCorners) {
          el.setAttribute('rx', p.roundedCorners);
          el.setAttribute('ry', p.roundedCorners);
        }
        el.setAttribute('stroke', p.stroke || 'none');
        el.setAttribute('fill', p.fill || 'none');
        el.setAttribute('stroke-width', p.strokeWidth || 1.4);
        if (p.fillOpacity < 1) el.setAttribute('fill-opacity', p.fillOpacity);
        if (p.shapeId) {
          el.setAttribute('data-shape-id', p.shapeId);
          el.setAttribute('data-cx', cx.toFixed(2));
          el.setAttribute('data-cy', cy.toFixed(2));
          el.setAttribute('data-pad-px', String(p.padPx || 3));
        }
      } else if (p.type === 'polyline') {
        el = document.createElementNS(ns, 'polyline');
        el.setAttribute('points', p.pts.map(pt => `${toSx(pt.x).toFixed(2)},${toSy(pt.y).toFixed(2)}`).join(' '));
        applyStrokeFill(el, p.st);
      }
      if (el && p.clipRect) {
        el.setAttribute('clip-path', `url(#${getClipId(p.clipRect)})`);
      }
      return el;
    }

    const gDraw = document.createElementNS(ns, 'g');
    gDraw.setAttribute('class', 'tikz-layer-draw');
    for (const p of drawPrimitives) {
      const el = buildSvgEl(p);
      if (el) gDraw.appendChild(el);
    }
    svg.appendChild(gDraw);

    const gNodes = document.createElementNS(ns, 'g');
    gNodes.setAttribute('class', 'tikz-layer-nodes');
    for (const p of nodePrimitives) {
      const el = buildSvgEl(p);
      if (el) gNodes.appendChild(el);
    }
    svg.appendChild(gNodes);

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
      span.dataset.pxX = pxX.toFixed(2);
      span.dataset.pxY = pxY.toFixed(2);
      if (l.fontSizePx) span.style.fontSize = l.fontSizePx + 'px';
      if (l.bold) span.style.fontWeight = '600';
      if (l.color) span.style.color = l.color;
      if (l.bgColor) {
        span.style.background = l.bgColor;
        span.style.padding = '0px 3px';
        span.style.borderRadius = '3px';
      }
      if (l.align) span.style.textAlign = l.align;
      if (l.maxWidthPx) {
        span.style.width = l.maxWidthPx.toFixed(1) + 'px';
        span.style.whiteSpace = 'normal';
      }
      if (l.extraOffsetPx) span.style.setProperty('--tkz-pad', (4 + l.extraOffsetPx) + 'px');
      if (l.rotateDeg) {
        span.style.transform = `translate(-50%, -50%) rotate(${l.rotateDeg.toFixed(1)}deg)`;
      }
      if (l.shapeId) span.dataset.forShape = l.shapeId;
      span.innerHTML = l.html;
      if (renderMathInEl) renderMathInEl(span);
      overlay.appendChild(span);
    }
    stage.appendChild(overlay);
    wrap.appendChild(stage);

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => fitStage(wrap));
    }
    return wrap;
  }

  function fitStage(wrap) {
    if (!wrap || !wrap.isConnected) return;
    const stage = wrap.querySelector('.tikz-stage');
    const svg = wrap.querySelector('.tikz-svg');
    if (!stage || !svg) return;

    // 1. Fit node shapes around their measured rendered labels
    const labeledSpans = stage.querySelectorAll('.tikz-label[data-for-shape]');
    labeledSpans.forEach(span => {
      const sid = span.dataset.forShape;
      const shapeEl = svg.querySelector(`[data-shape-id="${sid}"]`);
      if (!shapeEl) return;
      const w = span.offsetWidth;
      const h = span.offsetHeight;
      if (w < 1 || h < 1) return;
      const pad = parseFloat(shapeEl.getAttribute('data-pad-px') || '2.5');
      if (shapeEl.tagName === 'circle') {
        const minR = parseFloat(shapeEl.getAttribute('data-min-r') || '6');
        const fitR = Math.max(minR, Math.hypot(w / 2, h / 2) + pad);
        shapeEl.setAttribute('r', fitR.toFixed(2));
      } else if (shapeEl.tagName === 'rect') {
        const cx = parseFloat(shapeEl.getAttribute('data-cx') || '0');
        const cy = parseFloat(shapeEl.getAttribute('data-cy') || '0');
        const rw = Math.max(16, w + pad * 2 + 4);
        const rh = Math.max(16, h + pad * 2);
        shapeEl.setAttribute('x', (cx - rw / 2).toFixed(2));
        shapeEl.setAttribute('y', (cy - rh / 2).toFixed(2));
        shapeEl.setAttribute('width', rw.toFixed(2));
        shapeEl.setAttribute('height', rh.toFixed(2));
      }
    });

    // 2. Expand stage + viewBox if any label or resized node shape extends past stage bounds
    const sr = stage.getBoundingClientRect();
    if (sr.width < 1 || sr.height < 1) return;
    const margin = 10;
    let extraL = 0, extraR = 0, extraT = 0, extraB = 0;

    stage.querySelectorAll('.tikz-label').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width < 0.5 || r.height < 0.5) return;
      if (r.left < sr.left + margin) extraL = Math.max(extraL, (sr.left + margin) - r.left);
      if (r.right > sr.right - margin) extraR = Math.max(extraR, r.right - (sr.right - margin));
      if (r.top < sr.top + margin) extraT = Math.max(extraT, (sr.top + margin) - r.top);
      if (r.bottom > sr.bottom - margin) extraB = Math.max(extraB, r.bottom - (sr.bottom - margin));
    });

    if (extraL > 0.5 || extraR > 0.5 || extraT > 0.5 || extraB > 0.5) {
      const oldVbX = parseFloat(stage.dataset.vbX || '0');
      const oldVbY = parseFloat(stage.dataset.vbY || '0');
      const oldVbW = parseFloat(stage.dataset.vbW || String(sr.width));
      const oldVbH = parseFloat(stage.dataset.vbH || String(sr.height));

      const newVbX = oldVbX - extraL;
      const newVbY = oldVbY - extraT;
      const newVbW = oldVbW + extraL + extraR;
      const newVbH = oldVbH + extraT + extraB;

      stage.dataset.vbX = newVbX.toFixed(2);
      stage.dataset.vbY = newVbY.toFixed(2);
      stage.dataset.vbW = newVbW.toFixed(2);
      stage.dataset.vbH = newVbH.toFixed(2);

      stage.style.width = newVbW.toFixed(1) + 'px';
      stage.style.height = newVbH.toFixed(1) + 'px';
      svg.setAttribute('viewBox', `${newVbX.toFixed(2)} ${newVbY.toFixed(2)} ${newVbW.toFixed(2)} ${newVbH.toFixed(2)}`);

      if (extraL > 0.5 || extraT > 0.5) {
        stage.querySelectorAll('.tikz-label').forEach(el => {
          const ox = parseFloat(el.dataset.pxX || '0') + extraL;
          const oy = parseFloat(el.dataset.pxY || '0') + extraT;
          el.dataset.pxX = ox.toFixed(2);
          el.dataset.pxY = oy.toFixed(2);
          el.style.left = ox.toFixed(1) + 'px';
          el.style.top = oy.toFixed(1) + 'px';
        });
      }
    }
  }

  global.Tikz2Svg = { render: renderTikz, fit: fitStage };
})(window);
