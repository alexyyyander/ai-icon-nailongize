#!/usr/bin/env python3
"""Generate a smooth SVG path for a trefoil / ring knot pose.

Usage:
  python3 trefoil.py                # print the full knot path
  python3 trefoil.py --scale 23.5 --cx 128 --cy 152 --width 33
  python3 trefoil.py --bridges      # also print over-strand bridge segments

The curve is x = sin t + 2 sin 2t, y = cos t - 2 cos 2t, sampled and converted
from Catmull-Rom to cubic Bezier so the stroke reads smoothly at icon sizes.
"""

import argparse
import math


def point(t, scale, cx, cy):
    x = math.sin(t) + 2 * math.sin(2 * t)
    y = math.cos(t) - 2 * math.cos(2 * t)
    return cx + x * scale, cy - y * scale


def catmull_rom(ts, scale, cx, cy, closed=True):
    pts = [point(t, scale, cx, cy) for t in ts]
    n = len(pts)
    d = [f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"]
    for i in range(n - 1):
        p0 = pts[i - 1] if i > 0 else (pts[-1] if closed else pts[0])
        p1, p2 = pts[i], pts[i + 1]
        p3 = pts[i + 2] if i + 2 < n else (pts[0] if closed else pts[-1])
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(
            f"C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}"
        )
    return " ".join(d)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--samples", type=int, default=180)
    ap.add_argument("--scale", type=float, default=23.5)
    ap.add_argument("--cx", type=float, default=128)
    ap.add_argument("--cy", type=float, default=152)
    ap.add_argument("--bridges", action="store_true")
    ap.add_argument(
        "--bridge-width",
        type=float,
        default=0.42,
        help="half-length of each over-strand segment, in radians",
    )
    args = ap.parse_args()

    full = [2 * math.pi * i / args.samples for i in range(args.samples + 1)]
    print(catmull_rom(full, args.scale, args.cx, args.cy))

    if args.bridges:
        # The trefoil crosses itself at t ≈ 0.26/3.93, 1.83/4.45, 2.36/6.00.
        # Drawing the second strand of each pair "on top" keeps the weave readable.
        for center in (3.93, 4.45, 6.00):
            seg = [
                center - args.bridge_width + 2 * args.bridge_width * k / 12
                for k in range(13)
            ]
            print(catmull_rom(seg, args.scale, args.cx, args.cy, closed=False))


if __name__ == "__main__":
    main()
