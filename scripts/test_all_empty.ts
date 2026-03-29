import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testInsertAllEmpty() {
  const insertData = {
    title: 'Test All Empty',
    speaker: '',
    event_date: '', // Trying '' for date
    file_type: '',
    file_url: '',
    created_at: new Date().toISOString()
  };

  const { data, error } = await supabase.from('themes').insert([insertData]).select('*');
  if (error) {
    console.error('Error with all empty strings:', error);
  } else {
    console.log('Success with all empty strings:', data);
  }
}

testInsertAllEmpty();
