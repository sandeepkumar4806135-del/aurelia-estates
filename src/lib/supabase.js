import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wpnlgddnuozqsltgkewf.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwbmxnZGRudW96cXNsdGdrZXdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzOTAzMTgsImV4cCI6MjA5Nzk2NjMxOH0.-ezgohfjxID4e841o0XdP25EXou51aJH6eqAUTJNhuk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
