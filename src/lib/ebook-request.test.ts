import { strict as assert } from "node:assert";
import { test } from "node:test";
import { ebookRequestSchema } from "./ebook-request";

test("collects a valid visitor email address", () => {
  assert.equal(ebookRequestSchema.parse({ email: " reader@example.com " }).email, "reader@example.com");
});

test("rejects invalid addresses before saving a request", () => {
  assert.equal(ebookRequestSchema.safeParse({ email: "not-an-email" }).success, false);
});

test("rejects filled bot trap fields", () => {
  assert.equal(ebookRequestSchema.safeParse({ email: "reader@example.com", website: "spam" }).success, false);
});