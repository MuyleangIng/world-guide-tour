export async function GET() {
  return Response.json({
    ok: true,
    status: "online",
    time: new Date().toISOString()
  });
}