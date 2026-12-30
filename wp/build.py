# -*- coding: utf-8 -*-
"""
Build the WordPress plugin from the standalone app.

The standalone app declares ~140 names at script top level (render, State,
toast, app, canvas, $ …). On a WordPress page carrying jQuery and other
plugins those would collide, so every file is concatenated into ONE closure
per surface. Inside a single closure the cross-file references still resolve
exactly as they do across script tags, and nothing leaks except the namespace.

    python wp/build.py
"""
import io, os, re, json, shutil, pathlib, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
WP = ROOT / "wp"
SLUG = "navibutech-print-studio"
OUT = WP / SLUG
VERSION = "1.0.0"


def read(name):
    return io.open(ROOT / name, encoding="utf-8").read()


def body_html(filename, drop_scripts=True):
    """Pull the <body> contents out of a standalone page."""
    html = read(filename)
    m = re.search(r"<body[^>]*>(.*)</body>", html, re.S)
    inner = m.group(1)
    if drop_scripts:
        inner = re.sub(r"<script\b[^>]*>.*?</script>", "", inner, flags=re.S)
    return inner.strip()


def bundle(files, namespace_exports):
    """Wrap several source files in one closure."""
    parts = [
        "/* NaviBuTech Print Studio — generated bundle. Edit the sources, not this. */",
        "(function () {",
        "'use strict';",
    ]
    for f in files:
        parts.append(f"\n/* ==================== {f} ==================== */")
        src = read(f)
        # the standalone files publish themselves onto window; inside the bundle
        # the namespace object is the only thing that should escape
        src = src.replace(
            "if (typeof window !== 'undefined') window.StudioConfig = StudioConfig;", "")

        # Under WordPress the markup must be mounted and the settings fetched
        # BEFORE the app boots, so each auto-boot becomes an explicit entry
        # point that nbps-wp.js calls when it is ready. Standalone is unchanged.
        src = src.replace(
            "document.addEventListener('DOMContentLoaded', boot);",
            "window.NBPS = window.NBPS || {}; window.NBPS.bootStudio = boot;\n"
            "if (!window.NBPS_BOOT) document.addEventListener('DOMContentLoaded', boot);")
        src = src.replace(
            "  document.addEventListener('DOMContentLoaded', init);",
            "  window.NBPS = window.NBPS || {}; window.NBPS.bootAdmin = init;\n"
            "  if (!window.NBPS_BOOT) document.addEventListener('DOMContentLoaded', init);")
        src = src.replace(
            "  if (document.readyState === 'loading') {\n"
            "    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 40));\n"
            "  } else {\n"
            "    setTimeout(init, 40);\n"
            "  }",
            "  window.NBPS = window.NBPS || {}; window.NBPS.bootStudioConfig = init;\n"
            "  if (!window.NBPS_BOOT) {\n"
            "    if (document.readyState === 'loading') {\n"
            "      document.addEventListener('DOMContentLoaded', () => setTimeout(init, 40));\n"
            "    } else { setTimeout(init, 40); }\n"
            "  }")
        parts.append(src)
    parts.append("\n/* ==================== namespace ==================== */")
    parts.append("window.NBPS = window.NBPS || {};")
    for name in namespace_exports:
        parts.append(f"try {{ window.NBPS.{name} = {name}; }} catch (e) {{}}")
    parts.append("})();")
    return "\n".join(parts)


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "assets" / "js").mkdir(parents=True)
    (OUT / "assets" / "css").mkdir(parents=True)

    # ---------------------------------------------------------------- markup
    markup = (
        "/* Markup for both surfaces, so the PHP side only has to echo a mount point.\n"
        "   This file also does the mounting, because it loads BEFORE the app bundle\n"
        "   and the app reads nodes such as #stageCanvas at the top level. */\n"
        "(function () {\n"
        "window.NBPS_MARKUP = {\n"
        f"  studio: {json.dumps(body_html('index.html'))},\n"
        f"  admin: {json.dumps(body_html('admin.html'))}\n"
        "};\n"
        "var root = document.getElementById('nbps-admin-root')\n"
        "        || document.getElementById('nbps-studio-root');\n"
        "if (root && !root.innerHTML.trim()) {\n"
        "  root.innerHTML = root.id === 'nbps-admin-root'\n"
        "    ? window.NBPS_MARKUP.admin : window.NBPS_MARKUP.studio;\n"
        "}\n"
        "})();\n"
    )
    (OUT / "assets" / "js" / "nbps-markup.js").write_text(markup, encoding="utf-8")

    # ---------------------------------------------------------------- bundles
    studio_files = ["data.js", "engine.js", "config.js", "app.js", "studio-boot.js"]
    admin_files = ["data.js", "engine.js", "config.js", "admin.js"]
    exports = ["StudioConfig", "PRODUCTS", "TEMPLATES", "CLIPART", "FONTS", "SWATCHES"]

    (OUT / "assets" / "js" / "nbps-studio.js").write_text(
        bundle(studio_files, exports), encoding="utf-8")
    (OUT / "assets" / "js" / "nbps-admin.js").write_text(
        bundle(admin_files, exports), encoding="utf-8")

    # ---------------------------------------------------------------- styles
    shutil.copy(ROOT / "styles.css", OUT / "assets" / "css" / "nbps-studio.css")
    shutil.copy(ROOT / "admin.css", OUT / "assets" / "css" / "nbps-admin.css")

    # -------------------------------------------------------------- boot glue
    shutil.copy(WP / "src" / "nbps-wp.js", OUT / "assets" / "js" / "nbps-wp.js")

    # ------------------------------------------------------------------- php
    shutil.copy(WP / "src" / "navibutech-print-studio.php", OUT / f"{SLUG}.php")
    shutil.copy(WP / "src" / "readme.txt", OUT / "readme.txt")

    # ------------------------------------------------------------------- zip
    zip_path = WP / f"{SLUG}-{VERSION}.zip"
    if zip_path.exists():
        zip_path.unlink()
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for path in OUT.rglob("*"):
            if path.is_file():
                z.write(path, path.relative_to(OUT.parent))

    total = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print(f"built {SLUG} v{VERSION}")
    for p in sorted(OUT.rglob("*")):
        if p.is_file():
            print(f"  {p.relative_to(OUT)}  {p.stat().st_size/1024:.0f} KB")
    print(f"\ntotal {total/1024:.0f} KB → {zip_path.name}")


if __name__ == "__main__":
    main()
