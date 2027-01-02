const SUPABASE_URL = "https://zxvukzvahaswrbxnadyc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_seParHe1qecTGlSVwatFhQ_JMDQ488U";

// Keep the original global name used by existing page scripts, and expose it
// on window for shared navigation code.
var supabaseClient = window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.dispatchEvent(new Event('gomazee:supabase-ready'));
