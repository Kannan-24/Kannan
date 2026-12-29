#!/usr/bin/env python3
"""Turn public/Kannan_Resume.pdf into the page images shown in the Resume section.

Run this after replacing the PDF:  npm run resume:preview
Needs pdftoppm (poppler-utils) and Pillow.
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "public" / "Kannan_Resume.pdf"
OUT = ROOT / "src" / "assets" / "resume"
WIDTH = 1400

OUT.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(
        ["pdftoppm", "-png", "-scale-to-x", str(WIDTH), "-scale-to-y", "-1", str(PDF), f"{tmp}/page"],
        check=True,
    )
    pages = sorted(Path(tmp).glob("page-*.png"))
    for old in OUT.glob("page-*.webp"):
        old.unlink()
    for number, path in enumerate(pages, 1):
        page = Image.open(path).convert("RGB")
        # Trim the empty space under the content, keeping a normal margin.
        bottom = ImageOps.invert(page.convert("L")).getbbox()[3]
        page = page.crop((0, 0, page.width, min(page.height, bottom + 80)))
        target = OUT / f"page-{number:02d}.webp"
        page.save(target, quality=82, method=6)
        print(f"{target.relative_to(ROOT)}  {page.width}x{page.height}  {target.stat().st_size // 1024} kB")
