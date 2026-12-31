import { serviceDb, read, serviceReady } from "../../db";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (
    serviceReady &&
    Object.values(await read())
      .flat()
      .some((x) => x.asset === id || x.photo === id)
  ) {
    const { data } = await serviceDb().storage.from("files").download(id);
    if (data)
      return new Response(data, {
        headers: {
          "Content-Type": data.type,
          "Cache-Control": "no-store",
          "Content-Security-Policy": "sandbox; default-src 'none'",
        },
      });
  }
  return new Response(null, { status: 404 });
}
