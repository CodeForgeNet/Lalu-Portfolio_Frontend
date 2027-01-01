import { blogBackendRequest } from "@/lib/backendProxy";
import { toWebhookPostResponse, verifyLinkPulseWebhook, type BlogPost } from "@/lib/webhookAuth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const authError = verifyLinkPulseWebhook(request, rawBody);
  if (authError) return authError;

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Request body must be a JSON object." }, { status: 400 });
  }

  const headers: Record<string, string> = { "content-type": "application/json" };
  const idempotencyKey = request.headers.get("idempotency-key");
  if (idempotencyKey) headers["idempotency-key"] = idempotencyKey;

  try {
    const upstream = await blogBackendRequest("/api/posts", {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    const data = (await upstream.json().catch(() => ({}))) as { post?: BlogPost; replayed?: boolean; error?: string };
    if (!upstream.ok || !data.post) {
      return Response.json({ error: data.error || "Failed to create post." }, { status: upstream.status || 502 });
    }
    return Response.json(toWebhookPostResponse(data.post), { status: data.replayed ? 200 : 201 });
  } catch {
    return Response.json({ error: "Blog backend unavailable." }, { status: 502 });
  }
}
