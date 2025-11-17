import { createBrowserClient as createSupabaseBrowserClient } from "@supabase/ssr"

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // Return null if credentials are not configured
  if (!supabaseUrl || !supabaseKey) {
    console.warn("[v0] Supabase credentials not configured. Using mock data.")
    return null
  }

  return createSupabaseBrowserClient(supabaseUrl, supabaseKey)
}

export function createBrowserClient() {
  return createClient()
}
