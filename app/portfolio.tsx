import { read, ready } from "./db";
import { Network, Projects } from "./ui";
import { contact } from "./actions";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import type { Item } from "./content";
const github = "https://github.com/Rishabh338193",
  linkedin = "https://www.linkedin.com/in/rishabh-gupta-4790b5349/";
const social = (
  <div className="social">
    <a href={github}>
      GitHub <ArrowUpRight />
    </a>
    <a href={linkedin}>
      LinkedIn <ArrowUpRight />
    </a>
  </div>
);
function cards(items: Item[]) {
  return (
    <div className="cards">
      {items.map((i, n) => (
        <article key={n}>
          <small>{i.category}</small>
          <h3>{i.title}</h3>
          <p>{i.body}</p>
          {[i.authors, i.publisher, i.venue, i.date, i.doi, i.status].map(
            (x) => x && <p key={x}>{x}</p>,
          )}
          {i.asset && <a href={"/asset/" + i.asset}>View file ↗</a>}
          {i.verification && <a href={i.verification}>Verify ↗</a>}
        </article>
      ))}
    </div>
  );
}
export async function Portfolio({
  only,
  sent,
}: {
  only?: string;
  sent?: string;
}) {
  const d = await read(),
    p = d.profiles[0],
    links = d.site_settings[0]?.sections || [],
    pdf =
      links.includes("Resume") && p?.asset?.endsWith(".pdf")
        ? "/asset/" + p.asset
        : "";
  const download = pdf && (
    <a className="btn" download="Rishabh-Gupta.pdf" href={pdf}>
      <Download /> Download Resume
    </a>
  );
  const content: Record<string, React.ReactNode> = {
    About: (
      <div className="cards">
        <p className="whitespace-pre-line">{p?.body}</p>
        <article>
          <small>Education</small>
          <h3>{p?.education}</h3>
          <p>
            Adani Institute of Higher Education and Research · Class of 2028
          </p>
          <h3>Hospital internship</h3>Acharya Vinoba Bhave Rural Hospital ·
          Patient registration, UHID generation and OPD/IPD billing with
          MANORAMA.
        </article>
      </div>
    ),
    Skills: cards(d.skills),
    Projects: <Projects items={d.projects} />,
    Research: (
      <>
        {cards([
          ...d.publications,
          ...d.achievements,
          ...d.intellectual_property,
        ])}
        {!only && <a href="/research">Research record ↗</a>}
      </>
    ),
    Achievements: (
      <>
        {cards([...d.achievements, ...d.certifications])}
        <h3>Leadership</h3>
        {d.leadership.map((x) => (
          <p className="border-l pl-6 py-2 border-sky-400" key={x.title}>
            {x.title} {x.body}
          </p>
        ))}
      </>
    ),
    Resume: pdf ? (
      <>
        <iframe title="Resume" src={pdf} width="100%" height="650" />
        Updated {p.date} {download}
      </>
    ) : (
      <>
        <p>{p?.education}</p>
        <p>Hospital internship · Acharya Vinoba Bhave Rural Hospital</p>
        {!only && <a href="/resume">View résumé ↗</a>}
        {only && cards([...d.skills, ...d.certifications])}
      </>
    ),
    Contact: (
      <>
        <p>
          Open to paid remote and on-site internships · 1 April – 15 October
          2027
        </p>
        {social}
        {ready &&
          process.env.CONTACT_SECRET &&
          process.env.SUPABASE_SERVICE_ROLE_KEY && (
            <form action={contact}>
              {["name", "email", "subject"].map((x) => (
                <input
                  key={x}
                  name={x}
                  required
                  placeholder={x}
                  type={x === "email" ? x : "text"}
                />
              ))}
              <input hidden name="website" />
              <textarea
                required
                minLength={5}
                name="message"
                placeholder="Message"
              />
              <button>Send message</button>
              {sent === "no"
                ? "Could not send. Check fields or retry later."
                : sent === "yes"
                  ? "Message stored."
                  : ""}
            </form>
          )}
      </>
    ),
  };
  return (
    <main id="Home">
      {!only && p && (
        <div className="hero">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: p.title,
                sameAs: [github, linkedin],
              }).replaceAll("<", "\\u003c"),
            }}
          />
          <div>
            <small className="badge">{p.availability}</small>
            <h1>{p.title}</h1>
            <h2>
              AI & Data Science Student
              <br />
              <span>Aspiring AI/ML Engineer</span>
            </h2>
            <p>
              I build machine learning models, explore medical imaging and
              develop full-stack applications. My work focuses on computer
              vision, explainable AI and practical software engineering.
            </p>
            <div className="flex flex-wrap gap-3">
              {links.includes("Projects") && (
                <a className="btn primary" href="#Projects">
                  Explore Projects <ArrowRight />
                </a>
              )}
              {download}
              {links.includes("Contact") && (
                <a className="btn" href="#Contact">
                  <Mail /> Contact Me
                </a>
              )}
            </div>
            {social}
          </div>
          {p.photo ? (
            <img src={"/asset/" + p.photo} alt={p.title} />
          ) : (
            <Network />
          )}
        </div>
      )}
      {links.map(
        (name, i) =>
          (!only || only === name) && (
            <section key={name} id={name}>
              <h2>
                <small>0{i + 1} /</small> {name === "About" ? "About me" : name}
              </h2>
              {content[name]}
            </section>
          ),
      )}
    </main>
  );
}
