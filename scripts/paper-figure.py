"""Extract the first figure of a paper PDF as a PNG.

Strategy: find the first page whose text contains a "Figure 1" / "Fig. 1" caption,
take the caption's bounding box, then collect every image and vector drawing on that
page that sits above the caption and overlaps it horizontally; render the union of
those boxes. Falls back to the largest embedded image on the first three pages.

usage: python scripts/paper-figure.py <in.pdf> <out.png> [images]
  (needs PyMuPDF: pip install pymupdf; pass "images" to anchor on embedded raster images
   when the automatic region picks up surrounding text)
"""
import re
import sys

import fitz

CAPTION = re.compile(r"^\s*(Figure|Fig\.?)\s*1\s*[:.–—|]", re.I)


def caption_box(page):
    for b in page.get_text("blocks"):
        x0, y0, x1, y1, text = b[:5]
        if CAPTION.match(text):
            return fitz.Rect(x0, y0, x1, y1)
    return None


def graphics_boxes(page):
    boxes = []
    for info in page.get_image_info():
        r = fitz.Rect(info["bbox"])
        if r.width > 20 and r.height > 20:
            boxes.append(r)
    for d in page.get_drawings():
        r = d.get("rect")
        if r and r.width > 2 and r.height > 2 and r.width < page.rect.width * 0.98:
            boxes.append(fitz.Rect(r))
    return boxes


def text_boxes(page):
    return [fitz.Rect(b[:4]) for b in page.get_text("blocks") if b[4].strip()]


def figure_region(page, cap, images_only=False):
    # column span of the caption (figure usually spans the same column(s))
    W = page.rect.width
    two_col = cap.width < W * 0.55
    col_x0, col_x1 = (cap.x0 - 10, cap.x1 + 10) if two_col else (page.rect.x0 + 20, page.rect.x1 - 20)
    region = fitz.Rect(col_x0, cap.y0, col_x1, cap.y0)
    cand = [r for r in graphics_boxes(page) if r.y1 <= cap.y0 + 4 and r.x1 > col_x0 and r.x0 < col_x1]
    if not cand:
        return None
    # walk upward from the caption, merging boxes until a vertical gap with body text appears
    if images_only:
        # anchor on embedded raster images; add drawings that share their vertical span
        imgs = [fitz.Rect(i["bbox"]) for i in page.get_image_info() if i["bbox"][3] <= cap.y0 + 4 and i["bbox"][2] > col_x0 and i["bbox"][0] < col_x1]
        if not imgs:
            return None
        for r in imgs:
            region |= r
        for r in cand:
            if r.y0 >= region.y0 - 5:
                region |= r
        region.x0, region.x1 = max(region.x0, col_x0), min(region.x1, col_x1)
        region.y1 = cap.y0 - 2
        return region
    cand.sort(key=lambda r: -r.y1)
    texts = [t for t in text_boxes(page) if t.y1 <= cap.y0 and t.x1 > col_x0 and t.x0 < col_x1]
    top = cap.y0
    for r in cand:
        # stop if a paragraph (not inside the figure) sits between r and current top
        blocker = [t for t in texts if t.y1 <= top and t.y0 >= r.y1 - 2 and t.height > 14 and t.width > (col_x1 - col_x0) * 0.6]
        if blocker and r.y1 < top - 30:
            break
        region |= r
        top = min(top, r.y0)
    region.y1 = cap.y0 - 2
    region.x0 = max(region.x0, page.rect.x0)
    region.x1 = min(region.x1, page.rect.x1)
    if region.height < 40 or region.width < 80:
        return None
    return region


def largest_image(doc):
    best = None
    for pno in range(min(3, len(doc))):
        page = doc[pno]
        for info in page.get_image_info(xrefs=True):
            r = fitz.Rect(info["bbox"])
            if r.width * r.height > (best[1].width * best[1].height if best else 0) and r.width > 100:
                best = (page, r)
    return best


def main(src, dst, images_only=False):
    doc = fitz.open(src)
    for pno in range(min(6, len(doc))):
        page = doc[pno]
        cap = caption_box(page)
        if cap is None:
            continue
        region = figure_region(page, cap, images_only)
        if region is None:
            continue
        pix = page.get_pixmap(matrix=fitz.Matrix(3, 3), clip=region, alpha=False)
        pix.save(dst)
        print(f"ok page={pno + 1} region={tuple(round(v) for v in region)}")
        return 0
    best = largest_image(doc)
    if best:
        page, r = best
        page.get_pixmap(matrix=fitz.Matrix(3, 3), clip=r, alpha=False).save(dst)
        print(f"fallback largest image page={page.number + 1}")
        return 0
    print("no figure found")
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2], len(sys.argv) > 3 and sys.argv[3] == "images"))
