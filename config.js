const SUPABASE_URL = "https://zxvukzvahaswrbxnadyc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_seParHe1qecTGlSVwatFhQ_JMDQ488U";

window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);\nwindow.dispatchEvent(new Event('gomazee:supabase-ready'));
