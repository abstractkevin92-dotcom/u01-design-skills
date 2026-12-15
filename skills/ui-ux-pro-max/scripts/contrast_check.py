#!/usr/bin/env python3
"""WCAG コントラスト比の実測（hex ペア）。

使い方:
  python scripts/contrast_check.py "#16211F" "#FBFAF6"
  python scripts/contrast_check.py "#16211F" "#FBFAF6" "本文/背景"
  python scripts/contrast_check.py --pairs "#0E5A50 #FFFFFF ボタン" "#56645F #FBFAF6 補助文字"

終了コード: 4.5 未満のペアがあれば 1（通常サイズの本文基準）。
大きい文字（18.66px以上の太字、または24px以上）だけなら 3.0 が基準。
"""

from __future__ import annotations

import sys


def relative_luminance(hex_color: str) -> float:
    h = hex_color.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        raise ValueError(f"invalid hex color: {hex_color!r}")
    r, g, b = (int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))

    def linearize(c: float) -> float:
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)


def contrast_ratio(foreground: str, background: str) -> float:
    a = relative_luminance(foreground)
    b = relative_luminance(background)
    hi, lo = max(a, b), min(a, b)
    return (hi + 0.05) / (lo + 0.05)


def parse_pairs(argv: list[str]) -> list[tuple[str, str, str]]:
    if "--pairs" in argv:
        specs = argv[argv.index("--pairs") + 1 :]
        pairs = []
        for spec in specs:
            parts = spec.split()
            if len(parts) < 2:
                print(f"skip (need fg and bg): {spec!r}")
                continue
            pairs.append((parts[0], parts[1], " ".join(parts[2:]) or "-"))
        return pairs
    if len(argv) < 2:
        return []
    return [(argv[0], argv[1], argv[2] if len(argv) > 2 else "-")]


def main(argv: list[str]) -> int:
    pairs = parse_pairs(argv)
    if not pairs:
        print(__doc__)
        return 2

    failed = False
    for fg, bg, label in pairs:
        ratio = contrast_ratio(fg, bg)
        ok = ratio >= 4.5
        failed = failed or not ok
        verdict = "OK" if ok else "LOW(<4.5)"
        print(f"{label}: {ratio:.2f}  {verdict}  {fg} on {bg}")

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
