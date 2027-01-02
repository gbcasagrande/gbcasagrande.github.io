// Cloudflare Worker: intermediário para a consulta de UID (só use se o navegador bloquear por CORS).
const ORIGEM = "https://gbcasagrande.github.io";

export default {
  async fetch(request) {
    const cors = { "Access-Control-Allow-Origin": ORIGEM };
    const uid = new URL(request.url).searchParams.get("uid") || "";
    if (!/^\d{1,20}$/.test(uid)) return new Response("UID inválido", { status: 400, headers: cors });
    const res = await fetch("https://freefireinfo.ai.studio/api/ff/account?uid=" + uid);
    return new Response(res.body, {
      status: res.status,
      headers: { ...cors, "Content-Type": res.headers.get("Content-Type") || "application/json" }
    });
  }
};
