
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// This is a placeholder client for when the environment variables are not set.
let supabase: any;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL or anonymous key is missing. The app will build, but product data will not be loaded.');
  // Create a dummy client to avoid crashing the app during build
  supabase = {
    from: () => ({
      select: () => ({
        eq: () => ({
           order: () => Promise.resolve({ data: [], error: new Error("Supabase client is not initialized.") })
        }),
        order: () => Promise.resolve({ data: [], error: new Error("Supabase client is not initialized.") })
      }),
       update: () => Promise.resolve({ error: new Error("Supabase client not initialized.") }),
    }),
    auth: {
        getSession: () => Promise.resolve({ data: { session: null }}),
        signInWithPassword: () => Promise.resolve({ error: new Error("Supabase client not initialized.") }),
        signOut: () => Promise.resolve({ error: null }),
    }
  };
} else {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };
