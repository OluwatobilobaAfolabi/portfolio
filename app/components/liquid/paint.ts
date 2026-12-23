/** A picture that fills the window, or a cut-out centred on a `background`. */
export type Poster = { src: string; background?: string };

/** Huge type on the page's own background, one entry to a line. */
export type Title = { lines: { text: string; weight: number }[] };

/**
 * Paints a title in the site's heading face, in the proportions of the window
 * so the letters are not cropped when it fills it.
 */
export function paintTitle({ lines }: Title) {
  const scale = 1600 / Math.max(innerWidth, innerHeight);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(innerWidth * scale);
  canvas.height = Math.round(innerHeight * scale);
  const ctx = canvas.getContext("2d")!;
  const theme = getComputedStyle(document.body);
  ctx.fillStyle = theme.getPropertyValue("--color-cv-bg");
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const family = getComputedStyle(
    document.querySelector("h1") ?? document.body,
  ).fontFamily;
  const setFont = (weight: number, size: number) => {
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.letterSpacing = `${-0.04 * size}px`;
  };
  // As large as the longest line and the height allow
  const widest = Math.max(
    ...lines.map(({ text, weight }) => {
      setFont(weight, 100);
      return ctx.measureText(text).width / 100;
    }),
  );
  const size = Math.min(
    (canvas.width * 0.8) / widest,
    (canvas.height * 0.72) / lines.length,
  );

  ctx.fillStyle = theme.getPropertyValue("--color-cv-ink");
  ctx.textAlign = "center";
  lines.forEach(({ text, weight }, i) => {
    setFont(weight, size);
    // Capitals stand about 0.7 of the type size above the baseline
    const middle =
      canvas.height / 2 + (i - (lines.length - 1) / 2) * size * 0.9;
    ctx.fillText(text, canvas.width / 2, middle + size * 0.35);
  });
  return canvas;
}

/** Returns null if the poster has not loaded. */
export function paintPoster(image: HTMLImageElement, background?: string) {
  const { naturalWidth, naturalHeight } = image;
  if (!image.complete || !naturalWidth) return null;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  if (!background) {
    canvas.width = naturalWidth;
    canvas.height = naturalHeight;
    ctx.drawImage(image, 0, 0);
    return canvas;
  }

  // In the proportions of a project thumbnail
  canvas.width = 1292;
  canvas.height = 1196;
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const height = canvas.height * 0.88;
  const width = (height * naturalWidth) / naturalHeight;
  ctx.drawImage(
    image,
    (canvas.width - width) / 2,
    (canvas.height - height) / 2,
    width,
    height,
  );
  return canvas;
}

/**
 * Paints a project thumbnail as it looks right now, theme and all. It knows
 * what the thumbnails are made of: flat fills, rounded corners, images,
 * canvases and single lines of text. `data-paint` stands in for a gradient.
 */
export function paintArtwork(root: HTMLElement) {
  // Inside the border, which would otherwise smear into the liquid as a line
  const frame = innerBox(root);
  const scale = Math.min(2, 1600 / frame.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(frame.width * scale);
  canvas.height = Math.round(frame.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.translate(-frame.left, -frame.top);
  paintElement(ctx, root, 1);
  return canvas;
}

export function innerBox(element: HTMLElement) {
  const { left, top } = element.getBoundingClientRect();
  return {
    left: left + element.clientLeft,
    top: top + element.clientTop,
    width: element.clientWidth,
    height: element.clientHeight,
  };
}

function paintElement(
  ctx: CanvasRenderingContext2D,
  element: HTMLElement,
  parentAlpha: number,
) {
  const style = getComputedStyle(element);
  const alpha = parentAlpha * Number(style.opacity);
  if (alpha < 0.01 || style.display === "none" || element.tagName === "BUTTON")
    return;

  const box = element.getBoundingClientRect();
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.roundRect(
    box.left,
    box.top,
    box.width,
    box.height,
    [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius,
    ].map((radius) => parseFloat(radius) || 0),
  );
  ctx.fillStyle = element.dataset.paint ?? style.backgroundColor;
  ctx.fill();
  if (style.overflow === "hidden") ctx.clip();

  if (element instanceof HTMLImageElement) paintImage(ctx, element, box, style);
  else if (element instanceof HTMLCanvasElement && element.width)
    ctx.drawImage(element, box.left, box.top, box.width, box.height);

  for (const child of element.childNodes) {
    if (child instanceof HTMLElement) paintElement(ctx, child, alpha);
    else if (child instanceof Text && child.data.trim())
      paintText(ctx, child, style);
  }
  ctx.restore();
}

function paintImage(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  box: DOMRect,
  style: CSSStyleDeclaration,
) {
  const { naturalWidth: width, naturalHeight: height } = image;
  if (!image.complete || !width) return;
  if (style.objectFit !== "cover") {
    ctx.drawImage(image, box.left, box.top, box.width, box.height);
    return;
  }
  // Drawn whole and clipped: browsers disagree on what a source rectangle means
  // for an image picked from a srcset.
  const fit = Math.max(box.width / width, box.height / height);
  const [w, h] = [width * fit, height * fit];
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.left, box.top, box.width, box.height);
  ctx.clip();
  ctx.drawImage(
    image,
    box.left + (box.width - w) / 2,
    box.top + (box.height - h) / 2,
    w,
    h,
  );
  ctx.restore();
}

function paintText(
  ctx: CanvasRenderingContext2D,
  text: Text,
  style: CSSStyleDeclaration,
) {
  const range = document.createRange();
  range.selectNodeContents(text);
  const box = range.getBoundingClientRect();
  ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ctx.fillStyle = style.color;
  const line = ctx.measureText(text.data);
  const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = line;
  ctx.fillText(
    text.data,
    box.left,
    box.top + (box.height - up - down) / 2 + up,
  );
}
