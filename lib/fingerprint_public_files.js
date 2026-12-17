import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Appends a build timestamp query string (`?v=<timestamp>`) to `href`/`src`
 * attributes in the HTML that point to files in the public directory. Vite
 * copies these files without hashing them, so the query string makes browsers
 * fetch fresh copies after each deploy.
 */
export function fingerprintPublicFiles() {
  const version = Date.now();
  let public_dir;

  return {
    apply: 'build',
    configResolved(config) {
      public_dir = config.publicDir;
    },
    name: 'fingerprint-public-files',
    transformIndexHtml: {
      handler(html) {
        return html.replaceAll(
          /\b(href|src)=(["'])(\/[^"'?#]+)\2/g,
          (match, attribute, quote, path) => {
            if (!public_dir || !existsSync(join(public_dir, path))) return match;
            return `${attribute}=${quote}${path}?v=${version}${quote}`;
          }
        );
      },
      order: 'post',
    },
  };
}
