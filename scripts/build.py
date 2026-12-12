# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "brotli==1.2.0",
#     "fonttools==4.61.1",
# ]
# ///

"""從正式頁面收集字元，產生芫荽子集後重新建置網站。"""

import argparse
import subprocess
from html import unescape
from pathlib import Path
from tempfile import TemporaryDirectory

from fontTools import subset
from fontTools.ttLib import TTFont

SOURCE = Path("assets/fonts/Iansui.ttf")
WEBFONT = Path("assets/fonts/Iansui.woff2")


def make_font(site: Path) -> None:
    # 同時涵蓋模板、HTML 字元參照和標點，並保留所有基本可列印 ASCII。
    chars = set(range(32, 127))
    for page in site.rglob("*.html"):
        chars.update(map(ord, unescape(page.read_text(encoding="utf-8"))))

    options = subset.Options()
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=chars)
    with TTFont(SOURCE, recalcTimestamp=False) as font:
        expected = chars.intersection(font.getBestCmap())
        subsetter.subset(font)
        font.flavor = "woff2"
        font.save(WEBFONT)

    with TTFont(WEBFONT) as font:
        missing = expected.difference(font.getBestCmap())
        if missing:
            raise ValueError(f"字型子集缺少 {len(missing)} 個原始字型支援的字元")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--baseURL")
    parser.add_argument("--destination", default="public")
    args = parser.parse_args()
    command = ["hugo", "--minify"]
    if args.baseURL:
        command.extend(["--baseURL", args.baseURL])

    with TemporaryDirectory() as preview:
        subprocess.run([*command, "--destination", preview], check=True)
        WEBFONT.touch(exist_ok=False)
        try:
            make_font(Path(preview))
            subprocess.run([*command, "--destination", args.destination], check=True)
        finally:
            WEBFONT.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
