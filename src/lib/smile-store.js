// Read and delete access to the photos saved by the retired Smile demo (see supabase/schema.sql).
const url = import.meta.env.VITE_SUPABASE_URL, anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
export const smileStorageEnabled = Boolean(url && anonKey)
export const SMILE_BUCKET = 'smiles'

let client
export async function supabase() {
  if (!smileStorageEnabled) throw new Error('Smile storage is not configured.')
  client ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(url, anonKey))
  return client
}

export async function listSmiles() {
  const db = await supabase()
  const { data, error } = await db.from('smiles').select('id, created_at, image_path, score').order('created_at', { ascending: false })
  if (error) throw error
  if (!data.length) return []
  const signed = await db.storage.from(SMILE_BUCKET).createSignedUrls(data.map(row => row.image_path), 60 * 60)
  if (signed.error) throw signed.error
  const urls = new Map(signed.data.map(item => [item.path, item.signedUrl]))
  return data.map(row => ({ ...row, url: urls.get(row.image_path) }))
}

export async function deleteSmile(row) {
  const db = await supabase()
  const removed = await db.storage.from(SMILE_BUCKET).remove([row.image_path])
  if (removed.error) throw removed.error
  const { error } = await db.from('smiles').delete().eq('id', row.id)
  if (error) throw error
}
