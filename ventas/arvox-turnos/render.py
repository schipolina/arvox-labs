# Exporta arvox-turnos-ventas.html a Arvox-Turnos.pdf con Chrome headless (Playwright).
import pathlib, sys
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).resolve().parent
chrome = sys.argv[1] if len(sys.argv) > 1 else None
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 720})
    pg.goto((here / "arvox-turnos-ventas.html").as_uri(), wait_until="networkidle")
    pg.evaluate("document.fonts.ready")
    pg.pdf(path=str(here / "Arvox-Turnos.pdf"), width="1280px", height="720px", print_background=True, prefer_css_page_size=True)
    b.close()
