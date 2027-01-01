import { blogBackendRequest } from "@/lib/backendProxy";
import { toWebhookPostResponse, verifyLinkPulseWebhook, type BlogPost } from "@/lib/webhookAuth";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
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

  const { id } = await context.params;
  try {
    const upstream = await blogBackendRequest(`/api/posts/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await upstream.json().catch(() => ({}))) as { post?: BlogPost; error?: string };
    if (!upstream.ok || !data.post) {
      return Response.json({ error: data.error || "Failed to update post." }, { status: upstream.status || 502 });
    }
    return Response.json(toWebhookPostResponse(data.post), { status: 200 });
  } catch {
    return Response.json({ error: "Blog backend unavailable." }, { status: 502 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const rawBody = await request.text();
  const authError = verifyLinkPulseWebhook(request, rawBody);
  if (authError) return authError;

  const { id } = await context.params;
  try {
    const upstream = await blogBackendRequest(`/api/posts/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (upstream.status === 204) return new Response(null, { status: 204 });
    const data = (await upstream.json().catch(() => ({}))) as { error?: string };
    return Response.json({ error: data.error || "Failed to delete post." }, { status: upstream.status || 502 });
  } catch {
    return Response.json({ error: "Blog backend unavailable." }, { status: 502 });
  }
}
