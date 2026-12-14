export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/") return new Response("Hola desde h-ejemplo (aceptación 13/12)\n");
    if (pathname === "/api/hola") return Response.json({ mensaje: "hola" });
    return new Response("No encontrado\n", { status: 404 });
  },
};
// acept-2b
