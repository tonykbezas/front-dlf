export async function onRequest(context) {
  return new Response(await context.env.ASSETS.fetch("index.html"), {
    headers: { "Content-Type": "text/html" },
  });
}