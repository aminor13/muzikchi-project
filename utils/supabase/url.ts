export function proxiedUrl(url?: string | null): string | undefined {
  if (!url) return url ?? undefined
  return url.replace(/^https:\/\/aegxzleyzzqtihdmgosm\.supabase\.co/, '/supabase')
}