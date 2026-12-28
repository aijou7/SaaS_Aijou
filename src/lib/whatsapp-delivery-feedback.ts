import { describeBroadcastFailure } from "./broadcast-failure";

const localReasons: Record<string, string> = {
  whatsapp_graph_api_rejected: "Meta menolak pengiriman pesan.",
  whatsapp_template_payload_missing: "Data template pesan tidak lengkap.",
  whatsapp_delivery_exception: "Terjadi kendala saat memproses pengiriman.",
  whatsapp_delivery_already_claimed: "Pesan sedang diproses atau sudah dicoba dikirim.",
  whatsapp_template_name_invalid: "Nama template WhatsApp tidak valid.",
  whatsapp_template_language_invalid: "Bahasa template WhatsApp tidak valid.",
};

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown> : null;
}

// Return only the provider's error code and explanation, never the raw response.
export function whatsappDeliveryFeedback(reason: string | null, payload: unknown): string | null {
  const delivery = record(record(payload)?.delivery);
  const error = record(record(delivery?.response)?.error);
  const code = typeof error?.code === "number" || typeof error?.code === "string" ? String(error.code) : null;
  const details = record(error?.error_data)?.details;
  const message = typeof details === "string" ? details : typeof error?.message === "string" ? error.message : null;
  if (code || message) return [code ? `Meta ${code}` : "Meta", message?.slice(0, 300)].filter(Boolean).join(" · ");
  if (!reason) return null;
  if (localReasons[reason]) return localReasons[reason];
  if (/^\d+/.test(reason)) return `Meta ${reason.slice(0, 300)}`;
  return describeBroadcastFailure(reason);
}
