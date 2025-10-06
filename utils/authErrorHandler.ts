import { supabase } from './supabase/client';

export const isAuthError = (error: any): boolean => {
  return error?.message?.includes('Invalid Refresh Token') ||
         error?.message?.includes('Refresh Token Not Found') ||
         error?.message?.includes('JWT expired') ||
         error?.message?.includes('Invalid JWT');
};

export const handleAuthError = async (error: any): Promise<void> => {
  if (isAuthError(error)) {
    console.warn('Authentication error detected, clearing session:', error.message);
    try {
      // Use local scope to avoid API calls that might fail due to invalid tokens
      await supabase.auth.signOut({ scope: 'local' });
    } catch (signoutError) {
      console.error('Error during emergency signout:', signoutError);
    }
  }
};