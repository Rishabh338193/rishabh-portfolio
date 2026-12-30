import { read } from "../../db";
import { notFound } from "next/navigation";
export default async function Case({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    d = await read(),
    p = d.projects.find((x) => x.slug === slug);
  if (!p || !d.site_settings[0]?.sections?.includes("Projects")) notFound();
  return (
    <main className="max-w-3xl">
      <a href="/#Projects">← Projects</a>
      <h1>{p.title}</h1>
      <p>{p.body.split("\n")[0]}</p>
      <h3>Problem</h3>
      {p.problem}
      <h3>Solution and implementation</h3>
      {p.body.split("\n").slice(1).join(" ")}
      <svg viewBox={"0 0 340 " + (p.flow?.split("|").length || 0) * 60}>
        {p.flow?.split("|").map((x, i) => (
          <g key={i} transform={"translate(0 " + i * 60 + ")"}>
            {!!i && <path d="M170 -18v18l-5 -6m5 6l5 -6" stroke="#38bdf8" />}
            <rect width="340" height="42" rx="8" fill="#101722" />
            <text x="170" y="27" textAnchor="middle" fill="#38bdf8">
              {x}
            </text>
          </g>
        ))}
      </svg>
      {Object.entries({
        "Technology stack": p.stack,
        Dataset: p.dataset,
        Results: p.results,
        Limitations: p.limitations,
        "Future work": p.future,
      }).map(
        ([k, v]) =>
          v && (
            <article key={k}>
              <h3>{k}</h3>
              {v}
            </article>
          ),
      )}
      {p.github && <a href={p.github}>GitHub</a>}
      {p.demo && <a href={p.demo}>Demo</a>}
    </main>
  );
}
