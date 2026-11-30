import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iclcyytwqshqwqkremhb.supabase.co';
const supabaseAnonKey = 'sb_publishable_1p_NVAV-punFHHwccUtYRw_l20BLVBJ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
