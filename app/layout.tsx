import "@fontsource-variable/geist";
import "@fontsource-variable/jetbrains-mono";
import "./style.css";
import { Nav } from "./ui";
import { read } from "./db";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Rishabh Gupta | AI & Data Science",
  description:
    "Computer vision, medical imaging and full-stack engineering projects by Rishabh Gupta.",
  openGraph: {
    title: "Rishabh Gupta · Engineering & Research",
    type: "website",
  },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const d = await read();
  return (
    <html lang="en">
      <body>
        <Nav links={d.site_settings[0]?.sections || []} />
        {children}
      </body>
    </html>
  );
}
