export const onRequest = async ({ request }) => {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Si la ruta parece ser un archivo (tiene punto), devuelve 404
  if (pathname.includes('.')) {
    return new Response('Not found', { status: 404 });
  }

  // Si no, sirve index.html como fallback
  const index = await fetch(`${url.origin}/index.html`);
  const html = await index.text();

  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html' },
  });
};