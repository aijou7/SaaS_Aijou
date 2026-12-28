import assert from "node:assert/strict";
import test from "node:test";
import { whatsappDeliveryFeedback } from "../src/lib/whatsapp-delivery-feedback";

test("shows provider explanation without exposing the raw response", () => {
  const payload = { delivery: { response: { error: { code: 132000, message: "Parameter mismatch", error_data: { details: "Expected 2 parameters" }, fbtrace_id: "trace" } } } };
  assert.equal(whatsappDeliveryFeedback("whatsapp_graph_api_rejected", payload), "Meta 132000 · Expected 2 parameters");
  assert.equal(whatsappDeliveryFeedback("131026: Message undeliverable", null), "Meta 131026: Message undeliverable");
  assert.match(whatsappDeliveryFeedback("whatsapp_graph_api_rejected", null) ?? "", /Meta menolak/);
  assert.equal(whatsappDeliveryFeedback(null, null), null);
});
