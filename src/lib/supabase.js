// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const supabaseTeams = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_TEAMS_URL,
  process.env.NEXT_PUBLIC_SUPABASE_TEAMS_ANON_KEY
)