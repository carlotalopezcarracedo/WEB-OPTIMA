// Solo se ejecuta para /amio y /amio/ (ver run_worker_first en wrangler.jsonc).
// Con html_handling "drop-trailing-slash", /amio/ respondería con un 307 a /amio.
// La campaña de WhatsApp necesita que ambas URL devuelvan 200 con el HTML y sus
// etiquetas Open Graph, así que servimos /amio/ directamente sin redirigir.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/amio/") {
      url.pathname = "/amio";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
