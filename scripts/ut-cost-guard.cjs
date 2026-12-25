const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = f => fs.readFileSync(f,'utf8');
const checks = {
 'no paid beacon': !read('src/app/layout.tsx').includes('@vercel/analytics') && !read('src/lib/analytics.ts').includes('@vercel/analytics') && read('src/lib/analytics.ts').includes('/api/analytics/event'),
 'no record prefetch': !/<Link(?![^>]*prefetch=\{false\})[^>]*href=\{(?:archiveHref|oracleHref|systemHref)/.test(read('src/app/codex/archive/page.tsx')),
 'crawler exclusion': ['/codex/archive?*from=', '/oracle?'].every(s=>read('src/app/robots.ts').includes(s)),
 'static overview': fs.existsSync('src/app/codex/overview/page.tsx'),
 'bare Oracle edge redirect': read('src/middleware.ts').includes('/oracle/desktop'),
};
console.log(checks);assert.ok(Object.values(checks).every(Boolean));
