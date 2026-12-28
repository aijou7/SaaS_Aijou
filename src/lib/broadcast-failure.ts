const reasons: Record<string, string> = {
  marketing_consent_missing: "Izin marketing belum tercatat atau sudah dicabut.",
  marketing_cooldown_active: "Kontak masih dalam jeda promosi 7 hari.",
  marketing_recipient_changed: "Data kontak berubah sebelum pengiriman.",
  marketing_recipient_not_ready: "Kontak belum memenuhi syarat pengiriman.",
  whatsapp_credentials_missing: "Koneksi WhatsApp belum lengkap.",
  whatsapp_recipient_invalid: "Nomor WhatsApp tidak valid.",
  whatsapp_template_parameters_invalid: "Parameter template tidak valid.",
  whatsapp_template_image_missing: "Template memakai gambar, tetapi URL gambar belum tersimpan di Aijou.",
  whatsapp_graph_api_rejected: "Meta menolak permintaan. Periksa template dan koneksi WhatsApp.",
  whatsapp_request_timeout: "Respons WhatsApp habis waktu. Periksa status sebelum mencoba lagi.",
  whatsapp_network_error: "Koneksi terputus. Periksa status sebelum mencoba lagi.",
  whatsapp_provider_message_id_missing: "Meta tidak mengembalikan ID pesan. Periksa status sebelum mencoba lagi.",
  "131048": "Meta membatasi pengiriman karena kualitas pesan.",
  "130429": "Meta membatasi laju pengiriman.",
  "131056": "Meta membatasi laju pengiriman ke penerima ini.",
  "80007": "Batas penggunaan API Meta tercapai.",
  "131026": "Pesan tidak dapat dikirim ke penerima ini.",
};

export function describeBroadcastFailure(code: string | null) {
  if (!code) return "Alasan belum tersedia.";
  const key = code.match(/^\d+/)?.[0] ?? code;
  return reasons[key] ?? `Kode pengiriman: ${key.slice(0, 80)}`;
}
