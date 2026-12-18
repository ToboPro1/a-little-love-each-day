import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { kalender } from "@/content/kalender";
import { DagPagina } from "@/components/advent/DagPagina";

export const Route = createFileRoute("/$dag")({
  loader: ({ params }) => {
    if (!/^\d{1,2}$/.test(params.dag)) throw notFound();
    const dag = Number(params.dag);
    if (dag < 1 || dag > 25) throw notFound();
    return { dag };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.dag} december · Onze Adventskalender` : "Onze Adventskalender";
    return {
      meta: [
        { title: t },
        { name: "description", content: "Een kleine verrassing, speciaal voor jou." },
        { property: "og:title", content: t },
        { property: "og:description", content: "Een kleine verrassing, speciaal voor jou." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: Dag,
  notFoundComponent: () => (
    <div className="grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <h1 className="mb-2 text-3xl font-semibold">Dit vakje bestaat niet</h1>
        <p className="mb-6 text-muted-foreground">De kalender loopt van 1 tot en met 25 december.</p>
        <Link to="/" className="rounded-full bg-gradient-primary px-6 py-3 font-bold text-primary-foreground">Naar de kalender</Link>
      </div>
    </div>
  ),
  errorComponent: () => <p className="p-6 text-center">Er ging iets mis bij het laden van deze dag.</p>,
});

function Dag() {
  const { dag } = Route.useLoaderData();
  return <DagPagina dag={dag} inhoud={kalender[dag]} />;
}
