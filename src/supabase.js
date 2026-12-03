import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase env vars are missing. Copy .env.example → .env and fill in your project credentials.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
