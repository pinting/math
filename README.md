# Mathematics Lecture Notes / Matematika Jegyzetgyűjtemény

> **[pinting.github.io/math](https://pinting.github.io/math)**

University mathematics lecture notes, problem sets with solutions, interactive algorithms and printable PDFs (A4 / A5 / A6) - written in Hungarian.

- **Kombinatorika 1** — Combinatorics 1
- **Algebra és számelmélet** — Algebra and Number Theory
- **Analízis 1** — Real Analysis 1

## Build

Install the required dependencies (Arch Linux) and build the PDFs with `make`.

```bash
sudo pacman -S \
  pandoc-cli \
  texlive-basic \
  texlive-latex \
  texlive-latexrecommended \
  texlive-latexextra \
  texlive-xetex \
  texlive-pictures \
  texlive-fontsrecommended \
  texlive-fontsextra \
  texlive-science \
  gnu-free-fonts

make                          # Build all PDFs (A4, A5, A6) into out/
# make a4                     # Render only one paper size (a4, a5 or a6)
# make render FILE="path.md"  # Render a single Markdown file
# make clean                  # Remove generated PDFs in out/
```

## Contributing

Contributions are welcome! Feel free to open an issue, submit a pull request!

Reach out via [email](mailto:astameteo@posteo.net) for corrections, improvements or requests!
