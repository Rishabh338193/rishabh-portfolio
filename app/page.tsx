import { Portfolio } from "./portfolio";
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  return <Portfolio sent={(await searchParams).sent} />;
}
