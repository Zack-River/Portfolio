import sizes from '../data/imageSizes.json';

/** Width of the phone copy of every picture in public/projects. scripts/small-pictures.ts makes them after a build. */
export const SMALL = 760;
export const smallOf = (src: string) => src.replace(/\.\w+$/, `-${SMALL}.webp`);
/** Pictures this narrow have no phone copy. */
export const LEAST = 900;

/**
 * The attributes of a picture: its size, so the page keeps the right space, and a smaller copy for phones.
 * Very sharp phone screens ask for a little less than they could show: the eye cannot tell, the data plan can.
 * `wide` is how much of a large screen it covers, in CSS units.
 */
export function pictureOf(src: string, wide = '100vw') {
  const [width, height] = (sizes as Record<string, number[]>)[src] ?? [];
  const small = import.meta.env.PROD && width > LEAST;
  return { src, width, height, ...(small && { srcSet: `${smallOf(src)} ${SMALL}w, ${src} ${width}w`, sizes: `(max-width: 800px) and (min-resolution: 2dppx) 65vw, (max-width: 800px) 100vw, ${wide}` }) };
}
