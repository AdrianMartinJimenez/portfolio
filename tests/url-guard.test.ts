import assert from "node:assert/strict";
import test from "node:test";
import { isBlockedHostname, isPrivateIp, normalizeTarget } from "../src/lib/url-guard.ts";
import { isIP } from "node:net";

test("añade https si falta el protocolo", () => {
  const url = normalizeTarget("carmelart.es");
  assert.equal(url.hostname, "carmelart.es");
  assert.equal(url.protocol, "https:");
});

test("rechaza protocolos raros", () => {
  assert.throws(() => normalizeTarget("javascript:alert(1)"));
});

test("bloquea hosts locales y redes privadas", () => {
  assert.equal(isBlockedHostname("localhost"), true);
  assert.equal(isPrivateIp("127.0.0.1"), true);
  assert.equal(isPrivateIp("192.168.1.20"), true);
  assert.equal(isPrivateIp("10.0.0.8"), true);
  assert.equal(isPrivateIp("8.8.8.8"), false);
  assert.equal(isIP("example.com"), 0);
  assert.equal(isPrivateIp("example.com"), false);
});
