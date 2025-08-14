export const onRequest = async ({ request, context }) => {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Intenta servir el archivo directamente
  const assetResponse = await context.env.ASSETS.fetch(request);

  // Si el archivo existe, lo devuelve
  if (assetResponse.status !== 404) {
    return assetResponse;
  }

  // Si no existe, sirve index.html como fallback
  const indexRequest = new Request(`${url.origin}/index.html`, request);
  const indexResponse = await context.env.ASSETS.fetch(indexRequest);

  return new Response(await indexResponse.text(), {
    status: 200,
    headers: { "Content-Type": "text/html" },
  });
};