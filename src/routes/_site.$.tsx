import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { redirectFor } from "@/lib/redirects";

// Endereços do site antigo: 301 para a página nova do mesmo assunto.
export const Route = createFileRoute("/_site/$")({
  beforeLoad: ({ location }) => {
    const to = redirectFor(location.pathname);
    if (to) throw redirect({ href: to, statusCode: 301 });
    throw notFound();
  },
});
