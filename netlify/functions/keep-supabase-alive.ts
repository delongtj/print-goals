import { createClient } from '@supabase/supabase-js'

export const config = {
  schedule: '@hourly',
}

export default async () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase environment variables')
    return new Response('Missing Supabase environment variables', { status: 500 })
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey)
  const { error } = await supabase.from('goals').select('id').limit(1)

  if (error) {
    console.error('Supabase keep-alive query failed:', error)
    return new Response('Supabase keep-alive query failed', { status: 500 })
  }

  return new Response('Supabase keep-alive query completed', { status: 200 })
}
