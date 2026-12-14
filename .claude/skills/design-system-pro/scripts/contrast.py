#!/usr/bin/env python3
"""WCAG 2.x contrast ratio for any color pairs. Ships with the skill so it works outside this repo.

  python3 scripts/contrast.py "#FFFFFF" "#0B5FFF"            # one pair
  python3 scripts/contrast.py "#FFFFFF,#0B5FFF" "#020617,#60A5FA"  # several pairs

Prints the ratio and which targets it meets: 4.5 (text), 3.0 (large text, UI boundaries, icons, focus).
"""
import sys


def luminance(hexv):
    h = hexv.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    chans = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    chans = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in chans]
    return 0.2126 * chans[0] + 0.7152 * chans[1] + 0.0722 * chans[2]


def ratio(a, b):
    hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def main(args):
    if len(args) == 2 and "," not in args[0]:
        pairs = [(args[0], args[1])]
    else:
        pairs = [tuple(p.split(",")) for p in args]
    if not pairs or any(len(p) != 2 for p in pairs):
        print(__doc__)
        return 2
    for fg, bg in pairs:
        r = ratio(fg, bg)
        met = "text 4.5 PASS" if r >= 4.5 else ("large text / UI 3.0 PASS, text FAIL" if r >= 3 else "FAIL all")
        print(f"{fg} on {bg}: {r:.2f}:1  {met}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
