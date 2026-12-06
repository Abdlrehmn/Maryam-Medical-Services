import assert from "node:assert/strict";
import test from "node:test";
import { resolveWhatsAppUrl } from "../src/config/site.js";

test("WhatsApp links use the configured international number", () => {
  const url = resolveWhatsAppUrl("+44 7700 900123", undefined);
  assert.equal(url?.origin, "https://wa.me");
  assert.equal(url?.pathname, "/447700900123");
});

test("WhatsApp links stay disabled when the number is missing or invalid", () => {
  assert.equal(resolveWhatsAppUrl(undefined, undefined), undefined);
  assert.equal(resolveWhatsAppUrl("not-a-number", undefined), undefined);
  assert.equal(resolveWhatsAppUrl("123456", undefined), undefined);
  assert.equal(resolveWhatsAppUrl("1234567890123456", undefined), undefined);
});

test("WhatsApp URL configuration only accepts the approved HTTPS hosts", () => {
  assert.equal(resolveWhatsAppUrl(undefined, "https://wa.me/447700900123")?.hostname, "wa.me");
  assert.equal(resolveWhatsAppUrl(undefined, "https://api.whatsapp.com/send?phone=447700900123")?.hostname, "api.whatsapp.com");
  assert.equal(resolveWhatsAppUrl(undefined, "http://wa.me/447700900123"), undefined);
  assert.equal(resolveWhatsAppUrl(undefined, "https://example.com/447700900123"), undefined);
});
