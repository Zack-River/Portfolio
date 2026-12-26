import React from 'react';

/** How I feel at each hour of the first day, said with things. Drawn like the places in story/scenes.tsx. */
const REACTIONS: Record<string, React.ReactNode> = {
  // A suitcase that will not close
  'ahmed-hakim': <><path d="M26 74L44 24l128 20-8 34z" className="dark" /><path className="spot" d="M44 78l10-30 26 8 14-20 24 16 22-6 12 32z" /><path d="M62 78V52h22v26M112 78l8-28 22 6-6 22z" /><path d="M20 78h160v62H20z" /><path className="bare" d="M44 78v62M156 78v62" /><path className="dark" d="M88 100h24v12H88z" /><path className="bare" d="M12 60L4 52M188 58l8-8M100 14V4" /></>,
  // Both pockets turned out
  ding: <><path d="M46 14h108l14 134h-50l-18-76-18 76H32z" className="dark" /><path className="spot" d="M44 14h112v18H44z" /><path d="M46 46q-34 2-34 26t30 22q18-6 14-46zM154 46q34 2 34 26t-30 22q-18-6-14-46z" /><path className="bare" d="M20 74l14 4M180 74l-14 4" /><path className="chalk" d="M100 34v34" /></>,
  // A pencil that shakes
  'day-letter': <><path className="bare" d="M14 138q12-26 24 0t24-4 22 2 16-8" /><path className="spot" d="M112 108L164 18l26 16-52 90z" /><path className="dark" d="M112 108l-10 34 36-18z" /><path d="M164 18l8-12 26 16-8 12z" /><path className="bare" d="M96 84L84 72M110 62L96 50M172 116l14 8M160 136l12 10" /></>,
  // A blown fuse
  omnipos: <><path d="M52 86h96v44H52z" /><path className="dark" d="M24 82h32v52H24zM144 82h32v52h-32z" /><path className="bare" d="M56 108h22l8-12M144 108h-18l-10 12" /><path className="spot" d="M104 80l-8-24-14 6 14-44 6 20 16-8-8 50z" /><path className="bare" d="M132 70q-14-14 2-26t-2-30M154 72q-10-12 4-22" /></>,
  // Five empty chairs, one coffee
  'day-mind': <><path d="M12 146V74h26v36h-8v36M50 138V58h26v40h-8v40M124 138V58h26v40h-8v40M162 146V74h26v36h-8v36" className="dark" /><path className="dark" d="M86 100V30h28v70z" /><path d="M14 108h172l10 18H4z" /><path className="spot" d="M88 84h24v24H88z" /><path className="bare" d="M112 90h8v10h-8M96 76q-5-6 0-12M105 76q-5-6 0-12" /></>,
};
export const Reaction: React.FC<{ id: string }> = ({ id }) => <svg className="scene" viewBox="0 0 200 160" aria-hidden="true">{REACTIONS[id]}</svg>;
