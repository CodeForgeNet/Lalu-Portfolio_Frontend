import assert from "node:assert/strict";
import { createHmac } from "node:crypto";

const baseUrl = (process.env.PORTFOLIO_WEBHOOK_URL || "http://localhost:3000/api/webhook/posts").replace(/\/$/, "");
const secret = process.env.PORTFOLIO_WEBHOOK_SECRET;
if (!secret) {
  console.error("Set PORTFOLIO_WEBHOOK_SECRET (and optionally PORTFOLIO_WEBHOOK_URL).");
  process.exit(1);
}

const sign = (body) => `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
const headers = (body, extra = {}) => ({
  Authorization: `Bearer ${secret}`,
  "Content-Type": "application/json",
  "X-LinkPulse-Signature": sign(body),
  ...extra,
});

const slug = `smoke-${Date.now()}`;
const idemKey = `smoke-job-${Date.now()}`;
const createBody = JSON.stringify({
  title: "Smoke Test Post",
  slug,
  bodyMarkdown: "# Smoke\n\nTest body.",
  sourceUrl: null,
  niche: "test",
  seoMeta: { metaTitle: "Smoke Meta", metaDescription: "Smoke Desc" },
  status: "PUBLISHED",
});

// 1. Bad signature -> 401
const badSig = await fetch(baseUrl, {
  method: "POST",
  headers: headers(createBody, { "X-LinkPulse-Signature": "sha256=deadbeef" }),
  body: createBody,
});
assert.equal(badSig.status, 401, `Expected 401 on bad sig, got ${badSig.status}`);

// 2. Create -> 201
const createdRes = await fetch(baseUrl, {
  method: "POST",
  headers: headers(createBody, { "Idempotency-Key": idemKey }),
  body: createBody,
});
assert.equal(createdRes.status, 201, `Expected 201 on POST, got ${createdRes.status}`);
const created = await createdRes.json();
assert.ok(created.externalPostId);
assert.equal(created.slug, slug);
assert.ok(created.canonicalUrl.endsWith(`/blog/${slug}`));
assert.equal(created.status, "PUBLISHED");

// 3. Duplicate Idempotency-Key -> same externalPostId
const replayRes = await fetch(baseUrl, {
  method: "POST",
  headers: headers(createBody, { "Idempotency-Key": idemKey }),
  body: createBody,
});
assert.ok(replayRes.status === 200 || replayRes.status === 201);
const replay = await replayRes.json();
assert.equal(replay.externalPostId, created.externalPostId);

// 4. PATCH -> 200
const patchBody = JSON.stringify({ title: "Smoke Test Post Updated" });
const patchRes = await fetch(`${baseUrl}/${created.externalPostId}`, {
  method: "PATCH",
  headers: headers(patchBody),
  body: patchBody,
});
assert.equal(patchRes.status, 200, `Expected 200 on PATCH, got ${patchRes.status}`);
const patched = await patchRes.json();
assert.equal(patched.externalPostId, created.externalPostId);

// 5. DELETE -> 204 (signed over empty string "")
const delRes = await fetch(`${baseUrl}/${created.externalPostId}`, {
  method: "DELETE",
  headers: headers(""),
});
assert.equal(delRes.status, 204, `Expected 204 on DELETE, got ${delRes.status}`);

console.log("Webhook smoke check passed:", { id: created.externalPostId, canonicalUrl: created.canonicalUrl });
