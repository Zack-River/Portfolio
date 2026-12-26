import React from 'react';

/** One drawing for each stop. `dark` is solid ink, `spot` is lime. */
export const SCENES: Record<string, React.ReactNode> = {
  'ahmed-hakim': <><path d="M100 22v112M62 138h76" /><path d="M44 44h112" /><path d="M44 44l-22 48h44zM156 44l-22 48h44z" /><path className="spot" d="M18 92h52q-4 20-26 20t-26-20zM130 92h52q-4 20-26 20t-26-20z" /><circle className="dark" cx="100" cy="24" r="8" /></>,
  'dr-sara-ragab': <><path d="M14 18h172v96H14z" className="dark" /><path className="chalk" d="M34 44h60M34 62h84M34 80h44" /><path className="spot" d="M140 40l26 18-26 18z" /><path d="M54 146v-20h92v20M40 146h120" /></>,
  'hotel-pro': <><path className="spot" d="M34 112a66 62 0 0 1 132 0z" /><path className="dark" d="M22 112h156v14H22z" /><path d="M92 50V34h16v16" /><circle className="dark" cx="100" cy="28" r="9" /><path d="M20 60l-12-8M30 42L22 30M180 60l12-8M170 42l8-12" /></>,
  'khaled-nasser': <><path d="M58 12h84v134H58z" /><path className="dark" d="M70 24h60v110H70z" /><path className="spot" d="M70 24l40 14v110l-40-14z" /><circle className="dark" cx="100" cy="92" r="5" /><path d="M20 146h160" /></>,
  'luxe-dental': <><path className="spot" d="M100 34C74 14 44 24 46 60c2 30 14 30 18 62 3 26 20 26 24 2 3-20 21-20 24 0 4 24 21 24 24-2 4-32 16-32 18-62 2-36-28-46-54-26z" /><path d="M66 52q4-14 18-12" /><path d="M166 24v20M156 34h20M178 62v12M172 68h12" /></>,
  'mostafa-nawareg': <><path className="dark" d="M24 20h28v112H24z" /><path d="M56 34h24v98H56z" /><path className="spot" d="M84 14h32v118H84z" /><path d="M120 40h22v92h-22z" /><path className="dark" d="M150 38l24-6 22 92-24 6z" /><path d="M12 134h180v10H12z" /><path d="M92 34h16M92 44h16" /></>,
  streamflow: <><circle className="dark" cx="88" cy="80" r="62" /><path className="chalk" d="M88 36a44 44 0 0 1 44 44M88 52a28 28 0 0 1 28 28" /><circle className="spot" cx="88" cy="80" r="18" /><path d="M172 22v66l-40 28" /><circle cx="172" cy="22" r="10" /></>,
  ding: <><path d="M22 96l30-26 34 14-10 34-44 6zM84 104l36-20 30 22-20 30-40-4zM66 58l38-24 26 22-24 28zM128 72l34-12 18 30-28 20z" /><path className="spot" d="M88 72l36 2 4 34-38-2z" /><path className="dark" d="M98 84h18v4H98zM98 93h12v4H98z" /><path d="M14 142h172" /></>,
  smartq: <><path d="M20 88h52v56H20z" /><path className="spot" d="M72 56h56v88H72z" /><path d="M128 104h52v40h-52z" /><path className="dark" d="M88 14h24v14q0 14-12 14T88 28z" /><path d="M100 42v14M96 82l8-6v26" /></>,
  abjad: <><path className="spot" d="M22 126q34-46 60-20t56-10q26-18 40 8" /><path className="dark" d="M106 92l54-78 20 14-52 76-26 12z" /><path className="chalk" d="M150 40l16 11" /><path d="M14 146h172" /></>,
  omnipos: <><path d="M30 74h140v70H30z" /><path className="dark" d="M46 26h72v36H46z" /><path d="M82 62v12M30 108h140" /><path className="dark" d="M88 122h24v6H88z" /><path className="spot" d="M156 8l-26 46h20l-10 36 38-50h-22l16-32z" /></>,
  karbala: <><path className="dark" d="M50 146V74q0-48 50-60 50 12 50 60v72z" /><path className="spot" d="M78 88h44v36H78z" /><path className="chalk" d="M86 88V76a14 14 0 0 1 28 0v12" /><circle className="dark" cx="100" cy="102" r="5" /><path d="M100 104v10M22 146h156" /></>,
  'beeplayer-qa': <><path className="dark" d="M12 14h140v92H12z" /><path className="spot" d="M66 40l34 20-34 20z" /><path d="M56 122h52M82 106v16" /><path d="M158 62h28v84h-28z" /><circle className="spot" cx="172" cy="84" r="8" /><path className="dark" d="M168 104h8v4h-8zM168 116h8v4h-8zM168 128h8v4h-8z" /></>,
};

export const Scene: React.FC<{ id: string; className?: string }> = ({ id, className = '' }) => (
  <svg className={`scene ${className}`} viewBox="0 0 200 160" aria-hidden="true">{SCENES[id]}</svg>
);
