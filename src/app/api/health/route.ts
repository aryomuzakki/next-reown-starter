import logger from "@/lib/logger";

export async function GET() {
  logger.info("health check: ok");
  return Response.json({ message: 'ok', time: new Date() })
}