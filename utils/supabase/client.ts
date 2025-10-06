import { createClient } from '@supabase/supabase-js'
import { projectId, publicAnonKey } from './info'

const supabaseUrl = `https://${projectId}.supabase.co`

export const supabase = createClient(supabaseUrl, publicAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Test connection function with timeout
export const testSupabaseConnection = async (): Promise<{success: boolean, error?: string}> => {
  try {
    // Create a promise that times out after 5 seconds
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Connection test timed out after 5 seconds')), 5000);
    });

    // Race between the actual query and the timeout
    const queryPromise = supabase.from('kv_store_9adf12df').select('key').limit(1);
    
    const { data, error } = await Promise.race([queryPromise, timeoutPromise]) as any;
    
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Connection timeout or error' };
  }
};

export type { User } from '@supabase/supabase-js'