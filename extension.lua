-- Typeset the grey boxes of the Markdown sources as the shaded LaTeX
-- environment `kiegeszites` (defined in header.tex). Two div classes map to
-- it:
--   ::: kiegeszites   textbooks: proofs that were not given in the lecture
--   ::: elmelet       solutions: the theory recap explaining why a solution
--                     works
-- Other output formats keep the plain div.
--
-- Also rewrite relative sibling chapter links (`./...md#<viewer-slug>`) in
-- concatenated textbooks into internal LaTeX `#<pandoc-id>` hyperlinks so the
-- same Markdown links work both in the web viewer (per-chapter files) and in
-- the compiled PDFs.
local shaded = { kiegeszites = true, elmelet = true }

local UTF8_ASCII = {
  ['á'] = 'a', ['Á'] = 'a', ['à'] = 'a', ['À'] = 'a', ['â'] = 'a', ['Â'] = 'a', ['ä'] = 'a', ['Ä'] = 'a',
  ['é'] = 'e', ['É'] = 'e', ['è'] = 'e', ['È'] = 'e', ['ê'] = 'e', ['Ê'] = 'e', ['ë'] = 'e', ['Ë'] = 'e',
  ['í'] = 'i', ['Í'] = 'i', ['ì'] = 'i', ['Ì'] = 'i', ['î'] = 'i', ['Î'] = 'i', ['ï'] = 'i', ['Ï'] = 'i',
  ['ó'] = 'o', ['Ó'] = 'o', ['ò'] = 'o', ['Ò'] = 'o', ['ô'] = 'o', ['Ô'] = 'o', ['ö'] = 'o', ['Ö'] = 'o', ['ő'] = 'o', ['Ő'] = 'o',
  ['ú'] = 'u', ['Ú'] = 'u', ['ù'] = 'u', ['Ù'] = 'u', ['û'] = 'u', ['Û'] = 'u', ['ü'] = 'u', ['Ü'] = 'u', ['ű'] = 'u', ['Ű'] = 'u',
  ['ℕ'] = 'n', ['ℤ'] = 'z', ['ℚ'] = 'q', ['ℝ'] = 'r', ['ℂ'] = 'c',
  ['ₙ'] = 'n',
}

local MATH_KEEP_CMD = {
  ln = true, log = true, sin = true, cos = true, tan = true, tg = true, ctg = true,
  arcsin = true, arccos = true, arctan = true, sh = true, ch = true, th = true, cth = true,
  lim = true, sup = true, inf = true, max = true, min = true, det = true, deg = true,
  gcd = true, lnko = true, lkkt = true,
}

local function math_to_plain(tex)
  local s = tex
  s = s:gsub('\\mathbb{(.-)}', '%1')
  s = s:gsub('\\mathrm{(.-)}', '%1')
  s = s:gsub('\\mathbf{(.-)}', '%1')
  s = s:gsub('\\mathcal{(.-)}', '%1')
  s = s:gsub('\\operatorname{(.-)}', '%1')
  s = s:gsub('\\text{(.-)}', '%1')
  s = s:gsub('\\([A-Za-z]+)', function(cmd)
    if MATH_KEEP_CMD[cmd] then return cmd end
    return ' '
  end)
  s = s:gsub('[{}^_\\]', '')
  return s
end

local CONTAINER_INLINES = {
  Emph = true, Strong = true, Quoted = true, Span = true,
  SmallCaps = true, Subscript = true, Superscript = true,
  Strikeout = true, Underline = true, Link = true,
}

local function inlines_to_plain(inlines)
  local parts = {}
  for _, el in ipairs(inlines) do
    local t = el.t
    if t == 'Str' or t == 'Code' then
      parts[#parts + 1] = el.text
    elseif t == 'Space' or t == 'SoftBreak' or t == 'LineBreak' then
      parts[#parts + 1] = ' '
    elseif t == 'Math' then
      parts[#parts + 1] = math_to_plain(el.text)
    elseif CONTAINER_INLINES[t] and el.content then
      parts[#parts + 1] = inlines_to_plain(el.content)
    end
  end
  return table.concat(parts)
end

local function slugify_viewer(text)
  local out = {}
  local i = 1
  local len = #text
  while i <= len do
    local b = text:byte(i)
    if b < 128 then
      out[#out + 1] = text:sub(i, i):lower()
      i = i + 1
    else
      local seq_len = (b >= 240 and 4) or (b >= 224 and 3) or (b >= 192 and 2) or 1
      local ch = text:sub(i, i + seq_len - 1)
      out[#out + 1] = UTF8_ASCII[ch] or '-'
      i = i + seq_len
    end
  end
  local s = table.concat(out)
  s = s:gsub('[^a-z0-9]+', '-')
  s = s:gsub('^-+', ''):gsub('-+$', '')
  if #s > 64 then
    s = s:sub(1, 64):gsub('-+$', '')
  end
  if s == '' then return 'section' end
  return s
end

local function url_decode(s)
  return (s:gsub('%%(%x%x)', function(hex)
    return string.char(tonumber(hex, 16))
  end))
end

local slug_to_id = {}
local base_counts = {}

local function collect_header(el)
  if not FORMAT:match('latex') or el.level > 3 then
    return nil
  end
  local base = slugify_viewer(inlines_to_plain(el.content))
  local count = (base_counts[base] or 0) + 1
  base_counts[base] = count
  local slug = (count == 1) and base or (base .. '-' .. tostring(count))
  if el.identifier and el.identifier ~= '' then
    if not slug_to_id[slug] then
      slug_to_id[slug] = el.identifier
    end
  end
  return nil
end

local function convert_div(el)
  if not FORMAT:match('latex') then
    return nil
  end
  for _, class in ipairs(el.classes) do
    if shaded[class] then
      table.insert(el.content, 1, pandoc.RawBlock('latex', '\\begin{kiegeszites}'))
      table.insert(el.content, pandoc.RawBlock('latex', '\\end{kiegeszites}'))
      return el.content
    end
  end
end

local function rewrite_link(el)
  if not FORMAT:match('latex') then
    return nil
  end
  local frag = el.target:match('^%./.-%.md#(.+)$')
  if frag then
    local decoded = url_decode(frag)
    local target_id = slug_to_id[decoded] or slug_to_id[slugify_viewer(decoded)]
    if target_id then
      el.target = '#' .. target_id
      return el
    end
  end
  return nil
end

return {
  { Header = collect_header },
  { Div = convert_div, Link = rewrite_link },
}
