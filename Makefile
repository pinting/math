# Build course materials:
#   make                          concat + render all sizes (a4, a5, a6)
#   make concat                   join chapter/exercise Markdowns per document
#   make render                   render changed Markdowns to PDF (out/<size>/)
#   make render FILE="path.md"    render a single Markdown file
#   make a4 | a5 | a6             render only one paper size
#   make clean                    remove out/

PANDOC     ?= pandoc
PDF_ENGINE ?= xelatex
SIZES      ?= a4 a5 a6
HASHES     := hashes.csv

GEOMETRY_a4 ?= a4paper,top=16mm,bottom=18mm,left=16mm,right=16mm,footskip=8mm
GEOMETRY_a5 ?= a5paper,top=11mm,bottom=13mm,left=11mm,right=11mm,footskip=6mm
GEOMETRY_a6 ?= a6paper,top=8mm,bottom=9mm,left=8mm,right=8mm,footskip=4.5mm

# Newer FreeFont releases (e.g. on Ubuntu) split accented letters into a base
# glyph and a combining accent, which breaks searching and copying in the PDF;
# turning off `ccmp` keeps the precomposed glyphs.
FONT_OPTIONS := RawFeature=-ccmp

PANDOC_FLAGS = \
  --pdf-engine=$(PDF_ENGINE) \
  --toc --toc-depth=2 -V toc-title=Tartalomjegyzék \
  -V documentclass=extarticle -V fontsize=11pt \
  -V mainfont=FreeSerif -V sansfont=FreeSans -V monofont=FreeMono \
  -V mainfontoptions=$(FONT_OPTIONS) -V sansfontoptions=$(FONT_OPTIONS) -V monofontoptions=$(FONT_OPTIONS) \
  -V colorlinks=false \
  -H header.tex --lua-filter=extension.lua

.PHONY: all concat render clean a4 a5 a6

all: concat render

a4 a5 a6:
	@$(MAKE) render SIZES=$@

concat:
	@find . -mindepth 2 -maxdepth 3 \
	  \( -path './*/Gyakorlat/*' -o -path './*/Gyakorlófeladatok/*' -o -path './*/Jegyzet' -o -path './*/Jegyzet/*' \) \
	  -not -path './experimental' -not -path './experimental/*' \
	  -type d | LC_ALL=C sort -V | while IFS= read -r dir; do \
	  dir="$${dir#./}"; \
	  [ -n "$$(find "$$dir" -maxdepth 1 -name '*.md' -not -name 'index.md' 2>/dev/null)" ] || continue; \
	  subj="$${dir%%/*}"; rest="$${dir#*/}"; kind="$${rest%%/*}"; folder="$${rest##*/}"; \
	  if [ "$$rest" = "$$kind" ]; then \
	    target="$$subj/$$subj $$kind.md"; \
	  elif [ "$$kind" = "Gyakorlat" ] || [ "$$kind" = "Gyakorlófeladatok" ]; then \
	    target="$$subj/$$subj $$kind $$folder.md"; \
	  else \
	    target="$$subj/$$folder $$kind.md"; \
	  fi; \
	  echo "==> $$target"; \
	  { printf '<!-- Generated file, do not edit! Source: %s/, regenerate with: make concat -->\n\n' "$$dir"; \
	    find "$$dir" -maxdepth 1 -name '*.md' -not -name 'index.md' -print0 | LC_ALL=C sort -zV \
	    | xargs -0 awk 'FNR == 1 && NR != 1 { print "" } { print }'; \
	  } > "$$target"; \
	done

render:
	@[ -s "$(HASHES)" ] || printf 'size,file,sha256\n' > "$(HASHES)"; \
	for size in $(SIZES); do \
	  case "$$size" in \
	    a4) geom="$(GEOMETRY_a4)" ;; \
	    a5) geom="$(GEOMETRY_a5)" ;; \
	    a6) geom="$(GEOMETRY_a6)" ;; \
	    *)  geom="$${size}paper" ;; \
	  esac; \
	  if [ -n "$(FILE)" ]; then \
	    printf '%s\n' "$(FILE)"; \
	  else \
	    find . -mindepth 2 -maxdepth 2 -name '*.md' -not -name 'index.md' -not -path './.*' -not -path './out/*' -not -path './experimental/*' | LC_ALL=C sort -V; \
	  fi | while IFS= read -r src; do \
	    src="$${src#./}"; \
	    dest="out/$$size/$${src%.md}.pdf"; \
	    hash="$$(sha256sum "$$src" | awk '{print $$1}')"; \
	    prev="$$(awk -F',' -v s="$$size" -v f="$$src" 'NR > 1 && $$1 == s && $$2 == f {print $$3}' "$(HASHES)")"; \
	    if [ -z "$(FILE)" ] && [ -f "$$dest" ] && [ "$$prev" = "$$hash" ]; then \
	      echo "==> SKIP (unchanged) $$dest"; \
	      continue; \
	    fi; \
	    echo "==> $$dest"; \
	    mkdir -p "$$(dirname "$$dest")"; \
	    $(PANDOC) "$$src" -o "$$dest" \
	      --resource-path="$$(dirname "$$src")" \
	      -V title-meta="$$(basename "$$src" .md)" \
	      -V geometry:"$$geom" \
	      $(PANDOC_FLAGS) || exit 1; \
	    { printf 'size,file,sha256\n'; \
	      { awk -F',' -v s="$$size" -v f="$$src" 'NR > 1 && !($$1 == s && $$2 == f)' "$(HASHES)"; \
	        printf '%s,%s,%s\n' "$$size" "$$src" "$$hash"; \
	      } | LC_ALL=C sort; \
	    } > "$(HASHES).tmp"; \
	    mv "$(HASHES).tmp" "$(HASHES)"; \
	  done || exit 1; \
	done

clean:
	rm -rf out
