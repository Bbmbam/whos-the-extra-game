// แทนที่ค่าด้วย Project URL และ Anon Key จาก Supabase Dashboard ของคุณ
const SUPABASE_URL = 'https://tbojvzrdderrrzpsdmfx.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_d8CILLKsr8WGUNAxfLh5dw_gzEDdn1X';

let supabaseClient = null;

try {
    if (window.supabase && SUPABASE_URL !== 'YOUR_SUPABASE_URL_HERE') {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log("Supabase connected successfully.");
    } else {
        console.warn("Supabase credentials not set. Running in Local Storage / Mock Mode.");
    }
} catch (error) {
    console.error("Failed to initialize Supabase:", error);
}

export { supabaseClient };
