import assert from "node:assert/strict";
import test from "node:test";
import { describeBroadcastFailure } from "../src/lib/broadcast-failure";

test("broadcast failure details explain Meta codes and local errors", () => {
  assert.match(describeBroadcastFailure("131048"), /kualitas/);
  assert.match(describeBroadcastFailure("131026: message undeliverable"), /penerima/);
  assert.match(describeBroadcastFailure("marketing_cooldown_active"), /7 hari/);
  assert.match(describeBroadcastFailure("whatsapp_template_image_missing"), /URL gambar/);
  assert.match(describeBroadcastFailure("whatsapp_request_timeout"), /Periksa status/);
  assert.equal(describeBroadcastFailure("999999"), "Kode pengiriman: 999999");
  assert.equal(describeBroadcastFailure(null), "Alasan belum tersedia.");
});
