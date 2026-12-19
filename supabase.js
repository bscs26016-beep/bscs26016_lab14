
import { createClient } from 
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://pjlnmwurtmacwjymzusy.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_0dvfCSfp76-UH_t9MGZf-g_lgduZDgL';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
