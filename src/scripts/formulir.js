/**
 * Mengirim data formulir pendaftaran.
 * Saat ini hanya simulasi UI (menunggu 800 ms lalu mengembalikan sukses).
 * @param {string} slug
 * @param {Record<string, unknown>} data
 * @returns {Promise<{ ok: boolean, pesan: string }>}
 */
export async function kirimFormulir(slug, data) {
  // TODO tahap backend: ganti simulasi ini dengan pemanggilan Supabase / API resmi.
  void slug;
  void data;
  await new Promise((resolve) => window.setTimeout(resolve, 800));
  return {
    ok: true,
    pesan: 'Terima kasih! Pendaftaranmu telah tercatat secara lokal (simulasi tahap UI).',
  };
}
