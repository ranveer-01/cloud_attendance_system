import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.https://iclcyytwqshqwqkremhb.supabase.co;
const supabaseAnonKey = import.meta.env.sb_publishable_1p_NVAV-punFHHwccUtYRw_l20BLVBJ;

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');
