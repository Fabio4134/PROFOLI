const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function removeBadAttendance() {
  const { data, error } = await supabase
    .from('attendance')
    .delete()
    .eq('date', '2026-03-29');

  if (error) {
    console.error('Error deleting attendance:', error);
  } else {
    console.log('Successfully deleted bad attendance records for 2026-03-29.');
  }
}

removeBadAttendance();
