import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function inspectSchema() {
  // We can't easily get the schema via the client, but we can try to get one record and see the keys
  const { data, error } = await supabase.from('themes').select('*').limit(1);
  if (error) {
    console.error('Error:', error);
  } else {
    console.log('Sample Record Keys:', data.length > 0 ? Object.keys(data[0]) : 'No records found');
    console.log('Sample Record:', data[0]);
  }
}

inspectSchema();
