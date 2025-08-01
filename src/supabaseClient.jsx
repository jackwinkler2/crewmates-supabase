import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hvnolbvztohzjlgancca.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2bm9sYnZ6dG9oempsZ2FuY2NhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwMTU4NjQsImV4cCI6MjA2OTU5MTg2NH0.eshrxuH6mWVRv3n2gtGgCjcv1RysshFkY2ZG9x18XoI' 

export const supabase = createClient(supabaseUrl, supabaseKey)
