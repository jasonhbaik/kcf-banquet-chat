import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://lmdpcpmlwguvuqxdwkuf.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxtZHBjcG1sd2d1dnVxeGR3a3VmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NDM0NjgsImV4cCI6MjA5MTAxOTQ2OH0.pvV0DxFa0OmeAXgQdoMTnHNpHdc2G-6WZuyXrjRmsWg'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
