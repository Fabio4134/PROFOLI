import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testInsert() {
  const insertData = {
    title: 'Test Empty Strings',
    speaker: '',
    event_date: null, // Let's use null for date, maybe it's better
    file_type: '',
    file_url: '',
    created_at: new Date().toISOString()
  };

  const { data, error } = await supabase.from('themes').insert([insertData]).select('*');
  if (error) {
    console.error('Error with empty strings:', error);
    
    console.log('Retrying with "none" strings...');
    const insertData2 = { ...insertData, file_url: 'none', file_type: 'none', title: 'Test "none" Strings' };
    const retry = await supabase.from('themes').insert([insertData2]).select('*');
    if (retry.error) {
       console.error('Error with "none" strings:', retry.error);
    } else {
       console.log('Success with "none" strings:', retry.data);
    }
  } else {
    console.log('Success with empty strings:', data);
  }
}

testInsert();
