export const onRequest = async ({ request }) => {
  const html = await fetch("https://dashboard.deleyf.com/index.html");
  return new Response(await html.text(), {
    headers: { "Content-Type": "text/html" },
  });
};