import { createServer } from 'node:http';
import { argv, env } from 'node:process';
import { pathToFileURL } from 'node:url';

const pages = new Map([
  ['/', { title: 'Home', content: '<p>Welcome to the Orqen sandbox.</p>' }],
  [
    '/settings',
    {
      title: 'Settings',
      content: '<h2>Workspace</h2><dl><dt>Name</dt><dd>Sandbox</dd><dt>Language</dt><dd>English</dd></dl>',
    },
  ],
]);

export function renderPage(path) {
  const page = pages.get(path);
  const title = page?.title ?? 'Page not found';
  return {
    status: page ? 200 : 404,
    body: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Orqen sandbox</title>
  <style>
    body { margin: 0; font: 16px system-ui, sans-serif; color: #152237; background: #edf2f8; }
    header { background: #172943; color: white; padding: 1rem 2rem; }
    nav { display: flex; gap: 1rem; margin-top: .5rem; }
    nav a { color: #d8e7fa; }
    nav a[aria-current] { color: white; font-weight: 700; }
    main { max-width: 42rem; margin: 2rem auto; padding: 2rem; background: white; border-radius: .75rem; }
    h1 { margin-top: 0; }
    dd { margin-left: 0; font-weight: 600; }
  </style>
</head>
<body>
  <header>
    <strong>Orqen sandbox</strong>
    <nav aria-label="Main">
      <a href="/"${path === '/' ? ' aria-current="page"' : ''}>Home</a>
      <a href="/settings"${path === '/settings' ? ' aria-current="page"' : ''}>Settings</a>
    </nav>
  </header>
  <main>
    <h1>${title}</h1>
    ${page?.content ?? ''}
  </main>
</body>
</html>`,
  };
}

// Importing the page renderer for tests needs no listener.
if (argv[1] && import.meta.url === pathToFileURL(argv[1]).href) {
  const port = Number(env.PORT ?? 4173);
  createServer((request, response) => {
    const path = request.url?.split('?')[0] ?? '/';
    const { status, body } = renderPage(path);
    response.writeHead(status, { 'content-type': 'text/html; charset=utf-8' });
    response.end(body);
  }).listen(port, '127.0.0.1');
}
