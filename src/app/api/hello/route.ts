export async function GET() {
  return Response.json({
    message: "API Bara Link is working!",
    timestamp: new Date().toISOString(),
  });
}
