import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Writable } from 'stream';
import App from './App';

export { missing } from './lib/translate';

/** Draws one address to HTML. Used only by scripts/generate-html.ts while the site is built. */
export const draw = (url: string) => new Promise<string>((resolve, reject) => {
  const parts: Buffer[] = [];
  const out = new Writable({
    write(chunk, _, next) { parts.push(Buffer.from(chunk)); next(); },
    // React 18.2 can leave empty bytes beside Arabic letters. They mean nothing, so they go.
    final(next) { resolve(Buffer.concat(parts).toString('utf-8').replaceAll('\0', '')); next(); },
  });
  const { pipe } = renderToPipeableStream(<React.StrictMode><StaticRouter location={url}><App /></StaticRouter></React.StrictMode>, {
    progressiveChunkSize: Infinity,
    onAllReady: () => pipe(out),
    onShellError: reject,
    onError: reject,
  });
});
